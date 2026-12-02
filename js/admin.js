"use strict";

/* Painel de administração: inventário (localStorage) e pedidos. */

const MAPA_CARROCARIA = {
  citadino: "Citadino",
  suv: "SUV",
  berlina: "Berlina",
  coupe: "Coupé",
  comercial: "Comercial"
};

let idEdicao = null;

document.addEventListener("DOMContentLoaded", function () {
  const sessao = SF.exigir("admin");
  if (!sessao) return;

  const dialogo = document.getElementById("dialogo-viatura");
  const formulario = document.getElementById("form-viatura");
  const tituloDialogo = document.getElementById("titulo-dialogo");
  const corpoInventario = document.querySelector("#tabela-inventario tbody");
  const corpoPedidos = document.querySelector("#tabela-pedidos tbody");

  document.getElementById("botao-sair").addEventListener("click", function () {
    SF.sair();
    window.location.href = "index.html";
  });

  function renderizarResumo() {
    const lista = SFInventario.listar();
    const valor = lista.reduce(function (total, v) { return total + Number(v.preco || 0); }, 0);
    const destaques = lista.filter(function (v) { return v.destaque; }).length;
    const novos = SF.pedidos().filter(function (p) { return p.estado !== "tratado"; }).length;

    document.getElementById("kpi-viaturas").textContent = String(lista.length);
    document.getElementById("kpi-valor").textContent = formatarPreco(valor);
    document.getElementById("kpi-destaques").textContent = String(destaques);
    document.getElementById("kpi-pedidos").textContent = String(novos);
    document.getElementById("resumo-admin").textContent =
      "Sessão de " + sessao.nome + " · " + lista.length + " viaturas" +
      (SFInventario.temAlteracoes() ? " · catálogo alterado localmente" : " · catálogo original");
  }

  function renderizarInventario() {
    const lista = SFInventario.listar();
    corpoInventario.innerHTML = lista.map(function (v) {
      return "<tr>" +
        "<td>" +
          "<span class=\"celula-forte\">" + escaparHtml(v.marca + " " + v.modelo) + "</span>" +
          "<span class=\"celula-sub\">" + escaparHtml(v.versao) + "</span>" +
        "</td>" +
        "<td>" + v.ano + "</td>" +
        "<td>" + formatarKm(v.km) + "</td>" +
        "<td class=\"celula-forte\">" + formatarPreco(v.preco) + "</td>" +
        "<td><button class=\"botao-estrela" + (v.destaque ? " ativo" : "") + "\" type=\"button\" data-destaque=\"" + escaparHtml(v.id) + "\" aria-pressed=\"" + (v.destaque ? "true" : "false") + "\" aria-label=\"Alternar destaque de " + escaparHtml(v.marca + " " + v.modelo) + "\">" + (v.destaque ? "★" : "☆") + "</button></td>" +
        "<td class=\"acoes-tabela\">" +
          "<button class=\"ligacao\" type=\"button\" data-editar=\"" + escaparHtml(v.id) + "\">Editar</button>" +
          "<button class=\"ligacao ligacao-perigo\" type=\"button\" data-remover=\"" + escaparHtml(v.id) + "\">Remover</button>" +
        "</td>" +
      "</tr>";
    }).join("");
  }

  function renderizarPedidos() {
    const pedidos = SF.pedidos();
    document.getElementById("contador-pedidos").textContent = String(pedidos.length);
    document.getElementById("pedidos-vazio").hidden = pedidos.length > 0;
    document.querySelector("#pedidos .tabela-scroll").hidden = pedidos.length === 0;

    corpoPedidos.innerHTML = pedidos.map(function (p) {
      const tratado = p.estado === "tratado";
      return "<tr>" +
        "<td>" + escaparHtml(new Date(p.data).toLocaleDateString("pt-PT")) + "<span class=\"celula-sub\">" + escaparHtml(new Date(p.data).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })) + "</span></td>" +
        "<td>" + escaparHtml(p.nome) + "</td>" +
        "<td><span class=\"celula-sub\">" + escaparHtml(p.email) + "</span>" + (p.telefone ? "<span class=\"celula-sub\">" + escaparHtml(p.telefone) + "</span>" : "") + "</td>" +
        "<td>" + escaparHtml(p.viatura || "—") + "</td>" +
        "<td class=\"celula-mensagem\">" + escaparHtml(p.mensagem) + "</td>" +
        "<td><span class=\"estado estado-" + (tratado ? "tratado" : "novo") + "\">" + (tratado ? "Tratado" : "Novo") + "</span></td>" +
        "<td class=\"acoes-tabela\">" +
          "<button class=\"ligacao\" type=\"button\" data-estado=\"" + escaparHtml(p.id) + "\" data-valor=\"" + (tratado ? "novo" : "tratado") + "\">" + (tratado ? "Reabrir" : "Marcar tratado") + "</button>" +
          "<button class=\"ligacao ligacao-perigo\" type=\"button\" data-apagar=\"" + escaparHtml(p.id) + "\">Apagar</button>" +
        "</td>" +
      "</tr>";
    }).join("");
  }

  function renderizarTudo() {
    renderizarResumo();
    renderizarInventario();
    renderizarPedidos();
  }

  function preencherFormulario(v) {
    document.getElementById("v-marca").value = v ? v.marca : "";
    document.getElementById("v-modelo").value = v ? v.modelo : "";
    document.getElementById("v-versao").value = v ? v.versao : "";
    document.getElementById("v-preco").value = v ? v.preco : "";
    document.getElementById("v-ano").value = v ? v.ano : new Date().getFullYear();
    document.getElementById("v-km").value = v ? v.km : "";
    document.getElementById("v-combustivel").value = v ? v.combustivel : "Gasolina";
    document.getElementById("v-caixa").value = v ? v.caixa : "Manual";
    document.getElementById("v-tipo").value = v ? v.tipo : "citadino";
    document.getElementById("v-cor").value = v ? v.cor : "";
    document.getElementById("v-localidade").value = v ? v.localidade : "Lisboa";
    document.getElementById("v-garantia").value = v ? v.garantia : "18 meses";
    document.getElementById("v-descricao").value = v ? v.descricao : "";
    document.getElementById("v-equipamento").value = v ? (v.equipamento || []).join("\n") : "";
    document.getElementById("v-destaque").checked = v ? !!v.destaque : false;
  }

  function abrirDialogo(v) {
    idEdicao = v ? v.id : null;
    tituloDialogo.textContent = v ? "Editar viatura" : "Adicionar viatura";
    preencherFormulario(v);
    if (typeof dialogo.showModal === "function") dialogo.showModal();
    else dialogo.setAttribute("open", "");
    window.setTimeout(function () { document.getElementById("v-marca").focus(); }, 50);
  }

  function fecharDialogo() {
    if (typeof dialogo.close === "function") dialogo.close();
    else dialogo.removeAttribute("open");
    idEdicao = null;
  }

  document.getElementById("adicionar-viatura").addEventListener("click", function () {
    abrirDialogo(null);
  });
  document.getElementById("fechar-dialogo").addEventListener("click", fecharDialogo);
  document.getElementById("cancelar-dialogo").addEventListener("click", fecharDialogo);

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (!formulario.reportValidity()) return;

    const tipo = document.getElementById("v-tipo").value;
    const localidade = document.getElementById("v-localidade").value.trim() || "Lisboa";
    const dados = {
      marca: document.getElementById("v-marca").value.trim(),
      modelo: document.getElementById("v-modelo").value.trim(),
      versao: document.getElementById("v-versao").value.trim(),
      preco: Number(document.getElementById("v-preco").value),
      ano: Number(document.getElementById("v-ano").value),
      km: Number(document.getElementById("v-km").value),
      combustivel: document.getElementById("v-combustivel").value,
      caixa: document.getElementById("v-caixa").value,
      tipo: tipo,
      carrocaria: MAPA_CARROCARIA[tipo] || "Citadino",
      cor: document.getElementById("v-cor").value.trim() || "Cinzento",
      localidade: localidade,
      distrito: localidade,
      garantia: document.getElementById("v-garantia").value.trim() || "18 meses",
      descricao: document.getElementById("v-descricao").value.trim(),
      destaque: document.getElementById("v-destaque").checked,
      equipamento: document.getElementById("v-equipamento").value
        .split("\n")
        .map(function (linha) { return linha.trim(); })
        .filter(Boolean)
    };

    if (idEdicao) {
      SFInventario.alterar(idEdicao, dados);
      mostrarAviso("Viatura atualizada.");
    } else {
      SFInventario.adicionar(dados);
      mostrarAviso("Viatura adicionada ao catálogo.");
    }
    fecharDialogo();
    renderizarTudo();
  });

  corpoInventario.addEventListener("click", function (evento) {
    const editar = evento.target.closest("[data-editar]");
    if (editar) {
      const viatura = SFInventario.obter(editar.getAttribute("data-editar"));
      if (viatura) abrirDialogo(viatura);
      return;
    }

    const remover = evento.target.closest("[data-remover]");
    if (remover) {
      const viatura = SFInventario.obter(remover.getAttribute("data-remover"));
      if (!viatura) return;
      if (window.confirm("Remover " + viatura.marca + " " + viatura.modelo + " do catálogo?")) {
        SFInventario.remover(viatura.id);
        mostrarAviso("Viatura removida.");
        renderizarTudo();
      }
      return;
    }

    const destaque = evento.target.closest("[data-destaque]");
    if (destaque) {
      const viatura = SFInventario.obter(destaque.getAttribute("data-destaque"));
      if (!viatura) return;
      SFInventario.destaque(viatura.id, !viatura.destaque);
      renderizarTudo();
    }
  });

  corpoPedidos.addEventListener("click", function (evento) {
    const estado = evento.target.closest("[data-estado]");
    if (estado) {
      SF.atualizarPedido(estado.getAttribute("data-estado"), { estado: estado.getAttribute("data-valor") });
      renderizarTudo();
      return;
    }

    const apagar = evento.target.closest("[data-apagar]");
    if (apagar) {
      if (window.confirm("Apagar este pedido?")) {
        SF.apagarPedido(apagar.getAttribute("data-apagar"));
        mostrarAviso("Pedido apagado.");
        renderizarTudo();
      }
    }
  });

  document.getElementById("restaurar-dados").addEventListener("click", function () {
    if (!SFInventario.temAlteracoes()) {
      mostrarAviso("Não há alterações para restaurar.");
      return;
    }
    if (!window.confirm("Repor o catálogo original? As viaturas adicionadas e removidas localmente serão perdidas.")) return;
    SFInventario.restaurar();
    mostrarAviso("Catálogo restaurado.");
    renderizarTudo();
  });

  renderizarTudo();
});
