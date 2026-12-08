/**
 * Logo — the single place the OLNGO brand mark is defined.
 *
 * The mark is the organisation's own emblem (a circular badge in green, red,
 * gold and black), optimised into /public/brand at 96–512px with the corners
 * masked to transparency and all EXIF metadata stripped. The source file was
 * a 332KB JPEG and is not shipped.
 *
 * The badge is not legible at small sizes, so a clean "OLNGO" wordmark sits
 * beside it. The header, the footer and the About page all render this
 * component, so nothing else on the site needs to change when the artwork does.
 */
export function Logo({
  tone = "dark",
  size = 40,
  className = "",
}: {
  tone?: "dark" | "light";
  size?: number;
  className?: string;
}) {
  const color = tone === "light" ? "text-sand-50" : "text-ink-950";
  const sub = tone === "light" ? "text-sand-200/70" : "text-ink-500";
  const wordSize = Math.min(34, Math.max(19, Math.round(size * 0.5)));
  const subSize = Math.min(13, Math.max(8, Math.round(size * 0.19)));

  return (
    <span
      className={`inline-flex items-center gap-3 ${color} ${className}`}
      data-component="logo"
    >
      <picture>
        <source
          type="image/webp"
          srcSet="/brand/emblem-96.webp 96w, /brand/emblem-192.webp 192w, /brand/emblem-256.webp 256w, /brand/emblem-512.webp 512w"
          sizes={`${size}px`}
        />
        <img
          src="/brand/emblem-96.png"
          alt=""
          aria-hidden="true"
          width={size}
          height={size}
          className="shrink-0 select-none rounded-full"
          decoding="async"
        />
      </picture>
      <span className="flex flex-col leading-none">
        <span
          className="font-display font-semibold tracking-tight"
          style={{ fontSize: wordSize }}
        >
          OLNGO
        </span>
        <span
          className={`mt-1.5 font-medium uppercase tracking-[0.2em] ${sub}`}
          style={{ fontSize: subSize }}
        >
          Uganda &amp; Malawi
        </span>
      </span>
    </span>
  );
}
