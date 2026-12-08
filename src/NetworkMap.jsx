import { useEffect, useMemo, useState } from "react";
import line1Stations from "./data/line1Stations";
import "./NetworkMap.css";

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 370;
const MOBILE_WIDTH = 360;
const MOBILE_ROW_HEIGHT = 68;
const MOBILE_TOP = 44;
const MOBILE_AXIS_X = 48;

function wrapStationName(name, maxLength) {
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

export default function NetworkMap({
  lineId = "1",
  lineName,
  lineColor = "#FFCE00",
  stations: stationRecords = line1Stations,
  stationCounts = {},
  onStationSelect,
  selectedStationId: selectedStationIdProp,
  compact = false,
}) {
  const [internalSelectedStationId, setInternalSelectedStationId] = useState(null);
  const isSelectionControlled = selectedStationIdProp !== undefined;
  const selectedStationId = isSelectionControlled ? selectedStationIdProp : internalSelectedStationId;
  const resolvedLineName = lineName || `Ligne ${lineId}`;
  const [isMobileLayout, setIsMobileLayout] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches,
  );
  const selectedStation = stationRecords.find((station) => station.id === selectedStationId) || null;
  const width = isMobileLayout ? MOBILE_WIDTH : DESKTOP_WIDTH;
  const mobileHeight = MOBILE_TOP * 2 + MOBILE_ROW_HEIGHT * stationRecords.length;
  const height = isMobileLayout ? mobileHeight : DESKTOP_HEIGHT;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 760px)");
    const updateLayout = (event) => setIsMobileLayout(event.matches);
    setIsMobileLayout(mediaQuery.matches);
    mediaQuery.addEventListener("change", updateLayout);
    return () => mediaQuery.removeEventListener("change", updateLayout);
  }, []);

  const stations = useMemo(() => stationRecords.map((station, index) => ({
    ...station,
    x: isMobileLayout ? MOBILE_AXIS_X : station.x,
    y: isMobileLayout ? MOBILE_TOP + index * MOBILE_ROW_HEIGHT : station.y,
  })), [isMobileLayout, stationRecords]);
  const routePath = useMemo(
    () => stations.map((station, index) => `${index === 0 ? "M" : "L"} ${station.x} ${station.y}`).join(" "),
    [stations],
  );
  const selectedCount = selectedStation ? Number(stationCounts[selectedStation.id]) || 0 : 0;

  function selectStation(station) {
    const nextStation = station?.id === selectedStationId ? null : station;
    if (!isSelectionControlled) setInternalSelectedStationId(nextStation?.id ?? null);
    onStationSelect?.(nextStation);
  }

  function handleStationKeyDown(event, station) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectStation(station);
    }
  }

  return (
    <section
      className={`network-map-test${isMobileLayout ? " is-mobile-layout" : " is-desktop-layout"}${compact ? " is-compact" : ""}`}
      aria-labelledby={compact ? undefined : "network-map-test-title"}
      aria-label={compact ? `${resolvedLineName} : carte interactive des stations` : undefined}
      style={{
        "--network-line-color": lineColor,
        "--network-line-shadow": lineId === "1" ? "rgba(255, 206, 0, .11)" : lineId === "3" ? "rgba(159, 152, 37, .2)" : "rgba(0, 100, 176, .2)",
      }}
    >
      {!compact && <div className="network-map-test-header">
        <div>
          <div className="network-map-eyebrow">Carte opérationnelle · {resolvedLineName}</div>
          <h2 id="network-map-test-title" className="disp network-map-title">De {stationRecords[0]?.name} à {stationRecords[stationRecords.length - 1]?.name}</h2>
          <p className="network-map-description">Sélectionnez une station pour filtrer le fil. Les compteurs suivent ses filtres.</p>
        </div>
        <div className="network-map-legend" aria-label="Légende du schéma">
          <span><i className="network-map-legend-line" aria-hidden="true" /> {resolvedLineName}</span>
          <span><i className="network-map-legend-count" aria-hidden="true" /> Signalement(s)</span>
        </div>
      </div>}

      <div
        className="network-map-scroll"
        role="region"
        aria-label={`Schéma ${isMobileLayout ? "vertical" : "horizontal"} interactif de ${resolvedLineName}; défilement ${isMobileLayout ? "vertical" : "horizontal"} disponible`}
        tabIndex={0}
      >
        <svg
          className="network-map-svg"
          viewBox={`0 0 ${width} ${height}`}
          role="group"
          aria-label={`Stations de ${resolvedLineName} de ${stationRecords[0]?.name} à ${stationRecords[stationRecords.length - 1]?.name}`}
        >
          {isMobileLayout ? (
            <>
              <text className="network-map-endpoint" x={MOBILE_AXIS_X} y="20" textAnchor="middle">DÉPART</text>
              <text className="network-map-endpoint" x={MOBILE_AXIS_X} y={mobileHeight - 8} textAnchor="middle">TERMINUS</text>
            </>
          ) : (
            <>
              <text className="network-map-endpoint" x="24" y="28">OUEST</text>
              <text className="network-map-endpoint" x={DESKTOP_WIDTH - 24} y="28" textAnchor="end">EST</text>
            </>
          )}
          <path className="network-map-route-shadow" d={routePath} />
          <path className="network-map-route" d={routePath} />

          {stations.map((station, index) => {
            const count = Number(stationCounts[station.id]) || 0;
            const selected = station.id === selectedStationId;
            const labelAbove = index % 2 === 0;
            const labelLines = wrapStationName(station.name, isMobileLayout ? 32 : 14);
            const labelX = isMobileLayout ? station.x + 42 : station.x;
            const labelY = isMobileLayout
              ? station.y + 4 - ((labelLines.length - 1) * 6)
              : labelAbove
                ? Math.max(48, station.y - 72)
                : Math.min(DESKTOP_HEIGHT - 30 - (labelLines.length - 1) * 13, station.y + 79);
            const connectorEnd = isMobileLayout
              ? { x: station.x + 29, y: station.y }
              : { x: station.x, y: labelAbove ? labelY + labelLines.length * 13 + 3 : labelY - 15 };

            return (
              <g
                key={station.id}
                className={`network-map-stop${selected ? " is-selected" : ""}${count > 0 ? " has-reports" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                aria-label={`${station.name}, station ${station.order} sur ${stationRecords.length}, ${count} signalement${count === 1 ? "" : "s"}${selected ? ", sélectionnée. Activer pour retirer le filtre" : ". Activer pour filtrer le fil"}`}
                onClick={() => selectStation(station)}
                onKeyDown={(event) => handleStationKeyDown(event, station)}
              >
                <title>{`${station.name} · ${count} signalement${count === 1 ? "" : "s"}`}</title>
                {isMobileLayout && (
                  <rect
                    className="network-map-stop-row-hit"
                    x="20"
                    y={station.y - 34}
                    width={MOBILE_WIDTH - 40}
                    height="68"
                  />
                )}
                <line
                  className={`network-map-label-leader${isMobileLayout ? " is-horizontal" : ""}`}
                  x1={isMobileLayout ? station.x + 16 : station.x}
                  y1={isMobileLayout ? station.y : station.y + (labelAbove ? -16 : 16)}
                  x2={connectorEnd.x}
                  y2={connectorEnd.y}
                />
                <text
                  className="network-map-station-label"
                  x={labelX}
                  y={labelY}
                  textAnchor={isMobileLayout ? "start" : "middle"}
                >
                  {labelLines.map((line, lineIndex) => (
                    <tspan key={`${station.id}-${lineIndex}`} x={labelX} dy={lineIndex === 0 ? 0 : isMobileLayout ? 13 : 13}>{line}</tspan>
                  ))}
                </text>
                <circle className="network-map-stop-hit" cx={station.x} cy={station.y} r={isMobileLayout ? 34 : 22} />
                <circle className="network-map-stop-marker" cx={station.x} cy={station.y} r={isMobileLayout ? 13 : 15} />
                <text
                  className="network-map-stop-count"
                  x={station.x}
                  y={station.y + 3.5}
                  textAnchor="middle"
                  onClick={isMobileLayout ? (event) => { event.stopPropagation(); selectStation(station); } : undefined}
                >
                  {count}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {!compact && <div className="network-map-selection" aria-live="polite">
        <span className="network-map-selection-dot" aria-hidden="true" />
        {selectedStation ? (
          <>
            <span><strong>{selectedStation.name}</strong> · {selectedCount} signalement{selectedCount === 1 ? "" : "s"}</span>
            <span className="network-map-station-order">Station {selectedStation.order} / {stationRecords.length}</span>
            <button type="button" className="network-map-clear-selection" onClick={() => selectStation(selectedStation)}>
              Afficher tout le fil
            </button>
          </>
        ) : (
          <span>Tout le fil est affiché · {stationRecords.length} stations</span>
        )}
      </div>}
    </section>
  );
}
