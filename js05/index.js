const botao = document.getElementById("botao");

  function clicar() {
    botao.innerHTML = "Obrigado por clicar";
    botao.style.backgroundColor = "green"; // cor quando clicar
  }

  function entrar() {
    botao.innerHTML = "Clique aqui";
    botao.style.backgroundColor = "blue"; // cor quando passar o mouse
  }

  function sair() {
    botao.innerHTML = "Passe o mouse aqui";
    botao.style.backgroundColor = "red"; // cor quando sair
  }

  // Aqui ligamos os eventos ao botão:
  botao.addEventListener("click", clicar);
  botao.addEventListener("mouseenter", entrar);
  botao.addEventListener("mouseleave", sair);