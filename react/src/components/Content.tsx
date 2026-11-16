import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode, TableHTMLAttributes } from "react";
import { cx } from "../cx";
import { Icon } from "./icons";

// ---------- Caso ----------
export interface StatItem {
  value: ReactNode;
  text: ReactNode;
}

export function Stats({ items }: { items: StatItem[] }) {
  return (
    <div className="stats">
      {items.map((item, i) => (
        <div className="stat" key={i}>
          <span className="stat__value">{item.value}</span>
          <span className="stat__text">{item.text}</span>
        </div>
      ))}
    </div>
  );
}

export interface CaseProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  /** Setor ou categoria. */
  meta?: ReactNode;
  summary?: ReactNode;
  stats?: StatItem[];
  impact?: ReactNode;
  impactLabel?: string;
  /** Ação no pé, normalmente um LinkButton "Ver detalhes". */
  action?: ReactNode;
  as?: "div" | "article";
}

/** Card de trabalho. Combine com Split e Panel para o caso principal. */
export function Case({ title, meta, summary, stats, impact, impactLabel = "Impacto", action, as: Tag = "div", className, children, ...rest }: CaseProps) {
  return (
    <Tag className={cx("case", className)} {...rest}>
      {children}
      <h3 className="case__title">{title}</h3>
      {meta ? <p className="case__meta">{meta}</p> : null}
      {summary ? <p className="case__summary">{summary}</p> : null}
      {stats?.length ? <Stats items={stats} /> : null}
      {impact ? (
        <p className="case__impact">
          <strong>{impactLabel}: </strong>
          {impact}
        </p>
      ) : null}
      {action}
    </Tag>
  );
}

// ---------- Lista de faixas ----------
export interface TrackItem {
  id?: string;
  title: ReactNode;
  meta?: ReactNode;
  summary?: ReactNode;
  stack?: ReactNode;
  action?: ReactNode;
}

/** O "Lado B": projetos em linhas, com título, setor, resumo e ação. */
export function Tracklist({ items }: { items: TrackItem[] }) {
  return (
    <ol className="tracklist">
      {items.map((item, i) => (
        <li className="tracklist__item" key={item.id ?? i}>
          <div className="tracklist__head">
            <h4 className="tracklist__title">{item.title}</h4>
            {item.meta ? <p className="case__meta">{item.meta}</p> : null}
          </div>
          <div className="tracklist__body">
            {item.summary ? <p>{item.summary}</p> : null}
            {item.stack ? <p className="stack-line">{item.stack}</p> : null}
          </div>
          {item.action ?? <span />}
        </li>
      ))}
    </ol>
  );
}

// ---------- Trajetória ----------
export interface TimelineItem {
  period: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  current?: boolean;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="timeline">
      {items.map((item, i) => (
        <li className={cx("timeline__item", item.current && "timeline__item--current")} key={i}>
          <span className="timeline__period">{item.period}</span>
          <span className="timeline__title">{item.title}</span>
          <span className="timeline__text">{item.text}</span>
        </li>
      ))}
    </ol>
  );
}

// ---------- Grupo de lista ----------
export function ListGroup({ title, items }: { title: ReactNode; items: ReactNode[] }) {
  return (
    <div className="list-group">
      <h3 className="list-group__title">{title}</h3>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

// ---------- Linhas de link ----------
export interface LinkRowProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label: ReactNode;
  value: ReactNode;
  /** Abre em nova aba com rel="noreferrer". */
  external?: boolean;
}

export function LinkRow({ label, value, external, className, ...rest }: LinkRowProps) {
  return (
    <a className={cx("link-row", className)} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} {...rest}>
      <span className="link-row__label">{label}</span>
      <span className="link-row__value">{value}</span>
      <Icon name="external" size={26} />
    </a>
  );
}

export function LinkRows({ children }: { children: ReactNode }) {
  return <div className="link-rows">{children}</div>;
}

// ---------- Tabela ----------
export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  caption?: ReactNode;
}

/** Tabela com rolagem horizontal no celular. Use className="num" nas células numéricas. */
export function Table({ caption, className, children, ...rest }: TableProps) {
  return (
    <div className="table-wrap">
      <table className={cx("table", className)} {...rest}>
        {caption ? <caption>{caption}</caption> : null}
        {children}
      </table>
    </div>
  );
}

// ---------- Citação e fio ----------
export function Quote({ children, cite }: { children: ReactNode; cite?: ReactNode }) {
  return (
    <blockquote className="quote">
      <p>{children}</p>
      {cite ? <cite>{cite}</cite> : null}
    </blockquote>
  );
}

export function Rule({ tone = "rule" }: { tone?: "rule" | "ink" | "laser" }) {
  return <hr className={cx("rule", tone !== "rule" && `rule--${tone}`)} />;
}
