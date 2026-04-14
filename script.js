const API_BASE = "https://authenticator-backend-uzzp.onrender.com";

function showSignup() {
  document.getElementById("signupPage").classList.remove("hidden");
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("homePage").classList.add("hidden");
  clearMessages();
}

function showLogin() {
  document.getElementById("signupPage").classList.add("hidden");
  document.getElementById("loginPage").classList.remove("hidden");
  document.getElementById("homePage").classList.add("hidden");
  clearMessages();
}

function showHome(user) {
  document.getElementById("signupPage").classList.add("hidden");
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("homePage").classList.remove("hidden");

  document.getElementById("homeName").textContent = user.name;
  document.getElementById("homeRoll").textContent = user.roll;
}

function clearMessages() {
  document.getElementById("signupMsg").textContent = "";
  document.getElementById("loginMsg").textContent = "";
}

function logout() {
  localStorage.removeItem("loggedInUser");
  showLogin();
}

async function signup() {
  clearMessages();

  const name = document.getElementById("signupName").value.trim();
  const roll = document.getElementById("signupRoll").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!name || !roll || !password) {
    document.getElementById("signupMsg").textContent = "Please fill all fields.";
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, roll, password })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      document.getElementById("signupMsg").textContent = data.message || "Signup failed.";
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(data.user));
    showHome(data.user);

    document.getElementById("signupName").value = "";
    document.getElementById("signupRoll").value = "";
    document.getElementById("signupPassword").value = "";
  } catch (error) {
    console.error("Signup error:", error);
    document.getElementById("signupMsg").textContent = "Could not connect to server.";
  }
}

async function login() {
  clearMessages();

  const roll = document.getElementById("loginRoll").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!roll || !password) {
    document.getElementById("loginMsg").textContent = "Please fill all fields.";
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ roll, password })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      document.getElementById("loginMsg").textContent = data.message || "Login failed.";
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(data.user));
    showHome(data.user);

    document.getElementById("loginRoll").value = "";
    document.getElementById("loginPassword").value = "";
  } catch (error) {
    console.error("Login error:", error);
    document.getElementById("loginMsg").textContent = "Could not connect to server.";
  }
}

window.onload = function () {
  const savedUser = localStorage.getItem("loggedInUser");

  if (savedUser) {
    try {
      showHome(JSON.parse(savedUser));
    } catch (error) {
      localStorage.removeItem("loggedInUser");
      showSignup();
    }
  } else {
    showSignup();
  }
};