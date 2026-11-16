import { useState } from "react";
import { Button, Dialog } from "flyer-react";

export default function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="quiet" onClick={() => setOpen(true)}>
        Abrir dialog
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        tag="Setor"
        title="Nome do caso"
        details={[
          { term: "Contexto", detail: "Onde o problema acontecia e para quem." },
          { term: "Resultado", detail: "O que mudou depois." },
        ]}
        foot="Ferramenta | Ferramenta"
      />
    </>
  );
}
