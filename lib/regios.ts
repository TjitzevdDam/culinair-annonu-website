// Regiopagina's private chef. Elke regio heeft eigen tekst: geen kopie van elkaar.
export type Regio = {
  slug: string;
  naam: string;
  plaatsen: string[];
  intro: string;
  lokaal: { kop: string; tekst: string }[];
};

export const REGIOS: Regio[] = [
  {
    slug: "amsterdam",
    naam: "Amsterdam",
    plaatsen: ["Amsterdam Centrum", "Zuid", "Oost", "West", "Noord", "IJburg", "Amstelveen", "Ouderkerk aan de Amstel"],
    intro:
      "Een private chef in Amsterdam kookt bij u thuis, op kantoor of op een andere plek in de stad. Van een grachtenpand in het centrum tot een appartement in Zuid of een huis in Amstelveen.",
    lokaal: [
      {
        kop: "Ook in een kleine keuken",
        tekst:
          "Veel Amsterdamse keukens zijn compact. Dat is geen probleem: de chef bereidt een deel van de mise en place vooraf voor en brengt eigen materiaal mee. We stemmen het menu af op wat uw keuken aankan.",
      },
      {
        kop: "Voor bedrijven in de stad",
        tekst:
          "Van de Zuidas tot een kantoor aan de gracht: een diner op kantoor voor relaties of het team, zonder dat iemand naar een restaurant hoeft.",
      },
    ],
  },
  {
    slug: "utrecht",
    naam: "Utrecht",
    plaatsen: ["Utrecht binnenstad", "Wittevrouwen", "Oog in Al", "Leidsche Rijn", "Zeist", "Bilthoven", "De Bilt", "Houten"],
    intro:
      "Een private chef in Utrecht en omgeving kookt bij u thuis of op locatie. Van een bovenhuis in de binnenstad tot een vrijstaand huis in Zeist of Bilthoven.",
    lokaal: [
      {
        kop: "Centraal in het land",
        tekst:
          "Utrecht ligt centraal, en dat merken we in de aanvragen: familie en vrienden komen vaak uit verschillende delen van het land samen. Een diner thuis met een eigen chef maakt het makkelijk om iedereen aan één tafel te krijgen.",
      },
      {
        kop: "Landgoed of buitenhuis",
        tekst:
          "Rond Zeist, De Bilt en de Utrechtse Heuvelrug koken onze chefs ook op buitenlocaties en in vakantiehuizen. Zolang er stroom, water en een werkplek is, kan het.",
      },
    ],
  },
  {
    slug: "rotterdam",
    naam: "Rotterdam",
    plaatsen: ["Rotterdam Centrum", "Kralingen", "Hillegersberg", "Kop van Zuid", "Blijdorp", "Capelle aan den IJssel", "Schiedam"],
    intro:
      "Een private chef in Rotterdam kookt bij u thuis, op kantoor of op locatie. Van een appartement aan de Kop van Zuid tot een huis in Kralingen of Hillegersberg.",
    lokaal: [
      {
        kop: "Een diner met uitzicht",
        tekst:
          "Rotterdam heeft veel woningen en kantoren hoog in de stad. Een diner met een eigen chef in uw eigen ruimte, met de skyline erbij, is een avond die gasten niet snel vergeten.",
      },
      {
        kop: "Zakelijk diner",
        tekst:
          "Voor relaties of het team een diner op kantoor of in een besloten ruimte, met een chef die kookt en serveert. Groter? Dan pakken we het op als brand event.",
      },
    ],
  },
  {
    slug: "den-haag",
    naam: "Den Haag",
    plaatsen: ["Statenkwartier", "Benoordenhout", "Archipelbuurt", "Scheveningen", "Voorburg", "Rijswijk", "Wassenaar"],
    intro:
      "Een private chef in Den Haag en omgeving kookt bij u thuis of op locatie. Van een herenhuis in het Statenkwartier tot een villa in Wassenaar.",
    lokaal: [
      {
        kop: "Voor internationale gasten",
        tekst:
          "In Den Haag hebben veel van onze gasten internationale vrienden of collega's aan tafel. De chef stemt het menu af op verschillende smaken en dieetwensen, en kan het verhaal bij de gerechten ook in het Engels vertellen.",
      },
      {
        kop: "Aan de kust",
        tekst:
          "Van Scheveningen tot Wassenaar: een diner thuis vlak bij zee, met een menu waarin vis en seizoensproducten centraal staan.",
      },
    ],
  },
  {
    slug: "haarlem",
    naam: "Haarlem en Kennemerland",
    plaatsen: ["Haarlem", "Bloemendaal", "Heemstede", "Overveen", "Aerdenhout", "Zandvoort", "Santpoort"],
    intro:
      "Een private chef in Haarlem en Kennemerland kookt bij u thuis of op locatie. Van een huis in de Haarlemse binnenstad tot een villa in Bloemendaal of Aerdenhout.",
    lokaal: [
      {
        kop: "Tussen stad en duin",
        tekst:
          "Haarlem en de dorpen eromheen zijn gemaakt voor een lange avond aan tafel. Een eigen chef maakt dat het hele gezelschap aan tafel blijft, ook de gastheer of gastvrouw.",
      },
      {
        kop: "Zomer aan zee",
        tekst:
          "In de zomer koken onze chefs ook in vakantiewoningen en strandhuizen rond Zandvoort en Bloemendaal.",
      },
    ],
  },
  {
    slug: "het-gooi",
    naam: "Het Gooi",
    plaatsen: ["Hilversum", "Laren", "Blaricum", "Naarden", "Bussum", "Huizen", "Eemnes"],
    intro:
      "Een private chef in Het Gooi kookt bij u thuis of op locatie. Van een villa in Laren of Blaricum tot een huis in Hilversum, Bussum of het vestingstadje Naarden.",
    lokaal: [
      {
        kop: "Ruimte voor een grotere tafel",
        tekst:
          "In Het Gooi koken onze chefs vaak voor grotere gezelschappen, in huizen met ruimte voor een lange tafel. Bij grotere groepen regelen we extra bediening, zodat de avond rustig verloopt.",
      },
      {
        kop: "Binnen en buiten",
        tekst:
          "In de zomer kan het diner ook buiten, in de tuin. We stemmen het menu en de opzet af op de plek.",
      },
    ],
  },
  {
    slug: "zaanstreek",
    naam: "Zaanstreek en Waterland",
    plaatsen: ["Zaandam", "Wormerveer", "Koog aan de Zaan", "Purmerend", "Monnickendam", "Edam", "Volendam"],
    intro:
      "Culinair AnnoNu zit in Zaandam. Een private chef in de Zaanstreek en Waterland is voor ons dus thuiswedstrijd: bij u thuis, op kantoor of op een bijzondere plek in de regio.",
    lokaal: [
      {
        kop: "Dichtbij",
        tekst:
          "Omdat we hier zelf zitten, kunnen we in de Zaanstreek en Waterland vaak ook op korte termijn een chef regelen.",
      },
      {
        kop: "Ook in onze eigen keuken",
        tekst:
          "Liever niet thuis? In De Proefklas, onze kookstudio in Zaandam, organiseren we ook chef's tables en diners tot 25 gasten.",
      },
    ],
  },
];

export function getRegio(slug: string): Regio | undefined {
  return REGIOS.find((r) => r.slug === slug);
}
