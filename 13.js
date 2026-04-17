const prompt = require("prompt-sync")()

let nota = parseFloat(prompt("Informe um número de 0 a 10:"))
while ( nota < 0 || nota > 10) {

  nota = parseFloat(prompt("Informe um número de 0 a 10: "))
}