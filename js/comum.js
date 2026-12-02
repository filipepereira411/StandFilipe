"use strict";

/* Utilidades partilhadas entre a listagem e a ficha de viatura. */

const CORES_CARRO = {
  "Branco": "#eef1f4",
  "Preto": "#1d2229",
  "Cinzento": "#8d959f",
  "Prata": "#c6ccd4",
  "Azul": "#2c5c9c",
  "Vermelho": "#b32b23",
  "Laranja": "#d2681f",
  "Bege": "#cdbfa3"
};

function escaparHtml(valor) {
  return String(valor == null ? "" : valor)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatarPreco(valor) {
  return Number(valor).toLocaleString("pt-PT") + " €";
}

function formatarKm(valor) {
  if (!valor) return "0 km";
  return Number(valor).toLocaleString("pt-PT") + " km";
}

function formatarData(iso) {
  if (!iso) return "";
  const partes = String(iso).split("-");
  if (partes.length !== 3) return iso;
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function formatarCilindrada(valor) {
  if (!valor) return "Elétrico";
  return Number(valor).toLocaleString("pt-PT") + " cm³";
}

function formatarPotencia(valor) {
  return valor ? valor + " cv" : "—";
}

/* ---------- Silhuetas SVG (sem imagens externas, funcionam offline) ---------- */

const FORMAS_CARRO = {
  citadino: {
    corpo: "M70 282 L74 232 Q78 210 108 204 L206 198 Q236 152 300 146 L384 146 Q444 152 480 200 L556 208 Q576 212 578 236 L580 282 Q580 292 568 292 L82 292 Q70 292 70 282 Z",
    cabine: "M214 196 Q240 162 300 156 L380 156 Q430 162 462 198 Z",
    colunas: ["M300 156 L300 198", "M360 157 L360 198"],
    linha: "M96 226 L570 232",
    farol: "M552 214 h22 a6 6 0 0 1 6 6 v8 h-28 z"
  },
  suv: {
    corpo: "M64 284 L70 224 Q74 198 108 190 L200 184 Q232 118 306 112 L392 112 Q458 118 492 186 L560 194 Q586 200 588 228 L590 284 Q590 294 576 294 L78 294 Q64 294 64 284 Z",
    cabine: "M210 186 Q240 130 306 124 L392 124 Q446 130 478 186 Z",
    colunas: ["M306 124 L306 186", "M372 125 L372 186"],
    linha: "M92 214 L580 220",
    farol: "M562 200 h20 a6 6 0 0 1 6 6 v8 h-26 z"
  },
  berlina: {
    corpo: "M58 282 L64 238 Q70 216 100 210 L198 202 Q230 146 306 140 L400 140 Q468 148 502 206 L560 214 Q590 218 592 242 L592 282 Q592 292 578 292 L72 292 Q58 292 58 282 Z",
    cabine: "M208 202 Q240 154 306 148 L398 148 Q452 154 486 202 Z",
    colunas: ["M306 148 L306 202", "M372 149 L372 202"],
    linha: "M88 232 L584 238",
    farol: "M566 220 h21 a6 6 0 0 1 6 6 v8 h-27 z"
  },
  coupe: {
    corpo: "M56 284 L62 244 Q68 226 100 220 L200 214 Q244 158 322 154 L404 156 Q470 168 510 222 L568 230 Q596 236 596 258 L596 284 Q596 292 582 292 L72 292 Q56 292 56 284 Z",
    cabine: "M210 214 Q250 168 322 164 L402 166 Q456 174 492 216 Z",
    colunas: ["M322 164 L322 214", "M386 165 L386 215"],
    linha: "M86 246 L588 252",
    farol: "M570 236 h20 a6 6 0 0 1 6 6 v7 h-26 z"
  },
  comercial: {
    corpo: "M74 286 L78 156 Q80 132 108 128 L470 128 Q520 132 540 170 L566 214 Q574 224 574 244 L574 286 Q574 294 562 294 L88 294 Q74 294 74 286 Z",
    cabine: "M104 150 L104 214 L214 214 L214 150 Z",
    colunas: ["M214 150 L214 214"],
    linha: "M100 250 L566 254",
    farol: "M536 222 h22 a6 6 0 0 1 6 6 v9 h-28 z"
  }
};

let contadorSvg = 0;

function svgCarro(tipo, cor, opcoes) {
  const forma = FORMAS_CARRO[tipo] || FORMAS_CARRO.citadino;
  const principal = CORES_CARRO[cor] || CORES_CARRO.Cinzento;
  const id = "sf-carro-" + (++contadorSvg);
  const escuro = "rgba(0,0,0,0.22)";
  const vidro = "rgba(24,38,54,0.88)";
  const extras = opcoes && opcoes.compacto ? "" : "";
  const rodas = [[190, 288], [478, 288]].map(function (posicao) {
    return (
      '<g>' +
        '<circle cx="' + posicao[0] + '" cy="' + posicao[1] + '" r="37" fill="#151a20"/>' +
        '<circle cx="' + posicao[0] + '" cy="' + posicao[1] + '" r="19" fill="#b8c0c9"/>' +
        '<circle cx="' + posicao[0] + '" cy="' + posicao[1] + '" r="6" fill="#6d757e"/>' +
      '</g>'
    );
  }).join("");
  return (
    '<svg class="carro-svg" viewBox="0 0 640 360" role="img" aria-label="Silhueta ilustrativa de viatura">' +
      '<defs>' +
        '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#e3e9f0"/>' +
          '<stop offset="1" stop-color="#f7f9fb"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<rect width="640" height="360" fill="url(#' + id + ')"/>' +
      '<circle cx="520" cy="80" r="120" fill="' + principal + '" opacity="0.08"/>' +
      '<circle cx="120" cy="300" r="150" fill="' + principal + '" opacity="0.06"/>' +
      '<line x1="0" y1="322" x2="640" y2="322" stroke="#cfd7e0" stroke-width="2"/>' +
      '<ellipse cx="325" cy="306" rx="245" ry="16" fill="rgba(16,24,32,0.16)"/>' +
      '<path d="' + forma.corpo + '" fill="' + principal + '" stroke="' + escuro + '" stroke-width="2"/>' +
      '<path d="' + forma.cabine + '" fill="' + vidro + '"/>' +
      forma.colunas.map(function (d) {
        return '<path d="' + d + '" stroke="' + principal + '" stroke-width="5" opacity="0.9"/>';
      }).join("") +
      '<path d="' + forma.linha + '" stroke="rgba(255,255,255,0.55)" stroke-width="3"/>' +
      '<path d="' + forma.farol + '" fill="#ffe9a8" opacity="0.9"/>' +
      '<rect x="76" y="252" width="18" height="10" rx="4" fill="#c0392b" opacity="0.85"/>' +
      rodas +
      extras +
    '</svg>'
  );
}

/* ---------- Favoritos (localStorage) ---------- */

const CHAVE_FAVORITOS = "sf-favoritos";

function lerFavoritos() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS) || "[]");
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    return [];
  }
}

