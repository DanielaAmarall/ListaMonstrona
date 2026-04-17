const prompt = require('prompt-sync')()

const salario = parseFloat (prompt("Digite seu salário: ")) 
const aumento = salario*1.15
console.log(`Você teve um aumento de 15% do seu salário, o que da um total de: ${aumento} reais`)