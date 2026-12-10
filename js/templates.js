// js/templates.js — Definição de componentes (templates dinâmicos)
// Armazena e constrói as estruturas HTML dinâmicas com Template Literals.
//
// Exemplo (Experiência Prática 3):
// export const templates = {
//   home: `<h2>Início</h2><p>Bem-vindo à nossa plataforma.</p>`,
//   sobre: `<h2>Sobre</h2><p>Saiba mais sobre a nossa missão.</p>`,
//   cadastro: `<h2>Cadastro</h2>...`
// };
//
// export function criarCardProjeto(projeto) {
//   return `<article><h3>${projeto.titulo}</h3><p>${projeto.descricao}</p></article>`;
// }
//
// export function renderizarLista() {
//   const conteiner = document.getElementById('lista-container');
//   if (!conteiner) return;
//   const htmlFinal = listaProjetos.map(item => criarCardProjeto(item)).join('');
//   conteiner.innerHTML = htmlFinal;
// }
//
// TODO: implementar os templates das telas home, projetos e cadastro.
