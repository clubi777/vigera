import { useEffect, useMemo, useRef, useState } from "react";
import { Activity, CalendarDays, ChevronDown, Clock3, Search, X } from "lucide-react";
import NetworkMap from "./NetworkMap";
import "./NetworkHome.css";

const PAGE_SIZE = 50;
const DAY_MS = 24 * 60 * 60 * 1000;

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[‐‑‒–—−-]+/g, " ")
    .replace(/[’‘']/g, " ")
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("fr-FR");
}

function stationMatches(station, reportStation) {
  return station.name === reportStation || station.aliases?.includes(reportStation);
}

function dateStart(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 0, 0, 0, 0).getTime();
}

function dateEndExclusive(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day + 1, 0, 0, 0, 0).getTime();
}

function matchesPeriod(report, filters, now) {
  const createdAt = new Date(report.created_at).getTime();
  if (!Number.isFinite(createdAt)) return false;
  if (filters.period === "24h") return createdAt >= now - DAY_MS;
  if (filters.period === "7d") return createdAt >= now - 7 * DAY_MS;
  if (filters.period === "30d") return createdAt >= now - 30 * DAY_MS;
  if (filters.period === "custom") {
    const start = dateStart(filters.startDate);
    const end = dateEndExclusive(filters.endDate);
    if (start !== null && createdAt < start) return false;
    if (end !== null && createdAt >= end) return false;
  }
  return true;
}

function formatDateTime(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "Date inconnue";
  return date.toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
}

