//LISTA DE EXERCÍCIOS

const prompt = require("prompt-sync")()

/*1. Escreva um programa que recebe um número inteiro e verifica se ele é par ou ímpar
utilizando uma estrutura de controle if.*/

/*numero = parseInt(prompt("Digite um número inteiro: "))
if (numero % 2 === 0) {
    console.log(`O número ${numero} é par.`)
} else {
    console.log(`O número ${numero} é ímpar.`)
}*/

/*2. Crie um programa que classifica a idade de uma pessoa em categorias (criança,
adolescente, adulto, idoso) com base no valor fornecido, utilizando uma estrutura de
controle if-else.*/

/*idade = parseInt(prompt("Digite a idade: "))
if (idade >= 0 && idade <= 12) {
    console.log("A pessoa é uma criança.")
} else if (idade > 12 && idade <= 18) {
    console.log("A pessoa é um adolescente.")
}   else if (idade > 18 && idade <= 60) {
    console.log("A pessoa é um adulto.")
} else 
    console.log("A pessoa é um idoso.")*/
        
/*3. Implemente um programa que recebe uma nota de 0 a 10 e classifica como "Aprovado",
"Recuperação", ou "Reprovado" utilizando if-else if.*/

/*nota = parseInt(prompt("Digite a nota (0 a 10): "))
if (nota >= 7 && nota <= 10) {
    console.log("Aprovado")
} else if (nota >= 5 && nota < 7) {
    console.log("Recuperação")
} else if (nota >= 0 && nota < 5) {
    console.log("Reprovado")
}*/

/*4. Crie um menu interativo no console que oferece ao usuário a escolha de três opções.
Utilize switch-case para implementar a lógica de cada opção selecionada.*/

/*console.log("============== MENU PRINCIPAL ==============")
console.log("1 - Ver data e hora atual")
console.log("2 - Calcular dobro de um numero")
console.log("3 - Exibir mensagem surpresa")
console.log("0 - Sair")

let opcao = parseInt(prompt("Escolha uma opcao:"))

switch (opcao) {
  case 1:
    console.log(`Data/hora: ${new Date().toLocaleString()}`)
    break
  case 2:
    let num = parseFloat(prompt("Digite um numero:"))
    console.log(`O dobro de ${num} e ${(num * 2)}`)
    break
  case 3:
    console.log("Voce e capaz! Continue estudando!")
    break
  case 0:
    console.log("Saindo... Ate logo!")
    break
  default:
    console.log("Opcao invalida! Tente novamente.")
}


/*5. Escreva um programa que calcula o Índice de Massa Corporal (IMC) de uma pessoa e
determina a categoria de peso (baixo peso, peso normal, sobrepeso, obesidade)
utilizando if-else.*/

/*console.log("============== CALCULADORA DE IMC ==============")

let peso = parseFloat(prompt("Digite seu peso (kg): "))
let altura = parseFloat(prompt("Digite sua altura (m): "))

let imc = peso / (altura * altura)

if (imc < 18.5) {
    console.log(`IMC: ${imc.toFixed(2)} - Baixo peso`)
} else if (imc >= 18.5 && imc < 25) {
    console.log(`IMC: ${imc.toFixed(2)} - Peso normal`)
} else if (imc >= 25 && imc < 30) {
    console.log(`IMC: ${imc.toFixed(2)} - Sobrepeso`)
} else if (imc >= 30) {
    console.log(`IMC: ${imc.toFixed(2)} - Obesidade`)
} else {
    console.log("Valor de peso ou altura invalido! Tente novamente.")
}

/*6. Ler três valores para os lados de um triângulo: A, B e C. Verificar se os lados fornecidos
formam realmente um triângulo. Caso forme, deve ser indicado o tipo de triângulo:
Isósceles, escaleno ou eqüilátero.
● Para verificar se os lados fornecidos formam triângulo: A < B + C e B < A + C e C <
A + B
● Triângulo isósceles: possui dois lados iguais (A=B ou A=C ou B = C)
● Triângulo escaleno: possui todos os lados diferentes (A<>B e B <> C)
● Triângulo eqüilátero: possui todos os lados iguais (A=B e B=C)*/

