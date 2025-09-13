document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value.toLowerCase();
  const password = document.getElementById("password").value;

  const validUsers = ["afrina", "admin", "victim", "volunteer"];

  if (validUsers.includes(username) && password === "1234") {
    window.location.href = "state.html"; // ✅ Redirect to state selection page
  } else {
    document.getElementById("errorMsg").textContent = "Invalid credentials. Try again.";
  }
});
