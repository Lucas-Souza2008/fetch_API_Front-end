const URL_API = 'https://jsonplaceholder.typicode.com/todos/1';

const botaoBuscar = document.getElementById('buscar');
const paragrafroTitulo = document.getElementById('titulo-tarefa');

function buscar() {

paragrafroTitulo.textContent = 'buscando informações....'

fetch(URL_API)

.then(resposta => { // => sintaxe do fetch, servindo para orientar 
    console.log('---,Passo 1; Resposta Bruta do Servidor---') // Azul escuro = Variavel. Amarelo = funções. Rosa = retorno de dado. Marrom = coisa visual
    return resposta.json();
})

    .then(dadosJson =>{
        console.log('---Passo 2; Dados Prontos(Objeto Json)---')
        console.log(dadosJson)

        paragrafroTitulo.textContent("Tarefa encontrada!: " + dadosJson.title)
    })
    .catch(erro =>{
        console.error('Ocorreu um erro na requisição!: ', erro)
        paragrafroTitulo.textContent = 'Erro ao buscar dados, verifique o console!';
    })
}

botaoBuscar.addEventListener('click', buscar)