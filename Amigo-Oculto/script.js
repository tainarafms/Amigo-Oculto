// ====== CONFIGURAÇÃO ======
const NOMES = ["Tainara", "Luís", "Isabeli", "Fernanda"];
const SEMENTE = 2812; // troque este número para mudar o resultado do sorteio
const CHAVE = "amigoOculto2026";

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

function revelar(nome) {
  document.getElementById("resultado").textContent = SORTEIO[nome];
  mostrar("tela3");
}

function lembrado() {
  try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
}

document.getElementById("btnDescubra").addEventListener("click", () => {
  const salvo = lembrado();
  if (salvo && SORTEIO[salvo]) revelar(salvo);
  else mostrar("tela2");
});

const lista = document.getElementById("listaNomes");
NOMES.forEach(nome => {
  const b = document.createElement("button");
  b.textContent = nome;
  b.addEventListener("click", () => {
    if (!confirm("Você é " + nome + "?")) return;
    try { localStorage.setItem(CHAVE, nome); } catch (e) {}
    revelar(nome);
  });
  lista.appendChild(b);
});

// ====== NEVE ======
for (let i = 0; i < 30; i++) {
  const f = document.createElement("div");
  f.className = "floco";
  f.textContent = "❄";
  f.style.left = Math.random() * 100 + "vw";
  f.style.fontSize = 10 + Math.random() * 14 + "px";
  f.style.animationDuration = 6 + Math.random() * 8 + "s";
  f.style.animationDelay = -Math.random() * 10 + "s";
  document.body.appendChild(f);
}