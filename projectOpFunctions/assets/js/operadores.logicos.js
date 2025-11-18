// operadores logicos

let x = 10;
let y = 5;

document.getElementById("logicos").innerHTML = `X= 10 <br> Y = 5 <br> El valor de x > y and x < y es: ` + (x > 12 &&  y < 1); // true
document.getElementById("logicos").innerHTML += `<br> El valor de x > y and x < y es: ` + (x > 8 &&  y < 6); // true