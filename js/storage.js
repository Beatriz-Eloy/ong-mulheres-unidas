// js/storage.js — Persistência e Web Storage
// Encapsula exclusivamente as operações de leitura e escrita
// no localStorage (JSON.stringify / JSON.parse).
//
// const CHAVE_STORAGE = 'app_projetos_dados';
//
// export function guardarNoStorage(novoItem) {
//   const listaAtual = obterDoStorage();
//   listaAtual.push(novoItem);
//   localStorage.setItem(CHAVE_STORAGE, JSON.stringify(listaAtual));
// }
//
// export function obterDoStorage() {
//   const dadosString = localStorage.getItem(CHAVE_STORAGE);
//   return dadosString ? JSON.parse(dadosString) : [];
// }
//
// export function inicializarRestauracaoInterface() {
//   const dadosSalvos = obterDoStorage();
//   if (dadosSalvos.length > 0) {
//     renderizarLista(dadosSalvos); // reconstrói a interface com o estado salvo
//   }
// }
//
// TODO: implementar as funções de persistência seguindo o roteiro acima.
