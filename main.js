const BACKEND_URL = "https://cobrazapbackend.onrender.com"; // Backend real

const authDiv = document.getElementById("auth");
const userDiv = document.getElementById("userArea");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const userEmailSpan = document.getElementById("userEmail");
const freeMessagesSpan = document.getElementById("freeMessages");
const subscriptionStatus = document.getElementById("subscriptionStatus");

const messagesDiv = document.getElementById("messages");
const userMessageInput = document.getElementById("userMessage");
const sendBtn = document.getElementById("sendBtn");

const monthlyBtn = document.getElementById("monthlyPlan");
const annualBtn = document.getElementById("annualPlan");

const popup = document.getElementById("popup");
const countdownEl = document.getElementById("countdown");
const closePopup = document.getElementById("closePopup");
const socialProof = document.getElementById("socialProof");

let countdownTime = 600; // 10 minutos

// Login / Cadastro
loginBtn.addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  if(!email || !password) return alert("Preencha todos os campos");

  try {
    const res = await fetch(${BACKEND_URL}/auth/login, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,password})
    });
    const data = await res.json();
    if(data.error) return alert(data.error);

    authDiv.style.display="none";
    userDiv.style.display="block";
    userEmailSpan.textContent=email;
    freeMessagesSpan.textContent=data.freeMessages;
    subscriptionStatus.textContent = data.isPremium ? Você é premium até ${data.premiumExpires} : "Você ainda não é premium";

    popup.classList.remove("hidden");
    startCountdown();
  } catch(err) {
    alert("Erro ao conectar com backend");
    console.error(err);
  }
});

// Logout
logoutBtn.addEventListener("click", ()=>{
  authDiv.style.display="block";
  userDiv.style.display="none";
  emailInput.value="";
  passwordInput.value="";
});

// Pagamento
monthlyBtn.addEventListener("click", ()=> window.open("https://mpago.la/2Yu3yZr","_blank"));
annualBtn.addEventListener("click", ()=> window.open("https://mpago.la/2HoD1Ke","_blank"));

// Chat IA
sendBtn.addEventListener("click", async ()=>{
  const message = userMessageInput.value.trim();
  if(!message) return;
  appendMessage("Você", message);
  userMessageInput.value="";

  try {
    const res = await fetch(${BACKEND_URL}/chat, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({message})
    });
    const data = await res.json();
    appendMessage("CobraZap IA", data.response);
  } catch(err){
    appendMessage("CobraZap IA", "Erro ao processar mensagem");
    console.error(err);
  }
});

function appendMessage(sender, text){
  const msg = document.createElement("div");
  msg.innerHTML = <strong>${sender}:</strong> ${text};
  messagesDiv.appendChild(msg);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Pop-up de urgência
closePopup.addEventListener("click", ()=> popup.classList.add("hidden"));

function startCountdown(){
  const interval = setInterval(()=>{
    if(countdownTime<=0){
      clearInterval(interval);
      popup.classList.add("hidden");
    } else {
      const min = Math.floor(countdownTime/60);
      const sec = countdownTime%60;
      countdownEl.textContent = ${min.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')};
      countdownTime--;
    }
  },1000);
}

// Prova social dinâmica
setInterval(()=>{
  const randomUsers = Math.floor(100 + Math.random()*50);
  socialProof.textContent = 💬 ${randomUsers} pessoas usando o CobraZap IA agora!;
},5000);