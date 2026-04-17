const prompt = require('prompt-sync')()

const idade = parseFloat (prompt("Digite sua idade em anos: "))
const dias = 365
console.log(`Sua idade em dias é aproximamente: ${idade*dias}`)