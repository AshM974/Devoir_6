async function loadCatways() {
  const tbody = document.getElementById("catwaysList");
  if (!tbody) return;

  tbody.innerHTML = "<tr><td colspan='3'>Chargement...</td></tr>";

  try {
    const res = await apiFetch("/catways");
    const catways = await res.json().catch(() => []);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    if (!catways.length) {
      tbody.innerHTML = "<tr><td colspan='3'>Aucun catway</td></tr>";
      return;
    }

    tbody.innerHTML = catways
      .map(
        (c) => `
      <tr>
        <td>${c.catwayNumber ?? ""}</td>
        <td>${c.catwayType ?? ""}</td>
        <td>${c.catwayState ?? ""}</td>
      </tr>
    `
      )
      .join("");
  } catch (e) {
    tbody.innerHTML = `<tr><td colspan='3'>Erreur: ${e.message}</td></tr>`;
  }
}

// Ajouter un catway
async function addCatway() {
  const catwayNumber = document.getElementById("addCatwayNumber")?.value;
  const catwayType = document.getElementById("addCatwayType")?.value;
  const catwayState = document.getElementById("addCatwayState")?.value;

  if (!catwayNumber || !catwayType || !catwayState) {
    log("Tous les champs sont requis.");
    return;
  }

  try {
    const res = await apiFetch("/catways", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ catwayNumber, catwayType, catwayState }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

    log("Catway ajouté avec succès.");

    // fermer popup
    document.getElementById("modalAddCatway")?.close();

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

// Modifier un catway (selon brief : modifier seulement catwayState)
async function editCatway() {
  const number = document.getElementById("editCatwayNumber")?.value.trim();
  const state = document.getElementById("editCatwayState")?.value.trim();

  if (!number || !state) return log("Numéro et état requis.");

  try {
    const res = await apiFetch(`/catways/${encodeURIComponent(number)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ catwayState: state }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.message || `HTTP ${res.status}`);

    log(`Catway ${number} modifié.`);
    document.getElementById("modalEditCatway")?.close();
    await loadCatways();
  } catch (e) {
    log(`Erreur modification : ${e.message}`);
  }
}

function initCatways() {
  loadCatways();
  document.getElementById("btnSubmitAddCatway")?.addEventListener("click", addCatway);
  document.getElementById("btnSubmitEditCatway")?.addEventListener("click", editCatway);
}

