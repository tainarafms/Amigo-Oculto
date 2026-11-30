// ====== CONFIGURAÇÃO ======
const NOMES = ["Tainara", "Luís", "Isabeli", "Fernanda"];
const CORES = ["#e0524f", "#f7e27b", "#4aa3df", "#7ccf8a"];
const SEMENTE = 100015; // trocar este número muda o resultado do sorteio
const CHAVE = "amigoOculto2026-valendo"; // trocar esta chave faz o site perguntar o nome de novo

const FALAS_NOEL = [
  "Toque em mim!",
  "Ho ho ho!",
  "Cadê o meu biscoito?",
  "Fui eu que sorteei!",
  "Não vale espiar!",
  "Já fez a sua lista?",
  "As renas estão de olho.",
  "Sou o Noel, não o Google!",
  "Esse segredo é só seu."
];

const FRASES_RESULTADO = [
  "Agora é caprichar no presente e na cara de paisagem.",
  "Dica: pense no que a pessoa gosta, não no que você gosta.",
  "Guarde esse segredo a sete chaves.",
  "Se contar pra alguém, o Papai Noel corta o seu Wi-Fi."
];

const FRASES_SUSPENSE = [
  "Chamando os duendes...",
  "Embaralhando os nomes...",
  "Perguntando pro Papai Noel...",
  "Consultando as renas...",
  "Quase lá..."
];

// ====== SORTEIO (todos os celulares chegam no mesmo resultado) ======
function gerador(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sortear() {
  const rand = gerador(SEMENTE);
  const roda = [...NOMES];
  for (let i = roda.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [roda[i], roda[j]] = [roda[j], roda[i]];
  }
  // cada um tira o próximo da roda: ninguém tira a si mesmo nem repete
  const resultado = {};
  roda.forEach((nome, i) => {
    resultado[nome] = roda[(i + 1) % roda.length];
  });
  return resultado;
}

const SORTEIO = sortear();

// ====== TELAS ======
function mostrar(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

function lembrado() {
  try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
}

function revelar(nome, jaViu) {
  const indice = NOMES.indexOf(nome);
  document.getElementById("resultado").textContent = SORTEIO[nome];
  document.getElementById("fraseResultado").textContent = jaViu
    ? "Já te contei, esqueceu? Continua sendo essa pessoa."
    : FRASES_RESULTADO[indice % FRASES_RESULTADO.length];
  mostrar("tela3");
  if (!jaViu) confete();
}

// ====== SUSPENSE ======
function sortearComSuspense(nome) {
  const roleta = document.getElementById("roleta");
  const frase = document.getElementById("fraseSuspense");
  mostrar("telaSorteio");

  let passos = 0;
  const total = 28;
  const timer = setInterval(() => {
    roleta.textContent = NOMES[Math.floor(Math.random() * NOMES.length)];
    frase.textContent = FRASES_SUSPENSE[Math.floor(passos / 6) % FRASES_SUSPENSE.length];
    passos++;
    if (passos >= total) {
      clearInterval(timer);
      roleta.textContent = SORTEIO[nome];
      setTimeout(() => revelar(nome, false), 700);
    }
  }, 100);
}

// ====== CONFETE ======
function confete() {
  const cores = ["#c9433f", "#f7e27b", "#7ccf8a", "#ffffff", "#4aa3df"];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement("div");
    c.className = "confete";
    c.style.background = cores[Math.floor(Math.random() * cores.length)];
    if (i % 3 === 0) {
      c.style.width = "9px";
      c.style.height = "9px";
      c.style.borderRadius = "50%";
    } else {
      c.style.width = "8px";
      c.style.height = "13px";
    }
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = 2 + Math.random() * 2.5 + "s";
    c.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5500);
  }
}

// ====== JANELA DE CONFIRMAÇÃO ======
let nomeEscolhido = null;
const modal = document.getElementById("modal");

function abrirModal(nome) {
  nomeEscolhido = nome;
  document.getElementById("modalTexto").textContent =
    "Você é mesmo " + nome + "? Se estiver mentindo, o Papai Noel vai saber.";
  modal.classList.add("aberto");
}

document.getElementById("modalSim").addEventListener("click", () => {
  modal.classList.remove("aberto");
  try { localStorage.setItem(CHAVE, nomeEscolhido); } catch (e) {}
  sortearComSuspense(nomeEscolhido);
});

document.getElementById("modalNao").addEventListener("click", () => {
  modal.classList.remove("aberto");
});

// ====== BOTÕES ======
document.getElementById("btnDescubra").addEventListener("click", () => {
  const salvo = lembrado();
  if (salvo && SORTEIO[salvo]) revelar(salvo, true);
  else mostrar("tela2");
});

document.getElementById("btnEsconder").addEventListener("click", () => {
  mostrar("tela1");
});

const lista = document.getElementById("listaNomes");
NOMES.forEach((nome, i) => {
  const b = document.createElement("button");
  b.textContent = nome;
  b.style.setProperty("--cor", CORES[i % CORES.length]);
  b.addEventListener("click", () => abrirModal(nome));
  lista.appendChild(b);
});

// ====== PAPAI NOEL CLICÁVEL ======
const santa = document.getElementById("santa");
const balao = document.getElementById("balao");
let falaAtual = 0;

santa.addEventListener("click", () => {
  falaAtual = (falaAtual + 1) % FALAS_NOEL.length;
  balao.textContent = FALAS_NOEL[falaAtual];
  balao.classList.remove("troca");
  santa.classList.remove("ri");
  void balao.offsetWidth; // reinicia as animações
  balao.classList.add("troca");
  santa.classList.add("ri");
});

// ====== NEVE ======
for (let i = 0; i < 30; i++) {
  const f = document.createElement("div");
  const tamanho = 3 + Math.random() * 5;
  f.className = "floco";
  f.style.width = tamanho + "px";
  f.style.height = tamanho + "px";
  f.style.left = Math.random() * 100 + "vw";
  f.style.animationDuration = 6 + Math.random() * 8 + "s";
  f.style.animationDelay = -Math.random() * 10 + "s";
  document.body.appendChild(f);
}
