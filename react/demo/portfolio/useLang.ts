import { useEffect, useState } from "react";
import { CONTENT, SITE, type Lang } from "./content";

function readLang(): Lang | null {
  try {
    const saved = window.localStorage.getItem(SITE.storageKey);
    return saved && saved in CONTENT ? (saved as Lang) : null;
  } catch {
    return null;
  }
}

/** Língua atual, guardada no localStorage, com <html lang>, título e descrição sincronizados. */
export function useLang() {
  const [lang, setLang] = useState<Lang>(() => readLang() ?? SITE.defaultLang);
  const copy = CONTENT[lang];

  useEffect(() => {
    try {
      window.localStorage.setItem(SITE.storageKey, lang);
    } catch {
      /* armazenamento indisponível: segue sem persistir */
    }
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = copy.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", copy.meta.description);
  }, [lang, copy]);

  return { lang, setLang, copy };
}
