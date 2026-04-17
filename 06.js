const prompt = require('prompt-sync')()

const nota = parseFloat(prompt("Digite sua nota: "))
const frequencia = parseFloat(prompt("DIgite sua frequência: "))

if( nota>=7 && frequencia >=75 ) {
    console.log(`Parabéns! Você passou de ano com uma nota de ${nota} e uma frequência de ${frequencia}%`)
} else {
    console.log(`Você reprovou de ano com uma nota de ${nota} e uma frequência de ${frequencia}% ` )
}