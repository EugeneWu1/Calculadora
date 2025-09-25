// Seleccior los elementos de la pantalla
let contInputs = document.getElementById("contInputs");
let contResultado = document.getElementById("contResultado");

// Variables para guardar la expresión
let expresion = "";

// Seleccionamos todos los botones numéricos
let numeros = document.querySelectorAll(".numpad");

// Al hacer clic en un número, se agrega a la expresión
numeros.forEach(num => {
  num.addEventListener("click", () => {
    expresion += num.textContent.trim();
    contInputs.textContent = expresion;
  });
});

// Botón de suma
document.getElementById("btnMas").addEventListener("click", () => {
  expresion += "+";
  contInputs.textContent = expresion;
});

// Botón de resta
document.getElementById("bntMenos").addEventListener("click", () => {
  expresion += "-";
  contInputs.textContent = expresion;
});

// Botón de multiplicación
document.getElementById("btnMulti").addEventListener("click", () => {
  expresion += "*"; 
  contInputs.textContent = expresion;
});

// Botón de porcentaje
document.getElementById("btnPorc").addEventListener("click", () => {
  expresion += "/100";
  contInputs.textContent = expresion;
});

// Botón de punto decimal
document.getElementById("btnPunto").addEventListener("click", () => {
  expresion += ".";
  contInputs.textContent = expresion;
});

// Botón de borrar último carácter
document.getElementById("btnBorrar").addEventListener("click", () => {
  expresion = expresion.slice(0, -1);
  contInputs.textContent = expresion;
});

// Botón de limpiar todo
document.getElementById("btnLimpiar").addEventListener("click", () => {
  expresion = "";
  contInputs.textContent = "";
  contResultado.textContent = "0";
});

// Botón de igual (=)
document.getElementById("btnIgual").addEventListener("click", () => {
  try {
    let resultado = eval(expresion); 
    contResultado.textContent = resultado;
  } catch (e) {
    contResultado.textContent = "Error";
  }
});
