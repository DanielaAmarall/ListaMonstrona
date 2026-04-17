const prompt = require('prompt-sync')()
let numero = parseInt(prompt("Digite um número: "))
let resultado = 1

for (let contador = numero; contador >= 1; contador--) {
    resultado = resultado * contador
}

console.log("Fatorial:", resultado)