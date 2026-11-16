import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { cx } from "../cx";
import { IconButton, Tarja } from "./Brand";

// ---------- Dialog ----------
export interface DialogDetail {
  term: ReactNode;
  detail: ReactNode;
}

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  /** Tarja azul no topo, ex.: o setor. */
  tag?: ReactNode;
  /** Pares termo/descrição, renderizados num <dl>. */
  details?: DialogDetail[];
  /** Linha no pé, ex.: a stack. */
  foot?: ReactNode;
  closeLabel?: string;
  children?: ReactNode;
}

/** <dialog> modal com moldura azul. Fecha no botão, no Esc e no clique fora. */
export function Dialog({ open, onClose, title, tag, details, foot, closeLabel = "Fechar", children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog__head">
        {tag ? <Tarja variant="accent">{tag}</Tarja> : <span />}
        <IconButton label={closeLabel} onClick={onClose} />
      </div>
      <h3 className="dialog__title" id={titleId}>
        {title}
      </h3>
      {details?.length ? (
        <dl className="dialog__body">
          {details.map((item, i) => (
            <div key={i} style={{ display: "contents" }}>
              <dt>{item.term}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {children}
      {foot ? <p className="dialog__foot stack-line">{foot}</p> : null}
    </dialog>
  );
}

// ---------- Abas ----------
export interface TabItem {
  id: string;
  label: ReactNode;
  content: ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  /** Nome acessível da lista de abas. */
  label: string;
  defaultTab?: string;
  className?: string;
}

/** Abas no padrão ARIA: clique, setas, Home e End. */
export function Tabs({ tabs, label, defaultTab, className }: TabsProps) {
  const [selected, setSelected] = useState(defaultTab ?? tabs[0]?.id);
  const base = useId();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const tab = tabs[(next + tabs.length) % tabs.length];
    setSelected(tab.id);
    refs.current[tab.id]?.focus();
  }

  return (
    <div className={cx("tabs", className)}>
      <div className="tabs__list" role="tablist" aria-label={label}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[tab.id] = el;
            }}
            type="button"
            role="tab"
            className="tabs__tab"
            id={`${base}-tab-${tab.id}`}
            aria-controls={`${base}-panel-${tab.id}`}
            aria-selected={tab.id === selected}
            tabIndex={tab.id === selected ? 0 : -1}
            onClick={() => setSelected(tab.id)}
            onKeyDown={(event) => onKeyDown(event, i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.id} role="tabpanel" id={`${base}-panel-${tab.id}`} aria-labelledby={`${base}-tab-${tab.id}`} tabIndex={0} hidden={tab.id !== selected}>
          {tab.content}
        </div>
      ))}
    </div>
  );
}

// ---------- Sanfona ----------
export function Disclosure({ summary, children, defaultOpen }: { summary: ReactNode; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="disclosure" open={defaultOpen}>
      <summary>{summary}</summary>
      <div className="disclosure__body">{children}</div>
    </details>
  );
}

// ---------- Aviso ----------
export interface NoticeProps {
  tone?: "accent" | "laser" | "ink";
  title?: ReactNode;
  children?: ReactNode;
  role?: "status" | "alert";
}

export function Notice({ tone = "accent", title, children, role }: NoticeProps) {
  return (
    <div className={cx("notice", tone !== "accent" && `notice--${tone}`)} role={role}>
      {title ? <p className="notice__title">{title}</p> : null}
      {typeof children === "string" ? <p>{children}</p> : children}
    </div>
  );
}
