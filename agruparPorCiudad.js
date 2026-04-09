const grupos = {}; // Objeto vacío donde vamos a guardar los grupos
function agruparPorCiudad(personas) {

    personas.forEach(persona => {
        const ciudad = persona.ciudad;

        // Si la ciudad no tiene un array todavía, lo creamos
        if (!grupos[ciudad]) {
            grupos[ciudad] = [];
        }

        // Agregamos la persona al array de su ciudad
        grupos[ciudad].push(persona.nombre);
    });
    
    // Devolvemos las ciudades con sus respectivas personas agrupadas
    return grupos;
}


// function agruparPorCiudad(personasCiudades) {
//     return personasCiudades.reduce((grupos, persona) => {
//         const ciudad = persona.ciudad;
//         if (!grupos[ciudad]) grupos[ciudad] = [];
//         grupos[ciudad].push(persona.nombre);
//         return grupos;
//     }, {});
// }
 

const personasCiudades = [
    { nombre: "Juan", ciudad: "Madrid" },
    { nombre: "Ana", ciudad: "Barcelona" },
    { nombre: "Carlos", ciudad: "Madrid" },
    { nombre: "Luis", ciudad: "Sevilla" },
    { nombre: "Elena", ciudad: "Barcelona" }
];

console.table(personasCiudades);
console.log(agruparPorCiudad(personasCiudades));