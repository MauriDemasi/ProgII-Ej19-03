class Circulo {
    constructor(radio){
        this.radio = radio;
    }
    area(){
        return Math.PI * this.radio * this.radio;
    }
    perimetro(){
        return 2 * Math.PI * this.radio;
    }
}

const circulo = new Circulo(5);

console.log(`Si el radio del circulo es ${circulo.radio}, el area del circulo es: ${circulo.area().toFixed(2)} 
y el perimetro es: ${circulo.perimetro().toFixed(2)}`);