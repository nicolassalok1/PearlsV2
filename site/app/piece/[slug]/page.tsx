import { notFound } from "next/navigation";
import { PIECES, parSlug } from "@/lib/pieces";
import FichePiece from "./fiche";

export function generateStaticParams() {
  return PIECES.map((p) => ({ slug: p.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const piece = parSlug(slug);
  if (!piece) notFound();
  return <FichePiece piece={piece} />;
}
