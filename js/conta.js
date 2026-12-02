"use strict";

/* Área de cliente: favoritos guardados e pedidos de informação. */

document.addEventListener("DOMContentLoaded", function () {
  const sessao = SF.exigir("cliente");
  if (!sessao) return;

  document.getElementById("nome-cliente").textContent = sessao.nome;
  document.getElementById("nome-cliente").title = sessao.email;

  const dados = document.getElementById("dados-conta");
  dados.innerHTML = [
    ["Nome", sessao.nome],
    ["Email", sessao.email],
    ["Perfil", sessao.perfil === "admin" ? "Administrador" : "Cliente"],
    ["Sessão desde", new Date(sessao.inicio).toLocaleString("pt-PT")]
  ].map(function (par) {
    return "<div><dt>" + escaparHtml(par[0]) + "</dt><dd>" + escaparHtml(par[1]) + "</dd></div>";
  }).join("");

  function cartaoFavorito(v) {
    return (
      '<article class="cartao-viatura">' +
        '<div class="cartao-imagem">' +
          '<a href="viatura.html?id=' + encodeURIComponent(v.id) + '" tabindex="-1" aria-hidden="true">' +
            svgCarro(v.tipo, v.cor) +
          '</a>' +
          '<button type="button" class="botao-favorito ativo" data-remover="' + escaparHtml(v.id) + '" aria-label="Remover dos favoritos: ' + escaparHtml(v.marca + " " + v.modelo) + '">♥</button>' +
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

  function desenharFavoritos() {
    const ids = lerFavoritos();
    const lista = viaturas().filter(function (v) { return ids.indexOf(v.id) !== -1; });
    const alvo = document.getElementById("favoritos-lista");
    alvo.innerHTML = lista.map(cartaoFavorito).join("");
    document.getElementById("favoritos-vazio").hidden = lista.length > 0;
    document.getElementById("favoritos-lista").hidden = lista.length === 0;
    return lista.length;
  }

  function viaturas() {
    return Array.isArray(window.VIATURAS) ? window.VIATURAS : [];
  }

  function desenharPedidos() {
    const pedidos = SF.pedidos().filter(function (p) {
      return p.utilizadorId === sessao.id || p.email === sessao.email;
    });
    const corpo = document.querySelector("#tabela-pedidos tbody");
    document.getElementById("contador-pedidos").textContent = String(pedidos.length);
    document.getElementById("pedidos-vazio").hidden = pedidos.length > 0;
    document.querySelector(".tabela-scroll").hidden = pedidos.length === 0;

    corpo.innerHTML = pedidos.map(function (p) {
      const estado = p.estado === "tratado" ? "Tratado" : "Novo";
      return "<tr>" +
        "<td>" + escaparHtml(new Date(p.data).toLocaleDateString("pt-PT")) + "</td>" +
        "<td>" + escaparHtml(p.viatura || "—") + "</td>" +
        "<td class=\"celula-mensagem\">" + escaparHtml(p.mensagem) + "</td>" +
        "<td><span class=\"estado estado-" + (p.estado === "tratado" ? "tratado" : "novo") + "\">" + estado + "</span></td>" +
      "</tr>";
    }).join("");
  }

  function atualizarResumo(quantosFavoritos) {
    const pedidos = SF.pedidos().filter(function (p) {
      return p.utilizadorId === sessao.id || p.email === sessao.email;
    }).length;
    document.getElementById("resumo-cliente").textContent =
      quantosFavoritos + (quantosFavoritos === 1 ? " viatura guardada" : " viaturas guardadas") +
      " · " + pedidos + (pedidos === 1 ? " pedido enviado" : " pedidos enviados");
  }

  document.getElementById("favoritos-lista").addEventListener("click", function (evento) {
    const botao = evento.target.closest("[data-remover]");
    if (!botao) return;
    alternarFavorito(botao.getAttribute("data-remover"));
    atualizarResumo(desenharFavoritos());
    mostrarAviso("Removido dos favoritos.");
  });

  document.getElementById("botao-sair").addEventListener("click", function () {
    SF.sair();
    window.location.href = "index.html";
  });

  atualizarResumo(desenharFavoritos());
  desenharPedidos();
});
