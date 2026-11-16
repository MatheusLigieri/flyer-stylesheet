import type { ComponentType, ReactNode } from "react";
import { Button, Contact, Footer, Hero, LinkRow, LinkRows, Marquee, Section, SkipLink, Topbar, TopbarLink } from "flyer-react";

// Cada exemplo é um arquivo em ./snippets: renderizado ao vivo e mostrado como código.
const modules = import.meta.glob<{ default: ComponentType }>("./snippets/*.tsx", { eager: true });
const sources = import.meta.glob<string>("./snippets/*.tsx", { eager: true, query: "?raw", import: "default" });

interface Entry {
  file: string;
  id: string;
  title: string;
  description: ReactNode;
  variant?: "bleed" | "alt";
}

const ENTRIES: Entry[] = [
  { file: "Tarja", id: "c-tarja", title: "Tarja", description: "A etiqueta do flyer: texto curto, caixa normal. Para imagens, status e setores." },
  { file: "Botoes", id: "c-botoes", title: "Botões", description: <>Button aceita <code>variant</code>, <code>size</code> e <code>href</code> (vira link). LinkButton tem cara de link; IconButton exige <code>label</code>.</> },
  { file: "Segmentado", id: "c-segmentado", title: "Controle segmentado", description: "Escolha entre poucas opções, tipada pelo valor. É o seletor PT/EN." },
  { file: "Painel", id: "c-painel", title: "Lasers e painel", description: <>Panel é a superfície azul, com <code>image</code> opcional. Cada laser recebe altura <code>y</code>, ângulo <code>a</code> e <code>tone</code>.</> },
  { file: "Faixa", id: "c-faixa", title: "Faixa", description: "Rola sozinha e pausa no hover, no foco e no botão. Com movimento reduzido, fica parada.", variant: "bleed" },
  { file: "Caso", id: "c-caso", title: "Caso e números", description: "Card de trabalho; com Split e Panel vira o caso principal.", variant: "alt" },
  { file: "LadoB", id: "c-ladob", title: "Lista de faixas", description: "O Lado B: projetos em linhas, com título, setor, resumo e ação." },
  { file: "Trajetoria", id: "c-trajetoria", title: "Trajetória", description: <>Linha do tempo em três colunas; <code>current</code> destaca o período atual.</> },
  { file: "Grupos", id: "c-grupos", title: "Grupos de lista", description: "Listas curtas em display condensado, dentro de Grid." },
  { file: "Links", id: "c-links", title: "Linhas de link", description: <>Contato, redes ou downloads. <code>external</code> abre em nova aba.</> },
  { file: "DialogDemo", id: "c-dialog", title: "Dialog", description: <>Controlado por <code>open</code> e <code>onClose</code>; fecha no botão, no Esc e no clique fora.</> },
  { file: "Formulario", id: "c-form", title: "Formulário", description: "Field liga rótulo, dica e erro ao campo (id, aria-describedby, aria-invalid)." },
  { file: "Avisos", id: "c-aviso", title: "Aviso", description: <>Fio azul por padrão, <code>laser</code> para alerta e <code>ink</code> neutro.</> },
  { file: "Abas", id: "c-abas", title: "Abas", description: "Padrão ARIA: clique, setas, Home e End." },
  { file: "Sanfona", id: "c-sanfona", title: "Sanfona", description: <>Um <code>&lt;details&gt;</code> nativo.</> },
  { file: "Tabela", id: "c-tabela", title: "Tabela", description: <>Rola no celular; <code>className="num"</code> alinha números à direita.</> },
  { file: "Citacao", id: "c-citacao", title: "Citação e fio", description: "Citação com fio de laser; Rule separa blocos." },
];

function Doc({ entry }: { entry: Entry }) {
  const path = `./snippets/${entry.file}.tsx`;
  const Demo = modules[path].default;
  return (
    <div className="doc" id={entry.id}>
      <div className="doc__head">
        <h3>{entry.title}</h3>
        <p>{entry.description}</p>
      </div>
      <div className={`demo${entry.variant ? ` demo--${entry.variant}` : ""}`}>
        <Demo />
      </div>
      <details className="disclosure code">
        <summary>Ver código</summary>
        <pre>
          <code>{sources[path].trim()}</code>
        </pre>
      </details>
    </div>
  );
}

export function Catalog() {
  return (
    <>
      <SkipLink />
      <Topbar
        brand={["Flyer", "React"]}
        brandLabel="Flyer React, início"
        start={
          <>
            <TopbarLink href="#uso">Como usar</TopbarLink>
            <TopbarLink href="#componentes">Componentes</TopbarLink>
          </>
        }
        end={
          <>
            <TopbarLink href="./portfolio.html">Exemplo</TopbarLink>
            <Button href="#componentes" size="sm">
              Ver componentes
            </Button>
          </>
        }
      />
      <main id="conteudo">
        <Hero
          title={
            <>
              Flyer
              <br />
              {"// React"}
            </>
          }
          lead="Os componentes do estilo club flyer × Hermes em React e TypeScript, sobre o mesmo CSS da biblioteca flyer/."
          actions={
            <>
              <Button href="#componentes">Ver componentes</Button>
              <Button href="./portfolio.html" variant="quiet">
                Abrir o exemplo
              </Button>
            </>
          }
        />
        <Marquee items={["Tarjas", "Lasers", "Painéis", "Lado B", "Trajetória", "Dialog"]} />

        <Section id="uso" title="Como usar" lead="Importe os componentes; o CSS vem junto. A fonte Archivo vai no <head>.">
          <pre className="code-block">
            <code>{`import { Button, Hero, Marquee } from "flyer-react";
// No build da biblioteca, o CSS sai em dist/flyer-react.css:
import "flyer-react/style.css";

export function App() {
  return (
    <Hero
      title="Seu Nome"
      lead="Uma frase sobre o que você faz."
      actions={<Button href="#casos">Ver casos</Button>}
    />
  );
}`}</code>
          </pre>
        </Section>

        <Section id="componentes" alt title="Componentes" lead="Cada exemplo abaixo é um arquivo em demo/catalog/snippets. Abra Ver código para copiar.">
          <ul className="docs-index">
            {ENTRIES.map((entry) => (
              <li key={entry.id}>
                <a href={`#${entry.id}`}>{entry.title}</a>
              </li>
            ))}
          </ul>
          {ENTRIES.map((entry) => (
            <Doc key={entry.id} entry={entry} />
          ))}
        </Section>

        <Contact title="Pronto para usar?" text="Veja tudo montado num portfólio em PT e EN, com o conteúdo num arquivo tipado." status="React, TypeScript e Vite">
          <LinkRows>
            <LinkRow label="Exemplo" value="Portfólio" href="./portfolio.html" />
          </LinkRows>
        </Contact>
      </main>
      <Footer start="Flyer React" end="Club flyer × Hermes" />
    </>
  );
}
