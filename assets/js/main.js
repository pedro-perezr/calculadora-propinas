function calcularPropina(monto, porcentaje) {
    let propina = monto * (porcentaje / 100);
    return propina;
}

//Ingreso de Datos
let montoCuenta = parseFloat(prompt("Ingresa el monto de la cuenta:"));
let porcentajePropina = parseFloat(prompt("Ingresa el porcentaje de propina:"));

// Calculo
let montoPropina = calcularPropina(montoCuenta, porcentajePropina);

// Resultados
let totalPagar = montoCuenta + montoPropina;

console.log("--- Resumen de la Cuenta ---");
console.log(`Monto de la cuenta: $${montoCuenta}`);
console.log(`Propina (${porcentajePropina}%): $${montoPropina}`);
console.log(`Total a pagar: $${totalPagar}`);