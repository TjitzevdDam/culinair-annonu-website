import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import JsonLdRaw from "@/components/JsonLdRaw";
import { BreadcrumbsJsonLd } from "@/components/JsonLd";
import { KENNIS } from "@/lib/kennis";
import { REGIOS } from "@/lib/regios";
import { getDict, SITE } from "@/lib/dict";

export const metadata: Metadata = {
  title: "Private chef aan huis, op kantoor of voor uw klanten",
  description:
    "Private chef aan huis of op locatie, door heel Nederland. Culinair AnnoNu verzorgt ruim 200 private chef-diners per jaar, ook als programma voor bedrijven die hun klanten of medewerkers een diner aan huis geven.",
  keywords: [
    "private chef",
    "private chef aan huis",
    "private chef Amsterdam",
    "private chef op kantoor",
    "private dining aan huis",
    "kok aan huis",
    "relatiegeschenk diner aan huis",
    "private chef voor klanten",
  ],
  alternates: { canonical: "/private-chef" },
  openGraph: {
    title: "Private Chef | Culinair AnnoNu",
    description: "Ruim 200 private chef-diners per jaar, aan huis, op kantoor en voor bedrijven.",
    images: ["/images/private-chef.jpg"],
  },
};

const CIJFERS = [
  { waarde: "200+", label: "private chef-diners per jaar" },
  { waarde: "NL", label: "chefs door heel Nederland" },
  { waarde: "1", label: "aanspreekpunt van aanvraag tot afwas" },
];

const GELEGENHEDEN = [
  { titel: "Thuis", tekst: "Een verjaardag, jubileum of een avond met vrienden, zonder dat iemand in de keuken hoeft te staan." },
  { titel: "Op kantoor", tekst: "Een relatiediner of directieoverleg in uw eigen pand, met rust aan tafel en ruimte voor het gesprek." },
  { titel: "Op locatie", tekst: "Een vakantiehuis, een villa of een bijzondere plek. Waar een keuken is, kan de chef koken." },
  { titel: "Voor uw klanten", tekst: "Een diner aan huis als cadeau of beloning, voor klanten of medewerkers. Wij regelen alles per gast." },
];

const STAPPEN = [
  { n: "01", titel: "Uw aanvraag", tekst: "U geeft de datum, het aantal gasten, de plek en de gelegenheid door. Binnen 24 uur krijgt u een eerste reactie." },
  { n: "02", titel: "Chef en menu", tekst: "Wij koppelen een chef uit ons netwerk en sturen een menuvoorstel, met de dieetwensen van uw gasten erin verwerkt." },
  { n: "03", titel: "De avond", tekst: "De chef komt ruim op tijd met eigen materiaal, kookt bij u op locatie en serveert elke gang aan tafel." },
  { n: "04", titel: "Na afloop", tekst: "De keuken wordt netjes achtergelaten. U hoeft alleen nog na te genieten." },
];

const FAQ = [
  { vraag: "Wie is de chef?", antwoord: "Een professionele chef uit het netwerk van Culinair AnnoNu. Wij kiezen de chef die past bij uw menu, uw gasten en uw regio, en elke chef werkt volgens onze afspraken over kwaliteit en service." },
  { vraag: "Vanaf hoeveel personen kan het?", antwoord: "Een diner aan huis is er vanaf 6 personen. Voor kleinere of grotere gezelschappen denken we graag mee." },
  { vraag: "Werken jullie door heel Nederland?", antwoord: "Ja. Wij plannen elk diner met een chef uit de regio." },
  { vraag: "Wat kost een private chef?", antwoord: "Dat hangt af van het aantal gangen, de gasten, de ingrediënten en de service. U ontvangt altijd een voorstel met het totaalbedrag, voordat er iets vaststaat." },
  { vraag: "Kunnen wij diners aanbieden aan onze klanten of medewerkers?", antwoord: "Ja. Wij verzorgen programma's voor bedrijven die hun klanten of medewerkers een diner aan huis geven. Wij regelen de planning, de chef, het menu en de dieetwensen per gast, met één aanspreekpunt en één factuur." },
];

