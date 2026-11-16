import { Grid, ListGroup } from "flyer-react";

export default function GruposDemo() {
  return (
    <Grid>
      <ListGroup title="Grupo um" items={["Item", "Item", "Item"]} />
      <ListGroup title="Grupo dois" items={["Item", "Item", "Item"]} />
      <ListGroup title="Grupo três" items={["Item", "Item", "Item"]} />
    </Grid>
  );
}
