function verificarIdade(idade) {
    if (idade < 0) {
        console.log('Idade inválida');
    } else if (idade < 18) {
        console.log('Menor de idade');
    } else {
        console.log('Maior de idade');
    }
}

verificarIdade(30);