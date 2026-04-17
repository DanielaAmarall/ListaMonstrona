const prompt = require('prompt-sync')()

const ano = parseFloat(prompt("Digite o ano que você nasceu: "))

if (ano <=2008){
    console.log("Você ja atingiu a maioridade")
} else {
    console.log("Você ainda é menor de idade")
}

