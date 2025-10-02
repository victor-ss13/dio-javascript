const precoGasolina = 6.17;
const precoEtanol = 4.19;
let tipoCombustivel = 'Gasolina';
let mediaPorLitro = 10;
const distancia = 300;

let resultado;

if (tipoCombustivel === 'Etanol' || tipoCombustivel === 'etanol') {
    resultado = (distancia / mediaPorLitro) * precoEtanol;
} else if (tipoCombustivel === 'Gasolina' || tipoCombustivel === 'gasolina') {
    resultado = (distancia / mediaPorLitro) * precoGasolina;
} else {
    console.log('Combustível indisponível');
}

console.log(`O valor gasto para percorrer ${distancia} KM com ${tipoCombustivel} no tanque é de R$ ${resultado.toFixed(2)}.`)