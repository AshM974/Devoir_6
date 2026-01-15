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

    tbody.innerHTML = reservations.map(r => `
      <tr>
        <td>${r.catwayNumber || ""}</td>
        <td>${r.clientName || ""}</td>
        <td>${r.startDate ? new Date(r.startDate).toLocaleString("fr-FR") : ""}</td>
        <td>${r.endDate ? new Date(r.endDate).toLocaleString("fr-FR") : ""}</td>
      </tr>
    `).join("");
  } catch (e) {
    tbody.innerHTML = `<tr><td colspan='4'>Erreur: ${e.message}</td></tr>`;
  }
};

/* Ajouter une réservation */
async function addReservation() {
const catwayNumber = document.getElementById("addCatwayNumber").value;
const clientName = document.getElementById("addClientName").value;
const date = document.getElementById("addResDate").value;
    if (!catwayNumber || !clientName || !date) {
        log("Tous les champs sont requis.");
        return;
    }

    try{
        const res = await fetch("/reservations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ catwayNumber, clientName, startDate: date, endDate: date })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        log("Réservation ajoutée avec succès.");
    // fermer popup 
        document.getElementById("modalAddReservation").close();
    // rafraîchir liste
        await loadReservations();
    // vider champs
        document.getElementById("addCatwayNumber").value = "";
        document.getElementById("addClientName").value = "";
        document.getElementById("addResDate").value = "";
    } catch (e) {
        log(`Erreur lors de l'ajout de la réservation : ${e.message}`);    
    }
}

function initReservations() {
  loadReservations();
  document.getElementById("btnSubmitAddReservation")?.addEventListener("click", addReservation);
}


document.addEventListener("DOMContentLoaded", () => {
    loadReservations();
});
