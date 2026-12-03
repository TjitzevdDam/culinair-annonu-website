// Beschrijvende alt-teksten voor achtergrondfoto's (helpt Google Afbeeldingen en AI).
const ALT: Record<string, string> = {
  "/images/24h-chefs.jpg": "Chefs aan het werk tijdens een event van Culinair AnnoNu",
  "/images/24h-chefs-table.jpg": "Gedekte tafel bij een chef's table van Culinair AnnoNu",
  "/images/gm-zaal.jpg": "Zaal ingericht voor een brand event van Culinair AnnoNu",
  "/images/gm-zaal-tivoli.jpg": "Galadiner in TivoliVredenburg, geproduceerd door Culinair AnnoNu",
  "/images/gm-galadiner.jpg": "Galadiner voor Gault&Millau, geproduceerd door Culinair AnnoNu",
  "/images/private-chef.jpg": "Private chef van Culinair AnnoNu aan het werk",
  "/images/dinner-tafel.jpg": "Gedekte tafel voor een private dinner",
  "/images/dinner-detail.jpg": "Detail van een gerecht tijdens een private dinner",
  "/images/gerecht-tartaar.jpg": "Tartaar, geserveerd tijdens een diner van Culinair AnnoNu",
  "/images/Gerecht.jpg": "Gerecht van een chef van Culinair AnnoNu",
  "/images/100chefs.jpg": "Chefs tijdens het 100Chefs-event",
};

export function altFor(src: string, fallback = "Culinair AnnoNu: brand events en private chef"): string {
  return ALT[src] ?? fallback;
}
