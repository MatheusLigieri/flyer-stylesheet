# flyer-stylesheet

Template de site pessoal no estilo **club flyer × Hermes**: fundo azul-marinho, azul elétrico como cor da marca, laser vermelho em linha nítida, Archivo condensada fina no display, tarjas sobre as imagens e uma página emoldurada por um fio azul.

HTML, CSS e JavaScript puros. Sem build, sem dependências.

## O que vem pronto

- **Topbar**: links à esquerda, marca em duas linhas no centro, seletor PT/EN e botão de contato à direita. No celular vira duas linhas, sem barra fixa.
- **Hero tipográfico** com três lasers cruzando a página.
- **Faixa (marquee)** azul com botão de pausa. Pausa também no hover e no foco.
- **Casos**: um caso principal (grade 7/5), um par de casos (5/7) e a lista **Lado B** para projetos menores.
- **Dialog de detalhes** de cada caso: contexto, desafio, atuação e resultado.
- **Trajetória** em linha do tempo, **Ferramentas** em grupos, **Contato** com links grandes e rodapé de uma linha.
- **i18n PT/EN** com a escolha guardada no `localStorage`.
- **Acessibilidade**: skip link, `:focus-visible`, alvos de 44px, `aria-pressed` no seletor de idioma, `prefers-reduced-motion` (a faixa para e o botão de pausa some) e versão `<noscript>`.

## Estrutura

```
index.html          head, topbar, <noscript>, #app e o <dialog>
styles/tokens.css   cores, tipografia, espaçamento, movimento
styles/base.css     reset, tipografia-base, foco, movimento reduzido
styles/main.css     componentes (importa tokens e base)
scripts/content.js  TODO o conteúdo, nas duas línguas
scripts/main.js     só renderiza o que está em content.js
tools/serve.mjs     servidor local mínimo em Node
assets/             suas imagens
```

## Rodar localmente

Precisa só de Node 18 ou mais novo:

```bash
node tools/serve.mjs
```

Abra http://localhost:4173. Para outra porta: `node tools/serve.mjs 8080`.

Abrir o `index.html` direto do disco também funciona, mas o servidor evita surpresas com caminhos.

## Trocar o conteúdo

Quase tudo fica em `scripts/content.js`:

- `heroLink`: o botão secundário do hero (rótulo, link e ícone `github` ou `null`).
- `contacts`: a lista de contato. O rótulo de cada item vem de `contact.labels.<id>` em cada língua.
- `content["pt-br"]` e `content.en`: textos de cada língua, com a mesma estrutura.
- `cases.items`: os casos. Os três primeiros com `featured: true` formam a grade (o primeiro é o principal). Os demais vão para o Lado B.
  - `figures` (opcional): números grandes do cartão.
  - `image` e `imageAlt` (opcionais): sem imagem, o painel fica azul com dois lasers.
  - `context`, `challenge`, `contribution`, `result`: o que aparece no dialog.

Três lugares ficam no `index.html`, porque precisam existir antes do JavaScript:

1. `<title>`, `description`, `og:*` e `canonical` no `<head>`.
2. A marca da topbar (`<a class="brand">`, duas linhas em `<span>`).
3. O bloco `<noscript>`, que deve resumir o mesmo conteúdo de `content.js`.

### Uma língua só

Apague a língua que não usar de `content`, ajuste `defaultLang` e remova o `<div class="lang">` da topbar.

### Outra língua

Copie o bloco `en`, troque a chave (por exemplo `es`), traduza e adicione um botão `<button class="lang__btn" data-lang="es" aria-pressed="false">ES</button>` dentro de `.lang`. Em `main.js`, `applyStaticCopy` define o `lang` do `<html>`; ajuste se a nova língua precisar.

## Personalizar a marca

Tudo em `styles/tokens.css`:

| Token | Papel |
| --- | --- |
| `--color-paper`, `--color-paper-2`, `--color-paper-3` | fundo, seção alternada e estado ativo |
| `--color-ink`, `--color-ink-2`, `--color-muted` | texto principal, secundário e legendas |
| `--color-accent` | moldura, faixa, painéis dos casos, texto dos botões |
| `--color-accent-soft` | links, setores, rótulos |
| `--color-laser` | o laser vermelho. Use só em linha, nunca como fundo |
| `--font-display`, `--font-body` | a família. Trocando a Archivo, troque também o `<link>` do Google Fonts |
| `--display-weight`, `--display-stretch` | peso e largura do display (300 e 62% por padrão) |
| `--text-poster` | tamanho do título do hero e do contato |
| `--frame` | espessura da moldura azul |
| `--marquee-duration` | velocidade da faixa |

Ao trocar as cores, confira o contraste de `--color-muted` e `--color-accent-soft` sobre `--color-paper-2`: é onde ele fica mais apertado.

### Regras do estilo

O visual passou por auditorias contra padrões genéricos de IA. Para não perdê-lo:

- Pesos só 300, 400 e 600.
- Nada de caixa alta espaçada, fonte mono, etiquetas numeradas ("01", "#02") ou terminal desenhado.
- Uma metáfora só (aqui, "Lado B"). Não misture com "Em cartaz", "Line-up" e afins.
- O laser é linha fina. O azul é a cor de superfície.
- A tarja (`.tarja`, `.tarja--accent`) é a etiqueta do flyer: texto curto, caixa normal.

### Imagens dos casos

Ficam em `assets/`. O que funciona bem: gravuras de domínio público com tratamento duotone azul (preto vira `--color-paper`, branco vira `--color-accent`) e meio-tom. Formato 4:3 para o caso principal e 16:10 para o par. Registre a origem e a licença de cada imagem num `assets/CREDITOS.md`.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie este projeto:

   ```bash
   git remote add origin git@github.com:seu-usuario/seu-site.git
   ```

   ```bash
   git push -u origin main
   ```

2. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em um ou dois minutos o site sai em `https://seu-usuario.github.io/seu-site/`. Os caminhos são relativos, então funciona em subpasta.

### Domínio próprio

1. Crie um arquivo `CNAME` na raiz com o domínio, por exemplo `seu-dominio.dev`.
2. No seu DNS, aponte um `CNAME` de `seu-dominio.dev` (ou do subdomínio) para `seu-usuario.github.io`. Para domínio raiz, use os registros `A` do GitHub Pages.
3. Em **Settings → Pages**, preencha o domínio e marque **Enforce HTTPS** quando o certificado sair.
4. Descomente `og:url` e `canonical` no `index.html` com o endereço final.

## Licença

Use, copie e adapte à vontade.
