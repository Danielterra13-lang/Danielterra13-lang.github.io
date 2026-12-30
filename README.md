# Portfólio Daniel Terra

Site estático (HTML, CSS e JS puro) publicado no GitHub Pages.

- `index.html`: layout e navegação
- `data.js`: todo o conteúdo (projetos, aplicativos, ferramentas, sobre mim). Projeto novo = um bloco novo aqui, com a `area` certa. `area: "app"` manda o item para a aba Aplicativos.
- `data.en.js`: os mesmos textos em inglês. Projeto novo no `data.js` precisa do mesmo `id` aqui; o que faltar aparece em português. O link `?lang=en` abre direto em inglês.
- `canhoto/`: demonstração do aplicativo Canhoto, com dados fictícios
- `fregues/`: demonstração do aplicativo Freguês (CRM), com dados fictícios
- `ronda/`: demonstração do aplicativo Ronda (checklist de rotina), com dados fictícios
- `img/`: prints dos projetos e fotos

Ao mudar o `data.js` ou o `data.en.js`, troque o `v=` da chamada dele no fim do `index.html`. Sem isso, quem já visitou o site pode ver a versão antiga por alguns minutos.
