async function loadReservations() {
  const tbody = document.getElementById("reservationsList");
  tbody.innerHTML = "<tr><td colspan='4'>Chargement...</td></tr>";

  try {
    const res = await fetch("/reservations");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const reservations = await res.json();

    if (!reservations.length) {
      tbody.innerHTML = "<tr><td colspan='4'>Aucune réservation</td></tr>";
      return;
    }

    tbody.innerHTML = reservations
      .map(
        (r) => `
      <tr>
        <td>${r.catwayNumber || ""}</td>
        <td>${r.clientName || ""}</td>
        <td>${r.startDate ? new Date(r.startDate).toLocaleString("fr-FR") : ""}</td>
        <td>${r.endDate ? new Date(r.endDate).toLocaleString("fr-FR") : ""}</td>
      </tr>
    `
      )
      .join("");
  } catch (e) {
    tbody.innerHTML = `<tr><td colspan='4'>Erreur: ${e.message}</td></tr>`;
  }
}

/* Ajouter une réservation */
document.getElementById("btnSubmitAddReservation")?.addEventListener("click", async () => {
  const catwayNumber = document.getElementById("addResCatwayNumber").value;
  const boatName = document.getElementById("addResBoatName").value;
  const clientName = document.getElementById("addResClient").value;
  const startDate = document.getElementById("addResStartDate").value;
  const endDate = document.getElementById("addResEndDate").value;

  if (!catwayNumber || !clientName || !startDate || !endDate) {
    log("Tous les champs sont requis.");
    return;
  }

  const payload = {
    catwayNumber: Number(catwayNumber),
    clientName,
    boatName,
    startDate,
    endDate
  };

  try {
    const res = await fetch("/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

    log("Réservation ajoutée avec succès.");

    // fermer popup
    document.getElementById("modalAddReservation").close();

    // rafraîchir liste
    await loadReservations();

    // vider champs
    document.getElementById("addResCatwayNumber").value = "";
    document.getElementById("addResClient").value = "";
    document.getElementById("addResBoatName").value = "";
    document.getElementById("addResStartDate").value = "";
    document.getElementById("addResEndDate").value = "";
  } catch (e) {
    log(`Erreur lors de l'ajout de la réservation : ${e.message}`);
  }
}); // ✅ fermeture manquante corrigée

// Modifier RESERVATION (modalEditReservation)
document.getElementById("btnSubmitEditReservation")?.addEventListener("click", async () => {
  const id = document.getElementById("editReservationId").value.trim();
  if (!id) return log("ID requis.");

  const payload = {};
  const catwayNumber = document.getElementById("editReservationCatwayNumber").value.trim();
  const clientName = document.getElementById("editReservationClientName").value.trim();
  const boatName = document.getElementById("editReservationBoatName").value.trim();
  const startDate = document.getElementById("editReservationStartDate").value.trim();
  const endDate = document.getElementById("editReservationEndDate").value.trim();

  if (catwayNumber) payload.catwayNumber = Number(catwayNumber);
  if (clientName) payload.clientName = clientName;
  if (boatName) payload.boatName = boatName;
  if (startDate) payload.startDate = startDate;
  if (endDate) payload.endDate = endDate;

  if (Object.keys(payload).length === 0) {
    return log("Au moins un champ à modifier est requis.");
  }

  try {
    const res = await fetch(`/reservations/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

    log(`Réservation ${id} modifiée.`);
    document.getElementById("modalEditReservation").close();
    await loadReservations();
  } catch (e) {
    log(`Erreur modification : ${e.message}`);
  }
});

function initReservations() {
  loadReservations();
}

// Quand j'ouvre "Modifier une réservation"
document.getElementById("btnOpenEditReservation")?.addEventListener("click", () => {
  currentEditTarget = "reservation";
  log("Mode édition : réservation.");
});

// Quand j'ouvre "Supprimer une réservation"
document.getElementById("btnOpenDeleteReservation")?.addEventListener("click", () => {
  currentDeleteTarget = "reservation";
  log("Mode suppression : réservation.");
});
