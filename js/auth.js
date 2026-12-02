"use strict";

/*
 * Autenticação local de demonstração.
 * As contas e a sessão vivem em localStorage: NÃO é segurança real.
 * Para produção é preciso um backend (sessões, hash de passwords, HTTPS).
 */

window.SF = window.SF || {};

(function (SF) {
  const CHAVE_UTILIZADORES = "sf-utilizadores";
  const CHAVE_SESSAO = "sf-sessao";
  const CHAVE_PEDIDOS = "sf-pedidos";

  const UTILIZADORES_INICIAIS = [
    {
      id: "admin",
      nome: "Administrador",
      email: "admin@standfilipe.pt",
      password: "admin",
      perfil: "admin"
    },
    {
      id: "cliente",
      nome: "Cliente Demo",
      email: "cliente@standfilipe.pt",
      password: "cliente",
      perfil: "cliente"
    }
  ];

  function ler(chave, alternativa) {
    try {
      const bruto = localStorage.getItem(chave);
      return bruto ? JSON.parse(bruto) : alternativa;
    } catch (erro) {
      return alternativa;
    }
  }

  function escrever(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch (erro) {
      /* modo privado */
    }
  }

  SF.utilizadores = function () {
    let lista = ler(CHAVE_UTILIZADORES, null);
    if (!Array.isArray(lista) || !lista.length) {
      lista = UTILIZADORES_INICIAIS.slice();
      escrever(CHAVE_UTILIZADORES, lista);
    }
    return lista;
  };

  SF.sessao = function () {
    const sessao = ler(CHAVE_SESSAO, null);
    if (!sessao || !sessao.id || !sessao.perfil) return null;
    return sessao;
  };

  SF.entrar = function (identificador, password) {
    const alvo = String(identificador || "").trim().toLowerCase();
    const senha = String(password || "");
    if (!alvo || !senha) return { ok: false, erro: "Preencha o utilizador e a palavra-passe." };

    const utilizador = SF.utilizadores().filter(function (u) {
      return u.id.toLowerCase() === alvo || String(u.email).toLowerCase() === alvo;
    })[0];

    if (!utilizador || utilizador.password !== senha) {
      return { ok: false, erro: "Utilizador ou palavra-passe incorretos." };
    }

    escrever(CHAVE_SESSAO, {
      id: utilizador.id,
      nome: utilizador.nome,
      email: utilizador.email,
      perfil: utilizador.perfil,
      inicio: new Date().toISOString()
    });

    return { ok: true, utilizador: utilizador };
  };

  SF.registar = function (dados) {
    const nome = String((dados && dados.nome) || "").trim();
    const email = String((dados && dados.email) || "").trim().toLowerCase();
    const password = String((dados && dados.password) || "");

    if (nome.length < 2) return { ok: false, erro: "Indique o seu nome (mínimo 2 caracteres)." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, erro: "Indique um email válido." };
    if (password.length < 3) return { ok: false, erro: "A palavra-passe deve ter pelo menos 3 caracteres." };

    const lista = SF.utilizadores();
    if (lista.some(function (u) { return String(u.email).toLowerCase() === email; })) {
      return { ok: false, erro: "Já existe uma conta com este email. Tente entrar." };
    }

    let base = email.split("@")[0].replace(/[^a-z0-9._-]/g, "").slice(0, 24) || "cliente";
    let id = base;
    let contador = 2;
    while (lista.some(function (u) { return String(u.id).toLowerCase() === id; })) {
      id = base + contador;
      contador++;
    }

    const utilizador = {
      id: id,
      nome: nome,
      email: email,
      password: password,
      perfil: "cliente",
      criado: new Date().toISOString()
    };

    lista.push(utilizador);
    escrever(CHAVE_UTILIZADORES, lista);
    return { ok: true, utilizador: utilizador };
  };

  SF.sair = function () {
    try { localStorage.removeItem(CHAVE_SESSAO); } catch (erro) { /* ignorar */ }
  };

  function destinoSeguro(seguir, perfil) {
    if (perfil === "admin") return "admin.html";
    const permitidos = ["conta.html", "index.html", "viatura.html"];
    if (seguir) {
      const base = String(seguir).split("?")[0];
      if (permitidos.indexOf(base) !== -1) return seguir;
    }
    return "conta.html";
  }

  SF.seguirAposEntrar = function (utilizador, seguir) {
    return destinoSeguro(seguir, utilizador.perfil);
  };

  SF.exigir = function (perfil) {
    const sessao = SF.sessao();
    const pagina = (window.location.pathname.split("/").pop() || "index.html") + window.location.search;

    if (!sessao) {
      window.location.replace("login.html?seguir=" + encodeURIComponent(pagina));
      return null;
    }
    if (perfil === "admin" && sessao.perfil !== "admin") {
      window.location.replace("conta.html");
      return null;
    }
    if (perfil === "cliente" && sessao.perfil === "admin") {
      window.location.replace("admin.html");
      return null;
    }
    return sessao;
  };

  /* ---------- Pedidos de informação ---------- */

  SF.pedidos = function () {
    const lista = ler(CHAVE_PEDIDOS, []);
    return Array.isArray(lista) ? lista : [];
  };

  SF.registarPedido = function (dados) {
    const sessao = SF.sessao();
    const pedido = {
      id: "ped-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      viaturaId: dados.viaturaId || "",
      viatura: dados.viatura || "",
      nome: dados.nome || "",
      email: dados.email || "",
      telefone: dados.telefone || "",
      mensagem: dados.mensagem || "",
      utilizadorId: sessao ? sessao.id : null,
      data: new Date().toISOString(),
      estado: "novo"
    };
    const lista = SF.pedidos();
    lista.unshift(pedido);
    escrever(CHAVE_PEDIDOS, lista);
    return pedido;
  };

  SF.atualizarPedido = function (id, alteracoes) {
    const lista = SF.pedidos().map(function (p) {
      return p.id === id ? Object.assign({}, p, alteracoes) : p;
    });
    escrever(CHAVE_PEDIDOS, lista);
  };

  SF.apagarPedido = function (id) {
    escrever(CHAVE_PEDIDOS, SF.pedidos().filter(function (p) { return p.id !== id; }));
  };

  /* ---------- Cabeçalho ---------- */

  SF.renderizarConta = function () {
    const zona = document.getElementById("zona-conta");
    if (!zona) return;

    const sessao = SF.sessao();
    if (!sessao) {
      zona.innerHTML =
        '<a class="botao botao-contorno botao-pequeno" href="login.html">Entrar</a>';
      return;
    }

    const destino = sessao.perfil === "admin" ? "admin.html" : "conta.html";
    const etiqueta = sessao.perfil === "admin" ? "Admin" : sessao.nome;
    zona.innerHTML =
      '<a class="ligacao-conta" href="' + destino + '" title="' + escaparHtml(sessao.email) + '">' +
        '<span class="ligacao-conta-etiqueta">' + escaparHtml(etiqueta) + '</span>' +
      '</a>' +
      '<button class="ligacao-sair" type="button" data-sair>Sair</button>';

    const botao = zona.querySelector("[data-sair]");
    if (botao) {
      botao.addEventListener("click", function () {
        SF.sair();
        window.location.href = "index.html";
      });
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    SF.renderizarConta();
  });
})(window.SF);
