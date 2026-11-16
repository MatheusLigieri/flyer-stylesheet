import { Tabs } from "flyer-react";

export default function AbasDemo() {
  return (
    <Tabs
      label="Detalhes do caso"
      tabs={[
        { id: "contexto", label: "Contexto", content: <p>Onde o problema acontecia e para quem.</p> },
        { id: "desafio", label: "Desafio", content: <p>O que tornava o problema difícil.</p> },
        { id: "resultado", label: "Resultado", content: <p>O que mudou depois.</p> },
      ]}
    />
  );
}
