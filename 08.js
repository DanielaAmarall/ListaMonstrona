const prompt = require('prompt-sync')()

const senhaSalva = prompt("Digite a senha que você quer salvar: ")
const senhaNova = prompt("Digite novamente sua senha: ")

if(senhaNova == senhaSalva) {
    console.log("Acesso liberado!")

} else {
    console.log("Senha Incorreta!")
}