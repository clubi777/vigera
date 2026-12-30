// Ligne 12, ordre Mairie d'Issy → Mairie d'Aubervilliers (31 stations).
const records = [
  ["mairie-d-issy", "Mairie d'Issy"], ["corentin-celton", "Corentin Celton"],
  ["porte-de-versailles", "Porte de Versailles"], ["convention", "Convention"],
  ["vaugirard", "Vaugirard"], ["volontaires", "Volontaires"], ["pasteur", "Pasteur"],
  ["falguiere", "Falguière"], ["montparnasse-bienvenue", "Montparnasse–Bienvenüe", ["Montparnasse Bienvenüe", "Montparnasse-Bienvenüe"]],
  ["notre-dame-des-champs", "Notre-Dame-des-Champs"], ["rennes", "Rennes"],
  ["sevres-babylone", "Sèvres–Babylone", ["Sèvres-Babylone", "Sèvres Babylone"]],
  ["rue-du-bac", "Rue du Bac"], ["solferino", "Solférino"], ["assemblee-nationale", "Assemblée Nationale"],
  ["concorde", "Concorde"], ["madeleine", "Madeleine"], ["saint-lazare", "Saint-Lazare"],
  ["trinite-d-estienne-d-orves", "Trinité–d'Estienne d'Orves", ["Trinité d'Estienne d'Orves", "Trinité–d’Estienne d’Orves", "Trinité-d'Estienne d'Orves"]],
  ["notre-dame-de-lorette", "Notre-Dame-de-Lorette"], ["saint-georges", "Saint-Georges"],
  ["pigalle", "Pigalle"], ["abbesses", "Abbesses"], ["lamarck-caulaincourt", "Lamarck–Caulaincourt", ["Lamarck-Caulaincourt"]],
  ["jules-joffrin", "Jules Joffrin"], ["marcadet-poissonniers", "Marcadet–Poissonniers", ["Marcadet-Poissonniers"]],
  ["marx-dormoy", "Marx Dormoy"], ["porte-de-la-chapelle", "Porte de la Chapelle"], ["front-populaire", "Front Populaire"],
  ["aime-cesaire", "Aimé Césaire"], ["mairie-d-aubervilliers", "Mairie d'Aubervilliers"],
];

const line12Stations = records.map(([id, name, aliases = []], index) => {
  const progress = index / (records.length - 1);
  return { id, name, aliases, order: index + 1, x: Math.round(44 + progress * 1500), y: Math.round(210 + Math.sin(progress * Math.PI * 3) * 55), mobileX: 70, mobileY: 44 + index * 68, mobileHitX: 20, mobileHitWidth: 320, mobileLabelMaxLength: 28 };
});

export default line12Stations;
