"use strict";

// StandFilipe — script base. Sem dependências, sem inline handlers.

document.addEventListener("DOMContentLoaded", () => {
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
});
