import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import BrandEventsLead from "@/components/BrandEventsLead";
import PrivateChefLead from "@/components/PrivateChefLead";
import KennisStrip from "@/components/KennisStrip";
import CasesStrip from "@/components/CasesStrip";
import ServicesGrid from "@/components/ServicesGrid";
import Cta from "@/components/Cta";
import BookCallout from "@/components/BookCallout";
import { OrganizationJsonLd } from "@/components/JsonLd";
import { getDict } from "@/lib/dict";

export const metadata: Metadata = {
  title: { absolute: "Culinair AnnoNu | Brand Events en Private Chef" },
  description:
    "Private chef aan huis of op kantoor en brand events van 15 tot 2000 gasten. Voor Penfolds, Gault&Millau, DPG Media en Gall & Gall.",
  alternates: {
    canonical: "/",
    languages: { "nl-NL": "/", "en-GB": "/en", "x-default": "/" },
  },
};

export default function HomeNL() {
  const dict = getDict("nl");
  const c = dict.ctaHome;
  return (
    <>
      <OrganizationJsonLd />
      <Hero dict={dict} locale="nl" />
      <Marquee />
      <PrivateChefLead />
      <BrandEventsLead dict={dict} locale="nl" />
      <CasesStrip dict={dict} locale="nl" />
      <ServicesGrid dict={dict} locale="nl" />
      <BookCallout dict={dict} locale="nl" />
      <KennisStrip />
      <Cta
        eyebrow={c.eyebrow}
        title={
          <>
            {c.titleA}{" "}
            <span className="italic gold-gradient-text">{c.titleAccent}</span>
          </>
        }
        body={c.body}
        ctaLabel={c.ctaLabel}
        ctaHref="/contact"
      />
    </>
  );
}
