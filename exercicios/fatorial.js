
function calcularFatorial(numero) {
if (numero < 0) return "Número inválido";
let resultado = 1;
for (let i = 1; i <= numero; i++) {
resultado *= i;
}
return resultado;
}
console.log(calcularFatorial(5)); // Deve retornar 120
