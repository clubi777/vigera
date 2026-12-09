const line7CommonRecords = [
  ["la-courneuve-8-mai-1945", "La Courneuve–8 Mai 1945", ["La Courneuve – 8 Mai 1945", "La Courneuve 8 Mai 1945"], "nord"],
  ["fort-d-aubervilliers", "Fort d'Aubervilliers", [], "nord"],
  ["aubervilliers-pantin-quatre-chemins", "Aubervilliers–Pantin–Quatre Chemins", ["Aubervilliers – Pantin – Quatre Chemins", "Aubervilliers-Pantin Quatre Chemins"], "nord"],
  ["porte-de-la-villette", "Porte de la Villette", [], "nord"],
  ["corentin-cariou", "Corentin Cariou", [], "tronc"],
  ["crimee", "Crimée", [], "tronc"],
  ["riquet", "Riquet", [], "tronc"],
  ["stalingrad", "Stalingrad", [], "tronc"],
  ["louis-blanc", "Louis Blanc", [], "tronc"],
  ["chateau-landon", "Château-Landon", [], "tronc"],
  ["gare-de-l-est", "Gare de l'Est", [], "tronc"],
  ["poissonniere", "Poissonnière", [], "tronc"],
  ["cadet", "Cadet", [], "tronc"],
  ["le-peletier", "Le Peletier", [], "tronc"],
  ["chaussee-d-antin-la-fayette", "Chaussée d'Antin–La Fayette", ["Chaussée d'Antin - La Fayette"], "tronc"],
  ["opera", "Opéra", [], "tronc"],
  ["pyramides", "Pyramides", [], "tronc"],
  ["palais-royal-musee-du-louvre", "Palais Royal–Musée du Louvre", ["Palais Royal - Musée du Louvre"], "tronc"],
  ["pont-neuf", "Pont Neuf", [], "tronc"],
  ["chatelet", "Châtelet", [], "tronc"],
  ["pont-marie", "Pont Marie", [], "tronc"],
  ["sully-morland", "Sully–Morland", ["Sully - Morland"], "tronc"],
  ["jussieu", "Jussieu", [], "tronc"],
  ["place-monge", "Place Monge", [], "tronc"],
  ["censier-daubenton", "Censier–Daubenton", ["Censier - Daubenton"], "tronc"],
  ["les-gobelins", "Les Gobelins", [], "tronc"],
  ["place-d-italie", "Place d'Italie", [], "tronc"],
  ["tolbiac", "Tolbiac", [], "tronc"],
  ["maison-blanche", "Maison Blanche", [], "jonction"],
];

const line7IvryRecords = [
  ["porte-d-italie", "Porte d'Italie", [], "branche-mairie-ivry"],
  ["porte-de-choisy", "Porte de Choisy", [], "branche-mairie-ivry"],
  ["porte-d-ivry", "Porte d'Ivry", [], "branche-mairie-ivry"],
  ["pierre-et-marie-curie", "Pierre et Marie Curie", [], "branche-mairie-ivry"],
  ["mairie-d-ivry", "Mairie d'Ivry", [], "terminus-mairie-ivry"],
];

const line7VillejuifRecords = [
  ["le-kremlin-bicetre", "Le Kremlin-Bicêtre", [], "branche-villejuif"],
  ["villejuif-leo-lagrange", "Villejuif–Léo Lagrange", ["Villejuif Léo Lagrange", "Villejuif - Léo Lagrange"], "branche-villejuif"],
  ["villejuif-paul-vaillant-couturier", "Villejuif–Paul Vaillant-Couturier", ["Villejuif Paul Vaillant-Couturier", "Villejuif - Paul Vaillant-Couturier"], "branche-villejuif"],
  ["villejuif-louis-aragon", "Villejuif–Louis Aragon", ["Villejuif Louis Aragon", "Villejuif - Louis Aragon"], "terminus-villejuif"],
];

const commonCoordinates = line7CommonRecords.map((_, index) => {
  const progress = index / (line7CommonRecords.length - 1);
  return [Math.round(40 + progress * 1360), Math.round(185 + Math.sin(progress * Math.PI * 2) * 38)];
});

const branchCoordinates = (records, yValues) => records.map((_, index) => [
  1450 + index * 52,
  yValues[index],
]);

const ivryCoordinates = branchCoordinates(line7IvryRecords, [230, 268, 300, 322, 330]);
const villejuifCoordinates = branchCoordinates(line7VillejuifRecords, [140, 108, 82, 66]);
const mobileBranchRow = (startRow, branchIndex) => 44 + (startRow + branchIndex) * 68;

const commonStations = line7CommonRecords.map(([id, name, aliases = [], branch], index) => ({
  id,
  name,
  aliases,
  branch,
  order: index + 1,
  x: commonCoordinates[index][0],
  y: commonCoordinates[index][1],
  mobileX: 70,
  mobileHitX: 20,
  mobileHitWidth: 320,
  mobileLabelMaxLength: 24,
  ...(id === "maison-blanche" ? { mobileLabelOffsetY: -22, mobileNoLeader: true } : {}),
}));

const ivryStations = line7IvryRecords.map(([id, name, aliases = [], branch], index) => ({
  id,
  name,
  aliases,
  branch,
  order: commonStations.length + index + 1,
  x: ivryCoordinates[index][0],
  y: ivryCoordinates[index][1],
  mobileX: 42,
  mobileY: mobileBranchRow(line7CommonRecords.length + 1, index),
  mobileHitX: 10,
  mobileHitWidth: 160,
  mobileLabelMaxLength: 23,
}));

const villejuifStations = line7VillejuifRecords.map(([id, name, aliases = [], branch], index) => ({
  id,
  name,
  aliases,
  branch,
  order: commonStations.length + ivryStations.length + index + 1,
  x: villejuifCoordinates[index][0],
  y: villejuifCoordinates[index][1],
  mobileX: 318,
  mobileY: mobileBranchRow(line7CommonRecords.length + 1 + line7IvryRecords.length + 1, index),
  mobileHitX: 190,
  mobileHitWidth: 160,
  mobileLabelSide: "left",
  mobileLabelMaxLength: 23,
}));

export const line7Stations = [...commonStations, ...ivryStations, ...villejuifStations];
export const line7RouteSegments = [
  [...commonStations, ...ivryStations].map((station) => station.id),
  [...commonStations, ...villejuifStations].map((station) => station.id),
];

const junctionY = 44 + (line7CommonRecords.length - 1) * 68;
const ivryStartY = 44 + (line7CommonRecords.length + 1) * 68;
const villejuifStartY = 44 + (line7CommonRecords.length + 1 + line7IvryRecords.length + 1) * 68;
export const line7MobileRoutePaths = [
  `M 70 44 L 70 ${junctionY}`,
  `M 70 ${junctionY} L 16 ${junctionY} L 16 ${ivryStartY} L 42 ${ivryStartY} L 42 ${mobileBranchRow(line7CommonRecords.length + 1, line7IvryRecords.length - 1)}`,
  `M 70 ${junctionY} L 344 ${junctionY} L 344 ${villejuifStartY} L 318 ${villejuifStartY} L 318 ${mobileBranchRow(line7CommonRecords.length + 1 + line7IvryRecords.length + 1, line7VillejuifRecords.length - 1)}`,
];
export const line7MobileRouteLabels = [
  { text: "BRANCHE IVRY", x: 350, y: 44 + (line7CommonRecords.length) * 68, anchor: "end" },
  { text: "BRANCHE VILLEJUIF", x: 350, y: 44 + (line7CommonRecords.length + line7IvryRecords.length + 1) * 68, anchor: "end" },
];

export default line7Stations;
