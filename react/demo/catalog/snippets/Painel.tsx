import { Panel } from "flyer-react";

export default function PainelDemo() {
  return (
    <Panel
      ratio="4x3"
      caption="Ferramenta | Ferramenta"
      lasers={[
        { y: "30%", a: "-12deg" },
        { y: "42%", a: "8deg", tone: "ink" },
        { y: "60%", a: "-4deg", tone: "blue" },
      ]}
    />
  );
}
