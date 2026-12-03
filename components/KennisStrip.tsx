import Link from "next/link";
import Reveal from "./Reveal";
import { KENNIS } from "@/lib/kennis";

const UITGELICHT = [
  "private-chef-hoe-werkt-het",
  "private-chef-voor-klanten-en-medewerkers",
  "brand-event-organiseren",
];

export default function KennisStrip() {
  const items = UITGELICHT.map((s) => KENNIS.find((a) => a.slug === s)).filter(Boolean);
  return (
    <section className="bg-charcoal-light py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] uppercase tracking-[0.42em] text-gold">Uit de kennisbank</span>
            </div>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-cream md:text-5xl">
              Antwoorden <span className="italic gold-gradient-text">uit de praktijk</span>
            </h2>
          </div>
          <Link href="/kennis" className="text-sm uppercase tracking-[0.22em] text-gold hover:text-gold-dark">
            Alle artikelen →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((a, i) => (
            <Reveal key={a!.slug} delay={i * 0.06}>
              <Link
                href={`/kennis/${a!.slug}`}
                className="group block h-full rounded-sm border border-ink/10 bg-charcoal p-8 transition-colors hover:border-gold"
              >
                <span className="text-[11px] uppercase tracking-[0.28em] text-gold">{a!.categorie}</span>
                <h3 className="mt-4 font-display text-2xl leading-snug text-cream">{a!.titel}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">{a!.beschrijving}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
