class Pessoa {
    nome;
    idade;

    descrever() {
        console.log(`Meu nome é ${this.nome} e minha idade é ${this.idade}`);
    }
}

const victor = new Pessoa();
victor.nome = 'Victor Sampaio';
victor.idade = 22;

const renan = new Pessoa();
renan.nome = 'Renan Paula';
renan.idade = 30;

console.log(victor);
console.log(renan);