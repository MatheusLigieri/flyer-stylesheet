import { Quote, Rule, Stack } from "flyer-react";

export default function CitacaoDemo() {
  return (
    <Stack gap="lg">
      <Quote cite="Nome, cargo">Uma frase curta de alguém que trabalhou com você.</Quote>
      <Rule />
      <Rule tone="ink" />
      <Rule tone="laser" />
    </Stack>
  );
}
