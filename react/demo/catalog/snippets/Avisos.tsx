import { Notice, Stack } from "flyer-react";

export default function AvisosDemo() {
  return (
    <Stack>
      <Notice role="status" title="Mensagem enviada">
        Respondo em até dois dias úteis.
      </Notice>
      <Notice role="alert" tone="laser" title="Algo deu errado">
        Tente de novo em alguns minutos.
      </Notice>
      <Notice tone="ink" title="Nota">
        Os números deste caso não podem ser divulgados.
      </Notice>
    </Stack>
  );
}
