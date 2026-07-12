class Fila{
    constructor(){
        this.itens = [] // this fala sobre a propia classe, ou seja, a fila
    }


    //Adicionar um elemento ao final da Fila
    enfileirar(elemento){
        this.itens.push(elemento)
    }

    //imprime ps elementos da Fila
    imprimirFila(){
    console.log(this.itens.join(' <- '))
    }

    //Remove e retorna o primeiro elemento da Fila
    desenfileirar(){
        if(this.vazio() == true){
            return "A fila esta vazia!"
        }
        return this.itens.shift() // shift remove o primeiro elemento do array e retorna ele
    }

    vazio(){
        return this.itens.length === 0
    }

    //retorna o primeiro elemento sem remove-lo
    proximo(){
        if(this.vazio()){
            return "A fila esta vazia!"
        }

        return this.itens[0]
    }

}

const fila = new Fila()

fila.enfileirar("A")
fila.enfileirar("B")
fila.imprimirFila()
console.log(fila.desenfileirar())
console.log(fila.desenfileirar())
console.log(fila.desenfileirar())
console.log(fila.vazio())
