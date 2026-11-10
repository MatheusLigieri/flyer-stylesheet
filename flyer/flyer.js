// Flyer · comportamentos opcionais, sem dependências.
// Carregue com <script src="flyer/flyer.js" defer></script>.
// - Faixa: duplica a trilha para o loop emendar e liga o botão de pausa (.marquee__toggle).
// - Dialog: [data-dialog-open="id"] abre, [data-dialog-close] fecha, clique fora fecha.
// - Abas: .tabs com role="tablist"/"tab"/"tabpanel"; clique e setas do teclado.
// Conteúdo renderizado depois do carregamento: chame Flyer.init(elemento).
(() => {
  "use strict";

  const SVG = {
    pause: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
    play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>',
  };

  // ---------- faixa ----------
  function syncMarquee(marquee) {
    const toggle = marquee.querySelector(".marquee__toggle");
    if (!toggle) return;
    const paused = marquee.classList.contains("marquee--paused");
    toggle.setAttribute("aria-label", paused ? toggle.dataset.labelPlay || "Retomar a faixa" : toggle.dataset.labelPause || "Pausar a faixa");
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.innerHTML = paused ? SVG.play : SVG.pause;
  }

  function initMarquee(marquee) {
    if (marquee.dataset.flyerReady) return;
    marquee.dataset.flyerReady = "true";
    const track = marquee.querySelector(".marquee__track");
    if (track) {
      track.setAttribute("aria-hidden", "true");
      [...track.children].forEach((child) => track.append(child.cloneNode(true)));
    }
    syncMarquee(marquee);
  }

  // ---------- abas ----------
  function selectTab(tab, focus) {
    const list = tab.closest('[role="tablist"]');
    const root = tab.closest(".tabs") || document;
    list.querySelectorAll('[role="tab"]').forEach((other) => {
      const selected = other === tab;
      other.setAttribute("aria-selected", String(selected));
      other.tabIndex = selected ? 0 : -1;
      const panel = root.querySelector(`#${other.getAttribute("aria-controls")}`);
      if (panel) panel.hidden = !selected;
    });
    if (focus) tab.focus();
  }

  function initTabs(tabs) {
    if (tabs.dataset.flyerReady) return;
    tabs.dataset.flyerReady = "true";
    const current = tabs.querySelector('[role="tab"][aria-selected="true"]') || tabs.querySelector('[role="tab"]');
    if (current) selectTab(current, false);
  }

  // ---------- dialog ----------
  function openDialog(dialog) {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }
  function closeDialog(dialog) {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  // ---------- delegação ----------
  document.addEventListener("click", (event) => {
    const target = event.target;

    const toggle = target.closest(".marquee__toggle");
    if (toggle) {
      const marquee = toggle.closest(".marquee");
      marquee.classList.toggle("marquee--paused");
      syncMarquee(marquee);
      return;
    }

    const opener = target.closest("[data-dialog-open]");
    if (opener) {
      const dialog = document.getElementById(opener.dataset.dialogOpen);
      if (dialog) openDialog(dialog);
      return;
    }

    const closer = target.closest("[data-dialog-close]");
    if (closer) {
      const dialog = closer.closest("dialog");
      if (dialog) closeDialog(dialog);
      return;
    }

    if (target instanceof HTMLDialogElement && target.classList.contains("dialog")) {
      closeDialog(target); // clique no fundo
      return;
    }

    const tab = target.closest('.tabs [role="tab"]');
    if (tab) selectTab(tab, false);
  });

  document.addEventListener("keydown", (event) => {
    const tab = event.target.closest && event.target.closest('.tabs [role="tab"]');
    if (!tab) return;
    const tabs = [...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
    const i = tabs.indexOf(tab);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(tabs[(next + tabs.length) % tabs.length], true);
  });

  function init(root = document) {
    root.querySelectorAll(".marquee").forEach(initMarquee);
    root.querySelectorAll(".tabs").forEach(initTabs);
  }

  window.Flyer = { init, openDialog, closeDialog };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init());
  else init();
})();
