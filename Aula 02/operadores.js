/*
Operadores Aritméticos;

Multiplicação *
Divisão /
Adição +
Subtração -
Resto da divisão %
potenciação **
*/ 

//opeadoes de atribuição;
//=
let numero = 5
numero = numero + 10 // autorretribuição, ou seja, o valor da variável é atualizado com base no valor atual
numero+= 10 // forma abreviada de escrever a autorretribuição
numero -= 15
console.log(numero)

//Operador incremento e decremento
let numero = 0
numero = numero + 1 //incremento, ou seja, o valor da variável é aumentado em 1
numero++ // forma abreviada de escrever o incremento
numero = numero - 1 //decremento, ou seja, o valor da variável é diminuído em 1
numero-- // forma abreviada de escrever o decremento

//Operadores Relacionais
/*
> maior que
< menor que
>= maior ou igual a
<= menor ou igual a
== igualdade (compara apenas o valor, sem considerar o tipo)
=== igualdade estrita (compara o valor e o tipo)
!= diferente (compara apenas o valor, sem considerar o tipo)
!== diferente estrito (compara o valor e o tipo)
*/ 

let numero = 0
numero = 10
let numero2 = 100
console.log (numero > numero2) //o resultado é false, pois 10 não é maior que 100
console.log (numero === "10") //o resultado é false, pois o operador === compara o valor e o tipo, e nesse caso, o número 10 é do tipo number, enquanto "10" é do tipo string.
console.log (numero == "10") //o resultado é true, pois o operador == compara apenas o valor, e nesse caso, ambos têm o valor 10, mesmo que sejam de tipos diferentes.
console.log (numero != "10") //o resultado é false, pois o operador != compara apenas o valor, e nesse caso, ambos têm o valor 10, mesmo que sejam de tipos diferentes.
console.log (numero !== "10") //o resultado é true, pois o operador !== compara o valor e o tipo, e nesse caso, o número 10 é do tipo number, enquanto "10" é do tipo string, então eles são considerados diferentes.

//Operadores Lógicos
/* 
&& - e - and // ambas as condições precisam ser verdadeiras para o resultado ser verdadeiro
|| - ou - or // pelo menos uma das condições precisa ser verdadeira para o resultado ser verdadeiro
! negação
*/ 
numero = 10
console.log (numero > 11 && numero < 15) //false porque 10 não é maior que 11 
console.log (numero > 9 || numero < 5)  //true porque 10 é maior que 9, mesmo que não seja menor que 5
console.log (!(numero > 11)) //true porque a negação de false é true, ou seja, 10 não é maior que 11, então a expressão dentro do parênteses é falsa, e a negação disso é verdadeira.

//Operador Ternário
/*condição ? valor se verdadeiro : valor se falso
*/
let media = 6
console.log (media >= 6 ? "Aprovado" : "Reprovado") // o resultado é "Aprovado" porque a condição media >= 6 é verdadeira, ou seja, 6 é maior ou igual a 6. Se a média fosse menor que 6, o resultado seria "Reprovado".