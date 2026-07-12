/*1. Desenhando um sistema de impressão (Fila de Impressão)
Instruções:
● Criar uma fila que simula o processo de uma fila de impressão;
● Adicionar tarefas de impressão (como "Imprimir Documento 1", "Imprimir Documento 2", etc.) na fila e, em seguida, desenfileirar as tarefas uma a uma, simulando a impressão;
● Imprimir no console o nome do documento sendo impresso a cada vez que uma tarefa for desenfileirar;
● Ao final, se a fila estiver vazia, imprimir uma mensagem indicando que não há mais tarefas na fila.*/


class Fila {
    constructor() {
        this.itens = []
    }

    enfileirar(elemento) {
        this.itens.push(elemento)
    }

    desenfileirar() {
        return this.itens.shift()
    }

    isEmpty() {
        return this.itens.length === 0
    }
}

// Criando a fila de impressão
const filaImpressao = new Fila()

// Adicionando documentos
filaImpressao.enfileirar("Imprimir Documento 1")
filaImpressao.enfileirar("Imprimir Documento 2")
filaImpressao.enfileirar("Imprimir Documento 3")

// Simulando impressão
while (!filaImpressao.isEmpty()) {
    let doc = filaImpressao.desenfileirar()
    console.log(`Imprimindo: ${doc}`)
}

// Verificando se acabou
if (filaImpressao.isEmpty()) {
    console.log("Não há mais tarefas na fila.")
}
     
/*2. Implementação de deque
Instruções:
● Implementar uma classe Deque que permita adicionar e remover elementos tanto na frente quanto no final da estrutura;
● A classe deve ter os métodos: addFront(element), addBack(element), removeFront(), removeBack(), peekFront(), peekBack(), isEmpty() e size();
● Criar um objeto da classe Deque e adicionar elementos em ambas as extremidades.*/


class Deque {
    constructor() {
        this.itens = []
    }

    addFront(element) {
        this.itens.unshift(element)
    }

    addBack(element) {
        this.itens.push(element)
    }

    removeFront() {
        return this.itens.shift()
    }

    removeBack() {
        return this.itens.pop()
    }

    peekFront() {
        return this.itens[0]
    }

    peekBack() {
        return this.itens[this.itens.length - 1]
    }

    isEmpty() {
        return this.itens.length === 0
    }

    size() {
        return this.itens.length
    }

    print() {
        console.log(this.itens.join(" <- "))
    }
}

// Testando o Deque
const deque = new Deque()

// Adicionando elementos
deque.addBack("A")
deque.addBack("B")
deque.addFront("C")

console.log("Estado inicial:")
deque.print()

// Removendo elementos
console.log("\nRemovendo do início:", deque.removeFront())
deque.print()

console.log("\nRemovendo do final:", deque.removeBack())
deque.print()

console.log("\nFrente:", deque.peekFront())
console.log("Final:", deque.peekBack())

console.log("Tamanho:", deque.size())