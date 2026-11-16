import { useState } from "react";
import { Button, Check, Field, Fieldset, Grid, Input, Select, Stack, Textarea } from "flyer-react";

export default function FormularioDemo() {
  const [email, setEmail] = useState("voce@");
  const error = /^[^@]+@[^@]+\.[^@]+$/.test(email) ? undefined : "Falta o domínio do e-mail.";

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <Grid min="260px">
        <Field label="Nome">
          <Input type="text" placeholder="Como você quer ser chamado" />
        </Field>
        <Field label="E-mail" error={error}>
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </Field>
        <Field label="Assunto">
          <Select>
            <option>Projeto</option>
            <option>Vaga</option>
            <option>Outro</option>
          </Select>
        </Field>
        <Field label="Mensagem" hint="Duas ou três frases bastam.">
          <Textarea />
        </Field>
        <Fieldset legend="Prefere resposta por">
          <Check type="radio" name="canal" label="E-mail" defaultChecked />
          <Check type="radio" name="canal" label="Telefone" />
        </Fieldset>
        <Stack gap="sm">
          <Check label="Quero receber novidades" />
          <Button type="submit">Enviar</Button>
        </Stack>
      </Grid>
    </form>
  );
}
