class Pessoa {
    nome;
    peso;
    altura;

    constructor(nome, peso, altura) {
        this.nome = nome;
        this.peso = peso;
        this.altura = altura;
    }

    calcularImc() {
        const imc = this.peso / (this.altura **2);

        return imc;
    }

    apresentaImc() {
        console.log(`Olá! Meu nome é ${this.nome} e meu IMC é de ${this.calcularImc().toFixed(2)}`);
    }
}

const p1 = new Pessoa('José', 70, 1.75);

p1.apresentaImc();