const line5StationRecords = [
  ["bobigny-pablo-picasso", "Bobigny–Pablo Picasso", ["Bobigny - Pablo Picasso", "Bobigny Pablo Picasso"]],
  ["bobigny-pantin-raymond-queneau", "Bobigny–Pantin–Raymond Queneau", ["Bobigny-Pantin – Raymond Queneau", "Bobigny Pantin Raymond Queneau"]],
  ["eglise-de-pantin", "Église de Pantin"],
  ["hoche", "Hoche"],
  ["porte-de-pantin", "Porte de Pantin"],
  ["ourcq", "Ourcq"],
  ["laumiere", "Laumière"],
  ["jaures", "Jaurès"],
  ["stalingrad", "Stalingrad"],
  ["gare-du-nord", "Gare du Nord"],
  ["gare-de-l-est", "Gare de l'Est"],
  ["jacques-bonsergent", "Jacques Bonsergent"],
  ["republique", "République"],
  ["oberkampf", "Oberkampf"],
  ["richard-lenoir", "Richard-Lenoir"],
  ["breguet-sabin", "Bréguet–Sabin", ["Bréguet-Sabin"]],
  ["bastille", "Bastille"],
  ["quai-de-la-rapee", "Quai de la Rapée"],
  ["gare-d-austerlitz", "Gare d'Austerlitz"],
  ["saint-marcel", "Saint-Marcel"],
  ["campo-formio", "Campo-Formio"],
  ["place-d-italie", "Place d'Italie"],
];

export const line5Stations = line5StationRecords.map(([id, name, aliases = []], index) => {
  const progress = index / (line5StationRecords.length - 1);
  return {
    id,
    name,
    aliases,
    order: index + 1,
    x: Math.round(40 + progress * 1200),
    y: Math.round(205 - Math.sin(progress * Math.PI) * 100),
  };
});

export default line5Stations;
