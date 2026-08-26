/** La couture : la tresse (F5), statique, une fois par page hors home. */
export function Seam() {
  return (
    <div className="seam" data-braid aria-hidden="true">
      <img src="/fil/F5.webp" srcSet="/fil/960/F5.webp 960w, /fil/F5.webp 1920w" sizes="100vw" width={1920} height={454} alt="" loading="lazy" decoding="async" />
    </div>
  );
}
