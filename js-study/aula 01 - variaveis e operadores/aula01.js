const precoCombustivel = 5.79;
const mediaPorLitro = 10;
let distancia = 250;

let resultado = (distancia / mediaPorLitro) * precoCombustivel;

console.log(`O valor gasto para percorrer ${distancia} km é R$ ${resultado.toFixed(2)}`);