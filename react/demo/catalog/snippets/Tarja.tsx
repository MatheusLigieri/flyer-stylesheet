import { Cluster, Tarja } from "flyer-react";

export default function TarjaDemo() {
  return (
    <Cluster>
      <Tarja>Tarja padrão</Tarja>
      <Tarja variant="accent">Tarja azul</Tarja>
      <Tarja variant="outline">Tarja vazada</Tarja>
    </Cluster>
  );
}
