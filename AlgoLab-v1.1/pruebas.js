const assert = require('node:assert/strict');
const { ejercicios } = require('./algoritmos.js');
const ejecutar = (id, datos) => ejercicios.find(e => e.id === id).calcular(datos);
assert.equal(ejercicios.length, 30);
const esperados = { 1: 'Salario total: 9500', 2: 'Sueldo neto: 2335', 3: 'Descuento: 1.6', 4: 'Segundos que faltan: 20', 5: 'Minutos: 5', 6: 'Suma: 55', 7: 'Total nómina: 16500', 8: 'Salario: 2000', 9: 'Promedio general: 13', 10: 'Suma de dígitos: 15', 11: 'Total a pagar: 81.94', 12: 'Ceros: 1', 13: 'Factorial: 3628800', 14: 'Media: 50.5', 15: 'Suma: 40110', 18: 'Primera vocal: A', 19: 'Tiene parte fraccionaria.', 20: 'Raíz 1: -1 + 2i', 21: '10. Suma: 12', 22: 'Fin del proceso.', 23: 'No definida (divisor cero)', 24: 'Área: 6', 25: 'Hipotenusa: 5', 26: 'Volumen: 268.08257311', 27: 'Total de pagos: 14787.5', 28: 'Suma: 92', 29: 'Saldo restante: 1.96', 30: 'Estado: Aprobado', 31: 'ajedrez: 100', 32: 'BIENVENIDO A LA FIESTA' };
for (const e of ejercicios) {
    const resultado = e.calcular(e.campos.map(c => c.ejemplo));
    assert.ok(resultado.includes(esperados[e.id]), `Ejercicio ${e.id}: ${resultado}`);
    console.log(`OK ${e.id}`);
}
assert.match(ejecutar(1, [40, 100]), /Salario total: 4000/);
assert.match(ejecutar(4, [120]), /Segundos que faltan: 0/);
assert.match(ejecutar(13, [0]), /Factorial: 1/);
assert.throws(() => ejecutar(20, [0, 1, 1]));
assert.throws(() => ejecutar(24, [1, 2, 3]));
assert.throws(() => ejecutar(31, ['futbol']));
assert.match(ejecutar(32, ['incorrecta', 'QUE SER', 'INVITADO', 'PARA', 'INGRESAR']), /TE EQUIVOCASTE/);
console.log('30 ejemplos y 7 casos adicionales correctos.');
