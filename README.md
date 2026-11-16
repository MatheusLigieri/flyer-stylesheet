# flyer-stylesheet

Biblioteca CSS no estilo **club flyer**: fundo azul-marinho, azul elétrico como cor da marca, laser vermelho em linha nítida, Archivo condensada fina no display, tarjas sobre as imagens e uma página emoldurada por um fio azul.

HTML, CSS e um pouco de JavaScript. Sem build, sem dependências.

- `index.html` é o **catálogo**: cores, tipografia, layout e cada componente com variantes e o HTML para copiar.
- `examples/portfolio/` é um **site de portfólio completo** montado com a biblioteca, em PT e EN.
- `react/` é a **versão React + TypeScript + Vite**: os mesmos componentes em TSX, sobre o mesmo CSS, com catálogo e portfólio próprios. Veja [react/README.md](react/README.md).

## Estrutura

```
flyer/
  flyer.css        entrada: importa os quatro arquivos abaixo
  tokens.css       cores, tipografia, espaçamento, movimento
  base.css         reset, tipografia-base, foco, movimento reduzido
  layout.css       moldura, .wrap, seções, grades, utilitários de texto
  components.css   componentes (cada bloco é independente)
  flyer.js         comportamentos opcionais: faixa, dialog, abas
index.html         catálogo
docs/              estilos e script só do catálogo
examples/portfolio/  exemplo de site (content.js + main.js)
react/             versão React + TS + Vite (componentes, catálogo e portfólio)
tools/serve.mjs    servidor local mínimo em Node
```

## Rodar localmente

Precisa só de Node 18 ou mais novo:

```bash
node tools/serve.mjs
```

Abra http://localhost:4173 para o catálogo e http://localhost:4173/examples/portfolio/ para o exemplo. Para outra porta: `node tools/serve.mjs 8080`.

## Usar num projeto

Copie a pasta `flyer/` e coloque no `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&display=swap" />
<link rel="stylesheet" href="flyer/flyer.css" />
<script src="flyer/flyer.js" defer></script>
```

Para ter a moldura azul, ponha `class="flyer-frame"` no `<body>`. Depois copie do catálogo o HTML dos componentes que quiser.

Para enxugar o CSS, apague de `components.css` os blocos que não usar. Eles são independentes.

## Componentes

| Grupo | Classes |
| --- | --- |
| Layout | `.wrap`, `.section--alt`, `.section__inner`, `.section__head`, `.split`, `.split--5-7`, `.grid` (`--min`), `.stack`, `.cluster` |
| Texto | `.poster`, `.display`, `.display-s`, `.lead`, `.muted`, `.text-sm`, `.text-accent` |
| Marca | `.tarja` (`--accent`, `--outline`), `.laser-host` + `.laser` (`--ink`, `--blue`, posição em `--y` e `--a`), `.panel` (`--4x3`, `--square`, `.panel__img`) |
| Ações | `.btn` (`--accent`, `--quiet`, `--sm`), `.link-btn`, `.icon-btn`, `.segmented` |
| Navegação | `.topbar`, `.brand`, `.topbar__link` (`aria-current`), `.footer`, `.skip-link` |
| Destaques | `.hero`, `.marquee`, `.contact`, `.quote`, `.rule` (`--ink`, `--laser`) |
| Conteúdo | `.case`, `.stats`/`.stat`, `.tracklist`, `.timeline`, `.list-group`, `.link-rows`/`.link-row`, `.table` |
| Interação | `.dialog`, `.tabs`, `.disclosure` |
| Formulário | `.field`, `.input` (input, select, textarea), `.check`, `.fieldset`, `.notice` (`--laser`, `--ink`) |

### O que o flyer.js faz

- **Faixa**: duplica a trilha para o loop emendar e liga o `.marquee__toggle`. Os rótulos vêm de `data-label-pause` e `data-label-play`.
- **Dialog**: `data-dialog-open="id"` abre, `data-dialog-close` fecha. Esc e clique fora também fecham.
- **Abas**: clique, setas, Home e End, com o padrão ARIA (`role="tab"`, `aria-controls`, `aria-selected`).
- Para conteúdo renderizado depois do carregamento, chame `Flyer.init(elemento)`. Também ficam expostos `Flyer.openDialog(dialog)` e `Flyer.closeDialog(dialog)`.

