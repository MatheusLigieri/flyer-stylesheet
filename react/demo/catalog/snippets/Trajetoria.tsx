import { Timeline } from "flyer-react";

export default function TrajetoriaDemo() {
  return (
    <Timeline
      items={[
        { period: "Jan 2024 a hoje", title: "Empresa atual", text: "Cargo, área ou foco", current: true },
        { period: "Mar 2020 a dez 2023", title: "Empresa anterior", text: "Cargo, área ou foco" },
      ]}
    />
  );
}
