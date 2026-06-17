const {
    validarMonto,
    calcularAumento,
    calcularPorcentajeAumento,
    sumarInversiones,
    obtenerMayorProyecto,
    proyectos
} = require("./script");

test("Debe validar que un monto positivo sea correcto", () => {
    expect(validarMonto(100)).toBe(true);
});

test("Debe rechazar un monto negativo", () => {
    expect(validarMonto(-50)).toBe(false);
});

test("Debe calcular correctamente el aumento entre 2023 y 2024", () => {
    const resultado = calcularAumento(53130, 54556);
    expect(resultado).toBe(1426);
});

test("Debe calcular el porcentaje de aumento aproximado", () => {
    const resultado = calcularPorcentajeAumento(53130, 54556);
    expect(resultado).toBeCloseTo(2.68, 2);
});

test("Debe calcular el total de inversión de los nuevos proyectos", () => {
    const resultado = sumarInversiones(proyectos);
    expect(resultado).toBe(3794);
});

test("Debe obtener el proyecto con mayor inversión", () => {
    const resultado = obtenerMayorProyecto(proyectos);
    expect(resultado.nombre).toBe("Reposición Ferrobamba");
    expect(resultado.inversion).toBe(1753);
});