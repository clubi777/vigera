import { useMemo, useState } from "react";
import line1Stations from "./data/line1Stations";
import "./NetworkMap.css";

const SVG_WIDTH = 1280;
const SVG_HEIGHT = 370;

function wrapStationName(name, maxLength = 14) {
  const words = name.split(/(?<=[–-])|\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const separator = line && !/[–-]$/.test(line) ? " " : "";
    if (line && `${line}${separator}${word}`.length > maxLength) {
      lines.push(line);
      line = word;
    } else {
      line = `${line}${separator}${word}`;
    }
  });
  if (line) lines.push(line);
  return lines;
}

export default function NetworkMap({ stationCounts = {}, onStationSelect }) {
  const [selectedStationId, setSelectedStationId] = useState(line1Stations[0].id);
  const selectedStation = line1Stations.find((station) => station.id === selectedStationId) || line1Stations[0];
  const selectedCount = Number(stationCounts[selectedStation.id]) || 0;
  const routePath = useMemo(
    () => line1Stations.map((station, index) => `${index === 0 ? "M" : "L"} ${station.x} ${station.y}`).join(" "),
    [],
  );

  function selectStation(station) {
    setSelectedStationId(station.id);
    onStationSelect?.(station);
  }

  function handleStationKeyDown(event, station) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectStation(station);
    }
  }

  return (
    <section className="network-map-test" aria-labelledby="network-map-test-title">
      <div className="network-map-test-header">
        <div>
          <div className="network-map-eyebrow">Prototype interactif · test</div>
          <h2 id="network-map-test-title" className="disp network-map-title">Carte schématique — Ligne 1</h2>
          <p className="network-map-description">Sélectionnez une station. Cette zone de test ne modifie aucun signalement.</p>
        </div>
        <div className="network-map-legend" aria-label="Légende du schéma">
          <span><i className="network-map-legend-line" aria-hidden="true" /> Tracé de la ligne</span>
          <span><i className="network-map-legend-count" aria-hidden="true" /> Signalement(s)</span>
        </div>
      </div>

      <div className="network-map-scroll" role="region" aria-label="Schéma interactif de la ligne 1; défilement horizontal disponible">
        <svg
          className="network-map-svg"
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          role="group"
          aria-label="Stations de la ligne 1 de La Défense à Château de Vincennes"
        >
          <text className="network-map-endpoint" x="24" y="28">OUEST</text>
          <text className="network-map-endpoint" x={SVG_WIDTH - 24} y="28" textAnchor="end">EST</text>
          <path className="network-map-route-shadow" d={routePath} />
          <path className="network-map-route" d={routePath} />

          {line1Stations.map((station, index) => {
            const count = Number(stationCounts[station.id]) || 0;
            const selected = station.id === selectedStationId;
            const labelAbove = index % 2 === 0;
            const labelLines = wrapStationName(station.name);
            const labelY = labelAbove
              ? Math.max(48, station.y - 72)
              : Math.min(SVG_HEIGHT - 30 - (labelLines.length - 1) * 13, station.y + 79);
            const connectorEndY = labelAbove ? labelY + labelLines.length * 13 + 3 : labelY - 15;

            return (
              <g
                key={station.id}
                className={`network-map-stop${selected ? " is-selected" : ""}${count > 0 ? " has-reports" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                aria-label={`${station.name}, station ${station.order} sur ${line1Stations.length}, ${count} signalement${count === 1 ? "" : "s"} sur les dernières 24 heures`}
                onClick={() => selectStation(station)}
                onKeyDown={(event) => handleStationKeyDown(event, station)}
              >
                <title>{`${station.name} · ${count} signalement${count === 1 ? "" : "s"}`}</title>
                <line
                  className="network-map-label-leader"
                  x1={station.x}
                  y1={station.y + (labelAbove ? -16 : 16)}
                  x2={station.x}
                  y2={connectorEndY}
                />
                <text className="network-map-station-label" x={station.x} y={labelY} textAnchor="middle">
                  {labelLines.map((line, lineIndex) => (
                    <tspan key={`${station.id}-${lineIndex}`} x={station.x} dy={lineIndex === 0 ? 0 : 13}>{line}</tspan>
                  ))}
                </text>
                <circle className="network-map-stop-hit" cx={station.x} cy={station.y} r="22" />
                <circle className="network-map-stop-marker" cx={station.x} cy={station.y} r="15" />
                <text className="network-map-stop-count" x={station.x} y={station.y + 3.5} textAnchor="middle">{count}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="network-map-selection" aria-live="polite">
        <span className="network-map-selection-dot" aria-hidden="true" />
        <span><strong>{selectedStation.name}</strong> · {selectedCount} signalement{selectedCount === 1 ? "" : "s"} sur les dernières 24 h</span>
        <span className="network-map-station-order">Station {selectedStation.order} / {line1Stations.length}</span>
      </div>
    </section>
  );
}
