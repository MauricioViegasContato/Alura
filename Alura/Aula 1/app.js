alert('Boas vindas ao jogo do número secreto');
let numeroMaximo = 1000;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
let chute;
let tentativas = 1;

// Enquanto o chute não for igual ao Número Secreto
while (chute != numeroSecreto){
    chute = prompt(`Digite um número entre 1 e ${numeroMaximo}`);
    //chute foi igual
    if (chute == numeroSecreto) {
        break;
    //chute não foi igual    
    }else{
        if(chute < numeroSecreto){
        alert(`Você errou, o número secreto é maior que ${chute} .Tente novamente`);
        }
        if(chute > numeroSecreto){
        alert(`Você errou, o número secreto é menor que ${chute} .Tente novamente`);
        }
    }
    // tentativas = tentativas + 1;
    tentativas++
}

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Isso ai! Você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}`);
console.log(`O número secreto é ${numeroSecreto} e você conseguiu em ${tentativas} ${palavraTentativa}`);


