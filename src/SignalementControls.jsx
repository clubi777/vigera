import { Copy, Navigation, Pencil, Phone, Trash2, Users } from "lucide-react";

export default function SignalementControls({
  report,
  lines,
  statuses,
  pcPhone,
  role,
  canEditReport,
  canEditStatus,
  editSignalement,
  duplicateSignalement,
  deleteSignalement,
  updateStatut,
  trackingId,
  setTrackingId,
  trackLine,
  setTrackLine,
  trackStation,
  setTrackStation,
  updatePosition,
  expandedTrajectoryId,
  setExpandedTrajectoryId,
  formatTime,
  formatDateTime,
  freshnessInfo,
  teamLabel,
  onCloseDetails,
}) {
  const statusInfo = statuses[report.statut] || { label: report.statut || "Statut inconnu" };
  const createdAt = new Date(report.created_at).getTime();
  const showExtendedInfo = Boolean(onCloseDetails);

  return (
    <>
      {showExtendedInfo && <div className="network-home-detail-facts network-home-operations-facts">
        <div><span>Équipe et auteur</span><strong>{teamLabel(report)}</strong></div>
        <div><span>Fraîcheur</span><strong style={{ color: freshnessInfo.color }}>{freshnessInfo.label}</strong></div>
        {report.derniere_position_station && (
          <div className="network-home-operation-wide">
            <span>Dernière position suivie</span>
            <strong>
              {report.derniere_position_ligne ? `Ligne ${report.derniere_position_ligne} · ` : ""}
              {report.derniere_position_station}
              {report.derniere_position_at && ` · ${formatTime(new Date(report.derniere_position_at).getTime())}`}
            </strong>
          </div>
        )}
        {report.statut !== "nouveau" && report.statut_agent && (
          <div className="network-home-operation-wide">
            <span>{statusInfo.action || "Statut mis à jour"}</span>
            <strong>
              {canEditStatus ? `${report.statut_agent.equipe} (${report.statut_agent.nom})` : report.statut_agent.equipe}
              {report.statut_updated_at && ` · ${formatTime(new Date(report.statut_updated_at).getTime())}`}
            </strong>
          </div>
        )}
      </div>}

      <div className="report-card-footer network-home-actions-footer">
        <span className="report-card-meta mono" style={{ fontSize: 11, color: "var(--text-muted)" }}>
          <Users size={11} style={{ verticalAlign: -2, marginRight: 3 }} />{report.nb_personnes} · {teamLabel(report)} · {formatTime(createdAt)}
        </span>
        <a className="report-card-call" href={`tel:${pcPhone}`} aria-label={`Appeler le poste de commandement au ${pcPhone}`}>
          <Phone size={13} /> Appeler PC
        </a>
        <div className="report-card-actions">
          <div className="report-card-action-buttons">
            {canEditReport && (
              <button className="report-card-action" type="button" onClick={() => { editSignalement(report); onCloseDetails?.(); }} title="Modifier ce signalement" style={{ background: "none", border: "1px solid var(--border-color)", color: "var(--text-subtle)", borderRadius: 4, padding: "3px 7px", fontSize: 10, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                <Pencil size={11} /> Modifier
              </button>
            )}
            <button className="report-card-action" type="button" onClick={() => { duplicateSignalement(report); onCloseDetails?.(); }} title="Dupliquer ce signalement — pré-remplit un nouveau signalement avec les mêmes infos" style={{ background: "none", border: "1px solid var(--border-color)", color: "var(--text-subtle)", borderRadius: 4, padding: "3px 7px", fontSize: 10, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              <Copy size={11} /> Dupliquer
            </button>
            {role === "admin" && (
              <button className="btn-danger report-card-action" type="button" onClick={() => deleteSignalement(report.id)} title="Supprimer définitivement ce signalement (admin)" style={{ background: "none", border: "1px solid var(--danger)", color: "var(--danger)", borderRadius: 4, padding: "3px 7px", fontSize: 10, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                <Trash2 size={11} />
              </button>
            )}
            {role === "operateur_video" && (
              <button className="report-card-action" type="button" onClick={() => {
                const open = trackingId === report.id;
                setTrackingId(open ? null : report.id);
                setTrackLine(report.derniere_position_ligne || report.ligne);
                setTrackStation(report.derniere_position_station || report.station);
              }} title="Mettre à jour la position suivie de cet individu" style={{ background: trackingId === report.id ? "var(--accent-soft)" : "none", border: "1px solid var(--accent)", color: "var(--accent)", borderRadius: 4, padding: "3px 7px", fontSize: 10, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                <Navigation size={11} /> Suivre
              </button>
            )}
          </div>
          <div className="report-card-status-row">
            {canEditStatus ? (
              <select className="report-card-status" aria-label="Statut du signalement" value={report.statut} onChange={(event) => updateStatut(report, event.target.value)} style={{ background: "var(--canvas)", color: statusInfo.color, border: `1px solid ${statusInfo.color}`, borderRadius: 4, fontSize: 11, padding: "3px 6px", colorScheme: "dark" }}>
                {Object.entries(statuses).map(([id, status]) => <option key={id} value={id} style={{ color: "var(--canvas)", background: "var(--surface-card)" }}>{status.label}</option>)}
              </select>
            ) : (
              <span className="report-card-status-readonly mono" style={{ color: statusInfo.color, borderColor: statusInfo.color }}>{statusInfo.label}</span>
            )}
          </div>
        </div>
      </div>

      {trackingId === report.id && (
        <div className="network-home-track-controls">
          <select aria-label="Ligne de la position suivie" value={trackLine} onChange={(event) => { const nextLine = event.target.value; setTrackLine(nextLine); setTrackStation(lines[nextLine].stations[0]); }} style={{ background: "var(--canvas)", color: "var(--text-primary)", border: "1px solid var(--accent)", borderRadius: 4, padding: "5px 6px", fontSize: 12, colorScheme: "dark" }}>
            {Object.entries(lines).map(([id, line]) => <option key={id} value={id} style={{ color: "var(--canvas)", background: "var(--surface-card)" }}>{line.name}</option>)}
          </select>
          <select aria-label="Station de la position suivie" value={trackStation} onChange={(event) => setTrackStation(event.target.value)} style={{ flex: 1, minWidth: 140, background: "var(--canvas)", color: "var(--text-primary)", border: "1px solid var(--accent)", borderRadius: 4, padding: "5px 6px", fontSize: 12, colorScheme: "dark" }}>
            {lines[trackLine].stations.map((station) => <option key={station} value={station} style={{ color: "var(--canvas)", background: "var(--surface-card)" }}>{station}</option>)}
          </select>
          <button className="btn-primary" type="button" onClick={() => updatePosition(report)} style={{ background: "var(--accent)", color: "var(--canvas)", border: "none", borderRadius: 4, padding: "6px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>OK</button>
        </div>
      )}

      {(report.derniere_position_station || report.trajectoire?.length > 0) && (
        <div className="network-home-last-position">
          <Navigation size={10} aria-hidden="true" />
          Dernière position suivie : <strong>{report.derniere_position_station || "—"}</strong>
          {report.derniere_position_at && <> · {formatTime(new Date(report.derniere_position_at).getTime())}</>}
          {report.trajectoire.length > 1 && (
            <button
              className="mono network-home-trajectory-toggle"
              type="button"
              aria-expanded={expandedTrajectoryId === report.id}
              onClick={() => setExpandedTrajectoryId(expandedTrajectoryId === report.id ? null : report.id)}
            >
              · {report.trajectoire.length} positions enregistrées {expandedTrajectoryId === report.id ? "▲" : "▼"}
            </button>
          )}
          {expandedTrajectoryId === report.id && report.trajectoire.length > 0 && (
            <div className="network-home-trajectory-list">
              {[...report.trajectoire].reverse().map((position, index) => (
                <p key={`${position.at || "position"}-${index}`}>
                  <strong>{position.station}</strong>
                  {position.at && <> · {formatDateTime(new Date(position.at).getTime())}</>}
                  {position.par && <> · {position.par}</>}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {!showExtendedInfo && report.statut !== "nouveau" && report.statut_agent && (
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>
          {statusInfo.action} <span style={{ color: "var(--text-secondary)" }}>{canEditStatus ? `${report.statut_agent.equipe} (${report.statut_agent.nom})` : report.statut_agent.equipe}</span>
          {report.statut_updated_at && <> · {formatTime(new Date(report.statut_updated_at).getTime())}</>}
        </div>
      )}
    </>
  );
}
