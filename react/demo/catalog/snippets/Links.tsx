import { LinkRow, LinkRows } from "flyer-react";

export default function LinksDemo() {
  return (
    <LinkRows>
      <LinkRow label="E-mail" value="voce@exemplo.com" href="mailto:voce@exemplo.com" />
      <LinkRow label="GitHub" value="@seu-usuario" href="https://github.com/seu-usuario" external />
    </LinkRows>
  );
}
