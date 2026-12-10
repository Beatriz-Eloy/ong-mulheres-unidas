// js/main.js — Ponto de entrada / orquestrador da SPA
// Inicializa a aplicação e conecta os escutadores de eventos globais
// no carregamento da página (DOMContentLoaded).
//
// Fluxo (Experiência Prática 3):
// import { navegarPara } from './router.js';
// import { inicializarValidacao } from './validation.js';
// import { inicializarRestauracaoInterface } from './storage.js';
//
// document.addEventListener('DOMContentLoaded', () => {
//   // Captura cliques nos links de navegação (event delegation)
//   // e carrega a rota inicial (ou a rota do hash atual).
//   const rotaInicial = window.location.hash.replace('#', '') || 'home';
//   navegarPara(rotaInicial);
//   inicializarRestauracaoInterface();
// });
//
// TODO: implementar a inicialização completa seguindo o roteiro acima.
