import React, { useState, useEffect, useCallback } from "react";
import { UserPlus, Pencil, Trash2, KeyRound, X, Download, RefreshCw } from "lucide-react";
import { supabase } from "./supabaseClient";
import { serializeOfflineQueueDiagnostic } from "./offlineQueueDiagnostic";

const LINE_IDS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "A", "B"];

const ROLES = {
  agent_gpsr_civil: "Agent civil",
  agent_gpsr_tenue: "Agent tenue",
  agent_station: "Agent de station",
  operateur_video: "Opérateur vidéo",
  autre: "Autre",
  admin: "Administrateur",
};

// Couleur distincte par rôle pour les badges — le rouge/orange reste réservé
// aux actions de suppression, pour ne pas créer de confusion visuelle.
const ROLE_COLORS = {
  agent_gpsr_civil: "#5B9BD5",
  agent_gpsr_tenue: "#36B6A0",
  agent_station: "#A78BFA",
  operateur_video: "#70BFC0",
  autre: "#849B9D",
  admin: "#D6B66D",
};

// URL de l'Edge Function — remplace <PROJECT_REF> une fois déployée
// (supabase functions deploy manage-agents)
const FUNCTION_URL = "https://ltqpxyysvjcrmsvivoib.supabase.co/functions/v1/rapid-responder";

