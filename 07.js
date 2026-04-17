const prompt = require('prompt-sync')()

const estudante = prompt("Você é estudande? ")
const idade = parseInt(prompt("Qual a sua idade? "))

if (estudante == "Sim" || estudante == "sim" || estudante == "SIM" || idade >= 60){
 console.log("Sua entrada para o cinema tem desconto!")
} else{
console.log("Você não tem desconto na entrada do cinema")
}