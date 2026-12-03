// Kennisbank Culinair AnnoNu: artikelen die echte vragen van opdrachtgevers beantwoorden.
// Regel: antwoord bovenaan, één vraag per artikel, onderling linken, maandelijks nalopen.

export type KennisArtikel = {
  slug: string;
  categorie: "Brand events";
  titel: string;
  beschrijving: string;
  datum: string; // ISO
  antwoord: string;
  secties: { kop: string; alineas: string[] }[];
  faq: { vraag: string; antwoord: string }[];
  dienst: { label: string; href: string };
};

export const KENNIS: KennisArtikel[] = [
  {
    slug: "brand-event-organiseren",
    categorie: "Brand events",
    titel: "Een brand event organiseren: van idee tot avond",
    beschrijving:
      "Hoe organiseer je een brand event dat gasten bijblijft? De stappen van merkverhaal en concept tot productie en uitvoering.",
    datum: "2026-12-03",
    antwoord:
      "Een goed brand event begint bij de vraag wat uw gasten moeten voelen, onthouden en doorvertellen. Daarna volgen het concept (chef, locatie, decor, programma), de productie (leveranciers, logistiek, personeel) en de uitvoering op de avond zelf. Met één regisseur die het geheel bewaakt, blijft uw merk centraal en blijft uw team vrij.",
    secties: [
      {
        kop: "1. Het verhaal en de gast",
        alineas: [
          "Wie komt er, waarom zouden ze komen, en wat moeten ze na afloop over uw merk zeggen? Daar volgt alles uit: de sfeer, het aantal gasten, het moment van het jaar en de rol van het eten.",
        ],
      },
      {
        kop: "2. Het concept",
        alineas: [
          "Het verhaal wordt vertaald naar een avond: welke chef past bij het merk, welke locatie, welk decor, welke wijnen en wat er tussen de gangen gebeurt. Een sterk concept laat uw merk terugkomen in de gerechten zelf, zonder dat het een reclameavond wordt.",
        ],
      },
      {
        kop: "3. Productie",
        alineas: [
          "Locatie, vergunningen, leveranciers, techniek, personeel, content. Dit is het deel dat de meeste tijd kost en waar het vaak misgaat als er geen draaiboek is. Eén aanspreekpunt voor alle partijen scheelt veel losse eindjes.",
        ],
      },
      {
        kop: "4. De avond en daarna",
        alineas: [
          "Op de avond zelf loopt de regie mee, zodat u bij uw gasten kunt zijn. Na afloop volgen beeld, content en een evaluatie. Wie meerdere events per jaar doet, bouwt zo een programma op waarin elke editie sterker wordt.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Hoe lang van tevoren moet je een brand event plannen?",
        antwoord:
          "Hoe groter het event, hoe eerder. Voor een brand dinner kan het binnen enkele weken, voor een event met honderden gasten is een paar maanden voorbereiding gebruikelijk. Wij komen binnen 5 werkdagen met een conceptvoorstel.",
      },
      {
        vraag: "Wat is het verschil tussen een brand event en een bedrijfsfeest?",
        antwoord:
          "Een brand event draait om het merk en wat gasten daarover onthouden. Een bedrijfsfeest draait om de mensen van het bedrijf zelf.",
      },
    ],
    dienst: { label: "Bekijk Brand Events", href: "/brand-events" },
  },
  {
    slug: "productlancering-diner",
    categorie: "Brand events",
    titel: "Een productlancering met een diner: zo laat u het product spreken",
    beschrijving:
      "Een nieuw product lanceren tijdens een diner: hoe zet u het product centraal zonder dat het een verkooppraatje wordt? Tips voor merken en drankenhuizen.",
    datum: "2026-12-03",
    antwoord:
      "Bij een lanceringsdiner verwerkt de chef het product in het menu, zodat gasten het proeven op het moment dat het het beste tot zijn recht komt. Het verhaal komt van de mensen achter het product, kort en aan tafel. Zo onthouden gasten de smaak en het verhaal, en niet de presentatie.",
    secties: [
      {
        kop: "Het product in het menu",
        alineas: [
          "Een nieuwe wijn wordt gekoppeld aan het gerecht waarbij hij het sterkst is. Een nieuw ingrediënt komt terug in meerdere gangen, telkens op een andere manier. De chef zoekt uit wat het product kan, en bouwt daar het menu omheen.",
        ],
      },
      {
        kop: "Het verhaal aan tafel",
        alineas: [
          "Een wijnmaker die bij de tweede gang vertelt over de oogst, of een productontwikkelaar die laat zien waarom het anders is: dat blijft beter hangen dan een presentatie vooraf. Houd het kort en laat het eten het werk doen.",
        ],
      },
      {
        kop: "De juiste gasten",
        alineas: [
          "Bij een lancering zijn de gasten vaak inkopers, chefs, pers of vaste klanten. Een kleiner gezelschap met de juiste mensen levert vaak meer op dan een grote zaal. Denk ook aan beeld en content, zodat de avond daarna nog doorwerkt.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Hoeveel gasten nodig je uit voor een lanceringsdiner?",
        antwoord:
          "Dat hangt af van het doel. Voor inkopers en pers werkt een brand dinner van 15 tot 60 gasten goed. Voor een breder publiek past een brand experience beter.",
      },
      {
        vraag: "Kan de lancering ook in een testkeuken?",
        antwoord:
          "Ja. In De Proefklas in Zaandam kunnen intieme lanceringen en chef's tables tot 25 gasten.",
      },
    ],
    dienst: { label: "Bekijk Brand Events", href: "/brand-events" },
  },
  {
    slug: "brand-event-formats",
    categorie: "Brand events",
    titel: "Van 15 tot 2000 gasten: welk format past bij uw brand event?",
    beschrijving:
      "Brand dinner, brand experience of grand experience: welk format past bij het aantal gasten en het doel van uw event?",
    datum: "2026-12-03",
    antwoord:
      "Voor 15 tot 60 gasten past een brand dinner: aan tafel, persoonlijk, met ruimte voor gesprek. Voor 60 tot 300 gasten een brand experience: een avond met meerdere momenten en zones. Voor 300 tot 2000 gasten een grand experience: festivalformaat met meerdere chefs onder één regie.",
    secties: [
      {
        kop: "Brand dinner (15 tot 60 gasten)",
        alineas: [
          "Een chef's table of meergangendiner voor een selecte groep. Ideaal voor relatiebeheer, VIP-introducties en lanceringen bij inkopers of pers. Het merk komt aan tafel terug via verhaal, smaak en sfeer.",
        ],
      },
      {
        kop: "Brand experience (60 tot 300 gasten)",
        alineas: [
          "Gasten lopen door een avond met verschillende smaken en momenten, rond één thema. Er is meer beweging, meer interactie en ruimte voor activaties van het merk.",
        ],
      },
      {
        kop: "Grand experience (300 tot 2000 gasten)",
        alineas: [
          "Festivalformaat met meerdere chefs en zones. Een voorbeeld is 100Chefs by Gault&Millau: 100 chefs en 2000 gasten, verdeeld over twee dagen in het Miele Experience Center. Op deze schaal maakt een draaiboek met één eindverantwoordelijke het verschil.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Welk format past bij relatiebeheer?",
        antwoord:
          "Meestal een brand dinner. Aan tafel met een kleinere groep is er de meeste ruimte voor persoonlijk contact.",
      },
      {
        vraag: "Kun je formats combineren?",
        antwoord:
          "Ja. Een chef's table voor een kleine groep binnen een groot event is een sterke manier om uw belangrijkste relaties extra aandacht te geven.",
      },
    ],
    dienst: { label: "Bekijk Brand Events", href: "/brand-events" },
  },
  {
    slug: "chef-koppelen-aan-merk",
    categorie: "Brand events",
    titel: "Een chef aan uw merk koppelen: waar let u op?",
    beschrijving:
      "Een chef als gezicht van een event of campagne: hoe kiest u de juiste chef, en hoe zorgt u dat het past bij uw merk?",
    datum: "2026-12-03",
    antwoord:
      "Kies een chef wiens keuken en verhaal passen bij uw merk. Een bekende naam alleen is niet genoeg. Kijk naar stijl, product, publiek en hoe de chef met gasten omgaat. Spreek vooraf af wat de chef doet: koken, vertellen, content maken of alle drie.",
    secties: [
      {
        kop: "Past de keuken bij het merk?",
        alineas: [
          "Een merk dat draait om ambacht en herkomst past bij een chef die werkt met eigen telers en seizoenen. Een merk dat vernieuwing zoekt, bij een chef die experimenteert. De klik tussen product en keuken is belangrijker dan het aantal volgers.",
        ],
      },
      {
        kop: "Wat doet de chef precies?",
        alineas: [
          "Alleen koken, of ook het verhaal vertellen aan tafel? Meewerken aan content of een campagne? Hoe duidelijker de rol, hoe beter de chef zich kan voorbereiden en hoe minder verrassingen op de avond.",
        ],
      },
      {
        kop: "Toegang tot de juiste chefs",
        alineas: [
          "De top van de Nederlandse gastronomie heeft volle agenda's. Wie al jaren met deze chefs werkt, weet wie er past en wanneer iemand beschikbaar is. Culinair AnnoNu werkt sinds jaar en dag met chefs uit dat netwerk, onder andere via 24H Chefs en 100Chefs by Gault&Millau.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Moet het een bekende chef zijn?",
        antwoord:
          "Niet per se. Een bekende naam trekt aandacht, maar de juiste match met uw merk en gasten bepaalt of de avond blijft hangen.",
      },
    ],
    dienst: { label: "Bekijk Brand Events", href: "/brand-events" },
  },
  {
    slug: "relatiediner-organiseren",
    categorie: "Brand events",
    titel: "Een relatiediner organiseren dat klanten onthouden",
    beschrijving:
      "Een relatiediner voor uw belangrijkste klanten: hoe kiest u de vorm, de gasten en het moment, en hoe laat u uw merk terugkomen aan tafel?",
    datum: "2026-12-03",
    antwoord:
      "Een relatiediner werkt het beste met een kleine groep, een tafel waar iedereen elkaar kan spreken en een menu dat iets vertelt over uw bedrijf. Kies een moment buiten de drukke decemberweken, nodig gasten persoonlijk uit en zorg dat u als gastheer zelf aan tafel zit, terwijl de regie in andere handen ligt.",
    secties: [
      {
        kop: "Wie nodigt u uit?",
        alineas: [
          "Een relatiediner draait om het gesprek. Twaalf tot dertig gasten is vaak een goede omvang: genoeg energie aan tafel, en toch kan iedereen iedereen spreken. Combineer klanten die elkaar iets te vertellen hebben, dan wordt uw diner ook voor hen waardevol.",
        ],
      },
      {
        kop: "Het moment en de plek",
        alineas: [
          "In december zitten agenda's vol en concurreert u met elke andere uitnodiging. Januari, het voorjaar of het begin van het najaar geven meer ruimte. Een bijzondere locatie helpt, maar een eigen chef's table of een besloten ruimte werkt net zo goed.",
        ],
      },
      {
        kop: "Uw merk aan tafel",
        alineas: [
          "Laat uw bedrijf terugkomen in de details: een gerecht met een product van uw klant, een korte toelichting tussen twee gangen, een menukaart die gasten mee naar huis nemen. Houd toespraken kort. Wat gasten onthouden, is hoe ze zich die avond voelden.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Hoeveel gasten nodig je uit voor een relatiediner?",
        antwoord:
          "Vaak tussen de 12 en 30. Met een brand dinner van 15 tot 60 gasten kan het ook groter, met dezelfde aandacht aan tafel.",
      },
      {
        vraag: "Wanneer organiseer je een relatiediner het beste?",
        antwoord:
          "Buiten de drukste weken van december. Januari en het voorjaar geven gasten meer ruimte in de agenda.",
      },
    ],
    dienst: { label: "Bekijk Brand Events", href: "/brand-events" },
  },
];

export function getArtikel(slug: string): KennisArtikel | undefined {
  return KENNIS.find((a) => a.slug === slug);
}
