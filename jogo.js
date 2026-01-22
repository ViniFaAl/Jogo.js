import entradaDados from "readline-sync";
// Jogo simples de personagem com vidas

// Personagem: Guerreiro, Mago, Arqueiro
let personagem = ["Guerreiro", "Mago", "Arqueiro"];

// Vidas iniciais
let vidas = 3;

// Opcoes: mostrar personagem e vidas, sofrer dano, curar
console.log("===Menu de Personagens===");
console.log("1 - Mostrar personagem e vidas");
console.log("2 - Sofrer dano (-1 vida)");
console.log("3 - Curar (+1 vida)");

// Entrada do usuario
let acao = entradaDados.questionInt(
  "Escolha entre umas das 3 opcao disponiveis: ",
);

// Processar acao
switch (acao) {
  case 1: // Mostrar personagem e vidas
    console.log(`Personagem: ${personagem[0]}, Vidas: ${vidas}`);
    break;

  case 2: // Sofrer dano
    vidas--;

    if (vidas < 0) vidas = 0;

    if (vidas === 0) {
      console.log("Game Over!");
    } else {
      console.log(`Voce sofreu dano! Vidas restantes: ${vidas}`);
    }
    break;

  case 3: // Curar
    vidas++;
    if (vidas > 5) {
      vidas = 5;
      console.log("Vidas no maximo!");
    }
    console.log(`Voce foi curado! Vidas restantes: ${vidas}`);
    break;

  default: // Opcao invalida
    console.log("Opcao invalida!");
    break;
}
