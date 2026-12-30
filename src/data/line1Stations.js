const line1Coordinates = [
  [65, 196], [113, 190], [161, 181], [209, 171], [257, 162],
  [305, 154], [353, 148], [401, 145], [449, 145], [497, 149],
  [545, 156], [593, 165], [641, 175], [689, 185], [737, 195],
  [785, 205], [833, 214], [881, 222], [929, 228], [977, 232],
  [1025, 233], [1073, 230], [1121, 224], [1169, 215], [1217, 205],
];

const line1StationRecords = [
  ["la-defense", "La Défense"],
  ["esplanade-de-la-defense", "Esplanade de la Défense"],
  ["pont-de-neuilly", "Pont de Neuilly"],
  ["les-sablons", "Les Sablons"],
  ["porte-maillot", "Porte Maillot"],
  ["argentine", "Argentine"],
  ["charles-de-gaulle-etoile", "Charles de Gaulle–Étoile"],
  ["george-v", "George V"],
  ["franklin-d-roosevelt", "Franklin D. Roosevelt"],
  ["champs-elysees-clemenceau", "Champs-Élysées–Clemenceau"],
  ["concorde", "Concorde"],
  ["tuileries", "Tuileries"],
  ["palais-royal-musee-du-louvre", "Palais Royal–Musée du Louvre"],
  ["louvre-rivoli", "Louvre-Rivoli"],
  ["chatelet", "Châtelet"],
  ["hotel-de-ville", "Hôtel de Ville"],
  ["saint-paul", "Saint-Paul"],
  ["bastille", "Bastille"],
  ["gare-de-lyon", "Gare de Lyon"],
  ["reuilly-diderot", "Reuilly–Diderot"],
  ["nation", "Nation"],
  ["porte-de-vincennes", "Porte de Vincennes"],
  ["saint-mande", "Saint-Mandé"],
  ["berault", "Bérault"],
  ["chateau-de-vincennes", "Château de Vincennes"],
];

export const line1Stations = line1StationRecords.map(([id, name], index) => ({
  id,
  name,
  order: index + 1,
  x: line1Coordinates[index][0],
  y: line1Coordinates[index][1],
}));

export default line1Stations;