/*console.log("============== VERIFICADOR DE TRIÂNGULO ==============")

let ladoA = parseFloat(prompt("Digite o lado A do triângulo: "))
let ladoB = parseFloat(prompt("Digite o lado B do triângulo: "))
let ladoC = parseFloat(prompt("Digite o lado C do triângulo: "))

if (ladoA < ladoB + ladoC && ladoB < ladoA + ladoC && ladoC < ladoA + ladoB) {
    if (ladoA === ladoB && ladoB === ladoC) {
        console.log("O triângulo é equilátero.")
    } else if (ladoA === ladoB || ladoA === ladoC || ladoB === ladoC) {
        console.log("O triângulo é isósceles.")
    } else {
        console.log("O triângulo é escaleno.")
    }
} 

else {
    console.log("Os lados fornecidos não formam um triângulo!")
}

/*7. Fazer um algoritmo para receber números decimais até que o usuário digite 0 e fazer a
média aritmética desses números.*/ 

/*let numero
let soma = 0
let contador = 0

do {
  numero = parseFloat(prompt("Digite um número (0 para parar): "))

  if (isNaN(numero)) {
    console.log("Digite um número válido!")
  } else if (numero !== 0) {
    soma += numero
    contador++
  }

} while (numero !== 0)

if (contador > 0) {
  let media = soma / contador
  console.log(`Média: ${media.toFixed(2)}`)
} else {
  console.log("Nenhum número válido foi digitado.")
}


/*8. Crie um programa que calcula o fatorial de um número fornecido pelo usuário utilizando
um loop for ou while.*/

/*let numero = parseInt(prompt("Digite um número inteiro para calcular o fatorial: "))

let fatorial = 1
for (let i = 1; i <= numero; i++) {
  fatorial *= i
}
console.log(`O fatorial de ${numero} é: ${fatorial}`)

/*9. Escreva um programa que gera e imprime os primeiros 10 números da sequência de
Fibonacci utilizando um loop for.*/

/*let a = 0, b = 1
console.log("Sequência de Fibonacci:")
for (let i = 0; i < 10; i++) {
    console.log(a)
    let temp = a
    a = b
    b = temp + b
}


/*10. Faça um programa que leia 7 nomes de pessoas e guarde-os em um vetor. No final,
mostre uma listagem com todos os nomes informados, na ordem inversa daquela em
que eles foram informados.*/

/*let nomes = []

for (let i = 0; i < 7; i++) {
    let nome = prompt(`Digite o nome da pessoa ${i + 1}: `)
    nomes.push(nome)
}
console.log("=================================")
console.log("Nomes em ordem inversa:")
for (let i = nomes.length - 1; i >= 0; i--) {
    console.log(`- ${nomes[i]}`)
}

/*11. Crie um programa que leia o nome e a idade de 9 pessoas e guarde esses valores em
dois vetores, em posições relacionadas. No final, mostre uma listagem contendo apenas
os dados das pessoas menores de idade.*/

/*let nomes = []
let idades = []

for (let i = 0; i < 9; i++) {
  nomes[i] = prompt(`Digite o nome da ${i + 1}ª pessoa: `)
  idades[i] = parseInt(prompt(`Digite a idade da ${i + 1}ª pessoa: `))
}

console.log("\nPessoas menores de idade:")

for (let i = 0; i < 9; i++) {
  if (idades[i] < 18) {
    console.log(`${nomes[i]} - ${idades[i]} anos`)
  }
}

/*12. Faça uma função que recebe, por parâmetro, a altura (alt) e o sexo de uma pessoa
eretorna o seu peso ideal. Para homens, calcular o peso ideal usando a fórmula: peso

ideal = 72.7 x alt - 58 e, para mulheres, peso ideal = 62.1 x alt - 44.7.*/

/*function pesoIdeal(alt, sexo) {
  sexo = sexo.toLowerCase()

  if (sexo === "homem") {
    return 72.7 * alt - 58
  } else if (sexo === "mulher") {
    return 62.1 * alt - 44.7
  } else {
    return "Sexo inválido! Digite 'homem' ou 'mulher'."
  }
}

let altura = parseFloat(prompt("Digite sua altura em metros (ex: 1.75): "))
let sexo = prompt("Digite seu sexo (homem ou mulher): ")
let resultado = pesoIdeal(altura, sexo)

if (typeof resultado === "number") {
  console.log(`Seu peso ideal é: ${resultado.toFixed(2)} kg`)
} else {
  console.log(resultado)
}

/*13. Uma indústria faz a folha mensal de pagamentos de seus 80 empregados baseada no
seguinte: existe uma tabela com os dados de cada funcionalidade: matrícula, nome e
salário bruto. Escreva um programa que leia e processe a tabela e emita (escreva na
tela), cada funcionário, seu contracheque, cujo formato é dado a seguir:
○ Matrícula:
○ Nome:
○ Salário bruto:
○ Dedução INSS:
○ Salário líquido:
○ (Dicas: desconto de 12%, salário líquido é a diferença entre salário bruto e a
redução do INSS).*/

