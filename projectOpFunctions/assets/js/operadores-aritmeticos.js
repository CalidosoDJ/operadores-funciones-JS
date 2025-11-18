// operadores aritmeticos

let num1 = 8, num2 = 3;
let res1, res2, res3, res4;

// suma
res1 = num1 + num2;
document.getElementById("aritmetica").innerHTML = `La suma de ${num1} + ${num2} es: ${res1}`;
// resta
res2 = num1 - num2;
document.getElementById("aritmetica").innerHTML += `<br> La resta de ${num1} - ${num2} es: ${res2}`;
// multiplicacion
res3 = num1 * num2;
document.getElementById("aritmetica").innerHTML += `<br> La multiplicación de ${num1} * ${num2} es: ${res3}`;
// division
res4 = num1 / num2;
document.getElementById("aritmetica").innerHTML += `<br> La división de ${num1} / ${num2} es: ${res4}`;

