// Référentiel du RER A affiché depuis La Défense vers les deux branches est.
// Les gares occidentales au-delà de La Défense sont volontairement hors périmètre de cette carte.
const rerAStationRecords = [
  ["la-defense", "La Défense", ["La Défense Grande Arche", "La Défense – Grande Arche"], "terminus-la-defense", 90, 190, 180, 44],
  ["charles-de-gaulle-etoile", "Charles de Gaulle–Étoile", ["Charles de Gaulle – Étoile", "Charles de Gaulle - Étoile", "Charles de Gaulle Étoile"], "tronc-commun", 200, 160, 180, 112],
  ["auber", "Auber", [], "tronc-commun", 310, 135, 180, 180],
  ["chatelet-les-halles", "Châtelet–Les Halles", ["Châtelet - Les Halles", "Châtelet Les Halles"], "tronc-commun", 420, 125, 180, 248],
  ["gare-de-lyon", "Gare de Lyon", [], "tronc-commun", 530, 135, 180, 316],
  ["nation", "Nation", [], "tronc-commun", 640, 160, 180, 384],
  ["vincennes", "Vincennes", [], "tronc-commun", 750, 190, 180, 452],
  ["fontenay-sous-bois", "Fontenay-sous-Bois", [], "branche-boissy", 860, 285, 70, 520],
  ["nogent-sur-marne", "Nogent-sur-Marne", [], "branche-boissy", 955, 285, 70, 588],
  ["joinville-le-pont", "Joinville-le-Pont", [], "branche-boissy", 1050, 285, 70, 656],
  ["saint-maur-creteil", "Saint-Maur–Créteil", ["Saint-Maur - Créteil"], "branche-boissy", 1145, 285, 70, 724],
  ["le-parc-de-saint-maur", "Le Parc de Saint-Maur", [], "branche-boissy", 1240, 285, 70, 792],
  ["champigny", "Champigny", [], "branche-boissy", 1335, 285, 70, 860],
  ["la-varenne-chennevieres", "La Varenne–Chennevières", ["La Varenne - Chennevières", "La Varenne Chennevières"], "branche-boissy", 1430, 285, 70, 928],
  ["sucy-bonneuil", "Sucy–Bonneuil", ["Sucy - Bonneuil", "Sucy Bonneuil"], "branche-boissy", 1525, 285, 70, 996],
  ["boissy-saint-leger", "Boissy-Saint-Léger", ["Boissy Saint-Léger"], "terminus-boissy", 1620, 285, 70, 1064],
  ["val-de-fontenay", "Val de Fontenay", ["Val-de-Fontenay"], "branche-marne-la-vallee", 860, 95, 290, 1132],
  ["neuilly-plaisance", "Neuilly-Plaisance", [], "branche-marne-la-vallee", 955, 95, 290, 1200],
  ["bry-sur-marne", "Bry-sur-Marne", [], "branche-marne-la-vallee", 1050, 95, 290, 1268],
  ["noisy-le-grand-mont-d-est", "Noisy-le-Grand–Mont d'Est", ["Noisy-le-Grand - Mont d'Est", "Noisy-le-Grand Mont d'Est"], "branche-marne-la-vallee", 1145, 95, 290, 1336],
  ["noisy-champs", "Noisy–Champs", ["Noisy Champs", "Noisy-Champs"], "branche-marne-la-vallee", 1240, 95, 290, 1404],
  ["noisiel", "Noisiel", [], "branche-marne-la-vallee", 1335, 95, 290, 1472],
  ["lognes", "Lognes", [], "branche-marne-la-vallee", 1430, 95, 290, 1540],
  ["torcy", "Torcy", [], "branche-marne-la-vallee", 1525, 95, 290, 1608],
  ["bussy-saint-georges", "Bussy-Saint-Georges", ["Bussy Saint-Georges"], "branche-marne-la-vallee", 1620, 95, 290, 1676],
  ["val-deurope", "Val d'Europe", ["Val d’Europe", "Val d'Europe"], "branche-marne-la-vallee", 1715, 95, 290, 1744],
  ["marne-la-vallee-chessy", "Marne-la-Vallée–Chessy", ["Marne-la-Vallée - Chessy", "Marne-la-Vallée Chessy"], "terminus-marne-la-vallee", 1810, 95, 290, 1812],
];

export const rerAStations = rerAStationRecords.map(([id, name, aliases, branch, x, y, mobileX, mobileY], index) => ({
  id,
  name,
  aliases,
  branch,
  order: index + 1,
  x,
  y,
  mobileX: branch === "tronc-commun" ? 70 : mobileX,
  mobileY: mobileY + (branch.includes("marne-la-vallee") ? 68 : 0),
  mobileHitX: (branch === "tronc-commun" ? 70 : mobileX) === 70 ? 20 : 190,
  mobileHitWidth: (branch === "tronc-commun" ? 70 : mobileX) === 70 ? 320 : 160,
  ...((branch === "tronc-commun" ? 70 : mobileX) === 290 ? { mobileLabelSide: "left", mobileLabelMaxLength: 23 } : {}),
  ...((branch === "tronc-commun" ? 70 : mobileX) === 70 ? { mobileLabelMaxLength: 24 } : {}),
  ...(id === "vincennes" ? { mobileLabelOffsetY: -22, mobileNoLeader: true } : {}),
}));

export const rerARouteSegments = [
  ["la-defense", "charles-de-gaulle-etoile", "auber", "chatelet-les-halles", "gare-de-lyon", "nation", "vincennes"],
  ["vincennes", "fontenay-sous-bois", "nogent-sur-marne", "joinville-le-pont", "saint-maur-creteil", "le-parc-de-saint-maur", "champigny", "la-varenne-chennevieres", "sucy-bonneuil", "boissy-saint-leger"],
  ["vincennes", "val-de-fontenay", "neuilly-plaisance", "bry-sur-marne", "noisy-le-grand-mont-d-est", "noisy-champs", "noisiel", "lognes", "torcy", "bussy-saint-georges", "val-deurope", "marne-la-vallee-chessy"],
];

// Sur mobile, les branches sont empilées en deux bandes distinctes.
// Les liaisons contournent les libellés pour éviter tout croisement visuel.
export const rerAMobileRoutePaths = [
  "M 70 44 L 70 1064",
  "M 70 452 L 344 452 L 344 1200 L 290 1200 L 290 1880",
];

export const rerAMobileRouteLabels = [
  { text: "VERS MARNE-LA-VALLÉE", x: 350, y: 1120, anchor: "end" },
];

export default rerAStations;
