const prompt = require('prompt-sync')()

const nota1 = parseFloat (prompt(`Digite a sua primeira nota: `))
const nota2 = parseFloat (prompt(`Digite a sua segunda nota: `))
const media = (nota1+nota2)/2
console.log(`Sua média é:${media}`)

