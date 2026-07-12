/*se(condição == true){
//    código a ser executado
}*/
let media = 9

if (media >= 6) {
    console.log("Aprovado")
    if (media == 10) {
        console.log("Parabéns, você é um aluno excelente!")
    }
} else if (media >= 8 && media <=10){ //else if significa "senão se", ou seja, se a condição do if for falsa, e a condição do else if for verdadeira, o código dentro do bloco do else if será executado
    console.log("Muito bom, você está quase lá!")
} else if (media < 6){
    console.log("Reprovado, estude mais para a próxima prova!")
}

// else significa "senão", ou seja, se todas as condições anteriores forem falsas, o código dentro do bloco do else será executado.
