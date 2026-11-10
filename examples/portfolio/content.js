// Todo o conteúdo do site mora aqui. main.js só renderiza.
// Troque os textos de exemplo pelos seus e mantenha as duas línguas com a mesma estrutura.
// Lembre de alinhar o bloco <noscript> e o <head> de index.html com o que estiver aqui.

window.SITE = {
  defaultLang: "pt-br",          // língua inicial (precisa existir em "content")
  storageKey: "site-language",   // chave do localStorage que guarda a escolha PT/EN

  // Botão secundário do hero. Use icon: "github" ou deixe sem ícone (icon: null).
  heroLink: { label: "GitHub", href: "https://github.com/seu-usuario", icon: "github" },

  // Lista de contato. O rótulo de cada item vem de content.<língua>.contact.labels.<id>.
  contacts: [
    { id: "email", value: "voce@exemplo.com", href: "mailto:voce@exemplo.com" },
    { id: "linkedin", value: "/in/seu-perfil", href: "https://www.linkedin.com/in/seu-perfil/", external: true },
    { id: "github", value: "@seu-usuario", href: "https://github.com/seu-usuario", external: true },
  ],

  content: {
    "pt-br": {
      meta: {
        title: "Seu Nome // Sua área",
        description: "Uma frase sobre quem você é e o que faz, para buscadores e prévias de link.",
      },
      nav: { cases: "Casos", timeline: "Trajetória", stack: "Ferramentas", cta: "Falar comigo", home: "Seu Nome, início" },
      hero: {
        titleLines: ["Seu Nome", "// Sua área"],
        subtitle: "Seu cargo: uma frase curta sobre o tipo de problema que você resolve e em que escala.",
        ctaCases: "Ver casos",
      },
      marquee: ["Tema um", "Tema dois", "Tema três", "Tema quatro", "Tema cinco", "Tema seis"],
      marqueeControls: { pause: "Pausar a faixa", play: "Retomar a faixa" },
      cases: {
        title: "Casos",
        bSide: "Lado B",
        details: "Ver detalhes",
        close: "Fechar",
        labels: { context: "Contexto", challenge: "Desafio", contribution: "Atuação", result: "Resultado", impact: "Impacto" },
        // featured: true entra na grade (o primeiro vira o caso principal, os dois seguintes formam o par).
        // Sem featured, o caso vai para a lista "Lado B".
        // image e imageAlt são opcionais: sem imagem, o painel fica azul com lasers.
        items: [
          {
            featured: true,
            sector: "Setor do caso",
            title: "Caso principal",
            // image: "assets/caso-principal.jpg",
            // imageAlt: "Descrição da imagem",
            summary: "Uma frase sobre o problema e o que você construiu. É o texto que aparece no cartão.",
            figures: [
              { value: "~100K", text: "um número que mostre escala" },
              { value: "3x", text: "um ganho que dá para medir" },
            ],
            stack: "Ferramenta | Ferramenta | Ferramenta",
            impact: "o efeito do trabalho em uma linha.",
            context: "Onde o problema acontecia e para quem.",
            challenge: "O que tornava o problema difícil.",
            contribution: "O que você fez, na primeira pessoa.",
            result: "O que mudou depois. Se o número não pode ser divulgado, diga isso.",
          },
          {
            featured: true,
            sector: "Setor do caso",
            title: "Segundo caso",
            summary: "Resumo do segundo caso em uma ou duas frases.",
            stack: "Ferramenta | Ferramenta",
            impact: "o efeito do trabalho em uma linha.",
            context: "Contexto do segundo caso.",
            challenge: "Desafio do segundo caso.",
            contribution: "Sua atuação no segundo caso.",
            result: "Resultado do segundo caso.",
          },
          {
            featured: true,
            sector: "Setor do caso",
            title: "Terceiro caso",
            summary: "Resumo do terceiro caso em uma ou duas frases.",
            figures: [{ value: "D+1", text: "um número curto também funciona" }],
            stack: "Ferramenta | Ferramenta | Ferramenta",
            impact: "o efeito do trabalho em uma linha.",
            context: "Contexto do terceiro caso.",
            challenge: "Desafio do terceiro caso.",
            contribution: "Sua atuação no terceiro caso.",
            result: "Resultado do terceiro caso.",
          },
          {
            sector: "Setor do caso",
            title: "Projeto do Lado B",
            summary: "Um projeto menor ou paralelo que merece aparecer, numa frase.",
            stack: "Ferramenta | Ferramenta",
            context: "Contexto do projeto.",
            challenge: "Desafio do projeto.",
            contribution: "Sua atuação no projeto.",
            result: "Resultado do projeto.",
          },
          {
            sector: "Setor do caso",
            title: "Outro projeto",
            summary: "Mais um projeto da lista, numa frase.",
            stack: "Ferramenta | Ferramenta",
            context: "Contexto do projeto.",
            challenge: "Desafio do projeto.",
            contribution: "Sua atuação no projeto.",
            result: "Resultado do projeto.",
          },
        ],
      },
      timeline: {
        title: "Trajetória",
        text: "Uma frase que resume o caminho até aqui.",
        items: [
          { period: "Jan 2024 a hoje", company: "Empresa atual", role: "Cargo, área ou foco", current: true },
          { period: "Mar 2020 a dez 2023", company: "Empresa anterior", role: "Cargo, área ou foco" },
          { period: "Fev 2017 a mar 2020", company: "Primeira empresa", role: "Cargo, área ou foco" },
        ],
      },
      stack: {
        title: "Ferramentas",
        groups: [
          { title: "Grupo um", items: ["Item", "Item", "Item", "Item"] },
          { title: "Grupo dois", items: ["Item", "Item", "Item", "Item"] },
          { title: "Grupo três", items: ["Item", "Item", "Item", "Item"] },
        ],
      },
      contact: {
        status: "Seu status, por exemplo: aberto a novos projetos",
        title: "Vamos conversar?",
        text: "Uma frase sobre os assuntos em que você quer ser procurado.",
        labels: { email: "E-mail", linkedin: "LinkedIn", github: "GitHub" },
      },
      footer: ["Seu Nome | Sua cidade", "Sua área"],
    },

    en: {
      meta: {
        title: "Your Name // Your field",
        description: "One sentence about who you are and what you do, for search engines and link previews.",
      },
      nav: { cases: "Cases", timeline: "Career", stack: "Tools", cta: "Let's talk", home: "Your Name, home" },
      hero: {
        titleLines: ["Your Name", "// Your field"],
        subtitle: "Your role: a short sentence about the kind of problem you solve and at what scale.",
        ctaCases: "View cases",
      },
      marquee: ["Topic one", "Topic two", "Topic three", "Topic four", "Topic five", "Topic six"],
      marqueeControls: { pause: "Pause the band", play: "Resume the band" },
      cases: {
        title: "Cases",
        bSide: "B-side",
        details: "See details",
        close: "Close",
        labels: { context: "Context", challenge: "Challenge", contribution: "Contribution", result: "Result", impact: "Impact" },
        items: [
          {
            featured: true,
            sector: "Case sector",
            title: "Lead case",
            summary: "One sentence about the problem and what you built. This is the text on the card.",
            figures: [
              { value: "~100K", text: "a number that shows scale" },
              { value: "3x", text: "a gain you can measure" },
            ],
            stack: "Tool | Tool | Tool",
            impact: "the effect of the work in one line.",
            context: "Where the problem happened and for whom.",
            challenge: "What made the problem hard.",
            contribution: "What you did, in the first person.",
            result: "What changed afterwards. If the number can't be shared, say so.",
          },
          {
            featured: true,
            sector: "Case sector",
            title: "Second case",
            summary: "Summary of the second case in one or two sentences.",
            stack: "Tool | Tool",
            impact: "the effect of the work in one line.",
            context: "Context of the second case.",
            challenge: "Challenge of the second case.",
            contribution: "Your part in the second case.",
            result: "Result of the second case.",
          },
          {
            featured: true,
            sector: "Case sector",
            title: "Third case",
            summary: "Summary of the third case in one or two sentences.",
            figures: [{ value: "D+1", text: "a short figure works too" }],
            stack: "Tool | Tool | Tool",
            impact: "the effect of the work in one line.",
            context: "Context of the third case.",
            challenge: "Challenge of the third case.",
            contribution: "Your part in the third case.",
            result: "Result of the third case.",
          },
          {
            sector: "Case sector",
            title: "B-side project",
            summary: "A smaller or side project worth showing, in one sentence.",
            stack: "Tool | Tool",
            context: "Context of the project.",
            challenge: "Challenge of the project.",
            contribution: "Your part in the project.",
            result: "Result of the project.",
          },
          {
            sector: "Case sector",
            title: "Another project",
            summary: "One more project on the list, in one sentence.",
            stack: "Tool | Tool",
            context: "Context of the project.",
            challenge: "Challenge of the project.",
            contribution: "Your part in the project.",
            result: "Result of the project.",
          },
        ],
      },
      timeline: {
        title: "Career",
        text: "One sentence that sums up the path so far.",
        items: [
          { period: "Jan 2024 to now", company: "Current company", role: "Role, area or focus", current: true },
          { period: "Mar 2020 to Dec 2023", company: "Previous company", role: "Role, area or focus" },
          { period: "Feb 2017 to Mar 2020", company: "First company", role: "Role, area or focus" },
        ],
      },
      stack: {
        title: "Tools",
        groups: [
          { title: "Group one", items: ["Item", "Item", "Item", "Item"] },
          { title: "Group two", items: ["Item", "Item", "Item", "Item"] },
          { title: "Group three", items: ["Item", "Item", "Item", "Item"] },
        ],
      },
      contact: {
        status: "Your status, for example: open to new projects",
        title: "Let's talk?",
        text: "One sentence about the topics people should reach you for.",
        labels: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
      },
      footer: ["Your Name | Your city", "Your field"],
    },
  },
};
