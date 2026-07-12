let dia = new Date()
let diaSemana = dia.getDay() //getDay() é um método que retorna o dia da semana como um número
/*
0 - Domingo
1 - Segunda-feira
2 - Terça-feira
3 - Quarta-feira
4 - Quinta-feira
5 - Sexta-feira
6 - Sábado
*/ 
//console.log(diaSemana) ira mostrar o número correspondente ao dia da semana, por exemplo, se hoje for terça-feira, o resultado será 2.
switch (diaSemana) { // switch é usado para comparar o valor de uma expressão com diferentes casos, e executar um bloco de código correspondente ao caso que for verdadeiro
    case 0: //case é usado para definir um caso específico para o valor da expressão
        console.log("Hoje é domingo, dia de descanso!")
        break //break é usado para interromper a execução do switch, ou seja, quando um case é verdadeiro e o código dentro do bloco é executado, o break garante que o switch seja encerrado e não continue verificando os próximos cases
    case 1:
        console.log("Hoje é segunda-feira, dia de trabalho!")
        break
    case 2:
        console.log("Hoje é terça-feira, dia de trabalho!")
        break
    case 3:
        console.log("Hoje é quarta-feira, dia de trabalho!")
        break            
    case 4:
        console.log("Hoje é quinta-feira, dia de trabalho!")
        break
    case 5:
        console.log("Hoje é sexta-feira, dia de trabalho!")
        break
    case 6:
        console.log("Hoje é sábado, dia de descanso!")
        break     
    default: //default é usado para definir um caso padrão, ou seja, se nenhum dos casos anteriores for verdadeiro, o bloco de código do default será executado
        console.log("Dia inválido!")   
        break        
}
