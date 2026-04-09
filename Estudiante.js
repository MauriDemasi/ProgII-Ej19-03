class Estudiante {
    constructor(nombre, calificaciones){
        this.nombre = nombre;
        this.calificaciones = calificaciones;
    }
    calcularPromedio(){
        let suma = 0;
        for (let i = 0; i < this.calificaciones.length; i++) {
            suma += this.calificaciones[i];
        }
        return suma / this.calificaciones.length;
    }

    /**Calcula promedio con reduce
    calcularPromedio(){
        const suma = this.calificaciones.reduce((acumulador, calificacion) => acumulador + calificacion, 0);
        return suma / this.calificaciones.length;
    }
 */
}

const estudiante = new Estudiante("Juan", [3, 9, 4, 9, 4]);

console.log(`El promedio de ${estudiante.nombre} es: ${estudiante.calcularPromedio()}`);
