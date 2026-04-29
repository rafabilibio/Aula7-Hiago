const FRETES = {
    sedex: 20,
    pac: 10,
    retirada: 0
};

function calcularFrete(tipo) {
    return FRETES[tipo] ??0;
}