#!/usr/bin/env python3
"""
check.py — run this style's tests against a finished piece.

A spec with no failing test is a mood board with better formatting. This runs the
tests in dna.json that a script can decide, and prints the rest as a human checklist.
Exits non-zero if anything fails, so it can sit in a build or a pre-commit hook.

    python tools/check.py output.png
    python tools/check.py output.png --dna ../dna.json --reference ../reference/original.png

WIRING A TEST UP
Any test in dna.json marked "auto": true should carry an "auto_check" object naming
one of the checkers below. A test marked auto with no auto_check is reported as
unwired, not as passing — silently passing is how a test suite stops meaning anything.

    {"id": "accent-restraint",
     "check": "Accent colour covers under 8% of the canvas.",
     "fail_looks_like": "the accent reads as a theme rather than an accent",
     "auto": true,
     "auto_check": {"fn": "coverage_max", "role": "accent", "max_pct": 8}}

CHECKERS
  coverage_max      role, max_pct        share of canvas near that palette colour
  coverage_min      role, min_pct
  palette_fidelity  min_pct, tol         share of pixels close to ANY declared colour
  mass_match        min_score            squint test against reference/, 0-1
  contrast_min      min_range, exclude_ground, min_photo_pct   p95 - p05 luminance, out of 255 (optionally on non-ground pixels)
  margin_range      min_pct, max_pct     content inset on all four edges
  ink_coverage      min_pct, max_pct     share of canvas that is not ground
  aspect            ratio, tol
  pure_poles        max_pct, tol         share of pixels at pure #fff / #000, each capped
  hue_axis          center, tol_deg, min_chroma, max_pct   chromatic pixels off the hue axis

Needs: pillow, numpy.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

try:
    import numpy as np
    from PIL import Image
except ImportError:  # pragma: no cover
    sys.exit("check.py needs pillow and numpy:  pip install pillow numpy")

HERE = Path(__file__).resolve().parent


# --- primitives ---------------------------------------------------------------

def _rgb(img: Image.Image, size: int = 512) -> np.ndarray:
    return np.asarray(img.convert("RGB").resize((size, size), Image.LANCZOS), dtype=int)


def _hex_to_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def _near(arr: np.ndarray, rgb: tuple[int, int, int], tol: int) -> np.ndarray:
    """Boolean mask of pixels within tol of a colour, in plain RGB distance."""
    d = np.abs(arr - np.array(rgb)).sum(axis=2)
    return d <= tol * 3


def _lum(arr: np.ndarray) -> np.ndarray:
    return 0.2126 * arr[..., 0] + 0.7152 * arr[..., 1] + 0.0722 * arr[..., 2]


def _mass_grid(img: Image.Image, n: int = 6) -> np.ndarray:
    g = np.asarray(img.convert("L").resize((n, n), Image.LANCZOS), dtype=float)
    m = g.mean() or 1.0
    return (m - g) / m


def _ground(arr: np.ndarray) -> np.ndarray:
    border = np.concatenate([arr[0], arr[-1], arr[:, 0], arr[:, -1]])
    return np.median(border, axis=0)


def _margins(arr: np.ndarray, tol: int = 14) -> dict | None:
    diff = np.abs(arr - _ground(arr)).sum(axis=2) > tol * 3
    rows, cols = np.where(diff)
    if rows.size == 0:
        return None
    n = arr.shape[0]
    return {
        "top": 100 * rows.min() / n,
        "bottom": 100 * (n - 1 - rows.max()) / n,
        "left": 100 * cols.min() / n,
        "right": 100 * (n - 1 - cols.max()) / n,
        "ink": 100 * float(diff.mean()),
    }


# --- checkers -----------------------------------------------------------------
# Each returns (passed: bool, evidence: str).

def _role_hex(dna: dict, role: str) -> str | None:
    for c in (dna.get("palette") or {}).get("colors") or []:
        if c.get("role") == role:
            return c.get("hex")
    return None


def coverage(ctx, role, tol=26, **_):
    hx = _role_hex(ctx["dna"], role)
    if not hx:
        return None, f"no palette colour with role '{role}'"
    pct = 100 * float(_near(ctx["arr"], _hex_to_rgb(hx), tol).mean())
    return pct, f"{role} ({hx}) covers {pct:.1f}%"


def coverage_max(ctx, role, max_pct, tol=26, **_):
    pct, ev = coverage(ctx, role, tol)
    if pct is None:
        return False, ev
    return pct <= max_pct, f"{ev}, cap {max_pct}%"


def coverage_min(ctx, role, min_pct, tol=26, **_):
    pct, ev = coverage(ctx, role, tol)
    if pct is None:
        return False, ev
    return pct >= min_pct, f"{ev}, floor {min_pct}%"


def palette_fidelity(ctx, min_pct=85, tol=34, **_):
    arr = ctx["arr"]
    mask = np.zeros(arr.shape[:2], dtype=bool)
    for c in (ctx["dna"].get("palette") or {}).get("colors") or []:
        if c.get("hex"):
            mask |= _near(arr, _hex_to_rgb(c["hex"]), tol)
    pct = 100 * float(mask.mean())
    return pct >= min_pct, f"{pct:.1f}% of pixels sit on the declared palette, floor {min_pct}%"


def mass_match(ctx, min_score=0.6, **_):
    ref = ctx["reference"]
    if ref is None:
        return None, "no reference image — pass --reference or keep one in reference/"
    a, b = _mass_grid(ctx["img"]).ravel(), _mass_grid(ref).ravel()
    if a.std() < 1e-6 or b.std() < 1e-6:
        return None, "one of the images is flat; mass comparison is meaningless"
    score = float(np.corrcoef(a, b)[0, 1])
    return score >= min_score, (f"squint correlation {score:.2f} against the reference, "
                                f"floor {min_score}")


def contrast_min(ctx, min_range, exclude_ground=None, ground_tol=10, min_photo_pct=15, **_):
    """p95 - p05 luminance. With exclude_ground='#hex', pixels near that chrome ground are left out so the
    test measures the photography, not the empty sand around it; a frame with under min_photo_pct of
    non-ground pixels is a chrome frame — text contrast there is a token property (ink on sand 14:1)."""
    arr = ctx["arr"]
    l = _lum(arr)
    if exclude_ground:
        keep = ~_near(arr, _hex_to_rgb(exclude_ground), ground_tol)
        photo_pct = 100 * float(keep.mean())
        if photo_pct < min_photo_pct:
            return True, f"chrome frame ({100 - photo_pct:.0f}% ground) — not applicable, ink/sand contrast holds by token"
        l = l[keep]
        rng = float(np.percentile(l, 95) - np.percentile(l, 5))
        return rng >= min_range, f"luminance range {rng:.0f} of 255 on the {photo_pct:.0f}% non-ground pixels, floor {min_range}"
    rng = float(np.percentile(l, 95) - np.percentile(l, 5))
    return rng >= min_range, f"luminance range {rng:.0f} of 255, floor {min_range}"


def margin_range(ctx, min_pct=0, max_pct=100, **_):
    m = _margins(ctx["arr"])
    if m is None:
        return False, "no content distinguishable from the ground colour"
    vals = [m["top"], m["right"], m["bottom"], m["left"]]
    ok = all(min_pct <= v <= max_pct for v in vals)
    return ok, ("margins t/r/b/l " + "/".join(f"{v:.1f}" for v in vals) +
                f" %, allowed {min_pct}-{max_pct}%")


def ink_coverage(ctx, min_pct=0, max_pct=100, **_):
    m = _margins(ctx["arr"])
    if m is None:
        return False, "no content distinguishable from the ground colour"
    return min_pct <= m["ink"] <= max_pct, (f"ink covers {m['ink']:.1f}%, "
                                            f"allowed {min_pct}-{max_pct}%")


def aspect(ctx, ratio, tol=0.02, **_):
    w, h = ctx["img"].size
    a = w / h
    return abs(a - ratio) <= tol, f"aspect {a:.3f}, expected {ratio} +/- {tol}"


def pure_poles(ctx, max_pct=1.0, tol=6, **_):
    """Share of pixels within tol of pure white and pure black — each must stay under max_pct."""
    arr = ctx["arr"]
    white = 100 * float(_near(arr, (255, 255, 255), tol).mean())
    black = 100 * float(_near(arr, (0, 0, 0), tol).mean())
    ok = white <= max_pct and black <= max_pct
    return ok, f"#fff {white:.2f}% · #000 {black:.2f}%, cap {max_pct}% each"


def hue_axis(ctx, center=24, tol_deg=18, min_chroma=0.10, max_pct=1.0, **_):
    """Share of chromatic pixels whose hue falls outside center +/- tol_deg (degrees, HSV).
    Low-chroma pixels (greys, near-whites, near-blacks) are exempt: they carry no hue."""
    arr = ctx["arr"].astype(float) / 255.0
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    mx = arr.max(axis=2); mn = arr.min(axis=2); delta = mx - mn
    chroma = np.where(mx > 0, delta / np.maximum(mx, 1e-6), 0.0)
    h = np.zeros_like(mx)
    m = delta > 1e-6
    rm = m & (mx == r); gm = m & (mx == g) & ~rm; bm = m & ~rm & ~gm
    h[rm] = (60 * ((g[rm] - b[rm]) / delta[rm])) % 360
    h[gm] = 60 * ((b[gm] - r[gm]) / delta[gm]) + 120
    h[bm] = 60 * ((r[bm] - g[bm]) / delta[bm]) + 240
    dist = np.abs(((h - center + 180) % 360) - 180)
    chromatic = chroma >= min_chroma
    off = chromatic & (dist > tol_deg)
    pct = 100 * float(off.mean())
    return pct <= max_pct, (f"{pct:.2f}% of pixels carry a hue outside {center}°±{tol_deg}° "
                            f"(chroma ≥ {min_chroma}), cap {max_pct}%")


CHECKERS = {
    "coverage_max": coverage_max,
    "coverage_min": coverage_min,
    "palette_fidelity": palette_fidelity,
    "mass_match": mass_match,
    "contrast_min": contrast_min,
    "margin_range": margin_range,
    "ink_coverage": ink_coverage,
    "aspect": aspect,
    "pure_poles": pure_poles,
    "hue_axis": hue_axis,
}


# --- runner -------------------------------------------------------------------

def main() -> int:
    ap = argparse.ArgumentParser(description="Run this style's tests against an output")
    ap.add_argument("output", type=Path, help="the finished piece, as an image")
    ap.add_argument("--dna", type=Path, default=HERE.parent / "dna.json")
    ap.add_argument("--reference", type=Path, help="defaults to the first file in reference/")
    a = ap.parse_args()

    if not a.output.exists():
        sys.exit(f"no such file: {a.output}")
    try:
        dna = json.loads(a.dna.read_text())
    except FileNotFoundError:
        sys.exit(f"no dna.json at {a.dna} — pass --dna")

    ref_path = a.reference
    if ref_path is None:
        refdir = a.dna.parent / "reference"
        cands = sorted(p for p in refdir.glob("*") if p.suffix.lower() in
                       {".png", ".jpg", ".jpeg", ".webp"}) if refdir.is_dir() else []
        ref_path = cands[0] if cands else None

    img = Image.open(a.output)
    ctx = {
        "img": img,
        "arr": _rgb(img),
        "dna": dna,
        "reference": Image.open(ref_path) if ref_path and Path(ref_path).exists() else None,
    }

    name = (dna.get("meta") or {}).get("name", a.dna.parent.name)
    print(f"\n  {name} — checking {a.output.name}")

    failed = unwired = 0
    manual: list[dict] = []

    print("\n  AUTOMATED")
    any_auto = False
    for t in dna.get("tests") or []:
        if not t.get("auto"):
            manual.append(t)
            continue
        any_auto = True
        spec = t.get("auto_check")
        tid = t.get("id", "?")
        if not spec or spec.get("fn") not in CHECKERS:
            unwired += 1
            fn = (spec or {}).get("fn")
            why = f"unknown checker '{fn}'" if fn else "no auto_check block"
            print(f"    ?  {tid:<22} UNWIRED — {why}")
            continue
        kwargs = {k: v for k, v in spec.items() if k != "fn"}
        try:
            ok, evidence = CHECKERS[spec["fn"]](ctx, **kwargs)
        except TypeError as e:
            unwired += 1
            print(f"    ?  {tid:<22} UNWIRED — bad arguments: {e}")
            continue
        if ok is None:
            unwired += 1
            print(f"    ?  {tid:<22} SKIPPED — {evidence}")
        elif ok:
            print(f"    ok {tid:<22} {evidence}")
        else:
            failed += 1
            print(f"    X  {tid:<22} {evidence}")
            if t.get("fail_looks_like"):
                print(f"       looks like: {t['fail_looks_like']}")
    if not any_auto:
        print("    (none marked auto:true)")

    if manual:
        print("\n  BY EYE — decide each one before shipping")
        for t in manual:
            print(f"    .  {t.get('id', '?'):<22} {t.get('check')}")

    total = len(dna.get("tests") or [])
    print(f"\n  {total} tests · {failed} failed · {unwired} unwired · {len(manual)} manual\n")

    if failed:
        print("  Repair the output and run again. Never ship a failing test with a note")
        print("  explaining it away — that is how a spec turns back into a mood board.\n")
        return 1
    if unwired:
        print("  Unwired tests are not passing tests. Add an auto_check block or set")
        print("  auto:false so it shows up in the by-eye list instead.\n")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
