// ==========================================================================
// 1. SELETORES (Configurados para bater com os nomes de propriedades exigidos)
// ==========================================================================
const formulario = document.querySelector('#formulario-post');
const titulo = document.querySelector('#titulo-input');
const conteudo = document.querySelector('#conteudo-input');

// Seletores para renderizar o retorno
const tituloRenderizar = document.querySelector('#renderizador-titulo');
const conteudoRenderizar = document.querySelector('#renderizador-conteudo');

// ==========================================================================
// 2. EVENTO DE SUBMIT E CONSUMO DA API
// ==========================================================================
formulario.addEventListener('submit', function(event) {
    // Evita o comportamento padrão do formulário de recarregar a página
    event.preventDefault();

    // Estrutura obrigatória exigida pela especificação do desafio
    const data = {
        title: titulo.value,
        body: conteudo.value, 
        userId: 1
    };

    // Chamada Fetch configurada conforme as especificações
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Erro na comunicação com o servidor');
        }
        return response.json();
    })
    .then(json => {
        // Renderização idêntica à solicitada nas dicas do projeto
        tituloRenderizar.innerHTML = data.title;
        conteudoRenderizar.innerHTML = data.body;

        // Limpa os campos de digitação após o sucesso
        formulario.reset();

        // Log opcional no console para você inspecionar o sucesso da API
        console.log("Retorno completo da API:", json);
    })
    .catch(error => {
        console.error('Falha na requisição:', error);
        conteudoRenderizar.innerHTML = "Ops! Ocorreu um erro ao processar o seu post.";
    });
});