function calcularContracheque(funcionario) {
  const deducaoINSS = funcionario.salarioBruto * 0.12
  const salarioLiquido = funcionario.salarioBruto - deducaoINSS

  return {
    matricula: funcionario.matricula,
    nome: funcionario.nome,
    salarioBruto: funcionario.salarioBruto,
    deducaoINSS: deducaoINSS,
    salarioLiquido: salarioLiquido
  }
}

function exibirContracheque(c) {
  console.log("================================")
  console.log(`Matrícula:      ${c.matricula}`)
  console.log(`Nome:           ${c.nome}`)
  console.log(`Salário bruto:  R$ ${c.salarioBruto.toFixed(2)}`)
  console.log(`Dedução INSS:   R$ ${c.deducaoINSS.toFixed(2)}`)
  console.log(`Salário líquido:R$ ${c.salarioLiquido.toFixed(2)}`)
  console.log("================================")
}
const funcionarios = [
  { matricula: 1001, nome: "Felipe Dalpizol",      salarioBruto: 3500.00 },
  { matricula: 1002, nome: "Fabrício Capeletti",    salarioBruto: 100000.00 },
  { matricula: 1003, nome: "Maria Eduarda",   salarioBruto: 100000.00 },
  { matricula: 1004, nome: "Pietro Marin",  salarioBruto: 6200.00 },
  { matricula: 1005, nome: "Vinicius Capeletti",    salarioBruto: 3100.00 }, 
]

for (const funcionario of funcionarios) {
  const contracheque = calcularContracheque(funcionario)
  exibirContracheque(contracheque)
}

/*14. A prefeitura de uma cidade fez uma pesquisa entre os seus habitantes, coletando dados
sobre salário e número de filhos. Faça uma função que leia esses dados para um
número não determinado de pessoas e retorne a média de salário da população, a
média do número de filhos, o maior salário e o percentual de pessoas com salário até
R$350,00.*/

function pesquisaPopulacao() {
    let totalSalario = 0
    let totalFilhos = 0
    let maiorSalario = 0
    let pessoasSalario350 = 0
    let totalPessoas = 0

    let continuar = "s"

    while (continuar === "s") {
        let salario = parseFloat(prompt("Digite o salário: "))
        let filhos = parseInt(prompt("Digite o número de filhos: "))

        totalSalario += salario
        totalFilhos += filhos
        totalPessoas++

        if (salario > maiorSalario) {
            maiorSalario = salario
        }

        if (salario <= 350) {
            pessoasSalario350++
        }

        continuar = prompt("Deseja continuar? (s/n): ").toLowerCase()
    }

    let mediaSalario = totalSalario / totalPessoas
    let mediaFilhos = totalFilhos / totalPessoas
    let percentual = (pessoasSalario350 / totalPessoas) * 100

    return {
        mediaSalario,
        mediaFilhos,
        maiorSalario,
        percentual
    }
}

const resultado = pesquisaPopulacao()

console.log("\n--- RESULTADOS ---")
console.log(`Média de salário: R$ ${resultado.mediaSalario.toFixed(2)}`)
console.log(`Média de filhos: ${resultado.mediaFilhos.toFixed(2)}`)
console.log(`Maior salário: R$ ${resultado.maiorSalario.toFixed(2)}`)
console.log(`Percentual com salário até R$350: ${resultado.percentual.toFixed(2)}%`)


/*15. Criar e imprimir a matriz identidade MI[1..7,1..7] em que todos os elementos da diagonal
principal são iguais a 1 e os demais são nulos.*/

function matrizIdentidade() {
    let tamanho = 7
    let matriz = []

    for (let i = 0; i < tamanho; i++) {
        matriz[i] = []

        for (let j = 0; j < tamanho; j++) {
            if (i === j) {
                matriz[i][j] = 1
            } else {
                matriz[i][j] = 0
            }
        }
    }

    // Imprimir matriz
    console.log("Matriz Identidade 7x7:\n")

    for (let i = 0; i < tamanho; i++) {
        console.log(matriz[i].join(" "))
    }
}

