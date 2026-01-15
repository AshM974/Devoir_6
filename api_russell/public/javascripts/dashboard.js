const APP_NAME="api_russell"

async function loadUsers() {
  const tbody = document.getElementById("dbList");
  tbody.innerHTML = "<tr><td colspan='5'>Chargement...</td></tr>";

  try {
    const res = await fetch("/users"); 
    const users = await res.json();

    tbody.innerHTML = users.map(u => `
      <tr>
        <td>${u._id}</td>
        <td>${u.name}</td>
        <td>${u.firstname || ""}</td>
        <td>${u.email}</td>
        <td>${new Date(u.createdAt).toLocaleString("fr-FR")}</td>
      </tr>
    `).join("");

  } catch (err) {
    tbody.innerHTML = `<tr><td colspan='5'>Erreur: ${err.message}</td></tr>`;
  }
}



function log(msg) {
  const out = document.getElementById("output");
  out.textContent = msg;
}

document.addEventListener("DOMContentLoaded", () => {
  loadUsers();
  initCatways();
  initReservations();
});
