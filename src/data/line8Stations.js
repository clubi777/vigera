const line8StationRecords = [
  ["balard", "Balard"],
  ["lourmel", "Lourmel"],
  ["boucicaut", "Boucicaut"],
  ["felix-faure", "Félix Faure"],
  ["commerce", "Commerce"],
  ["la-motte-picquet-grenelle", "La Motte-Picquet–Grenelle", ["La Motte-Picquet - Grenelle"]],
  ["ecole-militaire", "École Militaire"],
  ["la-tour-maubourg", "La Tour-Maubourg"],
  ["invalides", "Invalides"],
  ["concorde", "Concorde"],
  ["madeleine", "Madeleine"],
  ["opera", "Opéra"],
  ["richelieu-drouot", "Richelieu–Drouot", ["Richelieu-Drouot"]],
  ["grands-boulevards", "Grands Boulevards"],
  ["bonne-nouvelle", "Bonne Nouvelle", ["Bonne-Nouvelle"]],
  ["strasbourg-saint-denis", "Strasbourg–Saint-Denis", ["Strasbourg-Saint-Denis"]],
  ["republique", "République"],
  ["filles-du-calvaire", "Filles du Calvaire"],
  ["saint-sebastien-froissart", "Saint-Sébastien–Froissart", ["Saint-Sébastien-Froissart"]],
  ["chemin-vert", "Chemin Vert"],
  ["bastille", "Bastille"],
  ["ledru-rollin", "Ledru-Rollin"],
  ["faidherbe-chaligny", "Faidherbe–Chaligny", ["Faidherbe-Chaligny"]],
  ["reuilly-diderot", "Reuilly–Diderot", ["Reuilly-Diderot"]],
  ["montgallet", "Montgallet"],
  ["daumesnil", "Daumesnil"],
  ["michel-bizot", "Michel Bizot"],
  ["porte-doree", "Porte Dorée"],
  ["porte-de-charenton", "Porte de Charenton"],
  ["liberte", "Liberté"],
  ["charenton-ecoles", "Charenton–Écoles", ["Charenton - Écoles"]],
  ["ecole-veterinaire-de-maisons-alfort", "École Vétérinaire de Maisons-Alfort", ["École Vétérinaire de Maisons Alfort"]],
  ["maisons-alfort-stade", "Maisons-Alfort–Stade", ["Maisons-Alfort - Stade"]],
  ["maisons-alfort-les-juilliottes", "Maisons-Alfort–Les Juilliottes", ["Maisons-Alfort - Les Juilliottes"]],
  ["creteil-lechat", "Créteil–L'Échat", ["Créteil - L'Échat", "Créteil–L’Échat"]],
  ["creteil-universite", "Créteil–Université", ["Créteil - Université"]],
  ["creteil-prefecture", "Créteil–Préfecture", ["Créteil - Préfecture"]],
  ["pointe-du-lac", "Pointe du Lac"],
];

export const line8Stations = line8StationRecords.map(([id, name, aliases = []], index) => {
  const progress = index / (line8StationRecords.length - 1);
  return {
    id,
    name,
    aliases,
    order: index + 1,
    x: Math.round(40 + progress * 1200),
    y: Math.round(190 - Math.sin(progress * Math.PI * 2) * 95),
  };
});

export default line8Stations;
