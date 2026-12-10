// js/router.js — Gerenciamento de navegação da SPA
// Controla as rotas e injeta os templates dinâmicos na div principal (#app),
// sem recarregar o navegador.
//
// Fluxo:
// import { templates } from './templates.js';
//
// export function navegarPara(rota) {
//   const conteinerPrincipal = document.getElementById('app');
//   if (templates[rota]) {
//     conteinerPrincipal.innerHTML = templates[rota];
//     window.location.hash = rota; // atualiza a URL sem recarregar
//   } else {
//     conteinerPrincipal.innerHTML = '<h2>404 - Página não encontrada</h2>';
//   }
// }
//
// TODO: implementar navegarPara() seguindo o roteiro acima.
