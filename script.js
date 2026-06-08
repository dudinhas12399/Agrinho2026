// 1. Seleciona o botão do HTML usando o ID dele
const botaoTema = document.getElementById('botao-tema');

// 2. Cria uma função que será executada quando o botão for clicado
botaoTema.addEventListener('click', () => {
    
    // O 'toggle' funciona como um interruptor: 
    // Se a classe 'dark-mode' não estiver no body, ele coloca. 
    // Se já estiver, ele tira.
    document.body.classList.toggle('dark-mode');
    
});