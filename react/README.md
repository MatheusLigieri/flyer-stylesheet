# flyer-react

Os componentes da Flyer stylesheet em **React + TypeScript**, com **Vite**. O CSS é o mesmo da pasta `../flyer/`: os componentes só montam o HTML com as classes certas. Assim a versão em HTML puro e a versão React nunca ficam com aparências diferentes.

## Comandos

Precisa de Node 20.19+ ou 22.12+.

```bash
npm install
```

```bash
npm run dev
```

Abre o demo em http://localhost:5173: o catálogo em `/` e o portfólio de exemplo em `/portfolio.html`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor do Vite com o demo |
| `npm run typecheck` | checa os tipos de `src/` e `demo/` |
| `npm run build` | gera a biblioteca em `dist/` (`flyer-react.js`, `flyer-react.css` e os tipos em `dist/types/`) |
| `npm run build:demo` | gera o demo estático em `dist-demo/` |
| `npm run preview` | serve o último build do demo |

## Usar num projeto

Depois do `npm run build`, instale a pasta como dependência local (ou publique no npm ou no GitHub Packages):

```bash
npm install ../flyer-stylesheet/react
```

```tsx
import { Button, Hero, Marquee } from "flyer-react";
import "flyer-react/style.css";

export function App() {
  return (
    <>
      <Hero title="Seu Nome" lead="Uma frase sobre o que você faz." actions={<Button href="#casos">Ver casos</Button>} />
      <Marquee items={["Tema um", "Tema dois", "Tema três"]} />
    </>
  );
}
```

Ainda falta, no seu `index.html`:

- a fonte Archivo:

  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&display=swap" />
  ```

- `class="flyer-frame"` no `<body>`, se quiser a moldura azul.

React 18 ou 19 como `peerDependency`.

## Componentes

| Grupo | Componentes |
| --- | --- |
| Layout | `Wrap`, `Section` (`alt`, `title`, `lead`), `Split` (`ratio="7-5" \| "5-7"`, `center`), `Grid` (`min`), `Stack` (`gap`), `Cluster`, `SkipLink` |
| Marca | `Tarja` (`variant`), `Laser`/`Lasers` (`y`, `a`, `tone`), `Panel` (`ratio`, `image`, `caption`, `lasers`), `Icon` |
| Ações | `Button` (`variant`, `size`, `href`), `LinkButton`, `IconButton` (`label` obrigatório), `Segmented` (genérico no valor) |
| Página | `Topbar` (`brand`, `start`, `end`), `TopbarLink` (`current`), `Hero`, `Marquee`, `Contact`, `Footer` |
| Conteúdo | `Case` (`stats`, `impact`, `action`), `Stats`, `Tracklist`, `Timeline`, `ListGroup`, `LinkRows`/`LinkRow` (`external`), `Table`, `Quote`, `Rule` |
| Interação | `Dialog` (controlado: `open`, `onClose`), `Tabs` (setas, Home, End), `Disclosure`, `Notice` (`tone`) |
| Formulário | `Field` (`label`, `hint`, `error`), `Input`, `Textarea`, `Select`, `Check`, `Fieldset` |

Todos aceitam `className`. Os de bloco também repassam os atributos HTML comuns. Veja os tipos em `src/` ou no catálogo.

### Notas

- `Field` liga sozinho `id`, `aria-describedby` e `aria-invalid` ao `Input`, `Textarea` ou `Select` dentro dele.
- `Dialog` usa o `<dialog>` nativo com `showModal()`. Fecha no botão, no Esc e no clique fora, sempre chamando `onClose`.
- `Marquee` cuida da duplicação da trilha e do botão de pausa. Com `prefers-reduced-motion`, o CSS para a faixa e esconde o botão.
- Para trocar cores, fonte e espaçamento, edite `../flyer/tokens.css`. Vale para as duas versões.

## Estrutura

```
src/
  index.ts              exportações e import do CSS da flyer/
  cx.ts                 junta classes
  components/           Brand, Layout, Page, Content, Interactive, Form, icons
demo/
  catalog/              catálogo; cada exemplo é um arquivo em snippets/
  portfolio/            portfólio PT/EN: content.ts (tipado), useLang.ts, Portfolio.tsx
index.html              entrada do catálogo
portfolio.html          entrada do portfólio
```

No demo, `flyer-react` é um alias do Vite e do TypeScript para `src/index.ts`. Os exemplos importam do mesmo jeito que um projeto que instalou o pacote.

## Portfólio de exemplo

O conteúdo fica em `demo/portfolio/content.ts`, nas duas línguas, com o tipo `Copy` garantindo a mesma estrutura. `SITE` guarda os links de contato e o botão do hero. Os três primeiros casos com `featured: true` formam a grade; os demais vão para o Lado B. A língua escolhida fica no `localStorage`, e `useLang` sincroniza o `<html lang>`, o título e a descrição.

Para publicar só o portfólio, rode `npm run build:demo` e sirva `dist-demo/` (o `base: "./"` deixa os caminhos relativos, então funciona em subpasta do GitHub Pages).
