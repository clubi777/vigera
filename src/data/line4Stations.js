const line4StationRecords = [
  ["porte-de-clignancourt", "Porte de Clignancourt"],
  ["simplon", "Simplon"],
  ["marcadet-poissonniers", "Marcadet–Poissonniers", ["Marcadet – Poissonniers"]],
  ["chateau-rouge", "Château Rouge"],
  ["barbes-rochechouart", "Barbès–Rochechouart", ["Barbès – Rochechouart"]],
  ["gare-du-nord", "Gare du Nord"],
  ["gare-de-l-est", "Gare de l'Est"],
  ["chateau-d-eau", "Château d'Eau"],
  ["strasbourg-saint-denis", "Strasbourg–Saint-Denis", ["Strasbourg – Saint-Denis"]],
  ["reaumur-sebastopol", "Réaumur–Sébastopol", ["Réaumur – Sébastopol"]],
  ["etienne-marcel", "Étienne Marcel"],
  ["les-halles", "Les Halles"],
  ["chatelet", "Châtelet"],
  ["cite", "Cité"],
  ["saint-michel", "Saint-Michel"],
  ["odeon", "Odéon"],
  ["saint-germain-des-pres", "Saint-Germain-des-Prés"],
  ["saint-sulpice", "Saint-Sulpice"],
  ["saint-placide", "Saint-Placide"],
  ["montparnasse-bienvenue", "Montparnasse–Bienvenüe", ["Montparnasse Bienvenue", "Montparnasse-Bienvenüe"]],
  ["vavin", "Vavin"],
  ["raspail", "Raspail"],
  ["denfert-rochereau", "Denfert-Rochereau"],
  ["mouton-duvernet", "Mouton-Duvernet"],
  ["alesia", "Alésia"],
  ["porte-d-orleans", "Porte d'Orléans", ["Porte d’Orléans"]],
  ["mairie-de-montrouge", "Mairie de Montrouge"],
  ["barbara", "Barbara"],
  ["bagneux-lucie-aubrac", "Bagneux–Lucie Aubrac", ["Bagneux - Lucie Aubrac", "Bagneux – Lucie Aubrac", "Bagneux Lucie Aubrac"]],
];

export const line4Stations = line4StationRecords.map(([id, name, aliases = []], index) => {
  const progress = index / (line4StationRecords.length - 1);
  return {
    id,
    name,
    aliases,
    order: index + 1,
    x: Math.round(40 + progress * 1200),
    y: Math.round(185 - Math.sin(progress * Math.PI * 2) * 70),
  };
});

export default line4Stations;
