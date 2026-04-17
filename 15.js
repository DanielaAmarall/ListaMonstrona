const prompt = require("prompt-sync")()

let quantasNotas = parseInt(prompt("Quantas notas você quer inserir?"))
let soma = 0

for (let contador = 0; contador < quantasNotas; contador++) {
   let nota = parseFloat(prompt("Digite uma nota: "))
   soma = soma + nota

}
console.log(`A média das notas é igual a ${soma/quantasNotas}`)

