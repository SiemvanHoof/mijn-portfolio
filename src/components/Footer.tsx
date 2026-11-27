"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, email } from "@/data/site";
import { useSmoothScroll } from "./SmoothScroll";
import LineReveal from "./LineReveal";

// ── Placeholderteksten (lorem ipsum) ──
const text = {
  ctaLabel: "Lorem",
  ctaHeading: ["Lorem ipsum dolor?", "Sit amet elit."],
  ctaButton: "Lorem ipsum",
  ctaEmail: "lorem@ipsum.nl",
  menuLabel: "Menu",
  socialLabel: "Ipsum dolor",
  socials: [{ href: "#", label: "Lorem ipsum" }],
  infoLabel: "Sit amet",
  infoPlace: "Lorem ipsum, NL",
  infoAvailability: "Lorem ipsum dolor sit amet",
  copyright: "Lorem Ipsum",
  toTop: "Lorem ipsum ↑",
};

export default function Footer() {
  const pathname = usePathname();
  const lenis = useSmoothScroll();
  const showCta = pathname !== "/contact";

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line">
      {/* Contactblok (niet op de contactpagina zelf) */}
      {showCta && (
        <div className="grid px-3 md:grid-cols-[1fr_3fr] md:px-8">
          <p className="pt-8 text-sm md:border-r md:border-line md:pr-8">{text.ctaLabel}</p>
          <div className="pb-10 pt-6 md:pb-14 md:pl-8 md:pt-8">
            <LineReveal
              lines={text.ctaHeading}
              className="text-[12vw] font-medium leading-[1.05] tracking-tighter md:text-[7vw]"
            />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-fg px-6 py-3 text-sm text-bg transition-opacity hover:opacity-80"
              >
                {text.ctaButton}
              </Link>
              <a
                href={`mailto:${email}`}
                className="rounded-full border border-line px-6 py-3 text-sm transition-colors hover:bg-surface"
              >
                {text.ctaEmail}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Lijnengrid met links */}
      <div
        className={`grid gap-px border-line bg-line md:grid-cols-3 ${showCta ? "border-y" : "border-b"}`}
      >
        <div className="bg-bg p-4 md:p-6">
          <p className="mb-3 text-xs text-muted">{text.menuLabel}</p>
          <ul className="space-y-1.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-opacity hover:opacity-60">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-bg p-4 md:p-6">
          <p className="mb-3 text-xs text-muted">{text.socialLabel}</p>
          <ul className="space-y-1.5 text-sm">
            {text.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="transition-opacity hover:opacity-60">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-bg p-4 md:p-6">
          <p className="mb-3 text-xs text-muted">{text.infoLabel}</p>
          <ul className="space-y-1.5 text-sm">
            <li>{text.infoPlace}</li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-green-500" />
              {text.infoAvailability}
            </li>
          </ul>
        </div>
      </div>

      {/* Onderste regel */}
      <div className="flex items-center justify-between px-3 py-4 text-xs text-muted md:px-8">
        <span>
          © {new Date().getFullYear()} {text.copyright}
        </span>
        <button onClick={toTop} className="transition-colors hover:text-fg">
          {text.toTop}
        </button>
      </div>
    </footer>
  );
}