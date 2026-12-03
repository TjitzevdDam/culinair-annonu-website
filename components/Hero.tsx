import Image from "next/image";
import Link from "next/link";
import type { Dict, Locale } from "@/lib/dict";
import { pathFor } from "@/lib/dict";
import { altFor } from "@/lib/imageAlt";

export default function Hero({
  dict,
  locale,
}: {
  dict: Dict;
  locale: Locale;
}) {
  const t = dict.hero;

  return (
    <section
      className="dark-zone relative isolate flex min-h-[88svh] items-end overflow-hidden bg-night pb-20 pt-40 md:pb-28"
    >
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Image
          src="/images/24h-chefs.jpg"
          alt={altFor("/images/24h-chefs.jpg")}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/85 to-night/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/60 to-night/30" />
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-6 md:px-10">
        <div className="fade-up flex items-center gap-4">
          <span className="h-px w-12 bg-gold" />
          <span className="text-[11px] uppercase tracking-[0.42em] text-gold">
            {t.eyebrow}
          </span>
        </div>

        <h1 className="fade-up fade-up-delay-1 mt-8 max-w-5xl font-display text-[clamp(2.6rem,7vw,6.4rem)] font-medium leading-[1.02] tracking-tightest text-pearl text-balance">
          {t.titleStart}{" "}
          <span className="italic gold-gradient-text">{t.titleMid}</span>
        </h1>

        <p className="fade-up fade-up-delay-3 mt-10 max-w-xl text-base leading-relaxed text-pearl/70 md:text-lg">
          {t.body}
        </p>

        <div className="fade-up fade-up-delay-4 mt-12 flex flex-wrap items-center gap-4">
          <Link
            href={locale === "nl" ? "/private-chef" : pathFor("services", locale)}
            className="group relative inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-white transition-all duration-500 ease-soft hover:bg-gold-light"
          >
            {t.ctaPrimary}
            <span className="transition-transform duration-500 ease-soft group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Link
            href={pathFor("brandEvents", locale)}
            className="group inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm uppercase tracking-[0.18em] text-pearl transition-all duration-500 ease-soft hover:border-gold hover:text-gold-light"
          >
            {t.ctaSecondary}
          </Link>
        </div>
      </div>

      <div className="fade-up fade-up-delay-6 absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="text-[10px] uppercase tracking-[0.42em] text-pearl/50">
          {t.scroll}
        </span>
        <span className="block h-10 w-px animate-pulse bg-gradient-to-b from-gold via-gold/30 to-transparent" />
      </div>
    </section>
  );
}
