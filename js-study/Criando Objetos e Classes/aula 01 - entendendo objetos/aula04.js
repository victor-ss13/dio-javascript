const pessoa = {
    nome: 'Victor Sampaio',
    idade:22,
    descrever: function () {
        console.log(`Meu nome é ${this.nome} e minha idade é ${this.idade}`);
    }
}

const atributo = 'idade';

console.log(pessoa[atributo]);