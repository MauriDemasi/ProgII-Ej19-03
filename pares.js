const numeros = [1, 2, {num: 3, color: 'rojo'}, 14, false, 63, 71, 82, 99, 100];
//const numeros = "";

const pares = (numeros) => {

    //Validamos y filtramos en un nuevo array solo los números pares
    if (!Array.isArray(numeros)) {
        return 'Error: El argumento debe ser un array.';
    }

    numeros = numeros.filter(numero => typeof numero === 'number');
   
    return numeros.filter(numero => numero % 2 === 0);
}

console.log(`Los números pares del array [${numeros}] son: ${pares(numeros)}`);