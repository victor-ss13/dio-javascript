/*Elabore um algoritmo que calcule o que deve ser pago por um produto, considerando o preço normal de etiqueta e a escolha da condição de pagamento.
Utilize os códigos da tabela a seguir para ler qual a condição de pagamento escolhida e efetuar o cálculo adequado.

Código Condição de Pagamento:

- À vista Débito = 10% de desconto
- À vista no Dinheiro ou PIX = 15% de desconto
- Em duas vezes = preço normal de etiqueta sem juros
- Acima de duas vezes = preço normal de etiqueta mais juros de 10%*/

let precoEtiqueta = 100;
let condicao = '3x';
let valorFinal;

if (condicao === 'Débito') {
    valorFinal = precoEtiqueta - (precoEtiqueta * 0.1);
} else if (condicao === 'Dinheiro' || condicao === 'Pix') {
    valorFinal = precoEtiqueta - (precoEtiqueta * 0.15);
} else if (condicao === '2x') {
    valorFinal = precoEtiqueta;
} else {
    valorFinal = precoEtiqueta + (precoEtiqueta * 0.1);
}

console.log(`Preço final: ${valorFinal}`);