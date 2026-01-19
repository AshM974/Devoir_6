async function loadCatways() {
  const tbody = document.getElementById("catwaysList");
  tbody.innerHTML = "<tr><td colspan='3'>Chargement...</td></tr>";

  try {
    const res = await apiFetch("/catways");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const catways = await res.json();

    if (!catways.length) {
      tbody.innerHTML = "<tr><td colspan='3'>Aucun catway</td></tr>";
      return;
    }

    tbody.innerHTML = catways.map(c => `
      <tr>
        <td>${c.catwayNumber || ""}</td>
        <td>${c.catwayType || ""}</td>
        <td>${c.catwayState || ""}</td>
      </tr>
    `).join("");
  } catch (e) {
    tbody.innerHTML = `<tr><td colspan='3'>Erreur: ${e.message}</td></tr>`;
  }
}

// Ajouter un Catways
async function addCatway() {
    const catwayNumber = document.getElementById("addCatwayNumber").value;
    const catwayType = document.getElementById("addCatwayType").value;
    const catwayState = document.getElementById("addCatwayState").value;

    if (!catwayNumber || !catwayType || !catwayState) {
        log("Tous les champs sont requis.");
        return;
    }   

    try {
        const res = await fetch("/catways", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ catwayNumber, catwayType, catwayState })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(`HTTP ${res.status}`); 

        log("Catway ajouté avec succès.");

 // fermer popup
        document.getElementById("modalAddCatway").close(); 

 // rafraîchir liste
        await loadCatways();

// vider champs
        document.getElementById("addCatwayNumber").value = "";
        document.getElementById("addCatwayType").value = "";
        document.getElementById("addCatwayState").value = "";

  } catch (err) {
        log(`Erreur lors de l'ajout du catway : ${err.message}`);
    }
}

// Modifier CATWAY (modalEditCatway)
document.getElementById("btnSubmitEditCatway")?.addEventListener("click", async () => {
  const number = document.getElementById("editCatwayNumber").value.trim();
  const state = document.getElementById("editCatwayState").value.trim();
  if (!number || !state) return log("Numéro et état requis.");

  try {
    const res = await fetch(`/catways/${encodeURIComponent(number)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ catwayState: state })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

    log(`Catway ${number} modifié.`);
    document.getElementById("modalEditCatway").close();
    await loadCatways();
  } catch (e) {
    log(`Erreur modification : ${e.message}`);
  }
});


function initCatways() {
  loadCatways();
  document.getElementById("btnSubmitAddCatway")?.addEventListener("click", addCatway);
}


// Quand j'ouvre "Modifier un catway"
document.getElementById("btnOpenEditCatway")?.addEventListener("click", () => {
  currentEditTarget = "catway";
  log("Mode édition : catway. Mets le numéro dans 'ID / Numéro' et le JSON dans la zone.");
});

// Quand j'ouvre "Supprimer un catway"
document.getElementById("btnOpenDeleteCatway")?.addEventListener("click", () => {
  currentDeleteTarget = "catway";
  log("Mode suppression : catway. Mets le numéro du catway à supprimer.");
});


