const loginSection = document.getElementById("login");
const registerSection = document.getElementById("register");
const homeSection = document.getElementById("home");

const toRegister = document.getElementById("toRegister");
const toLogin = document.getElementById("toLogin");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginMsg = document.getElementById("loginMsg");
const regMsg = document.getElementById("regMsg");

const who = document.getElementById("who");
const logoutBtn = document.getElementById("logoutBtn");
const forgotBtn = document.getElementById("forgotBtn");

function getUsers(){
  return JSON.parse(localStorage.getItem("users_v1")) || [];
}
function saveUsers(users){
  localStorage.setItem("users_v1", JSON.stringify(users));
}

function setSession(email){
  localStorage.setItem("session_v1", JSON.stringify({ email }));
}
function getSession(){
  return JSON.parse(localStorage.getItem("session_v1"));
}
function clearSession(){
  localStorage.removeItem("session_v1");
}

function show(section){
  loginSection.classList.add("hidden");
  registerSection.classList.add("hidden");
  homeSection.classList.add("hidden");
  section.classList.remove("hidden");
  loginMsg.textContent = "";
  regMsg.textContent = "";
}

function hashPass(pass){
  // Simulação simples (não é seguro em produção)
  return btoa(pass);
}

function start(){
  const session = getSession();
  if (session?.email){
    const user = getUsers().find(u => u.email === session.email);
    if (user){
      who.textContent = `${user.name} • ${user.email}`;
      show(homeSection);
      return;
    }
    clearSession();
  }
  show(loginSection);
}

toRegister.addEventListener("click", () => show(registerSection));
toLogin.addEventListener("click", () => show(loginSection));

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const pass = document.getElementById("regPass").value;

  const users = getUsers();
  if (users.some(u => u.email === email)){
    regMsg.textContent = "⚠️ Esse email já está cadastrado. Faça login.";
    return;
  }

  users.push({ name, email, pass: hashPass(pass), createdAt: Date.now() });
  saveUsers(users);

  regMsg.textContent = "✅ Conta criada! Você já pode fazer login.";
  registerForm.reset();

  // volta para login
  setTimeout(() => show(loginSection), 600);
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const pass = document.getElementById("loginPass").value;

  const user = getUsers().find(u => u.email === email);

  if (!user || user.pass !== hashPass(pass)){
    loginMsg.textContent = "❌ Email ou senha inválidos.";
    return;
  }

  setSession(email);
  who.textContent = `${user.name} • ${user.email}`;
  loginForm.reset();
  show(homeSection);
});

logoutBtn.addEventListener("click", () => {
  clearSession();
  show(loginSection);
});

forgotBtn.addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  if (!email){
    loginMsg.textContent = "Digite seu email para simular a recuperação.";
    return;
  }
  loginMsg.textContent = "📩 Se este email existir, enviaremos instruções (simulação).";
});

start();
