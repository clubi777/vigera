import { useEffect, useMemo, useState } from "react";
import line1Stations from "./data/line1Stations";
import "./NetworkMap.css";

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 370;
const MOBILE_WIDTH = 360;
const MOBILE_ROW_HEIGHT = 64;
const MOBILE_TOP = 40;
const MOBILE_HIT_HEIGHT = 60;
const MOBILE_AXIS_X = 48;

function scaleMobileY(value) {
  return MOBILE_TOP + ((value - 44) / 68) * MOBILE_ROW_HEIGHT;
}

function scaleMobileRoutePath(path) {
  return path.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, (_match, x, y) => `${x} ${scaleMobileY(Number(y))}`);
}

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
  routeSegments,
  desktopWidth = DESKTOP_WIDTH,
  desktopHeight = DESKTOP_HEIGHT,
  startLabel = "OUEST",
  endLabel = "EST",
  terminalLabel = "TERMINUS",
  mobileStartLabel,
  mobileAxisX = MOBILE_AXIS_X,
  mobileStationRowCount,
  mobileRoutePaths,
  mobileRouteLabels = [],
  mapTitle,
  mapDescription,
}) {
  const [internalSelectedStationId, setInternalSelectedStationId] = useState(null);
  const isSelectionControlled = selectedStationIdProp !== undefined;
  const selectedStationId = isSelectionControlled ? selectedStationIdProp : internalSelectedStationId;
  const resolvedLineName = lineName || `Ligne ${lineId}`;
  const [isMobileLayout, setIsMobileLayout] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches,
  );
  const selectedStation = stationRecords.find((station) => station.id === selectedStationId) || null;
  const width = isMobileLayout ? MOBILE_WIDTH : desktopWidth;
  const mobileHeight = MOBILE_TOP * 2 + MOBILE_ROW_HEIGHT * (mobileStationRowCount ?? stationRecords.length);
  const height = isMobileLayout ? mobileHeight : desktopHeight;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 760px)");
    const updateLayout = (event) => setIsMobileLayout(event.matches);
    setIsMobileLayout(mediaQuery.matches);
    mediaQuery.addEventListener("change", updateLayout);
    return () => mediaQuery.removeEventListener("change", updateLayout);
  }, []);

  const stations = useMemo(() => stationRecords.map((station, index) => ({
    ...station,
    x: isMobileLayout ? (station.mobileX ?? MOBILE_AXIS_X) : station.x,
    y: isMobileLayout ? (station.mobileY != null ? scaleMobileY(station.mobileY) : MOBILE_TOP + index * MOBILE_ROW_HEIGHT) : station.y,
  })), [isMobileLayout, stationRecords]);
  const routeStationById = useMemo(() => new Map(stations.map((station) => [station.id, station])), [stations]);
  const renderedRouteSegments = useMemo(() => routeSegments?.length ? routeSegments : [stationRecords.map((station) => station.id)], [routeSegments, stationRecords]);
  const routePaths = useMemo(() => {
    if (isMobileLayout && mobileRoutePaths?.length) return mobileRoutePaths.map(scaleMobileRoutePath);
    return renderedRouteSegments.map((segment) => (
      segment.map((stationId, index) => {
        const station = routeStationById.get(stationId);
        return station ? `${index === 0 ? "M" : "L"} ${station.x} ${station.y}` : "";
      }).filter(Boolean).join(" ")
    )).filter(Boolean);
  }, [isMobileLayout, mobileRoutePaths, renderedRouteSegments, routeStationById]);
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
      className={`network-map-test${isMobileLayout ? " is-mobile-layout" : " is-desktop-layout"}${compact ? " is-compact" : ""}${(routeSegments?.length || 0) > 2 ? " is-multibranch-map" : ""}`}
      aria-labelledby={compact ? undefined : "network-map-test-title"}
      aria-label={compact ? `${resolvedLineName} : carte interactive des stations` : undefined}
      style={{
        "--network-line-color": lineColor,
        "--network-line-shadow": lineId === "1" ? "rgba(255, 206, 0, .11)" : lineId === "2" ? "rgba(0, 100, 176, .2)" : lineId === "3" ? "rgba(159, 152, 37, .2)" : `color-mix(in srgb, ${lineColor} 22%, transparent)`,
      }}
    >
      {!compact && <div className="network-map-test-header">
        <div>
          <div className="network-map-eyebrow">Carte opérationnelle · {resolvedLineName}</div>
          <h2 id="network-map-test-title" className="disp network-map-title">{mapTitle || `De ${stationRecords[0]?.name} à ${stationRecords[stationRecords.length - 1]?.name}`}</h2>
          <p className="network-map-description">{mapDescription || "Sélectionnez une station pour filtrer le fil. Les compteurs suivent ses filtres."}</p>
        </div>
        <div className="network-map-legend" aria-label="Légende du schéma">
          <span><i className="network-map-legend-line" aria-hidden="true" /> {resolvedLineName}</span>
          <span><i className="network-map-legend-count" aria-hidden="true" /> Signalement(s)</span>
        </div>
      </div>}

      <div
        className="network-map-scroll"
        role="region"
        aria-label={`Schéma ${isMobileLayout ? "vertical" : "horizontal"} interactif de ${resolvedLineName}; défilement ${isMobileLayout ? "de la page" : "horizontal"} disponible`}
        tabIndex={0}
      >
        <svg
          className="network-map-svg"
          viewBox={`0 0 ${width} ${height}`}
          style={isMobileLayout ? { width: "100%", minWidth: 0 } : desktopWidth !== DESKTOP_WIDTH ? { width: `${desktopWidth}px`, minWidth: `${desktopWidth}px` } : undefined}
          role="group"
          aria-label={`Stations de ${resolvedLineName} de ${stationRecords[0]?.name} à ${stationRecords[stationRecords.length - 1]?.name}`}
        >
          {isMobileLayout ? (
            <>
              <text className="network-map-endpoint" x={mobileAxisX} y="20" textAnchor="middle">{mobileStartLabel || "DÉPART"}</text>
              <text className="network-map-endpoint" x={mobileAxisX} y={mobileHeight - 8} textAnchor="middle">{terminalLabel}</text>
              {mobileRouteLabels.map((label) => (
                <text key={label.text} className="network-map-endpoint" x={label.x} y={scaleMobileY(label.y)} textAnchor={label.anchor || "start"}>{label.text}</text>
              ))}
            </>
          ) : (
            <>
              <text className="network-map-endpoint" x="24" y="28">{startLabel}</text>
              <text className="network-map-endpoint" x={desktopWidth - 24} y="28" textAnchor="end">{endLabel}</text>
            </>
          )}
          {routePaths.map((routePath, index) => (
            <g key={`route-${index}`} aria-hidden="true">
              <path className="network-map-route-shadow" d={routePath} />
              <path className="network-map-route" d={routePath} />
            </g>
          ))}

          {stations.map((station, index) => {
            const count = Number(stationCounts[station.id]) || 0;
            const selected = station.id === selectedStationId;
            const labelAbove = index % 2 === 0;
            const labelLines = wrapStationName(station.name, isMobileLayout ? (station.mobileLabelMaxLength || 32) : 14);
            const mobileLabelLeft = station.mobileLabelSide === "left";
            const labelX = isMobileLayout ? station.x + (mobileLabelLeft ? -42 : 42) : station.x;
            const labelY = isMobileLayout
              ? station.y + (station.mobileLabelOffsetY ?? 4) - ((labelLines.length - 1) * 9)
              : labelAbove
                ? Math.max(48, station.y - 72)
                : Math.min(desktopHeight - 30 - (labelLines.length - 1) * 13, station.y + 79);
            const connectorEnd = isMobileLayout
              ? { x: station.x + (mobileLabelLeft ? -29 : 29), y: station.y }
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
                    x={station.mobileHitX ?? 20}
                    y={station.y - MOBILE_HIT_HEIGHT / 2}
                    width={station.mobileHitWidth ?? MOBILE_WIDTH - 40}
                    height={MOBILE_HIT_HEIGHT}
                  />
                )}
                {(!isMobileLayout || !station.mobileNoLeader) && <line
                  className={`network-map-label-leader${isMobileLayout ? " is-horizontal" : ""}`}
                  x1={isMobileLayout ? station.x + (mobileLabelLeft ? -16 : 16) : station.x}
                  y1={isMobileLayout ? station.y : station.y + (labelAbove ? -16 : 16)}
                  x2={connectorEnd.x}
                  y2={connectorEnd.y}
                />}
                <text
                  className="network-map-station-label"
                  x={labelX}
                  y={labelY}
                  textAnchor={isMobileLayout ? (mobileLabelLeft ? "end" : "start") : "middle"}
                >
                  {labelLines.map((line, lineIndex) => (
                    <tspan key={`${station.id}-${lineIndex}`} x={labelX} dy={lineIndex === 0 ? 0 : isMobileLayout ? 18 : 13}>{line}</tspan>
                  ))}
                </text>
                <circle className="network-map-stop-hit" cx={station.x} cy={station.y} r={isMobileLayout ? 28 : 22} />
                <circle className="network-map-stop-marker" cx={station.x} cy={station.y} r={isMobileLayout ? 10 : 15} />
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
