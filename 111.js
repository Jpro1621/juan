
// PASO 1: DECLARACIÓN DE VARIABLES (con valores iniciales)


let num1 = 10;          // número inicial asignado por nosotros
let num2 = 5;           // segundo número inicial
let operacion = "suma"; // operación inicial (suma, resta, multiplicacion, division)

console.log("Valores iniciales:");
console.log("Num1:", num1);
console.log("Num2:", num2);
console.log("Operación:", operacion);



// PASO 2: FUNCIÓN realizarOperacion


function realizarOperacion(num1, num2, operacion) {
    
    if (operacion === "suma") {
        return num1 + num2;

    } else if (operacion === "resta") {
        return num1 - num2;

    } else if (operacion === "multiplicacion") {
        return num1 * num2;

    } else if (operacion === "division") {

        // Validación división por cero 
        if (num2 === 0) {
            return "Error: No se puede dividir por cero.";
        }

        return num1 / num2;

    } else {

        // Validación operación inválida 
        return "Error: Operación no válida.";
    }
}



// PASO 4: BUCLE WHILE PARA OPERACIONES CONTINUAS


let continuar = true;

while (continuar) {

    // Pedir operación
    operacion = prompt(
        "Ingrese la operación a realizar (suma, resta, multiplicacion, division) o escriba 'salir' para terminar:"
    );

    if (operacion === null) break; // Si cancela

    // Si escribe salir
    if (operacion.toLowerCase() === "salir") {
        console.log("Gracias por usar la calculadora. ¡Hasta luego!");
        continuar = false;
        break;
    }

    // Pedir números
    num1 = parseFloat(prompt("Ingrese el primer número:"));
    num2 = parseFloat(prompt("Ingrese el segundo número:"));

    // Validación de números
    if (isNaN(num1) || isNaN(num2)) {
        console.log("Error: Debe ingresar valores numéricos válidos.");
        continue;
    }

    // Ejecutar operación
    let resultado = realizarOperacion(num1, num2, operacion);

    // Mostrar resultado
    console.log("Resultado:", resultado);

    // Continuar o no
    let otra = prompt("¿Desea realizar otra operación? (si/no)");
    if (!otra || otra.toLowerCase() !== "si") {
        console.log("Gracias por usar la calculadora. ¡Hasta luego!");
        continuar = false;
    }
}


