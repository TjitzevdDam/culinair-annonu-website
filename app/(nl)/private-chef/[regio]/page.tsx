import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import JsonLdRaw from "@/components/JsonLdRaw";
import { BreadcrumbsJsonLd } from "@/components/JsonLd";
import { REGIOS, getRegio } from "@/lib/regios";
import { KENNIS } from "@/lib/kennis";
import { getDict, SITE } from "@/lib/dict";

type Props = { params: Promise<{ regio: string }> };

export function generateStaticParams() {
  return REGIOS.map((r) => ({ regio: r.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { regio } = await params;
  const r = getRegio(regio);
  if (!r) return {};
  const title = `Private chef ${r.naam}: kok aan huis of op kantoor`;
  const description = `Private chef in ${r.naam} en omgeving: een chef kookt bij u thuis, op kantoor of op locatie. Menu op maat, dieetwensen per gast. Culinair AnnoNu verzorgt ruim 200 private chef-diners per jaar.`;
  return {
    title,
    description,
    alternates: { canonical: `/private-chef/${r.slug}` },
    openGraph: { title, description, images: ["/images/private-chef.jpg"] },
  };
}

const STAPPEN = [
  { n: "01", titel: "Uw aanvraag", tekst: "U geeft de datum, het aantal gasten, de plek en de gelegenheid door. Binnen 24 uur krijgt u een eerste reactie." },
  { n: "02", titel: "Chef en menu", tekst: "Wij koppelen een chef uit de regio en sturen een menuvoorstel, met de dieetwensen van uw gasten erin verwerkt." },
  { n: "03", titel: "De avond", tekst: "De chef kookt bij u op locatie en serveert elke gang aan tafel." },
  { n: "04", titel: "Na afloop", tekst: "De keuken wordt netjes achtergelaten." },
];

export default async function RegioPage({ params }: Props) {
  const { regio } = await params;
  const r = getRegio(regio);
  if (!r) notFound();
  const dict = getDict("nl");
  const url = `${SITE}/private-chef/${r.slug}`;
  const faq = [
    { vraag: `Waar in ${r.naam} komen jullie?`, antwoord: `Onder meer in ${r.plaatsen.join(", ")}. Staat uw plaats er niet bij? Vraag het gerust, we werken door heel Nederland.` },
    { vraag: "Vanaf hoeveel personen kan het?", antwoord: "Een diner aan huis is er vanaf 6 personen. Voor kleinere of grotere gezelschappen denken we graag mee." },
    { vraag: "Wat kost een private chef?", antwoord: "Dat hangt af van het aantal gangen, de gasten, de ingrediënten en de service. U ontvangt een voorstel met het totaalbedrag, voordat er iets vaststaat." },
  ];
  const andere = REGIOS.filter((x) => x.slug !== r.slug);
  const artikelen = KENNIS.filter((a) => a.categorie === "Private chef").slice(0, 3);

  return (
    <>
      <BreadcrumbsJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Private Chef", url: `${SITE}/private-chef` },
          { name: r.naam, url },
        ]}
      />
      <JsonLdRaw
        id="regio-jsonld"
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: `Private chef ${r.naam}`,
              serviceType: "Private chef aan huis en op locatie",
              provider: { "@id": "https://culinair-annonu.com/#org" },
              areaServed: r.plaatsen.map((p) => ({ "@type": "Place", name: p })),
              url,
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({ "@type": "Question", name: f.vraag, acceptedAnswer: { "@type": "Answer", text: f.antwoord } })),
            },
          ],
        }}
      />
      <PageHero
        eyebrow={`Private chef · ${r.naam}`}
        title={
          <>
            Private chef in <span className="italic gold-gradient-text">{r.naam}</span>
          </>
        }
        intro={r.intro}
        image="/images/private-chef.jpg"
      />

      <section className="bg-charcoal py-20 md:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-6 md:grid-cols-2 md:gap-20 md:px-10">
          {r.lokaal.map((l, i) => (
            <Reveal key={l.kop} delay={i * 0.06}>
              <h2 className="font-display text-3xl leading-tight text-cream md:text-4xl">{l.kop}</h2>
              <p className="mt-5 text-base leading-relaxed text-cream/75 md:text-lg">{l.tekst}</p>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-14 max-w-[1320px] px-6 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Waar we koken</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {r.plaatsen.map((p) => (
              <li key={p} className="rounded-full border border-ink/15 px-4 py-2 text-xs uppercase tracking-[0.16em] text-cream/75">{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-charcoal-light py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-cream md:text-5xl">
            Zo <span className="italic gold-gradient-text">werkt het</span>
          </h2>
          <div className="mt-12 grid gap-px bg-ink/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {STAPPEN.map((s) => (
              <div key={s.n} className="h-full bg-charcoal p-8">
                <div className="font-display text-4xl text-gold/60">{s.n}</div>
                <h3 className="mt-5 font-display text-2xl text-cream">{s.titel}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65 md:text-base">{s.tekst}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-base leading-relaxed text-cream/75">
            Culinair AnnoNu verzorgt ruim 200 private chef-diners per jaar, door heel Nederland. Ook voor bedrijven die hun klanten of medewerkers een diner aan huis geven.{" "}
            <Link href="/private-chef" className="text-gold underline underline-offset-4">Meer over private chef</Link>
          </p>
        </div>
      </section>

      <section className="bg-charcoal py-20 md:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-16 px-6 md:grid-cols-2 md:px-10">
          <div>
            <h2 className="font-display text-4xl leading-tight text-cream">Veelgestelde vragen</h2>
            <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {faq.map((f) => (
                <div key={f.vraag} className="py-6">
                  <dt className="font-display text-xl text-cream">{f.vraag}</dt>
                  <dd className="mt-3 leading-relaxed text-cream/70">{f.antwoord}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-display text-4xl leading-tight text-cream">Meer weten</h2>
            <ul className="mt-8 space-y-4">
              {artikelen.map((a) => (
                <li key={a.slug}>
                  <Link href={`/kennis/${a.slug}`} className="font-display text-xl text-cream hover:text-gold">{a.titel}</Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-[11px] uppercase tracking-[0.32em] text-gold">Andere regio's</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {andere.map((x) => (
                <li key={x.slug}>
                  <Link href={`/private-chef/${x.slug}`} className="text-cream/75 underline decoration-gold/40 underline-offset-4 hover:text-gold">{x.naam}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="aanvraag" className="scroll-mt-28 bg-gradient-to-br from-gold/10 via-charcoal to-charcoal py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <h2 className="font-display text-4xl leading-tight text-cream md:text-5xl">
            Private chef in {r.naam} <span className="italic gold-gradient-text">aanvragen</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-cream/70 md:text-lg">
            Vertel ons de datum, het aantal gasten en de plek. U krijgt binnen 24 uur een eerste reactie.
          </p>
          <div className="mt-10">
            <ContactForm dict={dict} locale="nl" defaultType="private-chef" />
          </div>
        </div>
      </section>
    </>
  );
}
