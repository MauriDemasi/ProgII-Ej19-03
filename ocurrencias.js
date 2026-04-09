function contarOcurrencias(array, elemento){
    let contador = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] === elemento) {
            contador++;
        }
    }
    return contador;
}

const array = ["a", "b", "c", "a", "b", "a",32,"a",true,false,null,undefined];
const elemento = "a";

console.log(`El elemento ${elemento} aparece ${contarOcurrencias(array, elemento)} veces en el array`);