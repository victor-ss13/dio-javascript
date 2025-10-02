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

    classificarImc() {
        const imc = this.calcularImc();

        if (imc < 18.5) {
            return 'peso abaixo do normal';
        } else if (imc >= 18.5 && imc < 25) {
            return 'peso normal;'
        } else if (imc >= 25 && imc < 30) {
            return 'peso acima do normal';
        } else if (imc >= 30 && imc < 40) {
            return 'obesidade';
        } else {
            return 'obesidade grave';
        }
    }

    apresentaImc() {
        console.log(`Olá! Meu nome é ${this.nome}, meu IMC é de ${this.calcularImc().toFixed(2)} e tenho ${this.classificarImc()}`);
    }
}

const p1 = new Pessoa('José', 70, 1.75);

p1.apresentaImc();