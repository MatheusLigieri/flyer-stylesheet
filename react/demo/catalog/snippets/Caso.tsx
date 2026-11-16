import { Case, LinkButton, Panel, Split } from "flyer-react";

export default function CasoDemo() {
  return (
    <Split as="article" center>
      <Panel ratio="4x3" caption="Ferramenta | Ferramenta" />
      <Case
        title="Nome do caso"
        meta="Setor"
        summary="Uma frase sobre o problema e o que foi construído."
        stats={[
          { value: "~100K", text: "um número de escala" },
          { value: "3x", text: "um ganho medido" },
        ]}
        impact="o efeito em uma linha."
        action={<LinkButton>Ver detalhes</LinkButton>}
      />
    </Split>
  );
}
