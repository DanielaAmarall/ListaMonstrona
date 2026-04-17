const prompt = require("prompt-sync")()

let numero = 0
let repetir = true
let contador = 0

 while (repetir == true) {
    let pergunta = prompt("Deseja informar um número? ")
    if (pergunta == "sim" || pergunta == "SIM" || pergunta == "Sim"){
        numero+= parseFloat(prompt("Qual é o número?"))
         contador++ 
    } else { 
        repetir = false
        console.log(`A soma de todos os numeros digitados é: ${(numero)}`)
    }
    
}

