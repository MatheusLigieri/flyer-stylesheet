import { Table } from "flyer-react";

const rows = [
  { period: "T1", label: "Lançamento", volume: 12400 },
  { period: "T2", label: "Expansão", volume: 38150 },
  { period: "T3", label: "Escala", volume: 96020 },
];

export default function TabelaDemo() {
  return (
    <Table caption="Resultados por trimestre">
      <thead>
        <tr>
          <th scope="col">Período</th>
          <th scope="col">Entregas</th>
          <th scope="col" className="num">
            Volume
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.period}>
            <td>{row.period}</td>
            <td>{row.label}</td>
            <td className="num">{row.volume.toLocaleString("pt-BR")}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
