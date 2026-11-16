import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../cx";
import { Icon } from "./icons";

// ---------- Tarja ----------
export interface TarjaProps extends HTMLAttributes<HTMLElement> {
  variant?: "ink" | "accent" | "outline";
  as?: "span" | "p" | "figcaption";
}

/** A etiqueta do flyer: texto curto, caixa normal. */
export function Tarja({ variant = "ink", as: Tag = "span", className, ...rest }: TarjaProps) {
  return <Tag className={cx("tarja", variant !== "ink" && `tarja--${variant}`, className)} {...rest} />;
}

// ---------- Botão ----------
type ButtonBase = { variant?: "ink" | "accent" | "quiet"; size?: "md" | "sm" };
export type ButtonProps = ButtonBase &
  (
    | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
    | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  );

/** Botão principal. Com `href`, vira um link com a mesma aparência. */
export function Button({ variant = "ink", size = "md", className, ...rest }: ButtonProps) {
  const classes = cx("btn", variant !== "ink" && `btn--${variant}`, size === "sm" && "btn--sm", className);
  if (rest.href !== undefined) return <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} />;
  const { type = "button", ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button type={type} className={classes} {...buttonRest} />;
}

/** Botão com cara de link (ex.: "Ver detalhes"). */
export function LinkButton({ className, type = "button", ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={cx("link-btn", className)} {...rest} />;
}

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  /** Nome acessível, obrigatório: o botão só tem ícone. */
  label: string;
}

/** Botão quadrado de 44px só com ícone. */
export function IconButton({ label, className, type = "button", children, ...rest }: IconButtonProps) {
  return (
    <button type={type} className={cx("icon-btn", className)} aria-label={label} {...rest}>
      {children ?? <Icon name="close" size={20} strokeWidth={2.5} />}
    </button>
  );
}

// ---------- Controle segmentado ----------
export interface SegmentedOption<T extends string> {
  value: T;
  label: ReactNode;
}
export interface SegmentedProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Nome acessível do grupo, ex.: "Idioma". */
  label: string;
  className?: string;
}

/** Escolha entre poucas opções, como o seletor PT/EN. */
export function Segmented<T extends string>({ options, value, onChange, label, className }: SegmentedProps<T>) {
  return (
    <div className={cx("segmented", className)} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="segmented__btn"
          aria-pressed={option.value === value}
          onClick={() => option.value !== value && onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

// ---------- Lasers ----------
export interface LaserProps {
  /** Altura no bloco, ex.: "18%". */
  y: string;
  /** Ângulo, ex.: "-9deg". */
  a: string;
  tone?: "laser" | "ink" | "blue";
}

/** Linha decorativa. O pai precisa da classe `laser-host` (Hero, Panel e Contact já têm). */
export function Laser({ y, a, tone = "laser" }: LaserProps) {
  return <div className={cx("laser", tone !== "laser" && `laser--${tone}`)} style={{ "--y": y, "--a": a } as CSSProperties} aria-hidden="true" />;
}

export function Lasers({ lasers }: { lasers?: LaserProps[] }) {
  return <>{lasers?.map((laser, i) => <Laser key={i} {...laser} />)}</>;
}

// ---------- Painel ----------
export interface PanelProps extends HTMLAttributes<HTMLElement> {
  ratio?: "16x10" | "4x3" | "square";
  image?: string;
  imageAlt?: string;
  /** Texto da tarja no pé do painel. */
  caption?: ReactNode;
  /** Lasers sobre o painel. Sem imagem e sem lasers, usa dois lasers padrão. */
  lasers?: LaserProps[];
}

const PANEL_LASERS: LaserProps[] = [
  { y: "30%", a: "-12deg" },
  { y: "42%", a: "8deg", tone: "ink" },
];

/** Superfície azul com imagem opcional, lasers e tarja. */
export function Panel({ ratio = "16x10", image, imageAlt = "", caption, lasers, className, children, ...rest }: PanelProps) {
  return (
    <figure className={cx("panel laser-host", ratio !== "16x10" && `panel--${ratio}`, className)} {...rest}>
      {image ? <img className="panel__img" src={image} alt={imageAlt} loading="lazy" /> : null}
      <Lasers lasers={lasers ?? (image ? [] : PANEL_LASERS)} />
      {children}
      {caption ? <Tarja as="figcaption">{caption}</Tarja> : null}
    </figure>
  );
}
