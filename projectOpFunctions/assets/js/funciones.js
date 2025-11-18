// Funciones

function mostrarNombre(){
    document.getElementById("funciones").innerHTML = "Duvan Joaqui M";
}
// funcion para cadenas de texto desde html hacia JS y captura los datos

function datos(){
    let titulo = document.getElementById("titulo").value;
    let autor = document.getElementById("autor").value;
    let resultado = unir(titulo, autor);
    
    document.getElementById("msj").innerHTML = resultado;
}
// funcion para unir una cadena de datos "string"

function unir(titulo, autor){
    return "Titulo: " + titulo + "<br/>" 
    + "Autor: " + autor;       
}

// Ejemplo utlizando el objeto Math

function redondearNumero(){
    let num = document.getElementById("numero").value;
    //conve a numero y redondear
    let redondeo = Math.round(Number(num));

    document.getElementById("resultado").innerHTML = "El numero redondeado es: " + redondeo;
}