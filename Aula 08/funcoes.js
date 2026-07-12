// function nomeDaFuncao() {
    // código da função
//}

/*function mensagem(){
    console.log(`Olá, mundo!`)
}

mensagem() // chamando a função*/

/*function soma(a, b){
    if((a + b) > 10) {
        return `Aprovado`// o return é a resposta da função, ou seja, o resultado do que a função fez
    } else {             // pode ser guardado em uma variável, mostrado no console, ou usado em outras funcões
        return `Reprovado`
    }
}

let resultado = soma (6, 7)
console.log(resultado)*/

/*function calcularMedia(n1, n2, n3){
    let media = (n1 + n2 + n3) / 3
    return media
}

let mediaAluno = calcularMedia(7, 8, 9)
console.log(`A média do aluno é: ${mediaAluno}`)*/

//Exemplo do fluxo da função
function saudacao(nome) {
    console.log(`Olá, ${nome}! Bem-vindo(a)!`)
}

console.log(`Inicio do programa`)
saudacao(`Maria`)// ao ler a linha ele busca a função saudacao, executa o código dentro dela, e depois volta para a linha seguinte
console.log(`Fim do programa`)