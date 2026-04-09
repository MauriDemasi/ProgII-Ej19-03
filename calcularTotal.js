function calcularTotal(productos){
    return productos.reduce((total, producto) => total + producto.precio * producto.cantidad, 0);
}

const productos = [
    {nombre: "Laptop", precio: 1200, cantidad: 2},
    {nombre: "Mouse", precio: 25, cantidad: 5},
    {nombre: "Teclado", precio: 75, cantidad: 3},
    {nombre: "Monitor", precio: 300, cantidad: 4},
    {nombre: "Webcam", precio: 50, cantidad: 10},
    {nombre: "Auriculares", precio: 100, cantidad: 7},
    {nombre: "Impresora", precio: 150, cantidad: 1},
    {nombre: "Mousepad", precio: 15, cantidad: 20},
    {nombre: "Silla", precio: 200, cantidad: 2},
    {nombre: "Mesa", precio: 150, cantidad: 1}
];

console.table(productos);
console.log(`El total de los productos es: ${calcularTotal(productos)}`);