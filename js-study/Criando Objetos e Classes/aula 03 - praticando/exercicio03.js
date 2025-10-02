class Carro {
    marca;
    cor;
    kmPorLitro;

    constructor(marca, cor, kmPorLitro) {
        this.marca = marca;
        this.cor = cor;
        this.kmPorLitro = kmPorLitro;
    }

    gastoCombustivel(distancia, precoCombustivel) {
        let valorFinal = distancia * (precoCombustivel / this.kmPorLitro);

        return valorFinal;
    }
}

const fox = new Carro('Volkswagen', 'Prata', 10);


console.log(fox.gastoCombustivel(128, 5.78).toFixed(2));