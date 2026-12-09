// Ligne 14, ordre Saint-Denis–Pleyel → Aéroport d'Orly (21 stations).
const records = [
  ["saint-denis-pleyel", "Saint-Denis–Pleyel", ["Saint-Denis - Pleyel", "Saint-Denis Pleyel"]],
  ["mairie-de-saint-ouen", "Mairie de Saint-Ouen", ["Mairie de Saint-Ouen - Région Île-de-France"]],
  ["saint-ouen", "Saint-Ouen"], ["porte-de-clichy", "Porte de Clichy", ["Porte de Clichy - Tribunal de Paris"]],
  ["pont-cardinet", "Pont Cardinet"], ["saint-lazare", "Saint-Lazare"], ["madeleine", "Madeleine"],
  ["pyramides", "Pyramides"], ["chatelet", "Châtelet", ["Châtelet Les Halles", "Châtelet–Les Halles"]],
  ["gare-de-lyon", "Gare de Lyon"], ["bercy", "Bercy"], ["cour-saint-emilion", "Cour Saint-Émilion", ["Cour Saint Emilion"]],
  ["bibliotheque-francois-mitterrand", "Bibliothèque François Mitterrand", ["Bibliothèque F. Mitterrand"]],
  ["olympiades", "Olympiades"], ["maison-blanche", "Maison Blanche"], ["hopital-bicetre", "Hôpital Bicêtre", ["Kremlin-Bicêtre Hôpital", "Le Kremlin-Bicêtre Hôpital"]],
  ["villejuif-gustave-roussy", "Villejuif–Gustave Roussy", ["Villejuif - Gustave Roussy", "Villejuif Institut Gustave Roussy", "Villejuif Gustave Roussy"]],
  ["lhay-les-roses", "L'Haÿ-les-Roses", ["L'Haÿ les Roses", "L'Hay-les-Roses"]],
  ["chevilly-larue", "Chevilly-Larue", ["Chevilly Trois Communes", "Chevilly - Trois Communes"]],
  ["thiais-orly", "Thiais–Orly", ["Thiais - Orly", "Thiais Orly"]], ["aeroport-d-orly", "Aéroport d'Orly"],
];

const line14Stations = records.map(([id, name, aliases = []], index) => {
  const progress = index / (records.length - 1);
  return { id, name, aliases, order: index + 1, x: Math.round(50 + progress * 1550), y: Math.round(205 + Math.sin(progress * Math.PI * 3) * 62), mobileX: 70, mobileY: 44 + index * 68, mobileHitX: 20, mobileHitWidth: 320, mobileLabelMaxLength: 28 };
});

export default line14Stations;
