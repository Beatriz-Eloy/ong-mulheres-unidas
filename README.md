# ONG Mulheres Unidas — Site Institucional Acessível

Site institucional fictício de uma ONG de apoio a mulheres em situação de vulnerabilidade, desenvolvido ao longo de três Experiências Práticas de **Desenvolvimento Front-End** (1º semestre de ADS, UNICID, 2026).

O objetivo era construir, do zero, uma aplicação web estruturada, acessível e depois evoluída para uma Single Page Application (SPA), aplicando boas práticas de HTML semântico, validação de formulários, acessibilidade e versionamento.

## O que o site tem

- **Página inicial (`index.html`)** — apresentação da ONG, missão, contato
- **Página de projetos (`projetos.html`)** — voluntariado, campanhas de doação (PIX, transferência, mantimentos)
- **Formulário de cadastro (`cadastro.html`)** — dados pessoais e endereço, com validação nativa

## Tecnologias

- HTML5 semântico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
- CSS3 — em evolução para variáveis CSS, temas claro/escuro e alto contraste
- JavaScript (ES6+) — módulos, SPA, templates dinâmicos, localStorage
- SweetAlert2 (via CDN) para alertas
- Vite como bundler, deploy em Vercel / GitHub Pages
- GitFlow, Conventional Commits e Versionamento Semântico (v1.0.0)

## Evolução do projeto

### Experiência 1 — Estrutura semântica
Estrutura de pastas (`index.html`, `projetos.html`, `cadastro.html`, `img/`), hierarquia de títulos sem pular níveis, `alt` descritivo nas imagens, validação nativa com `pattern` e `required` para CPF (`000.000.000-00`), CEP (`00000-000`) e telefone (`(11) 99999-9999`), e validação no W3C Markup Validation Service — **nenhum erro encontrado**.

### Experiência 3 — SPA em JavaScript
- Organização em módulos ES6: `main.js`, `router.js`, `templates.js`, `validation.js`, `storage.js`
- Roteamento sem recarregar a página (`data-route`, `location.hash`, `innerHTML`)
- Templates dinâmicos com Template Literals e `.map()`
- Event Delegation para manter os botões reativos após a renderização dinâmica
- Validação em tempo real (evento `input`) e persistência com `localStorage` (`JSON.stringify` / `JSON.parse`)

### Experiência 4 — Acessibilidade, performance e deploy
- GitFlow (`main`, `develop`, `feature/*`, `hotfix/*`), Conventional Commits (`feat`, `fix`, `perf`) e SemVer
- Acessibilidade **WCAG 2.1 AA**: landmarks semânticos, ARIA (`aria-label`, `aria-expanded`, `aria-required`), foco visível, navegação por teclado, focus trap em modais
- Contraste validado (ex.: botão principal 7.2:1, texto de corpo 16.1:1)
- Minificação com Vite (redução de ~30–45% no tamanho dos arquivos), imagens WebP/SVG com fallback, lazy loading
- Deploy com CI/CD na Vercel

## Estrutura

```
ong-mulheres-unidas/
├── index.html
├── projetos.html        # a criar a partir do index, seguindo o mesmo padrão
├── cadastro.html        # a criar a partir do index, seguindo o mesmo padrão
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── router.js
│   ├── templates.js
│   ├── validation.js
│   └── storage.js
└── imagens/
    └── logo.png         # substituir pela imagem da ONG
```

> Observação: neste pacote está incluído um `index.html` básico com a estrutura semântica completa. Os arquivos de `css/` e `js/` trazem o esqueleto comentado de cada módulo citado nos trabalhos — o código completo das experiências está descrito nos PDFs originais da faculdade.

## Como rodar

Abra o `index.html` no navegador, ou sirva a pasta com um servidor local:

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

Para a versão com build (Vite):

```bash
npm install
npm run dev
npm run build
```

## O que eu aprendi

- HTML semântico e acessibilidade na prática, não só na teoria
- Como organizar um projeto front-end em módulos com separação de responsabilidades
- Validação de formulários no cliente e feedback visual ao usuário
- SPA sem framework: roteamento, templates e persistência local
- Versionamento profissional com GitFlow e commits semânticos
- A importância de construir para todas as pessoas, incluindo quem usa leitor de tela
