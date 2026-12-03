import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Cta from "@/components/Cta";
import JsonLdRaw from "@/components/JsonLdRaw";
import { BreadcrumbsJsonLd } from "@/components/JsonLd";
import { KENNIS } from "@/lib/kennis";
import { SITE } from "@/lib/dict";

export const metadata: Metadata = {
  title: "Kennisbank: private chef en brand events",
  description:
    "Antwoorden op de vragen die opdrachtgevers ons het vaakst stellen: een private chef boeken, een diner aan huis als cadeau voor klanten, en brand events van 15 tot 2000 gasten.",
  alternates: { canonical: "/kennis" },
  openGraph: {
    title: "Kennisbank | Culinair AnnoNu",
    description: "Private chef en brand events: de antwoorden uit de praktijk.",
    images: ["/images/dinner-tafel.jpg"],
  },
};

const CATEGORIEEN = ["Private chef", "Brand events"] as const;

export default function KennisIndex() {
  return (
    <>
      <BreadcrumbsJsonLd
        items={[
          { name: "Home", url: `${SITE}` },
          { name: "Kennisbank", url: `${SITE}/kennis` },
        ]}
      />
      <JsonLdRaw
        id="kennis-collection"
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Kennisbank Culinair AnnoNu",
          url: `${SITE}/kennis`,
          hasPart: KENNIS.map((a) => ({
            "@type": "Article",
            headline: a.titel,
            url: `${SITE}/kennis/${a.slug}`,
          })),
        }}
      />
      <PageHero
        eyebrow="Kennisbank"
        title={
          <>
            Private chef en brand events,{" "}
            <span className="italic gold-gradient-text">uit de praktijk.</span>
          </>
        }
        intro="De vragen die opdrachtgevers ons het vaakst stellen, beantwoord door de mensen die de avonden maken."
        image="/images/dinner-tafel.jpg"
      />

      <section className="bg-charcoal py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] space-y-20 px-6 md:px-10">
          {CATEGORIEEN.map((cat) => (
            <div key={cat}>
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-gold" />
                  <h2 className="text-[11px] uppercase tracking-[0.42em] text-gold">{cat}</h2>
                </div>
              </Reveal>
              <div className="mt-8 grid gap-px bg-white/[0.08] md:grid-cols-2">
                {KENNIS.filter((a) => a.categorie === cat).map((a, i) => (
                  <Reveal key={a.slug} delay={i * 0.05}>
                    <Link
                      href={`/kennis/${a.slug}`}
                      className="group block h-full bg-charcoal p-8 transition-colors duration-500 hover:bg-charcoal-light/60 md:p-10"
                    >
                      <h3 className="font-display text-2xl leading-snug text-cream md:text-3xl">
                        {a.titel}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-cream/65 md:text-base">
                        {a.beschrijving}
                      </p>
                      <span className="mt-6 inline-block text-xs uppercase tracking-[0.22em] text-gold transition-transform duration-500 group-hover:translate-x-1">
                        Lees verder →
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Cta
        title={
          <>
            Een vraag die hier{" "}
            <span className="italic gold-gradient-text">niet tussen staat?</span>
          </>
        }
        body="Stel hem gerust. U krijgt binnen 24 uur antwoord."
        ctaLabel="Stel uw vraag"
        ctaHref="/contact#formulier"
      />
    </>
  );
}
