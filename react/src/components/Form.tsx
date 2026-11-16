import { createContext, useContext, useId } from "react";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cx } from "../cx";

interface FieldContextValue {
  id: string;
  describedBy?: string;
  invalid: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

/** Liga id, aria-describedby e aria-invalid do Field ao campo dentro dele. */
function useFieldProps(id?: string) {
  const field = useContext(FieldContext);
  return {
    id: id ?? field?.id,
    "aria-describedby": field?.describedBy,
    "aria-invalid": field?.invalid || undefined,
  };
}

export interface FieldProps {
  label: ReactNode;
  hint?: ReactNode;
  /** Mensagem de erro; marca o campo como inválido. */
  error?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Rótulo, campo, dica e erro, já ligados para leitores de tela. */
export function Field({ label, hint, error, children, className }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;
  return (
    <FieldContext.Provider value={{ id, describedBy, invalid: Boolean(error) }}>
      <div className={cx("field", className)}>
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
        {children}
        {error ? (
          <p className="field__error" id={errorId}>
            {error}
          </p>
        ) : null}
        {hint ? (
          <p className="field__hint" id={hintId}>
            {hint}
          </p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}

export function Input({ className, id, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx("input", className)} {...useFieldProps(id)} {...rest} />;
}

export function Textarea({ className, id, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx("input", className)} {...useFieldProps(id)} {...rest} />;
}

export function Select({ className, id, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cx("input", className)} {...useFieldProps(id)} {...rest} />;
}

export interface CheckProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  type?: "checkbox" | "radio";
  label: ReactNode;
}

/** Checkbox ou rádio com rótulo clicável e alvo de 44px. */
export function Check({ type = "checkbox", label, className, ...rest }: CheckProps) {
  return (
    <label className={cx("check", className)}>
      <input type={type} {...rest} /> {label}
    </label>
  );
}

export function Fieldset({ legend, children }: { legend: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="fieldset">
      <legend>{legend}</legend>
      {children}
    </fieldset>
  );
}
