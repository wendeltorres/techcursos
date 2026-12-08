// ===== Validação de faixa etária e simulação de sessão =====
const IDADE_MINIMA = 16;

const formInscricao = document.getElementById("form-inscricao");
const campoNome = document.getElementById("nome");
const campoIdade = document.getElementById("idade");
const mensagem = document.getElementById("mensagem");
const sessao = document.getElementById("sessao");

function validarIdade(idade) {
  // Retorna true se a idade for válida e maior ou igual à mínima
  if (idade < IDADE_MINIMA) {
    return false;
  } else {
    return true;
  }
}

function mostrarMensagem(texto, classe) {
  mensagem.textContent = texto;
  mensagem.className = classe;
}

formInscricao.addEventListener("submit", function (evento) {
  const nome = campoNome.value.trim();
  const idade = Number(campoIdade.value);
  let faltam = IDADE_MINIMA - idade; // operador aritmético

  if (!validarIdade(idade)) {
    // Menor de 16 anos: bloqueia o envio e avisa
    evento.preventDefault();
    mostrarMensagem(
      "Inscrição não permitida: a idade mínima é " + IDADE_MINIMA +
      " anos (faltam " + faltam + " ano(s)).",
      "erro"
    );
  } else {
    // Elegível: no protótipo não há servidor, então simulamos o envio POST
    // e registramos o nome no navegador (localStorage) para manter a "sessão".
    evento.preventDefault();
    localStorage.setItem("nomeAluno", nome);
    mostrarMensagem("Elegibilidade confirmada! Inscrição realizada, " + nome + ".", "sucesso");
    exibirSessao();
  }
});

const btnSair = document.getElementById("btn-sair");
const saudacao = document.getElementById("saudacao");

function exibirSessao() {
  const nomeSalvo = localStorage.getItem("nomeAluno");
  if (nomeSalvo !== null) {
    sessao.textContent = "Sessão ativa: olá, " + nomeSalvo + "!";
    saudacao.textContent = "Bem-vindo(a), " + nomeSalvo;
    btnSair.hidden = false;
  } else {
    sessao.textContent = "";
    saudacao.textContent = "";
    btnSair.hidden = true;
  }
}

btnSair.addEventListener("click", function () {
  localStorage.removeItem("nomeAluno");
  mostrarMensagem("Sessão encerrada.", "sucesso");
  exibirSessao();
});

// ===== Exibe os parâmetros enviados pelo formulário GET =====
const parametros = new URLSearchParams(window.location.search);
if (parametros.has("q") || parametros.has("categoria")) {
  const q = parametros.get("q") || "(vazio)";
  const cat = parametros.get("categoria") || "todas";
  document.getElementById("resultado-busca").textContent =
    "Parâmetros recebidos pela URL (GET) - curso: " + q + " | categoria: " + cat;

  // Filtra de fato a tabela de cursos com os parâmetros da URL
  const termo = (parametros.get("q") || "").toLowerCase();
  const categoria = (parametros.get("categoria") || "").toLowerCase();
  const linhas = document.querySelectorAll("#planos tr");
  let encontrados = 0;
  linhas.forEach(function (linha, i) {
    if (i === 0) return; // cabeçalho
    const colunas = linha.querySelectorAll("td");
    const curso = colunas[1].textContent.toLowerCase();
    const cat = colunas[2].textContent.toLowerCase();
    const ok = curso.includes(termo) && (categoria === "" || cat === categoria);
    linha.hidden = !ok;
    if (ok) encontrados++;
  });
  document.getElementById("resultado-busca").textContent += " - " + encontrados + " curso(s) encontrado(s).";
  document.getElementById("planos").scrollIntoView();
}

// Ao carregar a página, recupera a sessão salva (se existir)
exibirSessao();
