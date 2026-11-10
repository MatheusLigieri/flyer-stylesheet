// Renderização do exemplo. Não guarde conteúdo aqui: tudo vem de window.SITE (content.js).
// As classes são as da biblioteca (flyer/components.css); a faixa, o dialog e o fechar ficam com flyer/flyer.js.
(() => {
  "use strict";

  const SITE = window.SITE;
  const CONTENT = SITE.content;
  const DEFAULT_LANG = CONTENT[SITE.defaultLang] ? SITE.defaultLang : Object.keys(CONTENT)[0];

  const app = document.getElementById("app");
  const dialog = document.getElementById("case-dialog");
  let currentLang = DEFAULT_LANG;

  // ---------- helpers ----------
  const SVG_NS = "http://www.w3.org/2000/svg";

  function h(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value == null || value === false) continue;
      if (key === "class") el.className = value;
      else if (key === "text") el.textContent = value;
      else if (key.startsWith("on")) el.addEventListener(key.slice(2).toLowerCase(), value);
      else el.setAttribute(key, value === true ? "" : value);
    }
    [].concat(children).forEach((child) => {
      if (child == null || child === false) return;
      el.append(child instanceof Node ? child : document.createTextNode(child));
    });
    return el;
  }

  function icon(path, size = 16, stroke = 2) {
    const svg = document.createElementNS(SVG_NS, "svg");
    for (const [k, v] of Object.entries({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": stroke, "aria-hidden": "true" })) {
      svg.setAttribute(k, v);
    }
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", path);
    svg.append(p);
    return svg;
  }

  const ICONS = {
    external: "M7 17 17 7M8 7h9v9",
    github: "M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
  };

  const get = (obj, path) => path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);

  function readLang() {
    try {
      const saved = window.localStorage.getItem(SITE.storageKey);
      return saved && CONTENT[saved] ? saved : null;
    } catch (_) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(SITE.storageKey, lang);
    } catch (_) {
      /* armazenamento indisponível: segue sem persistir */
    }
  }

  // Laser: y e a viram --y e --a; modifier "" (vermelho), "ink" ou "blue".
  function laser(y, a, modifier = "") {
    return h("div", { class: `laser${modifier ? ` laser--${modifier}` : ""}`, style: `--y: ${y}; --a: ${a}`, "aria-hidden": "true" });
  }

  // ---------- seções ----------
  function sectionHead(title, aside) {
    return h("div", { class: "section__head" }, [h("h2", { text: title }), aside]);
  }

  function renderHero(c) {
    const [first, second] = c.hero.titleLines;
    const link = SITE.heroLink;

    return h("section", { id: "topo", class: "hero laser-host" }, [
      laser("18%", "-9deg"),
      laser("12%", "6deg", "ink"),
      laser("30%", "14deg", "blue"),
      h("div", { class: "hero__inner wrap" }, [
        h("h1", {}, [first, second ? h("br") : null, second]),
        h("p", { class: "lead", text: c.hero.subtitle }),
        h("div", { class: "hero__actions" }, [
          h("a", { class: "btn", href: "#casos", text: c.hero.ctaCases }),
          link && h("a", { class: "btn btn--quiet", href: link.href, target: "_blank", rel: "noreferrer" }, [
            link.icon && ICONS[link.icon] ? icon(ICONS[link.icon]) : null,
            link.label,
          ]),
        ]),
      ]),
    ]);
  }

  function renderMarquee(c) {
    return h("div", { class: "marquee" }, [
      h("div", { class: "marquee__track" }, c.marquee.flatMap((item) => [h("span", { text: item }), h("span", { text: "/" })])),
      h("button", { type: "button", class: "marquee__toggle", "data-label-pause": c.marqueeControls.pause, "data-label-play": c.marqueeControls.play }),
    ]);
  }

  function detailsButton(c, item) {
    return h("button", {
      type: "button",
      class: "link-btn",
      "aria-label": `${c.cases.details}: ${item.title}`,
      text: c.cases.details,
      onClick: () => openCase(item),
    });
  }

  function casePanel(item, ratio) {
    const art = item.image
      ? [h("img", { class: "panel__img", src: item.image, alt: item.imageAlt || "", loading: "lazy" })]
      : [laser("30%", "-12deg"), laser("42%", "8deg", "ink")];
    return h("figure", { class: `panel laser-host${ratio ? ` panel--${ratio}` : ""}` }, [...art, h("figcaption", { class: "tarja", text: item.stack })]);
  }

  function caseStats(item) {
    if (!item.figures) return null;
    return h("div", { class: "stats" }, item.figures.map((figure) =>
      h("div", { class: "stat" }, [
        h("span", { class: "stat__value", text: figure.value }),
        h("span", { class: "stat__text", text: figure.text }),
      ])
    ));
  }

  function caseBody(c, item) {
    return [
      h("h3", { class: "case__title", text: item.title }),
      h("p", { class: "case__meta", text: item.sector }),
      h("p", { class: "case__summary", text: item.summary }),
      caseStats(item),
      item.impact ? h("p", { class: "case__impact" }, [h("strong", { text: `${c.cases.labels.impact}: ` }), item.impact]) : null,
      detailsButton(c, item),
    ];
  }

  function renderCases(c) {
    const [lead, ...others] = c.cases.items.filter((item) => item.featured);
    const bSide = c.cases.items.filter((item) => !item.featured);

    return h("section", { id: "casos", class: "section--alt" }, [
      h("div", { class: "section__inner wrap" }, [
        sectionHead(c.cases.title),
        lead && h("article", { class: "split split--center" }, [
          casePanel(lead, "4x3"),
          h("div", { class: "case" }, caseBody(c, lead)),
        ]),
        others.length > 0 && h("div", { class: "split split--5-7" }, others.map((item) =>
          h("article", { class: "case" }, [casePanel(item), ...caseBody(c, item)])
        )),
        bSide.length > 0 && h("div", { class: "stack stack--lg" }, [
          h("h3", { class: "display-s", text: c.cases.bSide }),
          h("ol", { class: "tracklist" }, bSide.map((item) =>
            h("li", { class: "tracklist__item" }, [
              h("div", { class: "tracklist__head" }, [
                h("h4", { class: "tracklist__title", text: item.title }),
                h("p", { class: "case__meta", text: item.sector }),
              ]),
              h("div", { class: "tracklist__body" }, [
                h("p", { text: item.summary }),
                h("p", { class: "stack-line", text: item.stack }),
              ]),
              detailsButton(c, item),
            ])
          )),
        ]),
      ]),
    ]);
  }

  function renderTimeline(c) {
    return h("section", { id: "trajetoria" }, [
      h("div", { class: "section__inner wrap" }, [
        sectionHead(c.timeline.title, h("p", { class: "section__lead", text: c.timeline.text })),
        h("ol", { class: "timeline" }, c.timeline.items.map((item) =>
          h("li", { class: `timeline__item${item.current ? " timeline__item--current" : ""}` }, [
            h("span", { class: "timeline__period", text: item.period }),
            h("span", { class: "timeline__title", text: item.company }),
            h("span", { class: "timeline__text", text: item.role }),
          ])
        )),
      ]),
    ]);
  }

  function renderStack(c) {
    return h("section", { id: "ferramentas", class: "section--alt" }, [
      h("div", { class: "section__inner wrap" }, [
        sectionHead(c.stack.title),
        h("div", { class: "grid" }, c.stack.groups.map((group) =>
          h("div", { class: "list-group" }, [
            h("h3", { class: "list-group__title", text: group.title }),
            h("ul", {}, group.items.map((item) => h("li", { text: item }))),
          ])
        )),
      ]),
    ]);
  }

  function renderContact(c) {
    return h("section", { id: "contato", class: "contact laser-host" }, [
      laser("5%", "-6deg"),
      laser("9%", "5deg", "blue"),
      h("div", { class: "contact__inner wrap" }, [
        h("h2", { text: c.contact.title }),
        h("p", { class: "contact__text", text: c.contact.text }),
        h("p", { class: "tarja", text: c.contact.status }),
        h("div", { class: "link-rows" }, SITE.contacts.map((link) =>
          h("a", { class: "link-row", href: link.href, target: link.external ? "_blank" : null, rel: link.external ? "noreferrer" : null }, [
            h("span", { class: "link-row__label", text: c.contact.labels[link.id] || link.id }),
            h("span", { class: "link-row__value", text: link.value }),
            icon(ICONS.external, 26),
          ])
        )),
      ]),
    ]);
  }

  function renderFooter(c) {
    return h("footer", { class: "footer" }, [
      h("div", { class: "footer__inner wrap" }, [
        h("span", { text: c.footer[0] }),
        h("span", { text: `${c.footer[1]} | ${new Date().getFullYear()}` }),
      ]),
    ]);
  }

  // ---------- dialog de detalhes ----------
  function openCase(item) {
    const c = CONTENT[currentLang];
    document.getElementById("case-dialog-tag").textContent = item.sector;
    document.getElementById("case-dialog-title").textContent = item.title;
    document.getElementById("case-dialog-stack").textContent = item.stack;
    document.getElementById("case-dialog-body").replaceChildren(
      ...["context", "challenge", "contribution", "result"]
        .filter((key) => item[key])
        .flatMap((key) => [h("dt", { text: c.cases.labels[key] }), h("dd", { text: item[key] })])
    );
    document.getElementById("case-dialog-close").setAttribute("aria-label", c.cases.close);
    window.Flyer.openDialog(dialog);
  }

  // ---------- idioma ----------
  function applyStaticCopy(c, lang) {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = c.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", c.meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = get(c, el.dataset.i18n);
      if (value) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const value = get(c, el.dataset.i18nAria);
      if (value) el.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
  }

  function render(lang) {
    currentLang = CONTENT[lang] ? lang : DEFAULT_LANG;
    const c = CONTENT[currentLang];
    applyStaticCopy(c, currentLang);
    app.replaceChildren(
      renderHero(c),
      renderMarquee(c),
      renderCases(c),
      renderTimeline(c),
      renderStack(c),
      renderContact(c),
      renderFooter(c)
    );
    window.Flyer.init(app);
  }

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang === currentLang) return;
      saveLang(btn.dataset.lang);
      render(btn.dataset.lang);
    });
  });

  render(readLang() || DEFAULT_LANG);
})();
