const prompt = require("prompt-sync")();

let nome = prompt("Informe o nome: ");
let idade = prompt("Informe a idade: ");
let mediaFinal = prompt("Informe sua media final: ");

if(idade >= 18){
    console.log("Usuario maior de idade");
}else{
    console.log("Usuario menor de idade");
}

if(mediaFinal >= 7){
    console.log("O usuario "+nome+" foi aprovado");
}else if(mediaFinal >= 4){
    console.log("O usuario "+nome+" esta de exame");
}else{
    console.log("O usuario "+nome+" foi reprovado");
}