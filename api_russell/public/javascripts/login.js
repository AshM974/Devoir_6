// Rediriger vers le dashboard si déjà connecté
const existingToken = localStorage.getItem("token");
if (existingToken && existingToken !== "undefined" && existingToken !== "null") {
  window.location.replace("/dashboard.html");
}

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  let response;
  try {
    response = await fetch("/users/authenticate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include", // au cas où le backend utilise aussi des cookies
    });
  } catch (err) {
    console.error(err);
    alert("Erreur réseau. Vérifie que le serveur est lancé.");
    return;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    alert(data.message || "Identifiants incorrects");
    return;
  }

  // ✅ Supporte plusieurs noms possibles (selon backend)
  const token =
    data.token ||
    data.accessToken ||
    data.jwt ||
    data?.data?.token ||
    data?.data?.accessToken;

  if (!token) {
    console.error("Réponse /users/authenticate sans token:", data);
    alert("Connexion OK mais token absent. Regarde la console (F12).");
    return;
  }

  localStorage.setItem("token", token);
  window.location.assign("/dashboard.html");
});