export default function PrivateChefPage() {
  const dict = getDict("nl");
  const artikelen = KENNIS.filter((a) => a.categorie === "Private chef");
  return (
    <>
      <BreadcrumbsJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Private Chef", url: `${SITE}/private-chef` },
        ]}
      />
      <JsonLdRaw
        id="private-chef-jsonld"
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${SITE}/private-chef#service`,
              name: "Private Chef",
              serviceType: "Private chef aan huis, op kantoor en op locatie",
              description:
                "Een private chef kookt een meergangendiner op maat bij u thuis, op kantoor of op locatie. Ook als programma voor bedrijven die klanten of medewerkers een diner aan huis geven.",
              provider: { "@id": "https://culinair-annonu.com/#org" },
              areaServed: { "@type": "Country", name: "Nederland" },
              url: `${SITE}/private-chef`,
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.vraag,
                acceptedAnswer: { "@type": "Answer", text: f.antwoord },
              })),
            },
          ],
        }}
      />

      <PageHero
        eyebrow="Private Chef · door heel Nederland"
        title={
          <>
            Een eigen chef,{" "}
            <span className="italic gold-gradient-text">aan uw eigen tafel.</span>
          </>
        }
        intro="Voor een verjaardag thuis, een avond met vrienden of een diner met uw relaties. Een chef uit ons netwerk kookt bij u, door heel Nederland. Wij stellen het menu samen en regelen de avond van aanvraag tot afwas. Zo verzorgen wij ruim 200 private chef-diners per jaar."
        image="/images/private-chef.jpg"
      />

      <section className="border-y border-ink/10 bg-charcoal">
        <div className="mx-auto grid max-w-[1320px] gap-px bg-ink/[0.08] px-6 sm:grid-cols-3 md:px-10">
          {CIJFERS.map((c) => (
            <div key={c.label} className="bg-charcoal py-10 text-center">
              <div className="font-display text-5xl text-gold md:text-6xl">{c.waarde}</div>
              <div className="mt-3 text-[11px] uppercase tracking-[0.28em] text-cream/60">{c.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-charcoal py-24 md:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <h2 className="text-[11px] uppercase tracking-[0.42em] text-gold">Voor welke gelegenheid</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-px bg-ink/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {GELEGENHEDEN.map((g, i) => (
              <Reveal key={g.titel} delay={i * 0.06}>
                <div className="h-full bg-charcoal p-8">
                  <h3 className="font-display text-2xl text-cream">{g.titel}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-cream/65 md:text-base">{g.tekst}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-24 md:py-32">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <Reveal>
            <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-cream md:text-6xl">
              Zo <span className="italic gold-gradient-text">werkt het</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-ink/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {STAPPEN.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="h-full bg-charcoal-light/80 p-8">
                  <div className="font-display text-4xl text-gold/50">{s.n}</div>
                  <h3 className="mt-5 font-display text-2xl text-cream">{s.titel}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/65 md:text-base">{s.tekst}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="zakelijk" className="scroll-mt-28 bg-charcoal-light/40 py-24 md:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-16 px-6 md:grid-cols-2 md:gap-24 md:px-10">
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-gold" />
                <span className="text-[11px] uppercase tracking-[0.42em] text-gold">Ook voor bedrijven</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-cream md:text-6xl text-balance">
                Een diner aan huis{" "}
                <span className="italic gold-gradient-text">voor uw klanten.</span>
              </h2>
            </Reveal>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-cream/75 md:text-lg">
            <p>
              Bedrijven zetten onze private chefs in om hun klanten of medewerkers te bedanken: een eigen chef die bij hen thuis kookt, voor hun familie of vrienden. Dat onthouden mensen.
            </p>
            <p>
              Wij regelen het hele programma. Wij nemen contact op met de ontvangers, plannen de avonden, vragen de dieetwensen op en koppelen per diner een chef uit de regio. U houdt één aanspreekpunt en één factuur, en krijgt na elk diner een terugkoppeling.
            </p>
            <Link
              href="/kennis/private-chef-voor-klanten-en-medewerkers"
              className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-gold-light transition-all hover:gap-5"
            >
              Zo werkt een programma <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-charcoal pb-24 md:pb-32">
        <div className="mx-auto grid max-w-[1320px] gap-16 px-6 md:grid-cols-2 md:px-10">
          <div>
            <h2 className="font-display text-4xl leading-tight text-cream md:text-5xl">Veelgestelde vragen</h2>
            <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {FAQ.map((f) => (
                <div key={f.vraag} className="py-6">
                  <dt className="font-display text-xl text-cream">{f.vraag}</dt>
                  <dd className="mt-3 text-base leading-relaxed text-cream/70">{f.antwoord}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-display text-4xl leading-tight text-cream md:text-5xl">Private chef in uw regio</h2>
            <ul className="mt-6 mb-14 flex flex-wrap gap-x-5 gap-y-2">
              {REGIOS.map((r) => (
                <li key={r.slug}>
                  <Link href={`/private-chef/${r.slug}`} className="text-cream/80 underline decoration-gold/40 underline-offset-4 hover:text-gold">{r.naam}</Link>
                </li>
              ))}
            </ul>
            <h2 className="font-display text-4xl leading-tight text-cream md:text-5xl">Meer weten</h2>
            <ul className="mt-8 space-y-5">
              {artikelen.map((a) => (
                <li key={a.slug}>
                  <Link href={`/kennis/${a.slug}`} className="group block border-b border-ink/10 pb-5">
                    <span className="font-display text-xl text-cream group-hover:text-gold-light">{a.titel}</span>
                    <span className="mt-2 block text-sm text-cream/60">{a.beschrijving}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="aanvraag" className="scroll-mt-28 relative overflow-hidden bg-gradient-to-br from-gold/10 via-charcoal to-charcoal py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <h2 className="font-display text-4xl leading-tight text-cream md:text-6xl">
            Vraag uw <span className="italic gold-gradient-text">private chef</span> aan
          </h2>
          <p className="mt-6 text-base leading-relaxed text-cream/70 md:text-lg">
            Vertel ons de datum, het aantal gasten en de gelegenheid. U krijgt binnen 24 uur een eerste reactie. Liever bellen? +31 6 19 15 09 28.
          </p>
          <div className="mt-12">
            <ContactForm dict={dict} locale="nl" defaultType="private-chef" />
          </div>
        </div>
      </section>
    </>
  );
}
