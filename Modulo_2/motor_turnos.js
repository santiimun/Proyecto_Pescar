const nombreNegocio = "Pasto Pueblo";
const precioCancha5 = 55000;
const precioCancha7 = 80000;
const precioCancha9 = 100000;
const recargoNocturno = 10000;


let nombreCliente = "Santiago Muñoz";
let telefonoCliente = "1122334455";
let servicioSeleccionado = "Cancha de 7";
let precioBase = 0;
let precioFinal = 0;
let numeroCancha = 1;
let duracionMin = 60;
let horaTurno = "21:00";
let fechaTurno = "2026-12-11";
let montoSeña = 0;
let turnoConfirmado = false;
let canchaDisponible = true;
let recargoAplicado = 0;


console.log(`BIENVENIDO A ${nombreNegocio.toUpperCase()}`);
console.log(`====================================================`);



// REGLA DE NEGOCIO 1: EVALUACIÓN DE DISPONIBILIDAD DE AGENDA

if (canchaDisponible === true) {
    switch (servicioSeleccionado) {
    case "Cancha de 5":
        precioBase = precioCancha5;
        numeroCancha = 1;
        break;
    case "Cancha de 7":
        precioBase = precioCancha7;
        numeroCancha = 2;
        break;
    case "Cancha de 9":
        precioBase = precioCancha9;
        numeroCancha = 3;
        break;
    default:
        precioBase = precioCancha5;
        numeroCancha = 2;
        console.log("Servicio no reconocido");
        break;
    }

// 3. REGLA DE NEGOCIO 2: CÁLCULO DE RECARGO NOCTURNO Y TARIFA FINAL

    if (horaTurno >= "18:00" && horaTurno <= "23:59") {
        recargoAplicado = recargoNocturno;
        console.log(`Se aplicó recargo por iluminación artificial (+$${recargoAplicado}).`);
    } else {
        console.log(`No aplica recargo por iluminación artificial.`);
    }

    precioFinal = precioBase + recargoAplicado;
    turnoConfirmado = true;

    // Muestra de resultados procesados con Template Literals
    console.log(`----------------------------------------------------`);
    console.log(`RESUMEN DE RESERVA - ${nombreNegocio.toUpperCase()}:`);
    console.log(`- Estado Confirmado: ${turnoConfirmado}`);
    console.log(`- Cliente: ${nombreCliente} (${telefonoCliente})`);
    console.log(`- Servicio: ${servicioSeleccionado} (${duracionMin} min) - Cancha #${numeroCancha}`);
    console.log(`- Fecha y Hora: ${fechaTurno} a las ${horaTurno} hs`);
    console.log(`- Precio Base: $${precioBase}`);
    console.log(`- Recargo Nocturno: +$${recargoAplicado}`);
    console.log(`- TOTAL FINAL: $${precioFinal}`);
    console.log(`----------------------------------------------------`);
    } else {
    console.log(`[RECHAZADO] Cancha no disponible en ese horario.
`);
    console.log(`Proceso finalizado sin confirmación de turno.`);
}