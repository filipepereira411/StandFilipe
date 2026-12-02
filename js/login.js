"use strict";

/* Página de entrada: valida credenciais locais e redireciona por perfil. */

document.addEventListener("DOMContentLoaded", function () {
  const parametros = new URLSearchParams(window.location.search);
  const seguir = parametros.get("seguir") || "";
  const formulario = document.getElementById("form-login");
  const erro = document.getElementById("login-erro");
  const identificador = document.getElementById("login-identificador");
  const password = document.getElementById("login-password");

  const sessao = SF.sessao();
  if (sessao) {
    const caixa = document.getElementById("sessao-ativa");
    caixa.hidden = false;
    caixa.innerHTML =
      "<p>Sessão iniciada como <strong>" + escaparHtml(sessao.nome) + "</strong> (" + escaparHtml(sessao.perfil) + ").</p>" +
      '<div class="sessao-ativa-acoes">' +
        '<a class="botao botao-primario botao-pequeno" href="' +
          (sessao.perfil === "admin" ? "admin.html" : "conta.html") + '">Ir para a minha área</a>' +
        '<button class="botao botao-contorno botao-pequeno" type="button" id="sessao-sair">Terminar sessão</button>' +
      "</div>";
    caixa.querySelector("#sessao-sair").addEventListener("click", function () {
      SF.sair();
      window.location.reload();
    });
    formulario.hidden = true;
  }

  document.querySelectorAll("[data-demo]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      const perfil = botao.getAttribute("data-demo");
      identificador.value = perfil;
      password.value = perfil;
      formulario.hidden = false;
      formulario.querySelector('button[type="submit"]').focus();
    });
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    erro.hidden = true;

    const resultado = SF.entrar(identificador.value, password.value);
    if (!resultado.ok) {
      erro.textContent = resultado.erro;
      erro.hidden = false;
      password.value = "";
      password.focus();
      return;
    }

    const destino = SF.seguirAposEntrar(resultado.utilizador, seguir);
    window.location.replace(destino);
  });
});
