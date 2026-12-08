const line9StationRecords = [
  ["pont-de-sevres", "Pont de Sèvres"],
  ["billancourt", "Billancourt"],
  ["marcel-sembat", "Marcel Sembat"],
  ["porte-de-saint-cloud", "Porte de Saint-Cloud"],
  ["exelmans", "Exelmans"],
  ["michel-ange-molitor", "Michel-Ange–Molitor", ["Michel-Ange - Molitor"]],
  ["michel-ange-auteuil", "Michel-Ange–Auteuil", ["Michel-Ange - Auteuil"]],
  ["jasmin", "Jasmin"],
  ["ranelagh", "Ranelagh"],
  ["la-muette", "La Muette"],
  ["rue-de-la-pompe", "Rue de la Pompe"],
  ["trocadero", "Trocadéro"],
  ["iena", "Iéna"],
  ["alma-marceau", "Alma–Marceau", ["Alma - Marceau"]],
  ["franklin-d-roosevelt", "Franklin D. Roosevelt"],
  ["saint-philippe-du-roule", "Saint-Philippe-du-Roule"],
  ["miromesnil", "Miromesnil"],
  ["saint-augustin", "Saint-Augustin"],
  ["havre-caumartin", "Havre–Caumartin", ["Havre Caumartin", "Havre-Caumartin"]],
  ["chaussee-d-antin-la-fayette", "Chaussée d'Antin–La Fayette", ["Chaussée d'Antin - La Fayette"]],
  ["richelieu-drouot", "Richelieu–Drouot", ["Richelieu-Drouot"]],
  ["grands-boulevards", "Grands Boulevards"],
  ["bonne-nouvelle", "Bonne Nouvelle", ["Bonne-Nouvelle"]],
  ["strasbourg-saint-denis", "Strasbourg–Saint-Denis", ["Strasbourg-Saint-Denis"]],
  ["republique", "République"],
  ["oberkampf", "Oberkampf"],
  ["saint-ambroise", "Saint-Ambroise"],
  ["voltaire", "Voltaire"],
  ["charonne", "Charonne"],
  ["rue-des-boulets", "Rue des Boulets"],
  ["nation", "Nation"],
  ["buzenval", "Buzenval"],
  ["maraichers", "Maraîchers"],
  ["porte-de-montreuil", "Porte de Montreuil"],
  ["robespierre", "Robespierre"],
  ["croix-de-chavaux", "Croix de Chavaux"],
  ["mairie-de-montreuil", "Mairie de Montreuil"],
];

export const line9Stations = line9StationRecords.map(([id, name, aliases = []], index) => {
  const progress = index / (line9StationRecords.length - 1);
  return {
    id,
    name,
    aliases,
    order: index + 1,
    x: Math.round(40 + progress * 1200),
    y: Math.round(195 - Math.sin(progress * Math.PI * 2) * 100),
  };
});

export default line9Stations;
