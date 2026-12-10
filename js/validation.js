// js/validation.js — Regras de negócio e validação de formulários
// Processa as validações, aplica estilos visuais de erro/sucesso
// e trata eventos de digitação e submissão.
//
// Critérios (Experiência Prática 3):
// - Campo obrigatório (nome não vazio, com .trim())
// - Formato de e-mail válido (regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/)
// - Validação em tempo real (evento 'input'): remove o erro assim que o campo é corrigido
// - Feedback visual: classe .input-error (borda vermelha) + mensagem no <span> de erro
// - Alertas com SweetAlert2: Swal.fire({ title: 'Sucesso!', ... })
//
// export function validarFormulario(evento) { ... }
// function exibirErro(elementoInput, idMensagem, textoMensagem) { ... }
// function removerErro(elementoInput, idMensagem) { ... }
// export function notificarSucesso() { ... }
// export function notificarErro() { ... }
//
// TODO: implementar validarFormulario() e as funções auxiliares.
