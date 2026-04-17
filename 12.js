const prompt = require("prompt-sync")()

const numeroLimite = parseFloat(prompt("Escolha um número limite: "))
for(  let contador = 10; contador <= numeroLimite; contador++){
    console.log(contador++)
}