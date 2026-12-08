import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/lib/seo";

import { Photo } from "~/components/photo";
import { programmePhotos, streetScene } from "~/lib/photos";
import {
  Note,
  PageHero,
  Section,
  SectionHeading,
  btn,
} from "~/components/page";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead({
      path: "/gallery",
      title: "Gallery — OLNGO",
      description: "Images from OLNGO's work in Uganda and Malawi, published only with documented informed consent.",
    }),
  component: Gallery,
});

function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Gallery"
        lead="Images from OLNGO's work in Uganda and Malawi — published only with documented informed consent."
      >
        <p className="text-sm leading-relaxed text-ink-500">
          A photograph of a child appears here only where documented informed
          consent is held, and it is captioned without a name, age or location.
          Where a child's face could identify them, it is pixelated before the
          image is published.
        </p>
      </PageHero>

      <Section tone="white">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Image library"
            title="Programme photographs"
            lead="Eleven photographs of OLNGO's programme activity."
          />
        </div>
        <div className="mt-10 grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Photo
            src="/photos/heart-hands-736.jpg"
            srcSet="/photos/heart-hands-480.jpg 480w, /photos/heart-hands-736.jpg 736w"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            width={736}
            height={982}
            ratio="4 / 5"
            alt="Children standing together outdoors in bright sunlight, several of them holding their hands up to frame heart shapes."
            caption="Children making heart shapes with their hands."
          />
          {programmePhotos.map((p) => (
            <Photo
              key={p.src}
              src={p.src}
              srcSet={p.srcSet}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              width={p.width}
              height={p.height}
              ratio={`${p.width} / ${p.height}`}
              alt={p.alt}
              caption={p.caption}
            />
          ))}
          <Photo
            src={streetScene.src}
            srcSet={streetScene.srcSet}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            width={streetScene.width}
            height={streetScene.height}
            ratio={`${streetScene.width} / ${streetScene.height}`}
            alt={streetScene.alt}
            caption={streetScene.caption}
          />
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Support"
            title="Help us tell the story honestly"
            lead="Sponsor a programme, give to the work, or partner with us as an institution."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/donate" className={btn.onDark}>
              Donate
            </Link>
            <Link to="/sponsor" className={btn.onDarkOutline}>
              Become a sponsor
            </Link>
            <Link to="/stories" className={btn.onDarkOutline}>
              Read our stories
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
