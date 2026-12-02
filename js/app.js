"use strict";

/* Listagem de viaturas: filtros, ordenação, favoritos e URL partilhável. */

const ESTADO = {
  tipo: "",
  ordem: "destaque"
};

let temporizadorPesquisa = 0;

function viaturas() {
  return Array.isArray(window.VIATURAS) ? window.VIATURAS : [];
}

function unicos(valores) {
  const vistos = {};
  const lista = [];
  valores.forEach(function (valor) {
    if (!valor || vistos[valor]) return;
    vistos[valor] = true;
    lista.push(valor);
  });
  return lista;
}

function preencherSelect(elemento, valores, etiquetaTodos, formato) {
  if (!elemento) return;
  elemento.innerHTML = "";
  if (etiquetaTodos) {
    const opcao = document.createElement("option");
    opcao.value = "";
    opcao.textContent = etiquetaTodos;
    elemento.appendChild(opcao);
  }
  valores.forEach(function (valor) {
    const opcao = document.createElement("option");
    opcao.value = String(valor);
    opcao.textContent = formato ? formato(valor) : String(valor);
    elemento.appendChild(opcao);
  });
}

function preencherOpcoes(caixa, nome, valores) {
  if (!caixa) return;
  caixa.innerHTML = "";
  valores.forEach(function (valor) {
    const etiqueta = document.createElement("label");
    etiqueta.className = "opcao";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = nome;
    input.value = String(valor);
    const texto = document.createElement("span");
    texto.textContent = String(valor);
    etiqueta.appendChild(input);
    etiqueta.appendChild(texto);
    caixa.appendChild(etiqueta);
  });
}

function valoresMarcados(nome) {
  return Array.prototype.map.call(
    document.querySelectorAll('input[name="' + nome + '"]:checked'),
    function (input) { return input.value; }
  );
}

function lerNumero(elemento, alternativa) {
  if (!elemento) return alternativa;
  const valor = Number(elemento.value);
  if (elemento.value === "" || isNaN(valor)) return alternativa;
  return valor;
}

function configurarIntervalos() {
  const anos = viaturas().map(function (v) { return v.ano; });
  const kms = viaturas().map(function (v) { return v.km; });
  const anoMin = Math.min.apply(null, anos);
  const anoMax = Math.max.apply(null, anos);
  const kmMax = Math.ceil(Math.max.apply(null, kms) / 10000) * 10000;

  const seletorAno = document.getElementById("ano-min");
  const anosDisponiveis = [];
  for (let ano = anoMax; ano >= anoMin; ano--) anosDisponiveis.push(ano);
  preencherSelect(seletorAno, anosDisponiveis, "Qualquer ano");

  const intervaloAno = document.getElementById("f-ano");
  intervaloAno.min = String(anoMin);
  intervaloAno.max = String(anoMax);
  intervaloAno.value = String(anoMin);
  atualizarEtiquetaAno();

  const intervaloKm = document.getElementById("f-km");
  intervaloKm.max = String(kmMax);
  intervaloKm.value = String(kmMax);
  atualizarEtiquetaKm();
}

function atualizarEtiquetaAno() {
  const intervalo = document.getElementById("f-ano");
  const etiqueta = document.getElementById("f-ano-valor");
  if (!intervalo || !etiqueta) return;
  const minimo = Number(intervalo.min);
  const valor = Number(intervalo.value);
  etiqueta.textContent = valor <= minimo ? "Qualquer ano" : valor + " ou mais recente";
}

function atualizarEtiquetaKm() {
  const intervalo = document.getElementById("f-km");
  const etiqueta = document.getElementById("f-km-valor");
  if (!intervalo || !etiqueta) return;
  const maximo = Number(intervalo.max);
  const valor = Number(intervalo.value);
  etiqueta.textContent = valor >= maximo ? "Sem limite de quilómetros" : "Até " + formatarKm(valor);
}

function sincronizarCombustivel() {
  const seletor = document.getElementById("combustivel");
  const marcados = valoresMarcados("combustivel");
  if (marcados.length === 1) {
    seletor.value = marcados[0];
  } else if (marcados.length === 0) {
    seletor.value = "";
  } else {
    seletor.value = "";
  }
}

function sincronizarAno() {
  const intervalo = document.getElementById("f-ano");
  const seletor = document.getElementById("ano-min");
  const valor = Number(intervalo.value);
  const minimo = Number(intervalo.min);
  seletor.value = valor <= minimo ? "" : String(valor);
}

function sincronizarPreco() {
  const seletor = document.getElementById("preco-max");
  const maximo = lerNumero(document.getElementById("f-preco-max"), 0);
  const opcoes = Array.prototype.map.call(seletor.options, function (o) { return Number(o.value); });
  seletor.value = maximo && opcoes.indexOf(maximo) !== -1 ? String(maximo) : "";
}

