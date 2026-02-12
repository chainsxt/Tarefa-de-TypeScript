function retornarElemento<T>(array: T[], index: number): T {
    return array[index]!;
}
const numeros = [10, 20, 30];
const num = retornarElemento(numeros, 1); 
console.log(num);


const letras = ["a", "b", "c"];
const letra = retornarElemento(letras, 0); 
console.log(letra);