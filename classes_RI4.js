export class Cliente {
    #cpf 
    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.endereco = endereco;
        this.telefones = new Set();
        this.#cpf = cpf; 
    }
    get pegarcpf() {
        return this.#cpf;
    }
    
    #colocarMaiusculo(texto) {
        return texto.toUpperCase()
    }

    #colocarMinusculo(texto) {
        return texto.toLowerCase()
    }

}

export class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }

    #colocarMaiusculo(texto) {
        return texto.toUpperCase()
    }

    #colocarMinusculo(texto) {
        return texto.toLowerCase()
    }
}

export class Endereco{
    constructor(estado, cidade, rua, numero){
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }

    #colocarMaiusculo(texto) {
        return texto.toUpperCase()
    }

    #colocarMinusculo(texto) {
        return texto.toLowerCase()
    }
}

export class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.endereco = endereco;
        this.nomeFantasia = nomeFantasia;
        this.razaoSocial = razaoSocial;
        this.#cnpj = cnpj;
        this.clientes = new Set();
        this.telefones = new Set();
    }
    #colocarMaiusculo(texto) {
        return texto.toUpperCase()
    }

    #colocarMinusculo(texto) {
        return texto.toLowerCase()
    }

    detalhe(){
           let detalhado = 'Nome da empresa: ' + this.#colocarMaiusculo(this.razaoSocial)
            + '\nNome fantasia: ' + this.nomeFantasia +
            '\n ----------------------------------';
            this.clientes.forEach(cliente =>{
                detalhado += '\n \nNome: ' + cliente.nome + 
                            ' Estado: ' + cliente.endereco.estado + 
                            ' cidade: ' + cliente.endereco.cidade + 
                            ' rua: ' + cliente.endereco.rua + 
                            ' número: ' + cliente.endereco.numero;
                
                cliente.telefones.forEach(telefone => {
                    detalhado +='\n ddd: ' + telefone.ddd + ' numero: ' + telefone.numero 
                 });
            });

            return detalhado;
            
    }
    get pegarcnpj() {
        return this.#cnpj;
}
}