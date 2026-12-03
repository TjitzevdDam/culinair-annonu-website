import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Cta from "@/components/Cta";
import JsonLdRaw from "@/components/JsonLdRaw";
import { BreadcrumbsJsonLd } from "@/components/JsonLd";
import { KENNIS, getArtikel } from "@/lib/kennis";
import { SITE } from "@/lib/dict";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return KENNIS.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArtikel(slug);
  if (!a) return {};
  return {
    title: a.titel,
    description: a.beschrijving,
    alternates: { canonical: `/kennis/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.titel,
      description: a.beschrijving,
      images: [(a.categorie === "Private chef" ? "/images/private-chef.jpg" : "/images/gm-galadiner.jpg")],
    },
  };
}

export default async function KennisArtikelPage({ params }: Props) {
  const { slug } = await params;
  const a = getArtikel(slug);
  if (!a) notFound();
  const url = `${SITE}/kennis/${a.slug}`;
  const verwant = KENNIS.filter((x) => x.slug !== a.slug && x.categorie === a.categorie).slice(0, 3);
  const beeld = (a.categorie === "Private chef" ? "/images/private-chef.jpg" : "/images/gm-galadiner.jpg");

  return (
    <>
      <BreadcrumbsJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Kennisbank", url: `${SITE}/kennis` },
          { name: a.titel, url },
        ]}
      />
      <JsonLdRaw
        id="artikel-jsonld"
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: a.titel,
              description: a.beschrijving,
              datePublished: a.datum,
              dateModified: a.datum,
              inLanguage: "nl-NL",
              mainEntityOfPage: url,
              image: `${SITE}${beeld}`,
              author: { "@type": "Person", name: "Tjitze van der Dam", url: `${SITE}/over-ons` },
              publisher: { "@id": `https://culinair-annonu.com/#org` },
            },
            {
              "@type": "FAQPage",
              mainEntity: a.faq.map((f) => ({
                "@type": "Question",
                name: f.vraag,
                acceptedAnswer: { "@type": "Answer", text: f.antwoord },
              })),
            },
          ],
        }}
      />
      <PageHero eyebrow={`Kennisbank · ${a.categorie}`} title={a.titel} image={beeld} />

      <article className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Reveal>
            <div className="border-l-2 border-gold bg-white/[0.03] p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Het korte antwoord</p>
              <p className="mt-4 text-lg leading-relaxed text-cream md:text-xl">{a.antwoord}</p>
            </div>
          </Reveal>

          {a.secties.map((s) => (
            <section key={s.kop} className="mt-14">
              <h2 className="font-display text-3xl leading-tight text-cream md:text-4xl">{s.kop}</h2>
              {s.alineas.map((p, i) => (
                <p key={i} className="mt-5 text-base leading-relaxed text-cream/75 md:text-lg">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <section className="mt-16">
            <h2 className="font-display text-3xl leading-tight text-cream md:text-4xl">Veelgestelde vragen</h2>
            <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {a.faq.map((f) => (
                <div key={f.vraag} className="py-6">
                  <dt className="font-display text-xl text-cream">{f.vraag}</dt>
                  <dd className="mt-3 text-base leading-relaxed text-cream/70">{f.antwoord}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href={a.dienst.href}
              className="inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-gold-light"
            >
              {a.dienst.label} →
            </Link>
            <Link
              href="/kennis"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-sm uppercase tracking-[0.18em] text-cream transition-colors hover:border-gold"
            >
              Alle artikelen
            </Link>
          </div>

          {verwant.length > 0 && (
            <aside className="mt-16">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Lees ook</p>
              <ul className="mt-4 space-y-3">
                {verwant.map((v) => (
                  <li key={v.slug}>
                    <Link href={`/kennis/${v.slug}`} className="text-cream/80 underline decoration-gold/40 underline-offset-4 hover:text-gold-light">
                      {v.titel}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </article>

      <Cta
        title={
          <>
            Zullen we het voor u{" "}
            <span className="italic gold-gradient-text">uitwerken?</span>
          </>
        }
        body="Vertel ons de datum, het aantal gasten en de gelegenheid. U krijgt binnen 24 uur een eerste reactie."
        ctaLabel="Vraag het aan"
        ctaHref={a.categorie === "Private chef" ? "/private-chef#aanvraag" : "/contact#formulier"}
      />
    </>
  );
}