function guardarFavoritos(lista) {
  try {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
  } catch (erro) {
    /* modo privado: favoritos só duram a sessão */
  }
  atualizarContadorFavoritos();
  document.dispatchEvent(new CustomEvent("favoritos:mudou"));
}

function eFavorito(id) {
  return lerFavoritos().indexOf(id) !== -1;
}

function alternarFavorito(id) {
  const lista = lerFavoritos();
  const indice = lista.indexOf(id);
  if (indice === -1) lista.push(id);
  else lista.splice(indice, 1);
  guardarFavoritos(lista);
  return indice === -1;
}

function atualizarContadorFavoritos() {
  const total = lerFavoritos().length;
  document.querySelectorAll("[data-contador-favoritos]").forEach(function (elemento) {
    elemento.textContent = String(total);
    elemento.setAttribute("aria-label", total + " favoritos");
  });
}

/* ---------- Pequenos avisos ---------- */

function mostrarAviso(mensagem, tipo) {
  let zona = document.getElementById("avisos");
  if (!zona) {
    zona = document.createElement("div");
    zona.id = "avisos";
    zona.setAttribute("role", "status");
    zona.setAttribute("aria-live", "polite");
    document.body.appendChild(zona);
  }
  const aviso = document.createElement("div");
  aviso.className = "aviso" + (tipo === "erro" ? " aviso-erro" : "");
  aviso.textContent = mensagem;
  zona.appendChild(aviso);
  window.setTimeout(function () {
    aviso.classList.add("sair");
    window.setTimeout(function () { aviso.remove(); }, 300);
  }, 3200);
}

/* ---------- Arranque comum ---------- */

document.addEventListener("DOMContentLoaded", function () {
  atualizarContadorFavoritos();
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
  const botaoMenu = document.getElementById("abrir-menu");
  if (botaoMenu) {
    botaoMenu.addEventListener("click", function () {
      const nav = document.getElementById("nav-principal");
      if (nav) nav.classList.toggle("aberto");
    });
  }
});
