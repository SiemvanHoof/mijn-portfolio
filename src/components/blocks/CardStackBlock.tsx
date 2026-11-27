"use client";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import LineReveal from "../LineReveal";
import Reveal from "../Reveal";
import { sectionHeading } from "./styles";
import type { CardStackBlockData, Media } from "@/payload-types";

type Props = { block: CardStackBlockData; animate: boolean };

const colors: Record<string, string> = {
  grey: "#f4f4f5",
  sand: "#ece6dc",
  sage: "#dfe6dc",
  blue: "#dde3ea",
};

export default function CardStackBlock({ block, animate }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const cards = block.cards ?? [];

  const lines = block.heading
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  // Als de volgende kaart eroverheen schuift: huidige kaart krimpt en wordt donkerder
  useGSAP(
    () => {
      if (!animate) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const els = gsap.utils.toArray<HTMLElement>(".pc-inner");

      els.forEach((card, i) => {
        const next = els[i + 1];
        if (!next) return;
        gsap
          .timeline({
            scrollTrigger: { trigger: next.parentElement, start: "top bottom", end: "top top", scrub: true },
          })
          .to(card, { scale: 0.92, ease: "none" }, 0)
          .to(card.querySelector(".pc-shade"), { opacity: 0.35, ease: "none" }, 0);
      });
    },
    { scope: root, dependencies: [animate, cards.length] }
  );

  return (
    <div ref={root}>
      {/* Intro */}
      <div className="grid px-3 md:grid-cols-[1fr_3fr] md:px-8">
        <p className="pt-8 text-sm md:border-r md:border-line md:pr-8">{block.label}</p>
        <div className="pb-20 pt-6 md:pb-32 md:pl-8 md:pt-8">
          <LineReveal lines={lines} disabled={!animate} className={sectionHeading} />
          {block.text && (
            <Reveal delay={0.2} disabled={!animate}>
              <p className="mt-8 max-w-md text-sm leading-relaxed text-muted md:text-base">{block.text}</p>
            </Reveal>
          )}
        </div>
      </div>

      {/* Kaarten */}
      <div className="px-3 pb-[10vh]">
        {cards.map((card, i) => {
          const background =
            card.color === "custom" && card.customColor ? card.customColor : colors[card.color ?? "grey"];
          const image = typeof card.image === "object" && card.image?.url ? (card.image as Media) : null;
          const titleLines = card.title
            .split("\n")
            .map((l) => l.trim())
            .filter(Boolean);

          return (
            <div
              key={card.id ?? i}
              className="sticky mb-6"
              style={{ top: `calc(4.5rem + ${i * 1.25}rem)` }}
            >
              <article
                className="pc-inner relative grid h-[min(80svh,44rem)] origin-top grid-rows-[10rem_1fr] gap-6 overflow-hidden rounded-[2rem] p-6 text-[#020108] md:grid-cols-2 md:grid-rows-1 md:gap-10 md:p-10"
                style={{ backgroundColor: background }}
              >
                {/* Tekstkant */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <span className="text-sm text-black/50">{card.code ? `(${card.code})` : ""}</span>
                      <span className="text-5xl font-medium leading-none tracking-tighter md:text-7xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 text-3xl font-medium leading-[1.05] tracking-tight md:text-5xl">
                      {titleLines.map((line, j) => (
                        <span key={`${j}-${line}`} className="block">
                          {line}
                        </span>
                      ))}
                    </h3>
                  </div>

                  <div>
                    {card.tags && card.tags.length > 0 && (
                      <ul className="flex flex-wrap gap-2">
                        {card.tags.map((tag) => (
                          <li key={tag} className="rounded-full border border-black/15 px-3 py-1 text-xs">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                    {card.text && (
                      <p className="mt-5 max-w-sm text-sm leading-relaxed text-black/60">{card.text}</p>
                    )}
                    {card.buttonLabel && card.buttonLink && (
                      <Link
                        href={card.buttonLink}
                        className="mt-6 inline-flex rounded-full bg-[#020108] px-4 py-2 text-xs text-white transition-opacity hover:opacity-80"
                      >
                        {card.buttonLabel}
                      </Link>
                    )}
                  </div>
                </div>

                {/* Beeld: op mobiel bovenaan, op desktop rechts */}
                <div className="order-first overflow-hidden rounded-[1.5rem] bg-black/10 md:order-none">
                  {image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={image.url!} alt={image.alt} className="h-full w-full object-cover" />
                  )}
                </div>

                {/* Schaduwlaag */}
                <div aria-hidden className="pc-shade pointer-events-none absolute inset-0 bg-black opacity-0" />
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}