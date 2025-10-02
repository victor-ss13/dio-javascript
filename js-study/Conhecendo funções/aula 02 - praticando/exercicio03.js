function escrevaMeuNome(name) {
    return `Meu nome é ${name}`;
}

function verificarIdade(idade) {
    if (idade < 0) {
        console.log('Idade inválida');
    } else if (idade < 18) {
        console.log('Menor de idade');
    } else {
        console.log(`${escrevaMeuNome('Victor')} é maior de idade`);
    }
}

verificarIdade(30);