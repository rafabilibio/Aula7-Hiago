function vereficarDuplicados(listas) {
    const vistos = new Set();

    for (const item of lista) {
        if(vistos.has(item)) {
            return {duplicado: true, valor: item }
        }
        vistos.add(item);
    }

    return { duplicado: false };
}