export default function NetworkHome({
  reports = [],
  lines = [],
  mapLines = [],
  types = {},
  statuses = {},
  onOpenLineView,
  renderReportControls,
}) {
  const [filters, setFilters] = useState({ query: "", line: "all", type: "all", status: "all", period: "24h", startDate: "", endDate: "" });
  const [mapLineId, setMapLineId] = useState("1");
  const [selectedStation, setSelectedStation] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [detailsReportId, setDetailsReportId] = useState(null);
  const detailsCloseRef = useRef(null);
  const detailsReport = reports.find((report) => report.id === detailsReportId) || null;

  const mapLine = mapLines.find((item) => item.id === mapLineId) || mapLines[0];
  const mapStations = mapLine?.stations || [];

  const filteredReports = useMemo(() => {
    const query = normalizeText(filters.query.trim());
    const now = Date.now();
    const matching = reports.filter((report) => {
      if (filters.line !== "all" && report.ligne !== filters.line) return false;
      if (filters.type !== "all" && report.type !== filters.type) return false;
      if (filters.status !== "all" && report.statut !== filters.status) return false;
      if (!matchesPeriod(report, filters, now)) return false;
      if (query) {
        const line = lines.find((item) => item.id === report.ligne);
        const type = types[report.type];
        const haystack = normalizeText([
          report.station,
          report.ligne,
          line?.name,
          report.type,
          type?.short,
          type?.label,
          report.description,
        ].join(" "));
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return matching.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }, [reports, filters, lines, types]);

  const stationFilteredReports = useMemo(() => {
    if (!selectedStation) return filteredReports;
    return filteredReports.filter((report) => (
      report.ligne === selectedStation.lineId && stationMatches(selectedStation, report.station)
    ));
  }, [filteredReports, selectedStation]);

  const stationCounts = useMemo(() => Object.fromEntries(
    mapStations.map((station) => [
      station.id,
      filteredReports.filter((report) => report.ligne === mapLineId && stationMatches(station, report.station)).length,
    ]),
  ), [filteredReports, mapLineId, mapStations]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters, selectedStation]);

  useEffect(() => {
    if (!detailsReport) return undefined;
    detailsCloseRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setDetailsReportId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailsReport]);

  const newCount = stationFilteredReports.filter((report) => report.statut === "nouveau").length;
  const visibleReports = stationFilteredReports.slice(0, visibleCount);

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function clearFilters() {
    setFilters({ query: "", line: "all", type: "all", status: "all", period: "24h", startDate: "", endDate: "" });
    setSelectedStation(null);
  }

  return (
    <main className="network-home" aria-labelledby="network-home-title">
      <header className="network-home-header">
        <div>
          <div className="network-home-eyebrow">Recherche opérationnelle</div>
          <h1 id="network-home-title">Vue réseau</h1>
          <p>Retrouvez un signalement par station, ligne, catégorie ou description.</p>
        </div>
      </header>

      <section className="network-home-filters" aria-label="Recherche et filtres globaux">
        <label className="network-home-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            aria-label="Rechercher dans les signalements"
            value={filters.query}
            onChange={(event) => updateFilter("query", event.target.value)}
            placeholder="Station, ligne, catégorie, description…"
          />
          {filters.query && <button type="button" aria-label="Effacer la recherche" onClick={() => updateFilter("query", "")}><X size={15} /></button>}
        </label>

        <div className="network-home-filter-controls">
          <label>
            <span>Ligne</span>
            <select value={filters.line} onChange={(event) => updateFilter("line", event.target.value)}>
              <option value="all">Toutes les lignes</option>
              {lines.map((line) => <option key={line.id} value={line.id}>{line.name}</option>)}
            </select>
          </label>
          <label>
            <span>Catégorie</span>
            <select value={filters.type} onChange={(event) => updateFilter("type", event.target.value)}>
              <option value="all">Toutes les catégories</option>
              {Object.entries(types).map(([id, type]) => <option key={id} value={id}>{type.label}</option>)}
            </select>
          </label>
          <label>
            <span>Statut</span>
            <select value={filters.status} onChange={(event) => updateFilter("status", event.target.value)}>
              <option value="all">Tous les statuts</option>
              {Object.entries(statuses).map(([id, status]) => <option key={id} value={id}>{status.label}</option>)}
            </select>
          </label>
          <label>
            <span>Période</span>
            <select value={filters.period} onChange={(event) => updateFilter("period", event.target.value)}>
              <option value="24h">24 heures</option>
              <option value="7d">7 jours</option>
              <option value="30d">30 jours</option>
              <option value="custom">Personnalisée</option>
              <option value="all">Historique complet</option>
            </select>
          </label>
        </div>

        {filters.period === "custom" && (
          <div className="network-home-custom-dates">
            <label><CalendarDays size={14} /><span>Du</span><input type="date" value={filters.startDate} onChange={(event) => updateFilter("startDate", event.target.value)} /></label>
            <label><CalendarDays size={14} /><span>Au</span><input type="date" value={filters.endDate} onChange={(event) => updateFilter("endDate", event.target.value)} /></label>
          </div>
        )}

        <div className="network-home-filter-footer">
          <span className="network-home-result-summary" aria-live="polite">
            <strong>{stationFilteredReports.length}</strong> résultat{stationFilteredReports.length === 1 ? "" : "s"}
            <span>·</span>
            <strong>{newCount}</strong> nouveau{newCount === 1 ? "" : "x"}
          </span>
          <button type="button" className="network-home-clear" onClick={clearFilters}>Effacer les filtres</button>
        </div>
      </section>

      {selectedStation && (
        <div className="network-home-station-filter" role="status">
          <span>Station sélectionnée : <strong>{selectedStation.name}</strong> · Ligne {selectedStation.lineId}</span>
          <button type="button" onClick={() => setSelectedStation(null)}>Retirer <X size={13} /></button>
        </div>
      )}

      <div className="network-home-layout">
        <section className="network-home-feed" aria-labelledby="network-home-feed-title">
          <div className="network-home-feed-heading">
            <div>
              <h2 id="network-home-feed-title"><Activity size={17} /> Signalements</h2>
              <p>Du plus récent au plus ancien · selon les filtres actifs</p>
            </div>
          </div>

          {visibleReports.length ? (
            <div className="network-home-report-list">
              {visibleReports.map((report) => {
                const line = lines.find((item) => item.id === report.ligne);
                const type = types[report.type] || { label: report.type || "Catégorie inconnue", short: "—", color: "var(--text-muted)" };
                const status = statuses[report.statut] || { label: report.statut || "Statut inconnu", color: "var(--text-muted)" };
                return (
                  <article className="network-home-report" key={report.id} style={{ "--network-report-type": type.color, "--network-report-status": status.color }}>
                    <div className="network-home-report-topline">
                      <span className="network-home-category" title={type.label}>{type.short}</span>
                      <span className="network-home-line" style={{ "--network-report-line": line?.color || "var(--border-strong)", color: line?.dark ? "#fff" : "var(--canvas)" }}>{line?.name || `Ligne ${report.ligne}`}</span>
                      <span className="network-home-status"><i aria-hidden="true" />{status.label}</span>
                    </div>
                    <div className="network-home-report-main">
                      <div>
                        <h3>{report.station}</h3>
                        <time dateTime={report.created_at}><Clock3 size={13} aria-hidden="true" />{formatDateTime(report.created_at)}</time>
                      </div>
                      <p>{report.description || "Aucune description renseignée."}</p>
                    </div>
                    <div className="network-home-report-footer">
                      <span>{type.label}</span>
                      <button type="button" onClick={() => setDetailsReportId(report.id)}>Voir les détails</button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="network-home-empty" role="status">
              Aucun signalement ne correspond aux critères. Modifiez la recherche ou effacez les filtres.
            </div>
          )}

          {stationFilteredReports.length > visibleCount && (
            <button type="button" className="network-home-load-more" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
              Afficher 50 signalements supplémentaires
            </button>
          )}
        </section>

        <aside className="network-home-map-panel" aria-label="Carte interactive de ligne">
          <div className="network-home-map-heading">
            <div>
              <span className="network-home-eyebrow">Explorer une ligne</span>
              <h2>Carte interactive</h2>
            </div>
            <div className="network-home-map-lines" role="group" aria-label="Choisir la ligne affichée sur la carte">
              {mapLines.map((line) => (
                <button key={line.id} type="button" aria-pressed={mapLineId === line.id} onClick={() => { setMapLineId(line.id); setSelectedStation(null); }}>
                  <i style={{ background: line.color }} aria-hidden="true" />{line.id}
                </button>
              ))}
            </div>
          </div>
          {mapLine && (
            <NetworkMap
              key={`network-home-${mapLineId}`}
              compact
              lineId={mapLine.id}
              lineName={mapLine.name}
              lineColor={mapLine.color}
              stations={mapStations}
              routeSegments={mapLine.routeSegments}
              desktopWidth={mapLine.desktopWidth}
              desktopHeight={mapLine.desktopHeight}
              startLabel={mapLine.startLabel}
              endLabel={mapLine.endLabel}
              terminalLabel={mapLine.terminalLabel}
              mobileAxisX={mapLine.mobileAxisX}
              mobileStationRowCount={mapLine.mobileStationRowCount}
              mobileStartLabel={mapLine.mobileStartLabel}
              mobileRoutePaths={mapLine.mobileRoutePaths}
              mapTitle={mapLine.mapTitle}
              mapDescription={mapLine.mapDescription}
              stationCounts={stationCounts}
              selectedStationId={selectedStation?.lineId === mapLineId ? selectedStation.id : null}
              onStationSelect={(station) => setSelectedStation(station ? { ...station, lineId: mapLineId } : null)}
            />
          )}
          {onOpenLineView && (
            <button type="button" className="network-home-open-line" onClick={() => onOpenLineView(mapLineId, selectedStation)}>
              Ouvrir la vue détaillée de la ligne <ChevronDown size={14} aria-hidden="true" />
            </button>
          )}
        </aside>
      </div>

      {detailsReport && (() => {
        const line = lines.find((item) => item.id === detailsReport.ligne);
        const type = types[detailsReport.type] || { label: detailsReport.type || "Catégorie inconnue", short: "—" };
        const status = statuses[detailsReport.statut] || { label: detailsReport.statut || "Statut inconnu" };
        return (
          <div className="network-home-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDetailsReportId(null); }}>
            <section className="network-home-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="network-home-detail-title" tabIndex={-1}>
              <header>
                <div>
                  <span className="network-home-eyebrow">Détail du signalement</span>
                  <h2 id="network-home-detail-title">{detailsReport.station}</h2>
                </div>
                <button ref={detailsCloseRef} type="button" aria-label="Fermer les détails" onClick={() => setDetailsReportId(null)}><X size={18} /></button>
              </header>
              <div className="network-home-detail-meta">
                <span>{type.short} · {type.label}</span>
                <span>{line?.name || `Ligne ${detailsReport.ligne}`}</span>
                <span className="network-home-status"><i aria-hidden="true" />{status.label}</span>
                <time dateTime={detailsReport.created_at}>{formatDateTime(detailsReport.created_at)}</time>
              </div>
              <p className="network-home-detail-description">{detailsReport.description || "Aucune description renseignée."}</p>
              <div className="network-home-detail-facts">
                <div><span>Personnes signalées</span><strong>{detailsReport.nb_personnes ?? "—"}</strong></div>
                <div><span>Priorité</span><strong>{detailsReport.priorite || "normale"}</strong></div>
              </div>
              {renderReportControls?.(detailsReport, () => setDetailsReportId(null))}
              <footer>
                <button type="button" className="network-home-detail-close" onClick={() => setDetailsReportId(null)}>Fermer</button>
              </footer>
            </section>
          </div>
        );
      })()}
    </main>
  );
}