async function callFunction(action, payload) {
  const { data: { session } } = await supabase.auth.getSession();
  const res = await fetch(FUNCTION_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session?.access_token}`,
    },
    body: JSON.stringify({ action, payload }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Erreur inconnue");
  return json;
}

export default function AdminPanel({
  onClose,
  isAdmin = false,
  offlineDiagnosticMode = false,
  offlineDiagnosticData = null,
  offlineDiagnosticError = "",
  onInspectOfflineQueue,
}) {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null); // { mode: "create" | "edit" | "password", agent? }
  const [diagnosticExportError, setDiagnosticExportError] = useState("");

  const loadAgents = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("agents").select("*").order("nom");
    if (error) setError(error.message);
    else setAgents(data || []);
    setLoading(false);
  }, []);

  useEffect(() => { loadAgents(); }, [loadAgents]);

  async function handleDelete(agent) {
    if (!confirm(`Supprimer le compte de ${agent.nom} (${agent.matricule}) ? Cette action est irréversible.`)) return;
    try {
      await callFunction("delete", { id: agent.id });
      loadAgents();
    } catch (e) {
      setError(e.message);
    }
  }

  function exportOfflineDiagnostic() {
    if (!isAdmin || !offlineDiagnosticMode || !offlineDiagnosticData) return;
    setDiagnosticExportError("");
    let objectUrl;
    try {
      const json = serializeOfflineQueueDiagnostic(offlineDiagnosticData);
      const blob = new Blob([json], { type: "application/json;charset=utf-8" });
      objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `vigera-file-hors-ligne-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setDiagnosticExportError("L’export JSON n’a pas pu être généré dans ce navigateur.");
    } finally {
      if (objectUrl) window.setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div className="disp" style={{ fontSize: 22, fontWeight: 800, textTransform: "uppercase" }}>Administration — Comptes agents</div>
        <button className="btn-primary" onClick={() => setModal({ mode: "create" })} style={{ background: "var(--accent)", color: "var(--canvas)", border: "none", borderRadius: 6, padding: "9px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <UserPlus size={15} /> Nouveau compte
        </button>
      </div>

      {error && <div style={{ fontSize: 13, color: "var(--danger)", marginBottom: 12 }}>{error}</div>}

      {isAdmin && (
        <section className="offline-diagnostic-panel" aria-labelledby="offline-diagnostic-title">
          <div className="offline-diagnostic-heading">
            <div>
              <h2 id="offline-diagnostic-title">Diagnostic de la file hors ligne</h2>
              <p>Lecture locale uniquement : aucune synchronisation, écriture ou suppression de la file.</p>
            </div>
          </div>

          {!offlineDiagnosticMode ? (
            <div className="offline-diagnostic-help">
              Avant la connexion, fermez les autres onglets VIGERA ouverts sur cette même origine, puis rouvrez cette adresse avec <code>?offline-diagnostic=1</code> et connectez-vous comme administrateur. Chaque navigateur, profil et origine possède sa propre file.
            </div>
          ) : (
            <>
              <div className="offline-diagnostic-help">
                La synchronisation est suspendue dans cet onglet. Gardez ce mode ouvert jusqu’à la fin du contrôle et ne rouvrez pas la même origine dans un onglet normal pendant ce temps.
              </div>
              <div className="offline-diagnostic-actions">
                <button className="btn-secondary" type="button" onClick={onInspectOfflineQueue}>
                  <RefreshCw size={14} /> {offlineDiagnosticData ? "Actualiser la lecture" : "Lire la file locale"}
                </button>
                <button className="btn-secondary" type="button" onClick={exportOfflineDiagnostic} disabled={!offlineDiagnosticData}>
                  <Download size={14} /> Exporter le diagnostic JSON
                </button>
              </div>
              <p className="offline-diagnostic-privacy">L’export contient uniquement l’origine, la date, le nombre d’entrées, leur identifiant local et leur catégorie. Les descriptions, stations, lignes et identifiants d’agents sont exclus.</p>
              {offlineDiagnosticError && <div className="offline-diagnostic-error" role="alert">{offlineDiagnosticError}</div>}
              {diagnosticExportError && <div className="offline-diagnostic-error" role="alert">{diagnosticExportError}</div>}
              {offlineDiagnosticData && (
                <>
                  <div className="offline-diagnostic-counts" aria-live="polite">
                    <div><span>En attente</span><strong>{offlineDiagnosticData.pendingCount}</strong></div>
                    <div><span>Catégories non reconnues</span><strong>{offlineDiagnosticData.unrecognizedCount}</strong></div>
                    <div><span>Origine</span><strong className="offline-diagnostic-origin">{offlineDiagnosticData.origin || "—"}</strong></div>
                  </div>
                  {offlineDiagnosticData.entries.length === 0 ? (
                    <div className="offline-diagnostic-empty">Aucun signalement en attente dans cette file.</div>
                  ) : (
                    <div className="offline-diagnostic-list" role="table" aria-label="Entrées de la file hors ligne">
                      <div className="offline-diagnostic-row offline-diagnostic-row--header" role="row">
                        <span role="columnheader">Identifiant local</span><span role="columnheader">Catégorie</span><span role="columnheader">Repérage</span>
                      </div>
                      {offlineDiagnosticData.entries.map((entry, index) => (
                        <div className="offline-diagnostic-row" role="row" key={`${entry.localId || "sans-id"}-${index}`}>
                          <span className="offline-diagnostic-id">{entry.localId || "Identifiant indisponible"}</span>
                          <span>{entry.categoryLabel} <span className="offline-diagnostic-category-id">({entry.categoryId})</span></span>
                          <span className={entry.recognized ? "offline-diagnostic-current" : "offline-diagnostic-unrecognized"}>{entry.recognized ? "Catégorie reconnue" : "Catégorie non reconnue"}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </section>
      )}

      <div style={{ background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: 10, overflow: "hidden" }}>
        {loading && <div style={{ padding: 16, fontSize: 13, color: "var(--text-muted)" }}>Chargement…</div>}
        {!loading && agents.length === 0 && <div style={{ padding: 16, fontSize: 13, color: "var(--text-muted)" }}>Aucun compte pour l'instant.</div>}

        {/* Tableau — desktop uniquement */}
        <div className="agents-table">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr 1.3fr 0.6fr 0.6fr 100px", gap: 10, padding: "10px 16px", borderBottom: "1px solid var(--border-color)", fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase" }}>
            <span>Matricule</span><span>Équipe</span><span>Rôle</span><span>Ligne</span><span>Actif</span><span></span>
          </div>
          {agents.map((a) => (
            <div key={a.id} style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr 1.3fr 0.6fr 0.6fr 100px", gap: 10, padding: "12px 16px", borderBottom: "1px solid var(--border-color)", alignItems: "center", fontSize: 13 }}>
              <span className="mono">{a.matricule}</span>
              <span style={{ color: "var(--text-secondary)" }}>{a.equipe}</span>
              <span style={{ color: ROLE_COLORS[a.role] || "var(--text-secondary)", fontWeight: 600 }}>{ROLES[a.role] || a.role}</span>
              <span className="mono" style={{ color: "var(--text-subtle)" }}>{a.role === "agent_station" ? (a.ligne_affectee || "—") : "—"}</span>
              <span style={{ color: a.actif ? "var(--accent)" : "var(--text-muted)" }}>{a.actif ? "Oui" : "Non"}</span>
              <div style={{ display: "flex", gap: 8 }}>
                <Pencil size={15} style={{ cursor: "pointer", color: "var(--text-subtle)" }} onClick={() => setModal({ mode: "edit", agent: a })} />
                <KeyRound size={15} style={{ cursor: "pointer", color: "var(--text-subtle)" }} onClick={() => setModal({ mode: "password", agent: a })} />
                <Trash2 size={15} style={{ cursor: "pointer", color: "var(--danger)" }} onClick={() => handleDelete(a)} />
              </div>
            </div>
          ))}
        </div>

        {/* Cartes — mobile uniquement */}
        <div className="agents-cards">
          {agents.map((a) => (
            <div key={a.id} style={{ padding: 14, borderBottom: "1px solid var(--border-color)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span className="mono" style={{ fontSize: 16, fontWeight: 700 }}>{a.matricule}</span>
                <span style={{ fontSize: 11, fontWeight: 700, background: `${ROLE_COLORS[a.role] || "var(--text-muted)"}22`, color: ROLE_COLORS[a.role] || "var(--text-muted)", border: `1px solid ${ROLE_COLORS[a.role] || "var(--text-muted)"}55`, borderRadius: 4, padding: "3px 8px" }}>{ROLES[a.role] || a.role}</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>{a.equipe}</div>
              <div style={{ display: "flex", gap: 12, fontSize: 12, color: "var(--text-muted)", marginBottom: 12 }}>
                {a.role === "agent_station" && <span>Ligne <span className="mono" style={{ color: "var(--text-subtle)" }}>{a.ligne_affectee || "—"}</span></span>}
                <span style={{ color: a.actif ? "var(--accent)" : "var(--text-muted)" }}>{a.actif ? "● Actif" : "● Inactif"}</span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setModal({ mode: "edit", agent: a })} style={{ flex: 1, background: "none", border: "1px solid var(--border-color)", color: "var(--text-subtle)", borderRadius: 6, padding: "8px 0", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                  <Pencil size={13} /> Modifier
                </button>
                <button onClick={() => setModal({ mode: "password", agent: a })} style={{ flex: 1, background: "none", border: "1px solid var(--border-color)", color: "var(--text-subtle)", borderRadius: 6, padding: "8px 0", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                  <KeyRound size={13} /> Mot de passe
                </button>
                <button className="btn-danger" onClick={() => handleDelete(a)} style={{ background: "none", border: "1px solid var(--danger)", color: "var(--danger)", borderRadius: 6, padding: "8px 10px", fontSize: 12, cursor: "pointer" }}>
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <AgentModal
          modal={modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); loadAgents(); }}
        />
      )}
    </div>
  );
}

function AgentModal({ modal, onClose, onSaved }) {
  const { mode, agent } = modal;
  const [form, setForm] = useState({
    matricule: agent?.matricule || "",
    nom: agent?.nom || "",
    equipe: agent?.equipe || "",
    role: agent?.role || "agent_gpsr_civil",
    ligne_affectee: agent?.ligne_affectee || "1",
    actif: agent?.actif ?? true,
    password: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit() {
    setError("");
    setBusy(true);
    try {
      if (mode === "create") {
        if (!form.matricule.trim() || !form.equipe.trim() || !form.password.trim()) {
          throw new Error("Merci de remplir tous les champs, dont le mot de passe temporaire.");
        }
        if (form.role === "agent_station" && !form.ligne_affectee) {
          throw new Error("Merci de choisir la ligne affectée.");
        }
        await callFunction("create", {
          matricule: form.matricule.trim(),
          nom: form.matricule.trim(), // le matricule identifie déjà l'agent, pas besoin d'un nom distinct à la création
          equipe: form.equipe.trim(),
          role: form.role,
          password: form.password,
          ligne_affectee: form.role === "agent_station" ? form.ligne_affectee : null,
        });
      } else if (mode === "edit") {
        if (form.role === "agent_station" && !form.ligne_affectee) {
          throw new Error("Merci de choisir la ligne affectée.");
        }
        await callFunction("update", {
          id: agent.id,
          nom: form.nom.trim(),
          equipe: form.equipe.trim(),
          role: form.role,
          actif: form.actif,
          ligne_affectee: form.role === "agent_station" ? form.ligne_affectee : null,
        });
      } else if (mode === "password") {
        if (!form.password.trim()) throw new Error("Merci de renseigner le nouveau mot de passe.");
        await callFunction("reset_password", { id: agent.id, password: form.password });
      }
      onSaved();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  const titles = { create: "Nouveau compte agent", edit: "Modifier le compte", password: "Réinitialiser le mot de passe" };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 40, padding: 16 }}>
      <div style={{ background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: 10, padding: 24, width: 400, maxWidth: "100%", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <span className="disp" style={{ fontSize: 18, fontWeight: 800, textTransform: "uppercase" }}>{titles[mode]}</span>
          <X size={18} style={{ cursor: "pointer", color: "var(--text-muted)" }} onClick={onClose} />
        </div>

        {mode !== "password" && (
          <>
            <label style={{ fontSize: 12, color: "var(--text-subtle)" }}>Matricule</label>
            <input disabled={mode === "edit"} value={form.matricule} onChange={(e) => setForm({ ...form, matricule: e.target.value })} placeholder="Ex. 789999" style={{ width: "100%", background: mode === "edit" ? "var(--surface-disabled)" : "var(--canvas)", color: mode === "edit" ? "var(--text-muted)" : "var(--text-primary)", border: "1px solid var(--border-color)", borderRadius: 6, padding: 9, marginTop: 4, marginBottom: 14 }} />

            <label style={{ fontSize: 12, color: "var(--text-subtle)" }}>Équipe / unité</label>
            <input value={form.equipe} onChange={(e) => setForm({ ...form, equipe: e.target.value })} placeholder="Ex. k9999" style={{ width: "100%", background: "var(--canvas)", color: "var(--text-primary)", border: "1px solid var(--border-color)", borderRadius: 6, padding: 9, marginTop: 4, marginBottom: 14 }} />

            <label style={{ fontSize: 12, color: "var(--text-subtle)" }}>Rôle / accès</label>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} style={{ width: "100%", background: "var(--canvas)", color: "var(--text-primary)", border: "1px solid var(--border-color)", borderRadius: 6, padding: 9, marginTop: 4, marginBottom: 14, colorScheme: "dark" }}>
              {Object.entries(ROLES).map(([k, label]) => <option key={k} value={k} style={{ color: "var(--canvas)", background: "var(--surface-card)" }}>{label}</option>)}
            </select>

            {form.role === "agent_station" && (
              <>
                <label style={{ fontSize: 12, color: "var(--text-subtle)" }}>Ligne affectée</label>
                <select value={form.ligne_affectee} onChange={(e) => setForm({ ...form, ligne_affectee: e.target.value })} style={{ width: "100%", background: "var(--canvas)", color: "var(--text-primary)", border: "1px solid var(--border-color)", borderRadius: 6, padding: 9, marginTop: 4, marginBottom: 14, colorScheme: "dark" }}>
                  {LINE_IDS.map((id) => <option key={id} value={id} style={{ color: "var(--canvas)", background: "var(--surface-card)" }}>{["A", "B"].includes(id) ? `RER ${id}` : `Ligne ${id}`}</option>)}
                </select>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: -10, marginBottom: 14 }}>Cet agent ne verra et ne signalera que sur cette ligne.</div>
              </>
            )}

            {mode === "edit" && (
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-secondary)", marginBottom: 14, cursor: "pointer" }}>
                <input type="checkbox" checked={form.actif} onChange={(e) => setForm({ ...form, actif: e.target.checked })} />
                Compte actif
              </label>
            )}
          </>
        )}

        {(mode === "create" || mode === "password") && (
          <>
            <label style={{ fontSize: 12, color: "var(--text-subtle)" }}>{mode === "create" ? "Mot de passe temporaire" : "Nouveau mot de passe"}</label>
            <input type="text" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="À transmettre à l'agent" style={{ width: "100%", background: "var(--canvas)", color: "var(--text-primary)", border: "1px solid var(--border-color)", borderRadius: 6, padding: 9, marginTop: 4, marginBottom: 6 }} />
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 14 }}>L'agent se connecte avec son matricule comme identifiant.</div>
          </>
        )}

        {error && <div style={{ fontSize: 12, color: "var(--danger)", marginBottom: 12 }}>{error}</div>}

        <button className="btn-primary" type="button" disabled={busy} onClick={handleSubmit} style={{ width: "100%", background: "var(--accent)", color: "var(--canvas)", border: "none", borderRadius: 6, padding: 11, fontWeight: 700, fontSize: 14, cursor: busy ? "default" : "pointer", opacity: busy ? 0.6 : 1 }}>
          {busy ? "Patiente…" : "Enregistrer"}
        </button>
      </div>
    </div>
  );
}
