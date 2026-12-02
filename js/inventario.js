"use strict";

/*
 * Inventário local: aplica alterações feitas no painel de admin sobre o
 * catálogo de js/dados.js. Guardado em localStorage (demonstração).
 */

window.SFInventario = (function () {
  const CHAVE_ALTERADAS = "sf-viaturas-alteradas";
  const CHAVE_REMOVIDAS = "sf-viaturas-removidas";
  const CHAVE_NOVAS = "sf-viaturas-novas";
  const BASE = (Array.isArray(window.VIATURAS) ? window.VIATURAS : []).map(function (v) {
    return Object.assign({}, v);
  });

  function ler(chave, alternativa) {
    try {
      const bruto = localStorage.getItem(chave);
      return bruto ? JSON.parse(bruto) : alternativa;
    } catch (erro) {
      return alternativa;
    }
  }

  function escrever(chave, valor) {
    try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (erro) { /* ignorar */ }
  }

  function alteracoes() {
    const valor = ler(CHAVE_ALTERADAS, {});
    return valor && typeof valor === "object" ? valor : {};
  }

  function removidas() {
    const valor = ler(CHAVE_REMOVIDAS, []);
    return Array.isArray(valor) ? valor : [];
  }

  function novas() {
    const valor = ler(CHAVE_NOVAS, []);
    return Array.isArray(valor) ? valor : [];
  }

  function aplicar() {
    const mapaAlteracoes = alteracoes();
    const listaRemovidas = removidas();
    const listaNovas = novas();

    const resultado = BASE.filter(function (v) {
      return listaRemovidas.indexOf(v.id) === -1;
    }).map(function (v) {
      return Object.assign({}, v, mapaAlteracoes[v.id] || {});
    });

    listaNovas.forEach(function (v) {
      if (listaRemovidas.indexOf(v.id) === -1) resultado.push(Object.assign({}, v));
    });

    window.VIATURAS = resultado;
    return resultado;
  }

  function gerarId(dados) {
    const base = [dados.marca, dados.modelo, dados.versao]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "viatura";
    const existentes = (window.VIATURAS || []).map(function (v) { return v.id; });
    let id = base;
    let contador = 2;
    while (existentes.indexOf(id) !== -1) {
      id = base + "-" + contador;
      contador++;
    }
    return id;
  }

  const API = {
    listar: function () {
      return (window.VIATURAS || []).slice();
    },

    obter: function (id) {
      return (window.VIATURAS || []).filter(function (v) { return v.id === id; })[0] || null;
    },

    adicionar: function (dados) {
      const viatura = Object.assign({
        id: gerarId(dados),
        marca: "Sem marca",
        modelo: "Sem modelo",
        versao: "",
        preco: 0,
        ano: new Date().getFullYear(),
        mes: new Date().getMonth() + 1,
        km: 0,
        combustivel: "Gasolina",
        caixa: "Manual",
        potencia: 0,
        cilindrada: 0,
        carrocaria: "Citadino",
        tipo: "citadino",
        cor: "Cinzento",
        portas: 5,
        lugares: 5,
        localidade: "Lisboa",
        distrito: "Lisboa",
        estado: "Usado",
        origem: "Nacional",
        garantia: "18 meses",
        matricula: "—",
        data: new Date().toISOString().slice(0, 10),
        destaque: false,
        equipamento: [],
        descricao: ""
      }, dados);

      const lista = novas();
      lista.push(viatura);
      escrever(CHAVE_NOVAS, lista);
      aplicar();
      return viatura;
    },

    alterar: function (id, dados) {
      const listaNovas = novas();
      const indiceNovo = listaNovas.map(function (v) { return v.id; }).indexOf(id);

      if (indiceNovo !== -1) {
        listaNovas[indiceNovo] = Object.assign({}, listaNovas[indiceNovo], dados);
        escrever(CHAVE_NOVAS, listaNovas);
      } else {
        const mapa = alteracoes();
        mapa[id] = Object.assign({}, mapa[id] || {}, dados);
        escrever(CHAVE_ALTERADAS, mapa);
      }
      aplicar();
    },

    remover: function (id) {
      const listaNovas = novas();
      const existeNovo = listaNovas.some(function (v) { return v.id === id; });

      if (existeNovo) {
        escrever(CHAVE_NOVAS, listaNovas.filter(function (v) { return v.id !== id; }));
      } else {
        const lista = removidas();
        if (lista.indexOf(id) === -1) lista.push(id);
        escrever(CHAVE_REMOVIDAS, lista);
      }

      try {
        const favoritos = JSON.parse(localStorage.getItem("sf-favoritos") || "[]");
        localStorage.setItem("sf-favoritos", JSON.stringify(favoritos.filter(function (f) { return f !== id; })));
      } catch (erro) { /* ignorar */ }

      aplicar();
    },

    destaque: function (id, valor) {
      API.alterar(id, { destaque: !!valor });
    },

    restaurar: function () {
      [CHAVE_ALTERADAS, CHAVE_REMOVIDAS, CHAVE_NOVAS].forEach(function (chave) {
        try { localStorage.removeItem(chave); } catch (erro) { /* ignorar */ }
      });
      aplicar();
      return API.listar();
    },

    totalBase: function () { return BASE.length; },

    temAlteracoes: function () {
      return novas().length > 0 || removidas().length > 0 || Object.keys(alteracoes()).length > 0;
    }
  };

  aplicar();
  return API;
})();
