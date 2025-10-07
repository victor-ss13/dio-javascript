function gets() {
    return 10;
}

function print(texto) {
    console.log(texto);
}

module.exports = { gets, print };

/*
Outras maneiras de se exportar:

module.exports.gets = gets;
module.exports = {
    gets: gets,
    print: print
}*/