// for (inicialização; condição; incremento ou decremento) {
//     // código a ser executado
// }

for ( let i = 0; i < 5; i = i + 1) { // for é uma estrutura de repetição que permite executar um bloco de código várias vezes
    console.log(i) //o resultado será 0, 1, 2, 3, 4, pois o loop começa com i igual a 0, e a cada iteração, i é incrementado em 1, até que a condição i < 5 seja falsa.
}

for (let i = 10; i >= 0; i--) { //i-- é uma forma abreviada de escrever i = i - 1
    console.log(i) //o resultado será 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, pois o loop começa com i igual a 10, e a cada iteração, i é decrementado em 1, até que a condição i >= 0 seja falsa.
}

// while (condição) {
//     // código a ser executado
// }

let i = 0
while (i < 5) { // while é uma estrutura de repetição que permite executar um bloco de código enquanto uma condição for verdadeira
    console.log(i) //o resultado será 0, 1, 2, 3, 4, pois o loop começa com i igual a 0, e a cada iteração, i é incrementado em 1, até que a condição i < 5 seja falsa.
    i++ //incremento para evitar um loop infinito
}

let senhaCorreta = "eujasabia"
let senha = "marialinda"

while (senha != senhaCorreta){
    console.log("Senha incorreta, tente novamente!")
} 

do { // do é uma estrutura de repetição que executa um bloco de código pelo menos uma vez, e depois verifica a condição para decidir se deve continuar executando o bloco ou não
   console.log(i)
   // ação a ser executada
   i++ //incremento para evitar um loop infinito
} while (i < 5)
