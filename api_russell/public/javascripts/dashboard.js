const APP_NAME = "api_russell";

const token = localStorage.getItem("token");
sessionStorage.setItem("token", token);

// Verrouillage acces dashboard si pas connecté
if (!token) {
  window.location.href = "/";
}

// Creation d'une fonction fetch avec token = apiFetch
async function apiFetch(url, option = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    ...(option.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  return fetch(url, {
    ...option,
    headers,
    credentials: "include",
  });
}


function log(msg) {
  const out = document.getElementById("output");
  if (out) out.textContent = msg;
  console.log(msg);
}

let currentEditTarget = null;
let currentDeleteTarget = null;


// CONFIRMER DELETE (modalDelete)
document.getElementById("btnSubmitDelete")?.addEventListener("click", async () => {
  const id = document.getElementById("deleteId")?.value.trim();
  if (!id) return log("ID requis.");

  try {
    if (currentDeleteTarget === "catway") {
      const res = await apiFetch(`/catways/${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

      log(`Catway ${id} supprimé.`);
      document.getElementById("modalDelete")?.close();
      await loadCatways();
      return;
    }

  if (currentDeleteTarget === "reservation") {
  const catwayNumber = document.getElementById("addResCatwayNumber")?.value.trim();
  const catwayNum = Number(catwayNumber);

    if (!catwayNumber || Number.isNaN(catwayNum)) {
    return log("CatwayNumber requis pour supprimer une réservation.");
  }

  const res = await apiFetch(
    `/catways/${encodeURIComponent(catwayNum)}/reservations/${encodeURIComponent(id)}`,
    { method: "DELETE" }
  );

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

  log(`Réservation ${id} supprimée.`);
  document.getElementById("modalDelete")?.close();

  // recharge la liste des réservations du catway courant
  await loadReservationsAuto();
  return;
}


    log("Aucune cible sélectionnée (catway ou réservation).");
  } catch (e) {
    log(`Erreur suppression : ${e.message}`);
  }
});

const btnLogout = document.getElementById("btnLogout");

btnLogout?.addEventListener("click", async () => {
  try {
    await fetch("/users/logout", { method: "POST" });
  } catch (error) {
    console.log("Erreur lors de la déconnexion:", error);
  }

  localStorage.removeItem("token");
  sessionStorage.removeItem("token");

  window.location.href = "/";
});

// helpers
function safeJsonParse(str) {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadUsers();
  initCatways();
  initReservations();
  loadReservationsAuto();
});
