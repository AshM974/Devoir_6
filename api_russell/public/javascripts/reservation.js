async function loadReservations() {
  const tbody = document.getElementById("reservationsList");
  if (!tbody) return;

  // Ton tableau a 5 colonnes (Numéro, Client, Bateau, Début, Fin)
  tbody.innerHTML = "<tr><td colspan='5'>Chargement...</td></tr>";

  try {
    const res = await apiFetch("/reservations");
    const reservations = await res.json().catch(() => []);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    if (!reservations.length) {
      tbody.innerHTML = "<tr><td colspan='5'>Aucune réservation</td></tr>";
      return;
    }

    tbody.innerHTML = reservations
      .map((r) => {
        const client =
          r.clientName ??
          r.client ??
          r.nomClient ??
          r.customerName ??
          r.customer ??
          "";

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
    const res = await apiFetch("/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        catwayNumber: Number(catwayNumber),
        // on envoie plusieurs clés pour compat backend
        clientName,
        client: clientName,
        nomClient: clientName,
        boatName,
        startDate,
        endDate
      })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

    log("Réservation ajoutée avec succès.");
    document.getElementById("modalAddReservation")?.close();
    await loadReservations();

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

  if (clientName) {
    payload.clientName = clientName;
    payload.client = clientName;
    payload.nomClient = clientName;
  }

  if (boatName) payload.boatName = boatName;
  if (startDate) payload.startDate = startDate;
  if (endDate) payload.endDate = endDate;

  if (Object.keys(payload).length === 0) {
    return log("Au moins un champ à modifier est requis.");
  }

  try {
    const res = await apiFetch(`/reservations/${encodeURIComponent(id)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

    log(`Réservation ${id} modifiée.`);
    document.getElementById("modalEditReservation")?.close();
    await loadReservations();
  } catch (e) {
    log(`Erreur modification : ${e.message}`);
  }
}

// INIT
function initReservations() {
  loadReservations();
  document.getElementById("btnSubmitAddReservation")?.addEventListener("click", addReservation);
  document.getElementById("btnSubmitEditReservation")?.addEventListener("click", editReservation);
}
