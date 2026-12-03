import Link from "next/link";
import Image from "next/image";
import Reveal from "./Reveal";

export default function PrivateChefLead() {
  return (
    <section className="bg-charcoal py-28 md:py-40">
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-6 md:grid-cols-2 md:gap-24 md:px-10">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src="/images/private-chef.jpg"
              alt="Private chef aan tafel bij de gasten"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] uppercase tracking-[0.42em] text-gold">
                Private Chef · van 2 tot 500 gasten
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight text-cream md:text-7xl text-balance">
              Een eigen chef,{" "}
              <span className="italic gold-gradient-text">aan uw eigen tafel.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-cream/70 md:text-lg">
              Thuis, op kantoor of op locatie, door heel Nederland. Chef Tjitze van der Dam kookt een menu op maat in 4, 5 of 6 gangen, vanaf €125 per persoon, inclusief amuses, brood, bediening en opruimen.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="https://www.tjitzevanderdam.com/koken#aanvraag"
                className="inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-gold-light"
              >
                Vraag een private chef aan →
              </Link>
              <Link
                href="https://www.tjitzevanderdam.com/koken"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm uppercase tracking-[0.18em] text-cream transition-colors hover:border-gold"
              >
                Menu en prijzen
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
