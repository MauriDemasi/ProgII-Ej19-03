function filtrarPorEdad(personas, edadMinima){
    return personas.filter(persona => persona.edad >= edadMinima);
}

const personas = [
    {nombre: "Juan", edad: 25},
    {nombre: "Maria", edad: 17},
    {nombre: "Pedro", edad: 35},
    {nombre: "Ana", edad: 18},
    {nombre: "Luis", edad: 22},
    {nombre: "Carla", edad: 15},
    {nombre: "Diego", edad: 40},
    {nombre: "Sofia", edad: 19},
    {nombre: "Mateo", edad: 28},
    {nombre: "Valentina", edad: 16}
];

console.table(filtrarPorEdad(personas, 18));