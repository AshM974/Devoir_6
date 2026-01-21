async function loadReservationsAuto() {
  const tbody = document.getElementById("reservationsList");
  if (!tbody) return;

  tbody.innerHTML = "<tr><td colspan='5'>Chargement...</td></tr>";

  try {
  // 1) on récupère les catways
  const resCatways = await apiFetch("/catways");
  const catways = await resCatways.json().catch(() => []);
  if (!resCatways.ok) throw new Error(`HTTP ${resCatways.status}`);

  if (!catways.length) {
    tbody.innerHTML = "<tr><td colspan='5'>Aucun catway.</td></tr>";
    return;
  }

 // 2) on récupère les réservations de TOUS les catways
const sorted = catways
  .slice()
  .sort((a, b) => (a.catwayNumber ?? 0) - (b.catwayNumber ?? 0));

let reservations = [];

for (const c of sorted) {
  const num = c.catwayNumber;
  const res = await apiFetch(`/catways/${encodeURIComponent(num)}/reservations`);
  const list = await res.json().catch(() => []);
  if (res.ok && Array.isArray(list) && list.length) {
    reservations = reservations.concat(list);
  }
}

// tri global par date de début (récent -> ancien)
reservations.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));


  // 3) affichage
  tbody.innerHTML = reservations
    .map((r) => {
      const client = r.clientName ?? "";
      return `
        <tr>
          <td>${r.catwayNumber ?? ""}</td>
          <td>${client}</td>
          <td>${r.boatName ?? ""}</td>
          <td>${r.startDate ? new Date(r.startDate).toLocaleString("fr-FR") : ""}</td>
          <td>${r.endDate ? new Date(r.endDate).toLocaleString("fr-FR") : ""}</td>
        </tr>
      `;
    })
    .join("");
} catch (e) {
  tbody.innerHTML = `<tr><td colspan='5'>Erreur: ${e.message}</td></tr>`;
  log(`Erreur loadReservations : ${e.message}`);
}

}


// AJOUT RESERVATION
async function addReservation() {
  const catwayNumber = document.getElementById("addResCatwayNumber").value;
  const clientName = document.getElementById("addResClient").value;
  const boatName = document.getElementById("addResBoatName").value;
  const startDate = document.getElementById("addResStartDate").value;
  const endDate = document.getElementById("addResEndDate").value;

  if (!catwayNumber || !clientName || !startDate || !endDate) {
    log("Tous les champs sont requis.");
    return;
  }

  try {
    const res = await apiFetch(`/catways/${Number(catwayNumber)}/reservations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientName,
        boatName,
        startDate,
        endDate
      })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

    log("Réservation ajoutée avec succès.");
    document.getElementById("modalAddReservation")?.close();
    await loadReservationsAuto();

    document.getElementById("addResCatwayNumber").value = "";
    document.getElementById("addResClient").value = "";
    document.getElementById("addResBoatName").value = "";
    document.getElementById("addResStartDate").value = "";
    document.getElementById("addResEndDate").value = "";
  } catch (e) {
    log(`Erreur ajout réservation : ${e.message}`);
  }
}

// MODIFIER RESERVATION
async function editReservation() {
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
    const catwayNumberNum = Number(catwayNumber);
      if (!catwayNumberNum) return log("CatwayNumber requis pour modifier (champ edit).");

    const res = await apiFetch(`/catways/${catwayNumberNum}/reservations`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idReservation: id,
        ...payload,
      })
  });


    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

    log(`Réservation ${id} modifiée.`);
    document.getElementById("modalEditReservation")?.close();
    await loadReservationsAuto();
  } catch (e) {
    log(`Erreur modification : ${e.message}`);
  }
}

// INIT
function initReservations() {
  loadReservationsAuto();
  document.getElementById("btnSubmitAddReservation")?.addEventListener("click", addReservation);
  document.getElementById("btnSubmitEditReservation")?.addEventListener("click", editReservation);
}

