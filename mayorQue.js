function mayorQue(num1, num2) { 
    
    if(typeof num1 !== 'number' || typeof num2 !== 'number') {
        return 'Error: Ambos argumentos deben ser números.';
    }
    
    if (num1 > num2){
        return `El mayor entre ${num1} y ${num2} es: ${num1}`;
    } else if (num2 > num1){
        return `El mayor entre ${num1} y ${num2} es: ${num2}`;
    } else {
        return `Los números ${num1} y ${num2} son iguales`;
    }
}

console.log(mayorQue(18, 20));
console.log(mayorQue(50, 30));
console.log(mayorQue(10, 10));
console.log(mayorQue(false, 10));