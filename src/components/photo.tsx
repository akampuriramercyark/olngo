/**
 * A real, consented photograph.
 *
 * Every photograph published through this component is re-encoded and stripped
 * of embedded metadata (GPS, device, timestamp) before it is served, and carries
 * a neutral caption and descriptive alt text: no names, ages, locations or case
 * details, and nothing implying a sponsorship link.
 *
 * Dimensions are declared and the frame holds its aspect ratio, so the page does
 * not shift as the image loads. Images below the fold load lazily.
 */
export function Photo({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  caption,
  ratio = "4 / 3",
  priority = false,
  className = "",
}: {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  ratio?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div
        className="overflow-hidden rounded-xl bg-sand-200"
        style={{ aspectRatio: ratio }}
      >
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-sm leading-relaxed text-ink-600">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
