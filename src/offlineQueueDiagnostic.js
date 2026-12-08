export const OFFLINE_QUEUE_KEY = "vigera_offline_queue";

const CATEGORY_LABELS = {
  vss: "Violences sexistes et sexuelles",
  agression_physique: "Agression physique",
  pickpocket: "Vol à la tire",
  vente: "Vente illégale de titres",
  camera_obstruee: "Caméra obstruée",
  autre: "Autre",
  attouchement: "Historique — Attouchement (ancienne catégorie)",
  agression: "Historique — Agression (ancienne catégorie)",
};

const LEGACY_CATEGORIES = new Set(["attouchement", "agression"]);
const KNOWN_CATEGORIES = new Set(Object.keys(CATEGORY_LABELS));

function safeLocalId(value) {
  if ((typeof value !== "string" && typeof value !== "number") || String(value).length > 100) return null;
  const localId = String(value);
  return /^[a-zA-Z0-9._:-]+$/.test(localId) ? localId : null;
}

export function createOfflineQueueDiagnostic(queue, { origin = "", generatedAt = new Date().toISOString() } = {}) {
  if (!Array.isArray(queue)) throw new TypeError("La file hors ligne doit être une liste.");

  const entries = queue.map((item) => {
    const rawCategory = item && typeof item === "object" && typeof item.type === "string" ? item.type : "";
    const categoryId = KNOWN_CATEGORIES.has(rawCategory) ? rawCategory : "inconnue";
    return {
      localId: safeLocalId(item && typeof item === "object" ? item._localId : null),
      categoryId,
      categoryLabel: CATEGORY_LABELS[categoryId] || "Catégorie inconnue",
      legacy: LEGACY_CATEGORIES.has(categoryId),
    };
  });

  const countsByCategory = entries.reduce((counts, entry) => {
    counts[entry.categoryId] = (counts[entry.categoryId] || 0) + 1;
    return counts;
  }, {});

  return {
    format: "vigera-offline-queue-diagnostic-v1",
    generatedAt,
    origin,
    pendingCount: entries.length,
    legacyCount: entries.filter((entry) => entry.legacy).length,
    countsByCategory,
    entries,
  };
}

export function serializeOfflineQueueDiagnostic(diagnostic) {
  return JSON.stringify(diagnostic, null, 2);
}
