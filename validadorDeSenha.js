const prompt = require("prompt-sync")();

const senhaCorreta = 12345;
const limiteTentativas = 3;
let senha,contadora=0;

do{
    senha = prompt("Informe a senha: ");
    if(senha != senhaCorreta){
        console.log("Senha incorreta");
        contadora++;
    }else{
        console.log("Senha correta");
    }
}while(senha != senhaCorreta && contadora < limiteTentativas);

if (contadora == limiteTentativas) {
    console.log("Acesso bloqueado");
}