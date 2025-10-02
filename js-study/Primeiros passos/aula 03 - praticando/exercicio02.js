/*O IMC - Indice de Massa Corporal é um critério da Organização Mundial da Saúde para dar uma indicação sobre a condição de peso de uma pessoa adulta.

Formula do IMC:
IMC = peso / (altura * altura);

Elabore um algoritmo que, dado o peso e a altura de um adulto, mostre sua condição de acordo com a tabela abaixo:

IMC em adultos, condição:
- Abaixo de 18.5 = abaixo do peso
- entre 18.5 e 25 = peso normal
- Entre 25 e 30 = acima do peso
- Entre 30 e 40 = obeso
- Acima de 40 = obesidade grave*/

let peso = 135;
let altura = 1.82;

let imc = peso / (altura ** 2);

if (imc < 18.5) {
    console.log(`IMC de ${imc.toFixed(1)} = abaixo do peso`);
} else if (imc >= 18.5 && imc < 25) {
    console.log(`IMC de ${imc.toFixed(1)} = peso normal`);
} else if (imc >= 25 && imc < 30) {
    console.log(`IMC de ${imc.toFixed(1)} = acima do peso`);
} else if (imc >= 30 && imc < 40) {
    console.log(`IMC de ${imc.toFixed(1)} = obeso`);
} else {
    console.log(`IMC de ${imc} = obesidade grave`);
}