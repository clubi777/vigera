export const OFFLINE_QUEUE_KEY = "vigera_offline_queue";

const CATEGORY_LABELS = {
  vss: "Violences sexistes et sexuelles",
  agression_physique: "Agression physique",
  pickpocket: "Vol à la tire",
  vente: "Vente illégale de titres",
  camera_obstruee: "Caméra obstruée",
  autre: "Autre",
};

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
    const recognized = KNOWN_CATEGORIES.has(rawCategory);
    const categoryId = recognized ? rawCategory : "inconnue";
    return {
      localId: safeLocalId(item && typeof item === "object" ? item._localId : null),
      categoryId,
      categoryLabel: CATEGORY_LABELS[categoryId] || "Catégorie non reconnue",
      recognized,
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
    unrecognizedCount: entries.filter((entry) => !entry.recognized).length,
    countsByCategory,
    entries,
  };
}

export function serializeOfflineQueueDiagnostic(diagnostic) {
  return JSON.stringify(diagnostic, null, 2);
}
