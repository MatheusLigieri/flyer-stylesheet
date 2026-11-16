import { useState } from "react";
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cx } from "../cx";
import { Lasers, Tarja, type LaserProps } from "./Brand";
import { Icon } from "./icons";

// ---------- Topbar ----------
export interface TopbarProps {
  /** Marca em duas linhas, ex.: ["Seu", "Nome"]. */
  brand: [ReactNode, ReactNode];
  brandHref?: string;
  /** Nome acessível do link da marca. */
  brandLabel: string;
  /** Links à esquerda. */
  start?: ReactNode;
  /** Links, seletor de idioma e botão à direita. */
  end?: ReactNode;
  navLabel?: string;
}

/** Barra do topo: links à esquerda, marca no centro, ações à direita. No celular quebra em duas linhas. */
export function Topbar({ brand, brandHref = "#topo", brandLabel, start, end, navLabel = "Principal" }: TopbarProps) {
  return (
    <header className="topbar">
      <nav className="topbar__inner wrap" aria-label={navLabel}>
        <div className="topbar__group">{start}</div>
        <a href={brandHref} className="brand" aria-label={brandLabel}>
          <span>{brand[0]}</span>
          <span>{brand[1]}</span>
        </a>
        <div className="topbar__group topbar__group--end">{end}</div>
      </nav>
    </header>
  );
}

export interface TopbarLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  current?: boolean;
}

export function TopbarLink({ current, className, ...rest }: TopbarLinkProps) {
  return <a className={cx("topbar__link", className)} aria-current={current ? "page" : undefined} {...rest} />;
}

// ---------- Hero ----------
export interface HeroProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  lasers?: LaserProps[];
  /** Sem altura de tela cheia. */
  short?: boolean;
}

export const HERO_LASERS: LaserProps[] = [
  { y: "18%", a: "-9deg" },
  { y: "12%", a: "6deg", tone: "ink" },
  { y: "30%", a: "14deg", tone: "blue" },
];

/** Abertura tipográfica em tamanho de cartaz, com lasers cruzando. */
export function Hero({ title, lead, actions, lasers = HERO_LASERS, short, className, id = "topo", ...rest }: HeroProps) {
  return (
    <section id={id} className={cx("hero laser-host", short && "hero--short", className)} {...rest}>
      <Lasers lasers={lasers} />
      <div className="hero__inner wrap">
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
        {actions ? <div className="hero__actions">{actions}</div> : null}
      </div>
    </section>
  );
}

// ---------- Faixa ----------
export interface MarqueeProps {
  items: ReactNode[];
  pauseLabel?: string;
  playLabel?: string;
  separator?: ReactNode;
}

/** Faixa azul que rola; pausa no hover, no foco e no botão. Com movimento reduzido, fica parada. */
export function Marquee({ items, pauseLabel = "Pausar a faixa", playLabel = "Retomar a faixa", separator = "/" }: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  // A lista sai duas vezes para o loop de -50% emendar sem salto.
  const track = [...items, ...items].flatMap((item, i) => [<span key={`i${i}`}>{item}</span>, <span key={`s${i}`}>{separator}</span>]);
  return (
    <div className={cx("marquee", paused && "marquee--paused")}>
      <div className="marquee__track" aria-hidden="true">
        {track}
      </div>
      <button type="button" className="marquee__toggle" aria-pressed={paused} aria-label={paused ? playLabel : pauseLabel} onClick={() => setPaused((p) => !p)}>
        <Icon name={paused ? "play" : "pause"} size={18} />
      </button>
    </div>
  );
}

// ---------- Contato ----------
export interface ContactProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  text?: ReactNode;
  status?: ReactNode;
  lasers?: LaserProps[];
}

const CONTACT_LASERS: LaserProps[] = [
  { y: "5%", a: "-6deg" },
  { y: "9%", a: "5deg", tone: "blue" },
];

/** Fechamento em cartaz: título grande, texto, tarja de status e, como filhos, as linhas de link. */
export function Contact({ title, text, status, lasers = CONTACT_LASERS, className, children, id = "contato", ...rest }: ContactProps) {
  return (
    <section id={id} className={cx("contact laser-host", className)} {...rest}>
      <Lasers lasers={lasers} />
      <div className="contact__inner wrap">
        <h2>{title}</h2>
        {text ? <p className="contact__text">{text}</p> : null}
        {status ? <Tarja as="p">{status}</Tarja> : null}
        {children}
      </div>
    </section>
  );
}

// ---------- Rodapé ----------
export function Footer({ start, end }: { start: ReactNode; end?: ReactNode }) {
  return (
    <footer className="footer">
      <div className="footer__inner wrap">
        <span>{start}</span>
        {end ? <span>{end}</span> : null}
      </div>
    </footer>
  );
}
