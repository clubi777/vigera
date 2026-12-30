const line11StationRecords = [
  ["chatelet", "Châtelet"],
  ["hotel-de-ville", "Hôtel de Ville"],
  ["rambuteau", "Rambuteau"],
  ["arts-et-metiers", "Arts et Métiers"],
  ["republique", "République"],
  ["goncourt", "Goncourt"],
  ["belleville", "Belleville"],
  ["pyrenees", "Pyrénées"],
  ["jourdain", "Jourdain"],
  ["place-des-fetes", "Place des Fêtes"],
  ["telegraphe", "Télégraphe"],
  ["porte-des-lilas", "Porte des Lilas"],
  ["mairie-des-lilas", "Mairie des Lilas"],
  ["serge-gainsbourg", "Serge Gainsbourg"],
  ["romainville-carnot", "Romainville–Carnot", ["Romainville - Carnot", "Romainville Carnot"]],
  ["montreuil-hopital", "Montreuil–Hôpital", ["Montreuil - Hôpital", "Montreuil Hôpital"]],
  ["la-dhuys", "La Dhuys"],
  ["coteaux-beauclair", "Coteaux Beauclair"],
  ["rosny-bois-perrier", "Rosny–Bois-Perrier", ["Rosny - Bois-Perrier", "Rosny Bois-Perrier", "Rosny-Bois-Perrier"]],
];

export const line11Stations = line11StationRecords.map(([id, name, aliases = []], index) => {
  const progress = index / (line11StationRecords.length - 1);
  return {
    id,
    name,
    aliases,
    order: index + 1,
    x: Math.round(40 + progress * 1200),
    y: Math.round(185 - Math.sin(progress * Math.PI * 2) * 75),
  };
});

export default line11Stations;
