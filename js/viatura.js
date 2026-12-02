"use strict";

/* Ficha de viatura: galeria, especificações, contacto e semelhantes. */

let viaturaAtual = null;
let vistaAtual = 0;

function obtenerViatura() {
  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) return null;
  return viaturas().filter(function (v) { return v.id === id; })[0] || null;
}

function viaturas() {
  return Array.isArray(window.VIATURAS) ? window.VIATURAS : [];
}

function especificacoes(v) {
  return [
    ["Marca", v.marca],
    ["Modelo", v.modelo],
    ["Versão", v.versao],
    ["Ano", v.ano],
    ["Quilómetros", formatarKm(v.km)],
    ["Combustível", v.combustivel],
    ["Caixa", v.caixa],
    ["Potência", formatarPotencia(v.potencia)],
    ["Cilindrada", formatarCilindrada(v.cilindrada)],
    ["Carroçaria", v.carrocaria],
    ["Cor", v.cor],
    ["Portas", v.portas],
    ["Lugares", v.lugares],
    ["Estado", v.estado],
    ["Origem", v.origem],
    ["Localização", v.localidade + " (" + v.distrito + ")"],
    ["Matrícula", v.matricula],
    ["Anúncio", formatarData(v.data)]
  ];
}

function desenharGaleria(v) {
  const principal = document.getElementById("galeria-principal");
  const miniaturas = document.getElementById("galeria-miniaturas");
  principal.className = "galeria-principal vista-" + vistaAtual;
  principal.innerHTML = svgCarro(v.tipo, v.cor);
  miniaturas.innerHTML = "";
  [0, 1, 2].forEach(function (indice) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "miniatura vista-" + indice + (indice === vistaAtual ? " ativa" : "");
    botao.setAttribute("aria-label", ["Vista geral", "Detalhe frontal", "Detalhe traseiro"][indice]);
    botao.setAttribute("aria-pressed", indice === vistaAtual ? "true" : "false");
    botao.innerHTML = svgCarro(v.tipo, v.cor);
    botao.addEventListener("click", function () {
      vistaAtual = indice;
      desenharGaleria(v);
    });
    miniaturas.appendChild(botao);
  });
}

function desenharEspecificacoes(v) {
  document.getElementById("especificacoes").innerHTML = especificacoes(v).map(function (par) {
    return "<div><dt>" + escaparHtml(par[0]) + "</dt><dd>" + escaparHtml(par[1]) + "</dd></div>";
  }).join("");
}

function desenharEquipamento(v) {
  document.getElementById("equipamento").innerHTML = (v.equipamento || []).map(function (item) {
    return "<li>" + escaparHtml(item) + "</li>";
  }).join("");
}

function desenharDadosRapidos(v) {
  const dados = [
    formatarKm(v.km),
    String(v.ano),
    v.combustivel,
    v.caixa
  ];
  document.getElementById("dados-viatura").innerHTML = dados.map(function (dado) {
    return "<li>" + escaparHtml(dado) + "</li>";
  }).join("");
}

function simularMensalidade(preco) {
  const entrada = preco * 0.2;
  const meses = 60;
  const valor = Math.round(((preco - entrada) * 1.06) / meses / 5) * 5;
  return "Desde " + formatarPreco(valor) + "/mês · 60 meses, 20% de entrada (simulação).";
}

function atualizarFavorito() {
  const botao = document.getElementById("favorito-detalhe");
  const texto = document.getElementById("texto-favorito");
  if (!viaturaAtual) return;
  const favorito = eFavorito(viaturaAtual.id);
  botao.classList.toggle("ativo", favorito);
  botao.setAttribute("aria-pressed", favorito ? "true" : "false");
  texto.textContent = favorito ? "Guardado" : "Guardar";
}