matrizIdentidade()

/*16. Dada uma matriz M[1..6,1..8], criar um vetor C que contenha, em cada posição, a
quantidade de elementos negativos da linha correspondente de M.*/

function contarNegativos() {
    let linhas = 6
    let colunas = 8

    let M = []
    let C = []

    // Preencher a matriz (exemplo automático)
    for (let i = 0; i < linhas; i++) {
        M[i] = []
        for (let j = 0; j < colunas; j++) {
            // gera números aleatórios entre -10 e 10
            M[i][j] = Math.floor(Math.random() * 21) - 10
        }
    }

    // Mostrar matriz
    console.log("Matriz M:")
    for (let i = 0; i < linhas; i++) {
        console.log(M[i].join(" "))
    }

    // Contar negativos por linha
    for (let i = 0; i < linhas; i++) {
        let contador = 0

        for (let j = 0; j < colunas; j++) {
            if (M[i][j] < 0) {
                contador++
            }
        }

        C[i] = contador
    }

    // Mostrar vetor
    console.log("\nVetor C (negativos por linha):")
    console.log(C.join(" "))
}

contarNegativos()

/*17. Dado o objeto pessoa com propriedades nome e idade, acesse e imprima o valor de
idade. Adicione uma nova propriedade chamada email ao objeto pessoa que já possui
nome e idade.*/

let pessoa = {
    nome: "João",
    idade: 25
}

// Acessar e imprimir a idade
console.log("Idade:", pessoa.idade)

// Adicionar nova propriedade (email)
pessoa.email = "Maria@email.com"

// Mostrar objeto atualizado
console.log("\nObjeto atualizado:")
console.log(pessoa)


/*18. Crie um objeto chamado dados que contém várias propriedades, incluindo números,
strings e arrays. Escreva uma função que retorne um novo objeto apenas com as
propriedades que são arrays.*/

let dados = {
    nome: "Carlos",
    idade: 30,
    notas: [8, 7, 9],
    hobbies: ["futebol", "vôlei"],
    cidade: "São Paulo",
    numeros: [1, 2, 3, 4]
}

function filtrarArrays(obj) {
    let novoObjeto = {}

    for (let chave in obj) {
        if (Array.isArray(obj[chave])) {
            novoObjeto[chave] = obj[chave]
        }
    }

    return novoObjeto
}

let resultado = filtrarArrays(dados)

console.log("Objeto original:")
console.log(dados)

console.log("\nNovo objeto (apenas arrays):")
console.log(resultado)


/*19. Dado dois objetos, obj1 e obj2, escreva uma função que crie um novo objeto
combinando as propriedades de ambos, onde as propriedades de obj2 têm
precedência sobre as do obj1 em caso de conflitos.*/

let obj1 = {
    nome: "Carlos",
    idade: 25,
    cidade: "Porto Alegre"
}

let obj2 = {
    idade: 30,
    email: "carlos@email.com"
}

function combinarObjetos(o1, o2) {
    return { ...o1, ...o2 }
}

let resultado = combinarObjetos(obj1, obj2)

console.log(resultado)


/*20. Dado um array de strings, crie um objeto onde cada string é uma chave, e seu valor é o
número de vezes que a string aparece no array.*/

let array = ["maçã", "banana", "maçã", "laranja", "banana", "maçã"];

function contarStrings(arr) {
    let resultado = {}

    for (let i = 0; i < arr.length; i++) {
        let item = arr[i]

        if (resultado[item]) {
            resultado[item]++
        } else {
            resultado[item] = 1
        }
    }

    return resultado
}

let contagem = contarStrings(array)

console.log(contagem)

/*21. Suponha que você tem um array de objetos onde cada objeto representa uma venda
com vendedor e valor. Escreva uma função que retorne um objeto que sumarize o total
de vendas por vendedor.*/

let vendas = [
    { vendedor: "João", valor: 100 },
    { vendedor: "Maria", valor: 200 },
    { vendedor: "João", valor: 150 },
    { vendedor: "Carlos", valor: 300 },
    { vendedor: "Maria", valor: 50 }
]

function totalPorVendedor(arr) {
    let resultado = {}

    for (let venda of arr) {
        let nome = venda.vendedor

        if (resultado[nome]) {
            resultado[nome] += venda.valor
        } else {
            resultado[nome] = venda.valor
        }
    }

    return resultado
}

let resumo = totalPorVendedor(vendas)

console.log(resumo)


