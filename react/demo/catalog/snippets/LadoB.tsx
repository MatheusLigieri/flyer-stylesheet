import { LinkButton, Tracklist } from "flyer-react";

export default function LadoBDemo() {
  return (
    <Tracklist
      items={[
        {
          title: "Projeto paralelo",
          meta: "Setor",
          summary: "Resumo do projeto numa frase.",
          stack: "Ferramenta | Ferramenta",
          action: <LinkButton>Ver detalhes</LinkButton>,
        },
        {
          title: "Outro projeto",
          meta: "Setor",
          summary: "Mais um projeto da lista.",
          stack: "Ferramenta",
          action: <LinkButton>Ver detalhes</LinkButton>,
        },
      ]}
    />
  );
}
