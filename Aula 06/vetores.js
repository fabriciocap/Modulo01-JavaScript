//valores - 2 5 1 6 1
//indices - 0 1 2 3 4
let numeros = [2, 5, 1, 6, 1] // os colchetes [] são usados para criar um array, ou seja, uma estrutura de dados que pode armazenar múltiplos valores em uma única variável.
let frutos = ["maçã", "banana", "laranja"] // os valores dentro do array são separados por vírgulas, e podem ser de diferentes tipos, como números, strings, booleanos, etc.
let vazio = [] // um array vazio, ou seja, sem nenhum valor dentro

//vazio[1] = 5
//vazio.push(10) // o método push() é usado para adicionar um novo valor ao final do array, ou seja, o valor 10 será adicionado após o valor 5, resultando em [ <1 empty item>, 5, 10 ].
//vazio.pop() // o método pop() é usado para remover o último valor do array, ou seja, o valor 10 será removido, resultando em [ <1 empty item>, 5 ].
//vazio.unshift(1) // o método unshift() é usado para adicionar um novo valor no início do array, ou seja, o valor 1 será adicionado antes do valor 5, resultando em [ 1, <1 empty item>, 5 ].
//vazio.shift() // o método shift() é usado para remover o primeiro valor do array, ou seja, o valor 1 será removido, resultando em [ <1 empty item>, 5 ].
//console.log(vazio)

for (let pos = 0; pos < numeros.length; pos++){ // o método length é usado para obter o número de elementos em um array
    console.log(`A posição ${pos} tem o valor: ${numeros[pos]}`) 
}

numeros.forEach(function(valor, indice){
    console.log(numeros)
}) // o método forEach() é usado para executar uma função para cada elemento do array, ou seja, a função será executada para cada valor e índice do array numeros

for(let pos in numeros){ // o for...in é usado para iterar sobre as propriedades de um objeto, ou seja, nesse caso, ele irá iterar sobre os índices do array numeros
    console.log(numeros[pos])
}