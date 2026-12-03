// Kennisbank Culinair AnnoNu: artikelen die echte vragen van opdrachtgevers beantwoorden.
// Regel: antwoord bovenaan, één vraag per artikel, onderling linken, maandelijks nalopen.

export type KennisArtikel = {
  slug: string;
  categorie: "Private chef" | "Brand events";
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
    slug: "kerstdiner-thuis-private-chef",
    categorie: "Private chef",
    titel: "Een kerstdiner thuis met een private chef",
    beschrijving:
      "Kerst of oud en nieuw vieren met een eigen chef aan huis: wanneer u boekt, hoe de avond verloopt en waar u op let. Ook voor een zakelijk kerstdiner.",
    datum: "2026-12-03",
    antwoord:
      "Met een private chef zit u met kerst gewoon aan tafel met uw familie of vrienden, terwijl de keuken draait. Boek zo vroeg mogelijk: kerstavond, beide kerstdagen en oudejaarsavond zijn de drukste avonden van het jaar. Geef bij de aanvraag het aantal gasten en de dieetwensen door, dan stellen wij een feestmenu samen en koppelen een chef uit uw regio.",
    secties: [
      {
        kop: "Waarom met kerst",
        alineas: [
          "Wie met kerst kookt, staat meestal de halve dag in de keuken en mist een deel van de avond. Met een eigen chef is iedereen er, ook de gastheer of gastvrouw.",
        ],
      },
      {
        kop: "Op tijd boeken",
        alineas: [
          "De feestdagen raken het eerst vol. Vraag ook aan als u nog niet precies weet met hoeveel gasten u bent: het aantal kan later nog worden aangepast.",
          "De dagen rond de feestdagen en de eerste weken van januari zijn rustiger. Ook dan is een diner thuis een mooie manier om het jaar af te sluiten of te beginnen.",
        ],
      },
      {
        kop: "Een zakelijk kerstdiner",
        alineas: [
          "Een kerstdiner voor het team of voor uw belangrijkste relaties kan bij u op kantoor of op een locatie naar keuze. Ook kunt u klanten of medewerkers een diner bij hen thuis cadeau doen, als bedankje voor het afgelopen jaar.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Wanneer moet ik een private chef voor kerst boeken?",
        antwoord: "Zo vroeg mogelijk. Kerstavond, beide kerstdagen en oudejaarsavond zijn het eerst vol.",
      },
      {
        vraag: "Kan het kerstmenu rekening houden met allergieën en dieetwensen?",
        antwoord: "Ja. Wij vragen de wensen van elke gast vooraf op en verwerken die in het menu.",
      },
    ],
    dienst: { label: "Vraag een private chef aan", href: "/private-chef#aanvraag" },
  },
  {
    slug: "private-chef-hoe-werkt-het",
    categorie: "Private chef",
    titel: "Een private chef boeken: hoe werkt het?",
    beschrijving:
      "Hoe werkt een private chef aan huis of op locatie? Van aanvraag tot schone keuken: wat de chef regelt, wat u regelt en hoe u een avond goed voorbereidt.",
    datum: "2026-12-03",
    antwoord:
      "U geeft de datum, het aantal gasten, de plek en de gelegenheid door. Wij koppelen een chef uit ons netwerk aan uw avond en sturen een menuvoorstel, met de dieetwensen van uw gasten erin verwerkt. Op de avond zelf kookt de chef bij u op locatie, serveert gang voor gang en laat de keuken netjes achter. Culinair AnnoNu verzorgt zo ruim 200 private chef-diners per jaar.",
    secties: [
      {
        kop: "Van aanvraag tot menu",
        alineas: [
          "Het begint met een paar praktische vragen: wanneer, waar, met hoeveel gasten en wat is de gelegenheid. Een verjaardag aan de keukentafel vraagt om een ander menu dan een diner voor een belangrijke klant.",
          "Daarna volgen de dieetwensen en allergieën. Die horen er vanaf het begin bij, zodat iedereen aan tafel hetzelfde gerecht krijgt, of een volwaardig alternatief.",
        ],
      },
      {
        kop: "De juiste chef",
        alineas: [
          "Wij werken met een vast netwerk van professionele chefs door heel Nederland. Elke chef werkt volgens onze afspraken over kwaliteit, tijden en service. Wij kiezen de chef die past bij uw menu, uw gasten en de plek waar u woont of werkt.",
        ],
      },
      {
        kop: "Op de avond zelf",
        alineas: [
          "De chef komt ruim voor de eerste gang binnen, met eigen mise en place en materiaal. Uw keuken wordt een paar uur een restaurantkeuken. Gasten mogen meekijken en vragen stellen. Na het dessert ruimt de chef de keuken op.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Hoeveel private chef-diners verzorgt Culinair AnnoNu?",
        antwoord: "Ruim 200 per jaar, bij mensen thuis, op kantoor en op locatie.",
      },
      {
        vraag: "Waar komen de chefs?",
        antwoord: "Door heel Nederland. Wij koppelen een chef uit de regio aan uw avond.",
      },
      {
        vraag: "Hoe ver van tevoren moet ik boeken?",
        antwoord:
          "Voor weekenden en feestdagen liefst een paar weken vooraf. Doordeweeks lukt het vaak op kortere termijn.",
      },
    ],
    dienst: { label: "Bekijk Private Chef", href: "/private-chef" },
  },
  {
    slug: "private-chef-voor-klanten-en-medewerkers",
    categorie: "Private chef",
    titel: "Een private chef-diner als cadeau voor klanten of medewerkers",
    beschrijving:
      "Steeds meer bedrijven geven hun klanten of medewerkers een diner aan huis met een eigen chef. Zo werkt zo'n programma en zo houdt u het eenvoudig.",
    datum: "2026-12-03",
    antwoord:
      "Een bedrijf biedt klanten of medewerkers een diner aan huis aan, met een eigen chef. Culinair AnnoNu regelt alles per gast: de planning, de chef, het menu, de dieetwensen en de afrekening. Het bedrijf houdt één aanspreekpunt en één factuur. De ontvanger krijgt een avond die hij niet snel vergeet, in zijn eigen huis.",
    secties: [
      {
        kop: "Waarom een diner aan huis werkt",
        alineas: [
          "Een cadeau of uitnodiging voor een evenement is snel vergeten. Een chef die bij iemand thuis kookt voor zijn familie of vrienden, blijft hangen. De ontvanger kiest zelf het moment en het gezelschap, en uw bedrijf is de gastheer zonder zelf aan tafel te zitten.",
        ],
      },
      {
        kop: "Hoe een programma loopt",
        alineas: [
          "U spreekt met ons af voor wie het diner is, hoeveel diners er zijn en in welke periode. Wij nemen contact op met de ontvangers, plannen de avond, vragen de dieetwensen op en koppelen een chef uit de regio. Na elk diner rapporteren wij wat er is gebeurd. Zo heeft u overzicht, zonder dat uw team iets hoeft te regelen.",
        ],
      },
      {
        kop: "Uw bedrijf aan tafel",
        alineas: [
          "Een menukaart met uw naam, een persoonlijke kaart van de afzender of een gerecht dat bij uw bedrijf past: kleine dingen die de avond aan u verbinden.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Kunnen jullie diners door heel Nederland verzorgen?",
        antwoord: "Ja. Wij werken met chefs in het hele land en plannen elk diner met een chef uit de regio.",
      },
      {
        vraag: "Wie regelt het contact met de ontvangers?",
        antwoord: "Dat doen wij, als u dat wilt. U houdt één aanspreekpunt en één factuur.",
      },
    ],
    dienst: { label: "Private chef voor bedrijven", href: "/private-chef#zakelijk" },
  },
  {
    slug: "prijs-private-chef",
    categorie: "Private chef",
    titel: "Wat bepaalt de prijs van een private chef?",
    beschrijving:
      "De prijs van een private chef hangt af van gasten, gangen, ingrediënten en service. Zo leest u een voorstel en weet u waar u op let.",
    datum: "2026-12-03",
    antwoord:
      "De prijs van een private chef hangt vooral af van het aantal gangen, het aantal gasten, de ingrediënten en de service eromheen, zoals wijnen en bediening. Bij Culinair AnnoNu krijgt u altijd een voorstel met het totaalbedrag, voordat er iets vaststaat.",
    secties: [
      {
        kop: "De grootste factoren",
        alineas: [
          "Aantal gangen. Een viergangenmenu vraagt een andere voorbereiding dan zes gangen met amuses.",
          "Ingrediënten. Kreeft, kaviaar en dry aged vlees maken een groot verschil in de inkoop. Een seizoensmenu kan net zo indrukwekkend zijn.",
          "Service. Wilt u dat iemand de wijnen kiest en schenkt, of extra bediening bij een grotere groep, dan hoort dat in de prijs.",
          "Reisafstand. De chef komt naar u toe. Wij kiezen een chef uit de regio om dat laag te houden.",
        ],
      },
      {
        kop: "Wat er in een compleet voorstel staat",
        alineas: [
          "Het menu, de inkoop, de chef, eventuele bediening en wijnen, reiskosten en wat er met de dranken gebeurt. Kijk ook of servies en opruimen zijn meegenomen. Zo vergelijkt u voorstellen eerlijk met elkaar.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Zitten dranken bij de prijs?",
        antwoord: "Dat spreken we vooraf af. U kunt de dranken zelf regelen of een wijnarrangement bij het menu nemen.",
      },
      {
        vraag: "Is een private chef duurder dan uit eten gaan?",
        antwoord:
          "Per persoon kan het vergelijkbaar zijn met een goed restaurant. U krijgt er een eigen chef en een avond zonder reistijd of sluitingstijd voor terug.",
      },
    ],
    dienst: { label: "Vraag een voorstel aan", href: "/private-chef#aanvraag" },
  },
  {
    slug: "private-chef-op-kantoor",
    categorie: "Private chef",
    titel: "Een private chef op kantoor: diner voor relaties of team",
    beschrijving:
      "Een diner op kantoor met een eigen chef: voor relaties, een directieoverleg of het team. Wat er kan, wat er nodig is en hoe u het goed aanpakt.",
    datum: "2026-12-03",
    antwoord:
      "Een private chef maakt van een vergaderruimte of bedrijfskantine een restaurant voor één avond. Het werkt goed voor relatiediners, een directieoverleg dat wat langer mag duren of een bedankje aan het team. Een pantry met stroom en water is vaak genoeg, de rest brengt de chef mee.",
    secties: [
      {
        kop: "Wanneer het goed werkt",
        alineas: [
          "Bij een relatiediner wilt u rust aan tafel en ruimte voor een goed gesprek. In een restaurant zit u tussen andere gasten, op kantoor bepaalt u zelf het tempo.",
        ],
      },
      {
        kop: "Wat er nodig is",
        alineas: [
          "We bespreken vooraf hoeveel ruimte er is, hoe de tafel staat en hoe laat het gebouw dicht moet. Ontbreekt er iets in de keuken, dan neemt de chef het mee.",
        ],
      },
      {
        kop: "Groter dan een diner",
        alineas: [
          "Wordt het een lancering, of komen er meer dan zestig gasten, dan pakken we het op als brand event, met concept, productie en regie.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Kan een private chef koken in een kantoor zonder echte keuken?",
        antwoord: "Vaak wel. Met stroom en water komt de chef een heel eind. We kijken de ruimte vooraf na.",
      },
    ],
    dienst: { label: "Bekijk Private Chef", href: "/private-chef" },
  },
  {
    slug: "private-dinner-of-catering",
    categorie: "Private chef",
    titel: "Private dinner of catering: wat past bij uw gelegenheid?",
    beschrijving:
      "Wanneer kiest u voor een private chef en wanneer voor catering? Het verschil in beleving, aantallen en service op een rij.",
    datum: "2026-12-03",
    antwoord:
      "Kies een private dinner als u aan tafel zit en de avond om het eten en het gesprek draait. Kies catering als u veel gasten heeft die rondlopen, en het eten één onderdeel van het programma is. Het verschil zit in de manier van serveren en hoe zichtbaar de chef is.",
    secties: [
      {
        kop: "Een private dinner",
        alineas: [
          "Een chef kookt ter plekke een meergangendiner en serveert elke gang op het moment dat hij klaar is. De chef is zichtbaar en vertelt over het eten. Dat maakt het persoonlijk.",
        ],
      },
      {
        kop: "Catering",
        alineas: [
          "Bij catering staat de logistiek voorop: veel gasten op tijd van eten voorzien, vaak als buffet of walking dinner. Prima voor een feest of receptie waar gasten vooral met elkaar willen praten.",
        ],
      },
      {
        kop: "Ertussenin",
        alineas: [
          "Een walking dinner met een chef die bij een station vertelt wat hij maakt, of een chef's table voor een kleinere groep binnen een groter event. Bij een brand event kiezen we de vorm die past bij het verhaal dat u wilt vertellen.",
        ],
      },
    ],
    faq: [
      {
        vraag: "Vanaf hoeveel gasten is catering logischer?",
        antwoord:
          "Een vaste grens is er niet. Aan tafel met een chef werkt het best voor kleinere gezelschappen. Bij grotere groepen werken we met meerdere chefs en bediening, of met een ander format.",
      },
    ],
    dienst: { label: "Bekijk Private Chef", href: "/private-chef" },
  },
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
