const prompt = require('prompt-sync')()
let numero = parseFloat(prompt("Digite o número inteiro: "))
if (numero % 2 == 0) {
    console.log(`O número ${numero} é par`)
} else {
    console.log(`O número ${numero} é ímpar`)
}