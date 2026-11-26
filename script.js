


const form = document.getElementById('formulario-personagem');
const campoNome = document.getElementById('campo-nome');
const mensagemStatus = document.getElementById('mensagem-status');

const nomePersonagem = document.getElementById('nome-personagem');
const imagemPersonagem = document.getElementById('imagem-personagem');

const campoGenero = document.getElementById('campo-genero');
const campoKi = document.getElementById('campo-ki');
const campoMaxKi = document.getElementById('campo-maxki');
const campoRaca = document.getElementById('campo-raca');
const campoAfiliacao = document.getElementById('campo-afiliacao');

const resultado = document.getElementById('resultado');



form.addEventListener('submit', async (evento) => {

    evento.preventDefault();

    mensagemStatus.textContent = '';
    mensagemStatus.className = 'mensagem';

    const nome = campoNome.value.trim();

    if (nome === '') {
        exibirMensagem('Digite o nome de um personagem.', 'erro');
        limparCampos();
        return;
    }

    const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`;

    try {

        exibirMensagem('Consultando a API...', 'carregando');

        // Aguarda a resposta da API
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error('Erro ao consultar a API');
        }

        // Converte a resposta em JSON
        const dados = await resposta.json();

        if (!dados || dados.length === 0) {
            exibirMensagem('Personagem não encontrado.', 'erro');
            limparCampos();
            return;
        }

        // Seleciona o primeiro personagem encontrado
        const personagem = dados[0];

        // Preenche os campos com as informações da API
        nomePersonagem.textContent = personagem.name;

        campoGenero.value = personagem.gender || 'Não informado';
        campoKi.value = personagem.ki || 'Não informado';
        campoMaxKi.value = personagem.maxKi || 'Não informado';
        campoRaca.value = personagem.race || 'Não informado';
        campoAfiliacao.value = personagem.affiliation || 'Não informado';

        // Exibe a imagem do personagem
        imagemPersonagem.src = personagem.image;
        imagemPersonagem.alt = personagem.name;

        resultado.style.display = 'block';

        mensagemStatus.textContent = '';

    } catch (erro) {

        console.error('Falha ao consultar a API:', erro);

        exibirMensagem('Falha de conexão ao buscar personagem.', 'erro');

        limparCampos();
    }

});

function limparCampos() {

    nomePersonagem.textContent = '';

    imagemPersonagem.src = '';

    campoGenero.value = '';
    campoKi.value = '';
    campoMaxKi.value = '';
    campoRaca.value = '';
    campoAfiliacao.value = '';

    resultado.style.display = 'none';
}


function exibirMensagem(texto, tipo) {

    mensagemStatus.textContent = texto;

    mensagemStatus.className = `mensagem ${tipo}`;
}
imagemPersonagem.src = personagem.image;