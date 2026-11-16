import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../cx";

type DivProps = HTMLAttributes<HTMLDivElement>;

/** Contêiner centralizado com as margens laterais. */
export function Wrap({ className, ...rest }: DivProps) {
  return <div className={cx("wrap", className)} {...rest} />;
}

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Fundo alternado (paper-2). */
  alt?: boolean;
  title?: ReactNode;
  /** Texto curto à direita do título. */
  lead?: ReactNode;
}

/** Seção com título grande e conteúdo dentro do contêiner. */
export function Section({ alt, title, lead, className, children, ...rest }: SectionProps) {
  return (
    <section className={cx(alt && "section--alt", className)} {...rest}>
      <div className="section__inner wrap">
        {title || lead ? (
          <div className="section__head">
            {title ? <h2>{title}</h2> : null}
            {lead ? <p className="section__lead">{lead}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export interface SplitProps extends DivProps {
  /** "7-5" (padrão) ou "5-7". */
  ratio?: "7-5" | "5-7";
  center?: boolean;
  as?: "div" | "article";
}

/** Duas colunas assimétricas; vira uma coluna abaixo de 60rem. */
export function Split({ ratio = "7-5", center, as: Tag = "div", className, ...rest }: SplitProps) {
  return <Tag className={cx("split", ratio === "5-7" && "split--5-7", center && "split--center", className)} {...rest} />;
}

export interface GridProps extends DivProps {
  /** Largura mínima de cada coluna, ex.: "240px". */
  min?: string;
}

/** Colunas automáticas com largura mínima. */
export function Grid({ min, className, style, ...rest }: GridProps) {
  return <div className={cx("grid", className)} style={min ? ({ ...style, "--min": min } as CSSProperties) : style} {...rest} />;
}

export interface StackProps extends DivProps {
  gap?: "sm" | "md" | "lg";
}

/** Pilha vertical com espaço entre os itens. */
export function Stack({ gap = "md", className, ...rest }: StackProps) {
  return <div className={cx("stack", gap !== "md" && `stack--${gap}`, className)} {...rest} />;
}

/** Fila que quebra linha, com espaço entre os itens. */
export function Cluster({ className, ...rest }: DivProps) {
  return <div className={cx("cluster", className)} {...rest} />;
}

/** Link "pular para o conteúdo"; aparece só no foco. */
export function SkipLink({ href = "#conteudo", children = "Pular para o conteúdo" }: { href?: string; children?: ReactNode }) {
  return (
    <a className="skip-link" href={href}>
      {children}
    </a>
  );
}