function filtrar() {
  const marca = document.getElementById("marca").value;
  const termo = document.getElementById("pesquisa").value.trim().toLowerCase();
  const combustiveis = valoresMarcados("combustivel");
  const caixas = valoresMarcados("caixa");
  const precoMin = lerNumero(document.getElementById("f-preco-min"), 0);
  const precoMax = lerNumero(document.getElementById("f-preco-max"), Number.MAX_SAFE_INTEGER);
  const anoMin = Number(document.getElementById("f-ano").value);
  const kmMax = Number(document.getElementById("f-km").value);
  const soFavoritos = document.getElementById("f-favoritos").checked;
  const favoritos = lerFavoritos();

  return viaturas().filter(function (v) {
    if (ESTADO.tipo && v.tipo !== ESTADO.tipo && v.carrocaria.toLowerCase() !== ESTADO.tipo) return false;
    if (marca && v.marca !== marca) return false;
    if (termo) {
      const alvo = [v.marca, v.modelo, v.versao, v.combustivel, v.caixa, v.carrocaria, v.localidade, v.cor]
        .join(" ").toLowerCase();
      if (alvo.indexOf(termo) === -1) return false;
    }
    if (combustiveis.length && combustiveis.indexOf(v.combustivel) === -1) return false;
    if (caixas.length && caixas.indexOf(v.caixa) === -1) return false;
    if (v.preco < precoMin || v.preco > precoMax) return false;
    if (v.ano < anoMin) return false;
    if (v.km > kmMax) return false;
    if (soFavoritos && favoritos.indexOf(v.id) === -1) return false;
    return true;
  });
}

function ordenar(lista) {
  const copia = lista.slice();
  switch (ESTADO.ordem) {
    case "preco-asc": copia.sort(function (a, b) { return a.preco - b.preco; }); break;
    case "preco-desc": copia.sort(function (a, b) { return b.preco - a.preco; }); break;
    case "ano-desc": copia.sort(function (a, b) { return b.ano - a.ano || b.mes - a.mes; }); break;
    case "km-asc": copia.sort(function (a, b) { return a.km - b.km; }); break;
    default:
      copia.sort(function (a, b) {
        if (a.destaque !== b.destaque) return a.destaque ? -1 : 1;
        return String(b.data).localeCompare(String(a.data));
      });
  }
  return copia;
}

