const line6StationRecords = [
  ["charles-de-gaulle-etoile", "Charles de Gaulle–Étoile", ["Charles de Gaulle - Étoile", "Charles de Gaulle Étoile"]],
  ["kleber", "Kléber"],
  ["boissiere", "Boissière"],
  ["trocadero", "Trocadéro"],
  ["passy", "Passy"],
  ["bir-hakeim", "Bir-Hakeim"],
  ["dupleix", "Dupleix"],
  ["la-motte-picquet-grenelle", "La Motte-Picquet–Grenelle", ["La Motte-Picquet - Grenelle", "La Motte-Picquet Grenelle"]],
  ["cambronne", "Cambronne"],
  ["sevres-lecourbe", "Sèvres–Lecourbe", ["Sèvres-Lecourbe"]],
  ["pasteur", "Pasteur"],
  ["montparnasse-bienvenue", "Montparnasse–Bienvenüe", ["Montparnasse Bienvenue", "Montparnasse-Bienvenüe"]],
  ["edgar-quinet", "Edgar Quinet"],
  ["raspail", "Raspail"],
  ["denfert-rochereau", "Denfert-Rochereau"],
  ["saint-jacques", "Saint-Jacques"],
  ["glaciere", "Glacière"],
  ["corvisart", "Corvisart"],
  ["place-d-italie", "Place d'Italie"],
  ["nationale", "Nationale"],
  ["chevaleret", "Chevaleret"],
  ["quai-de-la-gare", "Quai de la Gare"],
  ["bercy", "Bercy"],
  ["dugommier", "Dugommier"],
  ["daumesnil", "Daumesnil"],
  ["bel-air", "Bel-Air"],
  ["picpus", "Picpus"],
  ["nation", "Nation"],
];

export const line6Stations = line6StationRecords.map(([id, name, aliases = []], index) => {
  const progress = index / (line6StationRecords.length - 1);
  return {
    id,
    name,
    aliases,
    order: index + 1,
    x: Math.round(40 + progress * 1200),
    y: Math.round(175 - Math.sin(progress * Math.PI * 2) * 90),
  };
});

export default line6Stations;
