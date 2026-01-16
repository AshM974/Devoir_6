// Rediriger vers le dashboard si déjà connecté
const token = localStorage.getItem("token");
if (token) {
  window.location.replace("/dashboard.html");
}

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const response = await fetch("/users/authenticate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    alert(data.message || "Identifiants incorrects");
    return;
  }

  localStorage.setItem("token", data.token);

  window.location.assign("/dashboard.html");
});
