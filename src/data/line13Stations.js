// Les deux branches nord partagent La Fourche puis le tronc vers Châtillon.
const common = [
  ["la-fourche", "La Fourche"], ["place-de-clichy", "Place de Clichy"], ["liege", "Liège"],
  ["saint-lazare", "Saint-Lazare"], ["miromesnil", "Miromesnil"], ["champs-elysees-clemenceau", "Champs-Élysées–Clemenceau", ["Champs-Élysées Clemenceau", "Champs-Elysées–Clemenceau"]],
  ["invalides", "Invalides"], ["varenne", "Varenne"], ["saint-francois-xavier", "Saint-François-Xavier"],
  ["duroc", "Duroc"], ["montparnasse-bienvenue", "Montparnasse–Bienvenüe", ["Montparnasse Bienvenüe", "Montparnasse-Bienvenüe"]],
  ["gaite", "Gaîté"], ["pernety", "Pernety"], ["plaisance", "Plaisance"], ["porte-de-vanves", "Porte de Vanves"],
  ["malakoff-plateau-de-vanves", "Malakoff–Plateau de Vanves", ["Malakoff Plateau de Vanves", "Malakoff - Plateau de Vanves"]],
  ["malakoff-rue-etienne-dolet", "Malakoff–Rue Étienne Dolet", ["Malakoff Rue Étienne Dolet", "Malakoff - Rue Étienne Dolet"]],
  ["chatillon-montrouge", "Châtillon–Montrouge", ["Châtillon Montrouge", "Chatillon-Montrouge"]],
];
const asnieres = [
  ["brochant", "Brochant"], ["porte-de-clichy", "Porte de Clichy"], ["mairie-de-clichy", "Mairie de Clichy"],
  ["gabriel-peri", "Gabriel Péri"], ["les-agnettes", "Les Agnettes"],
  ["les-courtilles", "Les Courtilles", ["Asnières–Gennevilliers Les Courtilles", "Asnières-Gennevilliers Les Courtilles", "Asnières Gennevilliers Les Courtilles"]],
];
const saintDenis = [
  ["guy-moquet", "Guy Moquet", ["Guy Môquet"]], ["porte-de-saint-ouen", "Porte de Saint-Ouen"], ["garibaldi", "Garibaldi"],
  ["mairie-de-saint-ouen", "Mairie de Saint-Ouen", ["Mairie de Saint-Ouen - Région Île-de-France"]], ["carrefour-pleyel", "Carrefour Pleyel"],
  ["saint-denis-porte-de-paris", "Saint-Denis–Porte de Paris", ["Saint-Denis Porte de Paris", "Saint-Denis Porte de Paris - Stade de France"]],
  ["basilique-de-saint-denis", "Basilique de Saint-Denis", ["Basilique de Saint-Denis - Hôtel de Ville"]], ["saint-denis-universite", "Saint-Denis Université"],
];

const records = [...common, ...asnieres, ...saintDenis];
const mobileY = new Map();
common.forEach((record, index) => mobileY.set(record[0], 44 + index * 68));
asnieres.forEach(([id], index) => mobileY.set(id, 44 + (common.length + 1 + index) * 68));
saintDenis.forEach(([id], index) => mobileY.set(id, 44 + (common.length + 1 + asnieres.length + 1 + index) * 68));

const branchAStartY = 44 + (common.length + 1) * 68;
const branchAEndY = 44 + (common.length + asnieres.length) * 68;
const branchBStartY = 44 + (common.length + asnieres.length + 2) * 68;
const branchBEndY = 44 + (records.length + 1) * 68;

export const line13RouteSegments = [
  [...asnieres.map(([id]) => id).reverse(), ...common.map(([id]) => id)],
  [...saintDenis.map(([id]) => id).reverse(), ...common.map(([id]) => id)],
];
export const line13MobileRoutePaths = [
  `M 70 44 L 70 ${44 + (common.length - 1) * 68}`,
  `M 70 44 L 16 44 L 16 ${branchAStartY} L 70 ${branchAStartY} L 70 ${branchAEndY}`,
  `M 70 44 L 344 44 L 344 ${branchBStartY} L 290 ${branchBStartY} L 290 ${branchBEndY}`,
];
export const line13MobileRouteLabels = [
  { text: "BRANCHE LES COURTILLES", x: 350, y: 44 + common.length * 68, anchor: "end" },
  { text: "BRANCHE SAINT-DENIS", x: 350, y: 44 + (common.length + asnieres.length + 1) * 68, anchor: "end" },
];

const line13Stations = records.map(([id, name, aliases = []], index) => {
  const stationBranch = index < common.length ? "tronc" : index < common.length + asnieres.length ? "asnieres" : "saint-denis";
  const branchIndex = stationBranch === "asnieres" ? index - common.length : index - common.length - asnieres.length;
  const branchCount = stationBranch === "asnieres" ? asnieres.length : saintDenis.length;
  const x = stationBranch === "tronc"
    ? Math.round(390 + index / (common.length - 1) * 1280)
    : Math.round(390 - (branchIndex + 1) / branchCount * 320);
  const y = stationBranch === "tronc" ? Math.round(220 + Math.sin(index / (common.length - 1) * Math.PI * 2) * 95) : stationBranch === "asnieres" ? 110 : 350;
  const mobileX = stationBranch === "saint-denis" ? 290 : 70;
  return {
    id, name, aliases, branch: stationBranch, order: index + 1, x, y,
    mobileX, mobileY: mobileY.get(id),
    ...(stationBranch === "saint-denis"
      ? { mobileHitX: 192, mobileHitWidth: 160, mobileLabelSide: "left", mobileLabelMaxLength: 23 }
      : { mobileHitX: 20, mobileHitWidth: 320, mobileLabelMaxLength: 24 }),
    ...(id === "la-fourche" ? { mobileLabelOffsetY: -22, mobileNoLeader: true } : {}),
  };
});

export default line13Stations;
