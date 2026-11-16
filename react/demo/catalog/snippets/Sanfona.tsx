import { Disclosure } from "flyer-react";

export default function SanfonaDemo() {
  return (
    <div>
      <Disclosure summary="Quanto tempo leva um projeto?">
        <p>Depende do escopo. Uma frase de resposta já ajuda.</p>
      </Disclosure>
      <Disclosure summary="Trabalha remoto?">
        <p>Resposta curta aqui.</p>
      </Disclosure>
    </div>
  );
}