A sanfona usa `<details>` e funciona sem JavaScript. O resto da biblioteca é só CSS.

## Personalizar a marca

Tudo em `flyer/tokens.css`:

| Token | Papel |
| --- | --- |
| `--color-paper`, `--color-paper-2`, `--color-paper-3` | fundo, seção alternada e estado ativo |
| `--color-ink`, `--color-ink-2`, `--color-muted` | texto principal, secundário e legendas |
| `--color-accent` | moldura, faixa, painéis, texto dos botões |
| `--color-accent-soft` | links, setores, rótulos, foco |
| `--color-laser` | o laser vermelho, só em linha, e o estado de erro |
| `--font-display`, `--font-body` | a família. Trocando a Archivo, troque também o `<link>` do Google Fonts |
| `--display-weight`, `--display-stretch` | peso e largura do display (300 e 62%) |
| `--text-poster` | título do hero e do contato |
| `--frame` | espessura da moldura azul |
| `--marquee-duration` | velocidade da faixa |

Ao trocar as cores, confira o contraste de `--color-muted` e `--color-accent-soft` sobre `--color-paper-2`: é onde ele fica mais apertado.

### Regras do estilo

O visual passou por auditorias contra padrões genéricos de IA. Para não perdê-lo:

- Pesos só 300, 400 e 600.
- Nada de caixa alta espaçada, etiquetas numeradas ("01", "#02") ou terminal desenhado. Fonte mono só em trechos de código.
- Uma metáfora por site (no exemplo, "Lado B"). Não misture com "Em cartaz", "Line-up" e afins.
- O laser é linha fina, nunca fundo. O azul é a cor de superfície.
- A tarja é a etiqueta do flyer: texto curto, caixa normal.

## O exemplo de portfólio

Em `examples/portfolio/`, o conteúdo fica todo em `content.js` e o `main.js` só renderiza:

- `heroLink` e `contacts`: botão secundário do hero e lista de contato.
- `content["pt-br"]` e `content.en`: textos de cada língua, com a mesma estrutura.
- `cases.items`: os três primeiros com `featured: true` formam a grade (o primeiro é o principal). Os demais vão para o Lado B. `figures`, `image` e `imageAlt` são opcionais. `context`, `challenge`, `contribution` e `result` aparecem no dialog.

No `index.html` do exemplo, troque o `<head>`, a marca da topbar e o bloco `<noscript>`, que deve resumir o mesmo conteúdo de `content.js`.

Para usar o exemplo como site, copie `flyer/` para dentro da pasta dele e troque `../../flyer/` por `./flyer/` no `index.html`.

### Imagens

O que funciona bem: gravuras de domínio público com tratamento duotone azul (preto vira `--color-paper`, branco vira `--color-accent`) e meio-tom. Formato 4:3 para o caso principal e 16:10 para o par. Registre a origem e a licença de cada imagem em `assets/CREDITOS.md`.

## Publicar no GitHub Pages

1. Envie o repositório para o GitHub:

   ```bash
   git remote add origin git@github.com:seu-usuario/seu-site.git
   ```

   ```bash
   git push -u origin main
   ```

2. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em um ou dois minutos sai em `https://seu-usuario.github.io/seu-site/`, com o catálogo na raiz e o exemplo em `/examples/portfolio/`. Os caminhos são relativos, então funcionam em subpasta.

### Domínio próprio

1. Crie um arquivo `CNAME` na raiz com o domínio, por exemplo `seu-dominio.dev`.
2. No DNS, aponte um `CNAME` do domínio (ou subdomínio) para `seu-usuario.github.io`. Para domínio raiz, use os registros `A` do GitHub Pages.
3. Em **Settings → Pages**, preencha o domínio e marque **Enforce HTTPS** quando o certificado sair.

## Licença

Use, copie e adapte à vontade.
