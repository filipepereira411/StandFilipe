"use strict";

/* Página de entrada: valida credenciais locais, cria conta e redireciona por perfil. */

document.addEventListener("DOMContentLoaded", function () {
  const parametros = new URLSearchParams(window.location.search);
  const seguir = parametros.get("seguir") || "";

  const formulario = document.getElementById("form-login");
  const erro = document.getElementById("login-erro");
  const identificador = document.getElementById("login-identificador");
  const password = document.getElementById("login-password");

  const formRegisto = document.getElementById("form-registo");
  const erroRegisto = document.getElementById("registo-erro");
  const sucessoRegisto = document.getElementById("registo-sucesso");
  const abaEntrar = document.getElementById("aba-entrar");
  const abaRegistar = document.getElementById("aba-registar");
  const painelEntrar = document.getElementById("painel-entrar");
  const painelRegistar = document.getElementById("painel-registar");

  function mostrarAba(nome) {
    const entrar = nome !== "registar";
    abaEntrar.classList.toggle("ativo", entrar);
    abaRegistar.classList.toggle("ativo", !entrar);
    abaEntrar.setAttribute("aria-selected", entrar ? "true" : "false");
    abaRegistar.setAttribute("aria-selected", entrar ? "false" : "true");
    painelEntrar.hidden = !entrar;
    painelRegistar.hidden = entrar;
    const primeiro = (entrar ? painelEntrar : painelRegistar).querySelector("input");
    if (primeiro) primeiro.focus();
  }

  abaEntrar.addEventListener("click", function () { mostrarAba("entrar"); });
  abaRegistar.addEventListener("click", function () { mostrarAba("registar"); });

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
    painelEntrar.hidden = true;
    painelRegistar.hidden = true;
    abaEntrar.parentElement.hidden = true;
  }

  document.querySelectorAll("[data-demo]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      const perfil = botao.getAttribute("data-demo");
      identificador.value = perfil;
      password.value = perfil;
      mostrarAba("entrar");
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

  formRegisto.addEventListener("submit", function (evento) {
    evento.preventDefault();
    erroRegisto.hidden = true;
    sucessoRegisto.hidden = true;

    const nome = document.getElementById("reg-nome").value;
    const email = document.getElementById("reg-email").value;
    const senha = document.getElementById("reg-password").value;
    const senha2 = document.getElementById("reg-password2").value;

    if (senha !== senha2) {
      erroRegisto.textContent = "As palavras-passe não coincidem.";
      erroRegisto.hidden = false;
      return;
    }

    const resultado = SF.registar({ nome: nome, email: email, password: senha });
    if (!resultado.ok) {
      erroRegisto.textContent = resultado.erro;
      erroRegisto.hidden = false;
      return;
    }

    sucessoRegisto.textContent = "Conta criada com sucesso. A entrar…";
    sucessoRegisto.hidden = false;

    const entrada = SF.entrar(resultado.utilizador.email, senha);
    const destino = entrada.ok
      ? SF.seguirAposEntrar(entrada.utilizador, seguir)
      : "login.html";
    window.setTimeout(function () { window.location.replace(destino); }, 700);
  });
});
