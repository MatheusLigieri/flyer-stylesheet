// Catálogo: mostra o HTML de cada .demo[data-code] num bloco recolhível logo abaixo.
// Roda antes do flyer.js inicializar, para o código sair limpo (sem clones da faixa).
(() => {
  "use strict";

  function dedent(text) {
    const lines = text.replace(/^\n+|\s+$/g, "").split("\n");
    const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
    const min = Math.min(...indents);
    return lines.map((l) => l.slice(min)).join("\n");
  }

  document.querySelectorAll(".demo[data-code]").forEach((demo) => {
    const details = document.createElement("details");
    details.className = "disclosure code";
    const summary = document.createElement("summary");
    summary.textContent = "Ver HTML";
    const pre = document.createElement("pre");
    const code = document.createElement("code");
    // Um <template> direto dentro do .demo vira só código (sem demonstração visível).
    const source = demo.querySelector(":scope > template");
    code.textContent = dedent(source ? source.innerHTML : demo.innerHTML);
    pre.append(code);
    details.append(summary, pre);
    demo.after(details);
    if (source) {
      demo.hidden = true;
      details.open = true;
      summary.textContent = "HTML";
    }
  });
})();
