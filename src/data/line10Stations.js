// L'ordre de référence suit Boulogne-Pont de Saint-Cloud → Gare d'Austerlitz.
// La boucle d'Auteuil est à sens unique ; routeSegments distingue les deux sens.
const line10StationRecords = [
  ["boulogne-pont-de-saint-cloud", "Boulogne Pont de Saint-Cloud", ["Boulogne–Pont de Saint-Cloud", "Boulogne - Pont de Saint-Cloud"], 100, 210, 180, 1540, "tronc"],
  ["boulogne-jean-jaures", "Boulogne Jean Jaurès", ["Boulogne–Jean Jaurès", "Boulogne - Jean Jaurès"], 230, 210, 180, 1472, "tronc"],
  ["michel-ange-molitor", "Michel-Ange–Molitor", ["Michel-Ange - Molitor"], 330, 310, 70, 1200, "boucle-vers-austerlitz"],
  ["chardon-lagache", "Chardon-Lagache", [], 430, 340, 70, 1132, "boucle-vers-austerlitz"],
  ["mirabeau", "Mirabeau", [], 530, 310, 70, 1064, "boucle-vers-austerlitz"],
  ["javel-andre-citroen", "Javel–André Citroën", ["Javel", "Javel - André Citroën"], 650, 210, 180, 996, "tronc"],
  ["charles-michels", "Charles Michels", [], 730, 190, 180, 928, "tronc"],
  ["avenue-emile-zola", "Avenue Émile Zola", [], 810, 170, 180, 860, "tronc"],
  ["la-motte-picquet-grenelle", "La Motte-Picquet–Grenelle", ["La Motte-Picquet - Grenelle"], 890, 150, 180, 792, "tronc"],
  ["segur", "Ségur", [], 970, 135, 180, 724, "tronc"],
  ["duroc", "Duroc", [], 1050, 130, 180, 656, "tronc"],
  ["vaneau", "Vaneau", [], 1130, 140, 180, 588, "tronc"],
  ["sevres-babylone", "Sèvres–Babylone", ["Sèvres - Babylone"], 1210, 160, 180, 520, "tronc"],
  ["mabillon", "Mabillon", [], 1290, 180, 180, 452, "tronc"],
  ["odeon", "Odéon", [], 1370, 200, 180, 384, "tronc"],
  ["cluny-la-sorbonne", "Cluny–La Sorbonne", ["Cluny - La Sorbonne"], 1450, 215, 180, 316, "tronc"],
  ["maubert-mutualite", "Maubert–Mutualité", ["Maubert - Mutualité"], 1530, 225, 180, 248, "tronc"],
  ["cardinal-lemoine", "Cardinal Lemoine", [], 1610, 220, 180, 180, "tronc"],
  ["jussieu", "Jussieu", [], 1690, 205, 180, 112, "tronc"],
  ["gare-d-austerlitz", "Gare d'Austerlitz", [], 1770, 190, 180, 44, "terminus"],
  ["eglise-d-auteuil", "Église d'Auteuil", [], 650, 100, 290, 1268, "boucle-vers-boulogne"],
  ["michel-ange-auteuil", "Michel-Ange–Auteuil", ["Michel-Ange - Auteuil"], 500, 90, 290, 1336, "boucle-vers-boulogne"],
  ["porte-d-auteuil", "Porte d'Auteuil", [], 370, 110, 290, 1404, "boucle-vers-boulogne"],
];

export const line10Stations = line10StationRecords.map(([id, name, aliases, x, y, mobileX, mobileY, branch], index) => ({
  id,
  name,
  aliases,
  branch,
  order: index + 1,
  x,
  y,
  mobileX,
  mobileY,
  ...(mobileX === 180 ? { mobileHitX: 20, mobileHitWidth: 320, mobileLabelMaxLength: 16 } : {}),
  ...(mobileX === 70 ? { mobileHitX: 10, mobileHitWidth: 160, mobileLabelMaxLength: 23 } : {}),
  ...(mobileX === 290 ? { mobileHitX: 190, mobileHitWidth: 160, mobileLabelSide: "left", mobileLabelMaxLength: 23 } : {}),
}));

export const line10RouteSegments = [
  ["boulogne-pont-de-saint-cloud", "boulogne-jean-jaures", "michel-ange-molitor", "chardon-lagache", "mirabeau", "javel-andre-citroen", "charles-michels", "avenue-emile-zola", "la-motte-picquet-grenelle", "segur", "duroc", "vaneau", "sevres-babylone", "mabillon", "odeon", "cluny-la-sorbonne", "maubert-mutualite", "cardinal-lemoine", "jussieu", "gare-d-austerlitz"],
  ["gare-d-austerlitz", "jussieu", "cardinal-lemoine", "maubert-mutualite", "cluny-la-sorbonne", "odeon", "mabillon", "sevres-babylone", "vaneau", "duroc", "segur", "la-motte-picquet-grenelle", "avenue-emile-zola", "charles-michels", "javel-andre-citroen", "eglise-d-auteuil", "michel-ange-auteuil", "porte-d-auteuil", "boulogne-jean-jaures", "boulogne-pont-de-saint-cloud"],
];

// Layout mobile dédié : tronc partagé en haut, puis les deux parcours Auteuil
// empilés sur des bandes distinctes avant de rejoindre les stations de Boulogne.
export const line10MobileRoutePaths = [
  "M 180 1540 L 180 1472 L 20 1450 L 20 1240 L 70 1200 L 70 1132 L 70 1064 L 130 1030 L 180 996 L 180 44",
  "M 180 44 L 180 996 L 230 1030 L 350 1030 L 350 1230 L 290 1268 L 290 1336 L 290 1404 L 350 1440 L 350 1450 L 180 1472 L 180 1540",
];

export const line10MobileRouteLabels = [
  { text: "VERS AUSTERLITZ", x: 12, y: 1018, anchor: "start" },
  { text: "VERS BOULOGNE", x: 180, y: 1235, anchor: "middle" },
];

export default line10Stations;
