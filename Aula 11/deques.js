class Deque{
    constructor(){
        this.itens = []
    }

    //Adiciona um item ao inicio do Deque
    adicionarFrente(elemento){
        this.itens.unshift(elemento) //Adiciona no inicio
    }
    //Adicionar um item ao final do Deque
    adicionarFim(elemento){
        this.itens.push //Adiciona no fim
    }

    //Remove e retorna o elemento do inicio do Deque
    removeFrente(){
        return this.itens.shift() //shift remove do incio
    }

    //Remove e retorna o elemento do fim do Deque 
    removeFim(){
        return this.itens.pop() //Pop remove do fim
    }
}

const deque = new Deque()
