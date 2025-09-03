// ACCESO AL CINE SI TIENE UNA ENTRADA VALIDA Y ES MAYOR DE 13 AÑOS


console.log("1. ACCESO AL CINE");
let entradaValida = true;
let edad = 15;


let puedeEntrar = entradaValida && edad > 13;

console.log(`Edad: ${edad} años`);
console.log(`¿Entrada válida?: ${entradaValida}`);
console.log(`¿Puede entrar al cine?: ${puedeEntrar ? "Sí" : "No"}`);

// Modificamos los valores para probar diferentes casos
entradaValida = true;
edad = 12;
puedeEntrar = entradaValida && edad > 13;
console.log(`\nCon edad ${edad} y entrada válida: ${puedeEntrar ? "Sí" : "No"} puede entrar`);

entradaValida = false;
edad = 15;
puedeEntrar = entradaValida && edad > 13;
console.log(`Con edad ${edad} y entrada no válida: ${puedeEntrar ? "Sí" : "No"} puede entrar\n`);


// DESCUENTO ESPECIAL SI ES MAYOR DE 60 AÑOS 
console.log("2. DESCUENTO ESPECIAL");
let edadCliente = 65;
let discapacitado = false;


let recibeDescuento = edadCliente > 60 || discapacitado;

console.log(`Edad: ${edadCliente} años`);
console.log(`¿Persona con discapacidad?: ${discapacitado}`);
console.log(`¿Recibe descuento especial?: ${recibeDescuento ? "Sí" : "No"}`);

// Cambiamos los valores para probar diferentes casos
edadCliente = 55;
discapacitado = true;
recibeDescuento = edadCliente > 60 || discapacitado;
console.log(`\nCon edad ${edadCliente} y discapacitado: ${recibeDescuento ? "Sí" : "No"} recibe descuento`);

edadCliente = 45;
discapacitado = false;
recibeDescuento = edadCliente > 60 || discapacitado;
console.log(`Con edad ${edadCliente} y sin discapacidad: ${recibeDescuento ? "Sí" : "No"} recibe descuento\n`);


// APROBACION DE ESTUDIANTE SI SU NOTA ES MAYOR O IGUAL A 7

console.log("3. APROBACIÓN DE ESTUDIANTE");
let nota = 6.5;
let recuperacion = true;


let aprueba = nota >= 7 || recuperacion;

console.log(`Nota: ${nota}`);
console.log(`¿Pasó la recuperación?: ${recuperacion}`);
console.log(`¿Aprueba la materia?: ${aprueba ? "Sí" : "No"}`);

// Cambiamos los valores para probar diferentes casos
nota = 8;
recuperacion = false;
aprueba = nota >= 7 || recuperacion;
console.log(`\nCon nota ${nota} y sin recuperación: ${aprueba ? "Sí" : "No"} aprueba`);

nota = 5;
recuperacion = false;
aprueba = nota >= 7 || recuperacion;
console.log(`Con nota ${nota} y sin recuperación: ${aprueba ? "Sí" : "No"} aprueba`);