const line3Coordinates = [
  [40, 205], [90, 188], [140, 174], [190, 160], [240, 148],
  [290, 140], [340, 135], [390, 133], [440, 135], [490, 142],
  [540, 153], [590, 167], [640, 182], [690, 197], [740, 210],
  [790, 220], [840, 225], [890, 222], [940, 215], [990, 207],
  [1040, 200], [1090, 196], [1140, 198], [1190, 205], [1240, 216],
];

const line3StationRecords = [
  ["pont-de-levallois-becon", "Pont de Levallois–Bécon", [
    "Pont de Levallois-Bécon",
    "Pont de Levallois Bécon",
    "Pont de Levallois – Bécon",
    "Pont de Levallois - Bécon",
  ]],
  ["anatole-france", "Anatole France"],
  ["louise-michel", "Louise Michel"],
  ["porte-de-champerret", "Porte de Champerret"],
  ["pereire", "Pereire"],
  ["wagram", "Wagram"],
  ["malesherbes", "Malesherbes"],
  ["villiers", "Villiers"],
  ["europe", "Europe"],
  ["saint-lazare", "Saint-Lazare"],
  ["havre-caumartin", "Havre–Caumartin"],
  ["opera", "Opéra"],
  ["quatre-septembre", "Quatre-Septembre"],
  ["bourse", "Bourse"],
  ["sentier", "Sentier"],
  ["reaumur-sebastopol", "Réaumur–Sébastopol"],
  ["arts-et-metiers", "Arts et Métiers"],
  ["temple", "Temple"],
  ["republique", "République"],
  ["parmentier", "Parmentier"],
  ["rue-saint-maur", "Rue Saint-Maur"],
  ["pere-lachaise", "Père Lachaise"],
  ["gambetta", "Gambetta"],
  ["porte-de-bagnolet", "Porte de Bagnolet"],
  ["gallieni", "Gallieni"],
];

export const line3Stations = line3StationRecords.map(([id, name, aliases = []], index) => ({
  id,
  name,
  aliases,
  order: index + 1,
  x: line3Coordinates[index][0],
  y: line3Coordinates[index][1],
}));

export default line3Stations;