function cartaoSemelhante(v) {
  return (
    '<article class="cartao-viatura">' +
      '<div class="cartao-imagem">' +
        '<a href="viatura.html?id=' + encodeURIComponent(v.id) + '" tabindex="-1" aria-hidden="true">' +
          svgCarro(v.tipo, v.cor) +
        '</a>' +
      '</div>' +
      '<div class="cartao-corpo">' +
        '<h3 class="cartao-titulo"><a href="viatura.html?id=' + encodeURIComponent(v.id) + '">' + escaparHtml(v.marca) + " " + escaparHtml(v.modelo) + '</a></h3>' +
        '<p class="cartao-versao">' + escaparHtml(v.versao) + '</p>' +
        '<p class="cartao-preco">' + formatarPreco(v.preco) + '</p>' +
        '<ul class="cartao-meta">' +
          '<li>' + formatarKm(v.km) + '</li>' +
          '<li>' + v.ano + '</li>' +
          '<li>' + escaparHtml(v.combustivel) + '</li>' +
        '</ul>' +
      '</div>' +
    '</article>'
  );
}

function desenharSemelhantes(v) {
  const candidatos = viaturas().filter(function (outra) {
    return outra.id !== v.id && (outra.tipo === v.tipo || outra.marca === v.marca);
  }).slice(0, 3);
  document.getElementById("semelhantes").innerHTML = candidatos.map(cartaoSemelhante).join("");
}

function preencherFormulario(v) {
  document.getElementById("contacto-viatura").value = v.marca + " " + v.modelo + " — " + v.versao;
}

function ligarContacto() {
  const formulario = document.getElementById("form-contacto");
  const erro = document.getElementById("erro-formulario");
  const sucesso = document.getElementById("sucesso-formulario");

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    erro.hidden = true;
    sucesso.hidden = true;

    const nome = document.getElementById("contacto-nome");
    const email = document.getElementById("contacto-email");
    const mensagem = document.getElementById("contacto-mensagem");
    const consentimento = document.getElementById("contacto-consentimento");

    if (nome.value.trim().length < 2) {
      erro.textContent = "Indique o seu nome.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      erro.textContent = "Indique um email válido.";
    } else if (mensagem.value.trim().length < 10) {
      erro.textContent = "Escreva uma mensagem com pelo menos 10 caracteres.";
    } else if (!consentimento.checked) {
      erro.textContent = "É necessário aceitar o contacto para enviar o pedido.";
    }

    if (erro.textContent) {
      erro.hidden = false;
      return;
    }

    SF.registarPedido({
      viaturaId: viaturaAtual.id,
      viatura: viaturaAtual.marca + " " + viaturaAtual.modelo + " — " + viaturaAtual.versao,
      nome: nome.value.trim(),
      email: email.value.trim(),
      telefone: document.getElementById("contacto-telefone").value.trim(),
      mensagem: mensagem.value.trim()
    });

    sucesso.hidden = false;
    formulario.reset();
    preencherFormulario(viaturaAtual);
    mostrarAviso("Pedido de informação registado (demonstração).");
  });
}

function mostrarFicha(v) {
  document.getElementById("ficha-conteudo").hidden = false;
  document.getElementById("nao-encontrada").hidden = true;

  document.title = v.marca + " " + v.modelo + " " + v.versao + " — StandFilipe";
  document.getElementById("migalha-marca").textContent = v.marca;
  document.getElementById("migalha-marca").href = "index.html?marca=" + encodeURIComponent(v.marca);
  document.getElementById("migalha-viatura").textContent = v.modelo;

  document.getElementById("titulo-viatura").textContent = v.marca + " " + v.modelo;
  document.getElementById("versao-viatura").textContent = v.versao;
  document.getElementById("preco-viatura").textContent = formatarPreco(v.preco);
  document.getElementById("mensalidade-viatura").textContent = simularMensalidade(v.preco);
  document.getElementById("selo-viatura").textContent = (v.destaque ? "Destaque · " : "") + v.estado + " · " + v.garantia + " de garantia";
  document.getElementById("descricao").textContent = v.descricao;

  desenharGaleria(v);
  desenharDadosRapidos(v);
  desenharEspecificacoes(v);
  desenharEquipamento(v);
  desenharSemelhantes(v);
  preencherFormulario(v);
  atualizarFavorito();

  document.getElementById("favorito-detalhe").addEventListener("click", function () {
    const adicionado = alternarFavorito(v.id);
    atualizarFavorito();
    mostrarAviso(adicionado ? "Adicionado aos favoritos." : "Removido dos favoritos.");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  viaturaAtual = obtenerViatura();
  if (!viaturaAtual) {
    document.getElementById("nao-encontrada").hidden = false;
    return;
  }
  mostrarFicha(viaturaAtual);
  ligarContacto();
});
