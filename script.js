// Quotes array
const quotes = [
  "Believe you can and you're halfway there.",
  "Push yourself, because no one else will do it for you.",
  "Dream it. Wish it. Do it.",
  "Great things never come from comfort zones.",
  "Success doesn't just find you. You have to go out and get it."
];

// Show page function
function showPage(id) {
  document.querySelectorAll('.container').forEach(c => c.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

// Sign up
function signup() {
  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let pass = document.getElementById("signupPass").value;
  let confirm = document.getElementById("signupConfirm").value;

  if (!name || !email || !pass) {
    alert("Please fill all fields");
    return;
  }
  if (pass !== confirm) {
    alert("Passwords do not match");
    return;
  }
  localStorage.setItem("user", JSON.stringify({ name, email, pass }));
  alert("Sign up successful! Please login.");
  showPage('login');
}

// Login
function login() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPass").value;
  let user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.pass === pass) {
    document.getElementById("userName").innerText = user.name;
    showPage('dashboard');
  } else {
    alert("Invalid credentials");
  }
}

// New Quote
function newQuote() {
  let random = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("quoteBox").innerText = random;
}

// Logout
function logout() {
  if (confirm("Are you sure you want to logout?")) {
    showPage('landing');
  }
}