function cartaoViatura(v) {
  const favorito = eFavorito(v.id);
  return (
    '<article class="cartao-viatura">' +
      '<div class="cartao-imagem">' +
        '<a href="viatura.html?id=' + encodeURIComponent(v.id) + '" tabindex="-1" aria-hidden="true">' +
          svgCarro(v.tipo, v.cor) +
        '</a>' +
        (v.destaque ? '<span class="selo">Destaque</span>' : '') +
        '<button type="button" class="botao-favorito' + (favorito ? " ativo" : "") + '" data-favorito="' + escaparHtml(v.id) + '" aria-pressed="' + favorito + '" aria-label="' + (favorito ? "Remover" : "Adicionar") + ' dos favoritos: ' + escaparHtml(v.marca + " " + v.modelo) + '">♥</button>' +
      '</div>' +
      '<div class="cartao-corpo">' +
        '<h3 class="cartao-titulo"><a href="viatura.html?id=' + encodeURIComponent(v.id) + '">' + escaparHtml(v.marca) + " " + escaparHtml(v.modelo) + '</a></h3>' +
        '<p class="cartao-versao">' + escaparHtml(v.versao) + '</p>' +
        '<p class="cartao-preco">' + formatarPreco(v.preco) + '</p>' +
        '<ul class="cartao-meta">' +
          '<li>' + formatarKm(v.km) + '</li>' +
          '<li>' + v.ano + '</li>' +
          '<li>' + escaparHtml(v.combustivel) + '</li>' +
          '<li>' + escaparHtml(v.caixa) + '</li>' +
        '</ul>' +
        '<div class="cartao-rodape">' +
          '<span>' + escaparHtml(v.localidade) + '</span>' +
          '<span>' + escaparHtml(v.garantia) + ' garantia</span>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

function atualizarResumo(lista) {
  const resumo = document.getElementById("resumo");
  const contador = document.getElementById("contador-busca");
  if (contador) contador.textContent = String(lista.length);
  if (!resumo) return;
  if (!lista.length) {
    resumo.textContent = "0 viaturas";
    return;
  }
  const precos = lista.map(function (v) { return v.preco; });
  const minimo = Math.min.apply(null, precos);
  const maximo = Math.max.apply(null, precos);
  resumo.textContent = lista.length + " " + (lista.length === 1 ? "viatura" : "viaturas") +
    " · " + formatarPreco(minimo) + " a " + formatarPreco(maximo);
}

function renderizar() {
  const lista = ordenar(filtrar());
  const alvo = document.getElementById("lista");
  const vazio = document.getElementById("vazio");
  alvo.innerHTML = lista.map(cartaoViatura).join("");
  vazio.hidden = lista.length > 0;
  alvo.hidden = lista.length === 0;
  atualizarResumo(lista);
  guardarEstadoURL();
}

function guardarEstadoURL() {
  const parametros = new URLSearchParams();
  const marca = document.getElementById("marca").value;
  const termo = document.getElementById("pesquisa").value.trim();
  const combustiveis = valoresMarcados("combustivel");
  const caixas = valoresMarcados("caixa");
  const precoMin = document.getElementById("f-preco-min").value;
  const precoMax = document.getElementById("f-preco-max").value;
  const anoMin = Number(document.getElementById("f-ano").value);
  const kmMax = Number(document.getElementById("f-km").value);
  const favoritos = document.getElementById("f-favoritos").checked;

  if (ESTADO.tipo) parametros.set("tipo", ESTADO.tipo);
  if (marca) parametros.set("marca", marca);
  if (termo) parametros.set("q", termo);
  if (combustiveis.length) parametros.set("combustivel", combustiveis.join(","));
  if (caixas.length) parametros.set("caixa", caixas.join(","));
  if (precoMin) parametros.set("precoMin", precoMin);
  if (precoMax) parametros.set("precoMax", precoMax);
  if (anoMin > Number(document.getElementById("f-ano").min)) parametros.set("ano", String(anoMin));
  if (kmMax < Number(document.getElementById("f-km").max)) parametros.set("km", String(kmMax));
  if (favoritos) parametros.set("favoritos", "1");
  if (ESTADO.ordem !== "destaque") parametros.set("ordem", ESTADO.ordem);

  const consulta = parametros.toString();
  const novoUrl = window.location.pathname + (consulta ? "?" + consulta : "");
  window.history.replaceState(null, "", novoUrl);
}

function ativarSeparador(tipo) {
  document.querySelectorAll("[data-tipo]").forEach(function (botao) {
    const ativo = botao.getAttribute("data-tipo") === tipo;
    botao.classList.toggle("ativo", ativo);
    botao.setAttribute("aria-selected", ativo ? "true" : "false");
  });
}

function aplicarParametrosURL() {
  const parametros = new URLSearchParams(window.location.search);

  const tipo = parametros.get("tipo") || "";
  if (tipo && document.querySelector('[data-tipo="' + tipo + '"]')) {
    ESTADO.tipo = tipo;
    ativarSeparador(tipo);
  }

  if (parametros.get("marca")) document.getElementById("marca").value = parametros.get("marca");
  if (parametros.get("q")) document.getElementById("pesquisa").value = parametros.get("q");

  const combustiveis = (parametros.get("combustivel") || "").split(",").filter(Boolean);
  combustiveis.forEach(function (valor) {
    const input = document.querySelector('input[name="combustivel"][value="' + valor + '"]');
    if (input) input.checked = true;
  });
  sincronizarCombustivel();

  const caixas = (parametros.get("caixa") || "").split(",").filter(Boolean);
  caixas.forEach(function (valor) {
    const input = document.querySelector('input[name="caixa"][value="' + valor + '"]');
    if (input) input.checked = true;
  });

  if (parametros.get("precoMin")) document.getElementById("f-preco-min").value = parametros.get("precoMin");
  if (parametros.get("precoMax")) document.getElementById("f-preco-max").value = parametros.get("precoMax");
  sincronizarPreco();

  const intervaloAno = document.getElementById("f-ano");
  if (parametros.get("ano")) intervaloAno.value = parametros.get("ano");
  atualizarEtiquetaAno();
  sincronizarAno();

  const intervaloKm = document.getElementById("f-km");
  if (parametros.get("km")) intervaloKm.value = parametros.get("km");
  atualizarEtiquetaKm();

  if (parametros.get("favoritos") === "1") document.getElementById("f-favoritos").checked = true;
  if (parametros.get("ordem")) {
    ESTADO.ordem = parametros.get("ordem");
    document.getElementById("ordem").value = ESTADO.ordem;
  }
}

function ligarEventos() {
  const formulario = document.getElementById("form-busca");
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    renderizar();
    document.getElementById("resultados").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelectorAll("[data-tipo]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      ESTADO.tipo = botao.getAttribute("data-tipo");
      ativarSeparador(ESTADO.tipo);
      renderizar();
    });
  });

  ["marca", "combustivel", "preco-max", "ano-min", "ordem"].forEach(function (id) {
    const elemento = document.getElementById(id);
    if (!elemento) return;
    elemento.addEventListener("change", function () {
      if (id === "combustivel") {
        const valor = elemento.value;
        document.querySelectorAll('input[name="combustivel"]').forEach(function (input) {
          input.checked = valor !== "" && input.value === valor;
        });
      }
      if (id === "preco-max") document.getElementById("f-preco-max").value = elemento.value;
      if (id === "ano-min") {
        const intervalo = document.getElementById("f-ano");
        intervalo.value = elemento.value ? String(Math.max(Number(elemento.value), Number(intervalo.min))) : intervalo.min;
        atualizarEtiquetaAno();
      }
      if (id === "ordem") ESTADO.ordem = elemento.value;
      renderizar();
    });
  });

  document.querySelectorAll('input[name="combustivel"]').forEach(function (input) {
    input.addEventListener("change", function () {
      sincronizarCombustivel();
      renderizar();
    });
  });

  document.querySelectorAll('input[name="caixa"]').forEach(function (input) {
    input.addEventListener("change", renderizar);
  });

  const pesquisa = document.getElementById("pesquisa");
  pesquisa.addEventListener("input", function () {
    window.clearTimeout(temporizadorPesquisa);
    temporizadorPesquisa = window.setTimeout(renderizar, 250);
  });

  ["f-preco-min", "f-preco-max"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () {
      sincronizarPreco();
      window.clearTimeout(temporizadorPesquisa);
      temporizadorPesquisa = window.setTimeout(renderizar, 300);
    });
  });

  const intervaloAno = document.getElementById("f-ano");
  intervaloAno.addEventListener("input", function () {
    atualizarEtiquetaAno();
    sincronizarAno();
    renderizar();
  });

  const intervaloKm = document.getElementById("f-km");
  intervaloKm.addEventListener("input", function () {
    atualizarEtiquetaKm();
    window.clearTimeout(temporizadorPesquisa);
    temporizadorPesquisa = window.setTimeout(renderizar, 250);
  });

  document.getElementById("f-favoritos").addEventListener("change", renderizar);

  document.getElementById("lista").addEventListener("click", function (evento) {
    const botao = evento.target.closest("[data-favorito]");
    if (!botao) return;
    const id = botao.getAttribute("data-favorito");
    const adicionado = alternarFavorito(id);
    botao.classList.toggle("ativo", adicionado);
    botao.setAttribute("aria-pressed", adicionado ? "true" : "false");
    mostrarAviso(adicionado ? "Adicionado aos favoritos." : "Removido dos favoritos.");
    if (document.getElementById("f-favoritos").checked) renderizar();
  });

  document.addEventListener("favoritos:mudou", function () {
    if (document.getElementById("f-favoritos").checked) renderizar();
  });

  function limpar() {
    ESTADO.tipo = "";
    ativarSeparador("");
    document.getElementById("marca").value = "";
    document.getElementById("pesquisa").value = "";
    document.getElementById("preco-max").value = "";
    document.getElementById("ano-min").value = "";
    document.getElementById("combustivel").value = "";
    document.getElementById("f-preco-min").value = "";
    document.getElementById("f-preco-max").value = "";
    document.getElementById("f-ano").value = document.getElementById("f-ano").min;
    document.getElementById("f-km").value = document.getElementById("f-km").max;
    document.getElementById("f-favoritos").checked = false;
    document.getElementById("ordem").value = "destaque";
    ESTADO.ordem = "destaque";
    document.querySelectorAll('#filtros input[type="checkbox"]').forEach(function (input) {
      input.checked = false;
    });
    atualizarEtiquetaAno();
    atualizarEtiquetaKm();
    renderizar();
  }

  document.getElementById("limpar-filtros").addEventListener("click", limpar);
  document.getElementById("vazio-limpar").addEventListener("click", limpar);

  const botaoFiltros = document.getElementById("abrir-filtros");
  const filtros = document.getElementById("filtros");
  botaoFiltros.addEventListener("click", function () {
    const aberto = filtros.classList.toggle("aberto");
    botaoFiltros.setAttribute("aria-expanded", aberto ? "true" : "false");
    botaoFiltros.textContent = aberto ? "Fechar filtros" : "Filtros";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const marcas = unicos(viaturas().map(function (v) { return v.marca; })).sort(function (a, b) {
    return a.localeCompare(b, "pt");
  });
  preencherSelect(document.getElementById("marca"), marcas, "Todas as marcas");

  const combustiveis = unicos(viaturas().map(function (v) { return v.combustivel; }));
  preencherSelect(document.getElementById("combustivel"), combustiveis, "Todos");
  preencherOpcoes(document.getElementById("filtro-combustivel"), "combustivel", combustiveis);

  const caixas = unicos(viaturas().map(function (v) { return v.caixa; }));
  preencherOpcoes(document.getElementById("filtro-caixa"), "caixa", caixas);

  configurarIntervalos();
  aplicarParametrosURL();
  ligarEventos();
  renderizar();
});
