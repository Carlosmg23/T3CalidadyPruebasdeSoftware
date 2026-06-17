const proyectos = [
    { nombre: "Reposición Ferrobamba", inversion: 1753 },
    { nombre: "Coimolache Sulfuros", inversion: 598 },
    { nombre: "Mina Justa Subterránea", inversion: 500 },
    { nombre: "Reposición Colquijirca", inversion: 431 },
    { nombre: "Ampliación Huancapetí", inversion: 345 },
    { nombre: "Ampliación Huachocolpa", inversion: 167 }
];

function validarMonto(monto) {
    return !isNaN(monto) && monto > 0;
}

function calcularAumento(montoAnterior, montoActual) {
    if (!validarMonto(montoAnterior) || !validarMonto(montoActual)) {
        throw new Error("Los montos deben ser números mayores que cero");
    }

    return montoActual - montoAnterior;
}

function calcularPorcentajeAumento(montoAnterior, montoActual) {
    const aumento = calcularAumento(montoAnterior, montoActual);
    return (aumento / montoAnterior) * 100;
}

function sumarInversiones(listaProyectos) {
    return listaProyectos.reduce((total, proyecto) => {
        return total + proyecto.inversion;
    }, 0);
}

function obtenerMayorProyecto(listaProyectos) {
    return listaProyectos.reduce((mayor, proyecto) => {
        return proyecto.inversion > mayor.inversion ? proyecto : mayor;
    });
}

function mostrarProyectos() {
    const tabla = document.getElementById("tablaProyectos");

    proyectos.forEach(proyecto => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${proyecto.nombre}</td>
            <td>${proyecto.inversion}</td>
        `;

        tabla.appendChild(fila);
    });
}

function mostrarResumenProyectos() {
    const total = sumarInversiones(proyectos);
    const mayorProyecto = obtenerMayorProyecto(proyectos);

    document.getElementById("resumenProyectos").innerHTML = `
        <p><strong>Total de inversión de nuevos proyectos:</strong> US$ ${total} millones</p>
        <p><strong>Proyecto con mayor inversión:</strong> ${mayorProyecto.nombre} 
        con US$ ${mayorProyecto.inversion} millones</p>
    `;
}

function calcularDatosGenerales() {
    const montoAnterior = Number(document.getElementById("montoAnterior").value);
    const montoActual = Number(document.getElementById("montoActual").value);
    const resultado = document.getElementById("resultado");

    try {
        const aumento = calcularAumento(montoAnterior, montoActual);
        const porcentaje = calcularPorcentajeAumento(montoAnterior, montoActual);

        resultado.innerHTML = `
            <p><strong>Aumento registrado:</strong> US$ ${aumento} millones</p>
            <p><strong>Porcentaje de crecimiento:</strong> ${porcentaje.toFixed(2)}%</p>
        `;
    } catch (error) {
        resultado.innerHTML = `<p>${error.message}</p>`;
    }
}

if (typeof document !== "undefined") {
    document.getElementById("btnCalcular").addEventListener("click", calcularDatosGenerales);

    mostrarProyectos();
    mostrarResumenProyectos();
}

/* Exportación para pruebas unitarias con Jest */
if (typeof module !== "undefined") {
    module.exports = {
        validarMonto,
        calcularAumento,
        calcularPorcentajeAumento,
        sumarInversiones,
        obtenerMayorProyecto,
        proyectos
    };
}