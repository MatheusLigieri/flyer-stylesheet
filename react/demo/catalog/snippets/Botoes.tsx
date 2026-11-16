import { Button, Cluster, Icon, IconButton, LinkButton } from "flyer-react";

export default function BotoesDemo() {
  return (
    <Cluster>
      <Button>Principal</Button>
      <Button variant="accent">Azul</Button>
      <Button variant="quiet">
        <Icon name="github" /> Discreto
      </Button>
      <Button size="sm">Pequeno</Button>
      <Button disabled>Desativado</Button>
      <Button href="#c-botoes">Link com cara de botão</Button>
      <LinkButton>Ver detalhes</LinkButton>
      <IconButton label="Fechar" />
    </Cluster>
  );
}
