const line2Coordinates = [
  [40, 190], [90, 170], [140, 150], [190, 130], [240, 110],
  [290, 92], [340, 80], [390, 72], [440, 68], [490, 72],
  [540, 84], [590, 104], [640, 130], [690, 158], [740, 185],
  [790, 212], [840, 238], [890, 260], [940, 275], [990, 278],
  [1040, 270], [1090, 250], [1140, 228], [1190, 210], [1240, 198],
];

const line2StationRecords = [
  ["porte-dauphine", "Porte Dauphine"],
  ["victor-hugo", "Victor Hugo"],
  ["charles-de-gaulle-etoile", "Charles de Gaulle–Étoile"],
  ["ternes", "Ternes"],
  ["courcelles", "Courcelles"],
  ["monceau", "Monceau"],
  ["villiers", "Villiers"],
  ["rome", "Rome"],
  ["place-de-clichy", "Place de Clichy"],
  ["blanche", "Blanche"],
  ["pigalle", "Pigalle"],
  ["anvers", "Anvers"],
  ["barbes-rochechouart", "Barbès-Rochechouart", ["Barbès–Rochechouart"]],
  ["la-chapelle", "La Chapelle"],
  ["stalingrad", "Stalingrad"],
  ["jaures", "Jaurès"],
  ["colonel-fabien", "Colonel Fabien"],
  ["belleville", "Belleville"],
  ["couronnes", "Couronnes"],
  ["menilmontant", "Ménilmontant"],
  ["pere-lachaise", "Père Lachaise"],
  ["philippe-auguste", "Philippe Auguste"],
  ["alexandre-dumas", "Alexandre Dumas"],
  ["avron", "Avron"],
  ["nation", "Nation"],
];

export const line2Stations = line2StationRecords.map(([id, name, aliases = []], index) => ({
  id,
  name,
  aliases,
  order: index + 1,
  x: line2Coordinates[index][0],
  y: line2Coordinates[index][1],
}));

export default line2Stations;
