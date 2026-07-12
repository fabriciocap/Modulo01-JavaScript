//Um objeto é uma coleção de dados e/ou funcionalidades relacionadas.
//Os objetos permitem organizar e estruturar o código de forma mais eficiente, facilitando a reutilização e a manutenção.

//Criando um objeto em JavaScript

/*let objeto = {
    propriedade1: valor1 //propiedade é um atributo do objeto, e valor é o valor associado a essa propriedade
    propriedade2: valor2 //valor é o valor associado a essa propriedade
}*/

let aluno = {
    nome: "Maria Eduarda Costa Moura",      // Tipo String //Precisa da vírgula para separar as propriedades
    idade: 19,          // Tipo Number
    matriculado: true,  // Tipo Boolean
    "notas": [8, 7, 9]  // Tipo Array
    endereco: {         // Tipo Object
        cidade: "Três de Maio",
        estado: "RS"
    }
}

console.log(aluno["idade"]) //Acessando a propriedade "idade" do objeto aluno usando a notação de colchetes pois a propriedade "idade" é uma string e não um identificador válido para a notação de ponto.
aluno.idade = 20 //Alterando o valor da propriedade "idade" do objeto aluno para 20 usando a notação de ponto
console.log(aluno.idade) //Acessando a propriedade "idade" do objeto aluno usando a notação de ponto para verificar a alteração do valor
let propiedade = "nome"
console.log(aluno[propiedade]) //Acessando a propriedade "nome" do objeto aluno usando a notação de colchetes e a variável propiedade


produtos.nome = "Notebook"
produtos.preco = 2500
produtos.quantidadeestoque = 10
produtos.descricao = "Notebook Gamer com processador Intel Core i7, 16GB de RAM e placa de vídeo dedicada."


    nome: "Maria Eduarda Costa Moura",
    nota: 5 
    atualizarNota: function(novaNota){ //método do objeto aluno para atualizar a nota
        this.nota = novaNota //this se refere ao objeto aluno, e atualiza a propriedade nota com o valor da novaNota
    }

    console.log(`A nota do aluno é: ${aluno.nota}`) 
    aluno.atualizarNota(8) //chamando o método atualizarNota do objeto aluno para atualizar a nota para 8
    console.log(`A nota do aluno é: ${aluno.nota}`)// Acessando a propriedade nota do objeto aluno usando a notação de ponto para verificar a atualização da nota

  