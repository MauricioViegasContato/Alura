let numero = prompt('Digite um número para a contagem progressiva:');
numero = parseInt(numero); // Converte a entrada para número inteiro
let contador = 0;

while (contador <= numero) {
    console.log(contador);
    contador++;
}