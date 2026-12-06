/* AlgoLab | Cada función recibe datos validados y devuelve texto legible. */
const numero = (etiqueta, ejemplo, min = null, entero = false) => ({ etiqueta, ejemplo, tipo: 'number', min, entero });
const lista = (etiqueta, ejemplo, ayuda) => ({ etiqueta, ejemplo, tipo: 'textarea', ayuda });
const texto = (etiqueta, ejemplo) => ({ etiqueta, ejemplo, tipo: 'text' });
function numeros(texto) {
    const partes = texto.trim().split(/[\s,;]+/);
    if (!texto.trim() || partes.some(x => !Number.isFinite(Number(x)))) {
        throw Error('Ingresa números válidos separados por espacios o comas.');
    }
    return partes.map(Number);
}
function exigir(condicion, mensaje) {
    if (!condicion) {
        throw Error(mensaje);
    }
}
function formato(n) {
    return typeof n === 'bigint' ? n.toString() : Number.isFinite(n) ? Number(n.toFixed(8)).toString() : 'No definido';
}
function salida(datos) {
    return Object.entries(datos).map(([k, v]) => `${k}: ${typeof v === 'number' || typeof v === 'bigint' ? formato(v) : v}`).join('\n');
}
function salario(horas, tarifa) {
    return Math.min(horas, 40) * tarifa + Math.max(horas - 40, 0) * tarifa * 1.5;
}
function operaciones(a, b) {
    return `Suma: ${formato(a + b)} | Resta: ${formato(a - b)} | Producto: ${formato(a * b)} | División: ${b === 0 ? 'No definida (divisor cero)' : formato(a / b)}`;
}
function pares(texto) {
    return texto.trim().split(/\n/).filter(x => x.trim()).map(linea => numeros(linea));
}
const ejercicios = [];
function agregar(id, titulo, categoria, enunciado, campos, explicacion, calcular) {
    ejercicios.push({ id, titulo, categoria, enunciado, campos, explicacion, calcular });
}

// Ejercicio 01: Salario del trabajador
function ejercicio01([horas, tarifa]) {
    // Se separan las horas ordinarias (máximo 40) de las extras. Las extras se multiplican por la tarifa y por 1.5.
    let horasOrdinarias = horas;
    let horasExtras = 0;

    if (horas > 40) {
        horasOrdinarias = 40;
        horasExtras = horas - 40;
    }

    const pagoOrdinario = horasOrdinarias * tarifa;
    const pagoExtra = horasExtras * tarifa * 1.5;
    const total = pagoOrdinario + pagoExtra;

    return salida({
        'Pago ordinario': pagoOrdinario,
        'Pago de horas extras': pagoExtra,
        'Salario total': total
    });
}

agregar(
    1,
    'Salario del trabajador',
    'Condicionales',
    'Calcular el salario según horas y tarifa. Las horas que exceden 40 se pagan con un incremento del 50%.',
    [numero('Horas trabajadas', 45, 0), numero('Tarifa por hora', 200, 0)],
    'Se separan las horas ordinarias (máximo 40) de las extras. Las extras se multiplican por la tarifa y por 1.5.',
    ejercicio01
);

// Ejercicio 02: Descuento salarial
function ejercicio02([sueldo]) {
    // Cada porcentaje se aplica solamente a su tramo, no al sueldo completo.
    let descuento = 0;

    if (sueldo <= 1000) {
        descuento = sueldo * 0.10;
    } else if (sueldo <= 2000) {
        descuento = 1000 * 0.10 + (sueldo - 1000) * 0.05;
    } else {
        descuento = 1000 * 0.10 + 1000 * 0.05 + (sueldo - 2000) * 0.03;
    }
    return salida({
        Descuento: descuento,
        'Sueldo neto': sueldo - descuento
    });
}

agregar(
    2,
    'Descuento salarial',
    'Condicionales',
    'Descontar 10% de los primeros 1000, 5% del tramo adicional hasta 2000 y 3% del excedente.',
    [numero('Sueldo', 2500, 0)],
    'Cada porcentaje se aplica solamente a su tramo, no al sueldo completo.',
    ejercicio02
);

// Ejercicio 03: Descuento de compra
function ejercicio03([monto]) {
    // Se utiliza el 2% del enunciado, no el 20% del código original. El caso de 100 se asigna al tramo inferior.
    let tasa = 0.02;
    if (monto > 100) {
        tasa = 0.10;
    }
    return salida({
        'Tasa': tasa * 100 + '%',
        Descuento: monto * tasa,
        'Total a pagar': monto * (1 - tasa)
    });
}

agregar(
    3,
    'Descuento de compra',
    'Condicionales',
    'Calcular 10% de descuento por encima de 100 y 2% por debajo. Para exactamente 100 se adopta 2%.',
    [numero('Monto', 80, 0)],
    'Se utiliza el 2% del enunciado, no el 20% del código original. El caso de 100 se asigna al tramo inferior.',
    ejercicio03
);

// Ejercicio 04: Segundos para completar un minuto
function ejercicio04([segundos]) {
    // El residuo de dividir entre 60 indica los segundos transcurridos. Si es cero, ya se tiene un minuto exacto; si no, faltan 60 menos el residuo.
    let residuo = segundos % 60;
    return salida({
        'Minutos completos': Math.floor(segundos / 60),
        'Segundos transcurridos': residuo,
        'Segundos que faltan': (60 - residuo) % 60
    });
}

agregar(
    4,
    'Segundos para completar un minuto',
    'Matemáticas',
    'Dado un tiempo en segundos, calcular cuánto falta para completar un minuto exacto.',
    [numero('Segundos', 520, 0, true)],
    'El residuo de dividir entre 60 indica los segundos transcurridos. Si es cero, ya se tiene un minuto exacto; si no, faltan 60 menos el residuo.',
    ejercicio04
);

// Ejercicio 05: Días, horas y minutos
function ejercicio05([tiempo]) {
    // Un día contiene 1440 minutos. Se divide y se usa el residuo para obtener horas y minutos.
    return salida({
        Días: Math.floor(tiempo / 1440),
        Horas: Math.floor((tiempo % 1440) / 60),
        Minutos: tiempo % 60
    });
}

agregar(
    5,
    'Días, horas y minutos',
    'Matemáticas',
    'Convertir un tiempo expresado en minutos a días, horas y minutos.',
    [numero('Minutos', 1505, 0, true)],
    'Un día contiene 1440 minutos. Se divide y se usa el residuo para obtener horas y minutos.',
    ejercicio05
);

// Ejercicio 06: Suma de números naturales
function ejercicio06([n]) {
    // El ciclo for recorre desde 1 hasta N y acumula cada número.
    exigir(n <= 1000000, 'N debe ser como máximo 1,000,000.');
    let suma = 0;
    for (let i = 1; i <= n; i++) {
        suma = suma + i;
    }
    return salida({ Suma: suma });
}

agregar(
    6,
    'Suma de números naturales',
    'Bucles',
    'Sumar los N primeros números naturales mediante un algoritmo repetitivo.',
    [numero('N', 10, 0, true)],
    'El ciclo for recorre desde 1 hasta N y acumula cada número.',
    ejercicio06
);

// Ejercicio 07: Nómina de trabajadores
function ejercicio07([datos]) {
    // Un ciclo procesa cada trabajador, aplica las horas extras y acumula los salarios.
    let total = 0;
    let detalle = [];
    for (let [i, fila] of pares(datos).entries()) {
        exigir(fila.length === 2 && fila.every(x => x >= 0), 'Cada fila requiere horas y tarifa no negativas.');
        let pago = salario(...fila);
        total += pago;
        detalle.push(`Trabajador ${i + 1}: ${formato(pago)}`);
    }
    return detalle.join('\n') + '\n' + salida({ 'Total nómina': total });
}

agregar(
    7,
    'Nómina de trabajadores',
    'Bucles',
    'Sumar los salarios de todos los trabajadores, aplicando la regla del ejercicio 01.',
    [lista('Horas y tarifa por trabajador', '45, 200\n40, 100\n20, 150', 'Un trabajador por línea: horas, tarifa.')],
    'Un ciclo procesa cada trabajador, aplica las horas extras y acumula los salarios.',
    ejercicio07
);

// Ejercicio 08: Salario simple
function ejercicio08([horas, tarifa]) {
    // Se multiplican las horas por la tarifa sin aplicar horas extras.
    return salida({ Salario: horas * tarifa });
}

agregar(
    8,
    'Salario simple',
    'Matemáticas',
    'Calcular el salario de una persona multiplicando horas trabajadas por tarifa.',
    [numero('Horas', 40, 0), numero('Tarifa', 50, 0)],
    'Se multiplican las horas por la tarifa sin aplicar horas extras.',
    ejercicio08
);

// Ejercicio 09: Estadísticas de notas
function ejercicio09([datos]) {
    // Se clasifican las notas; se adopta 10.5 como mínimo de aprobación, consistente con el ejercicio 30. No se divide entre cero cuando un grupo está vacío.
    let notas = numeros(datos);
    let aprobadas = 0, reprobadas = 0, sumaA = 0, sumaR = 0;
    for (let nota of notas) {
        exigir(nota >= 0 && nota <= 20, 'Las notas deben estar entre 0 y 20.');
        if (nota >= 10.5) {
            aprobadas++;
            sumaA += nota;
        } else {
            reprobadas++;
            sumaR += nota;
        }
    }
    return salida({
        Aprobadas: aprobadas,
        Desaprobadas: reprobadas,
        'Promedio general': (sumaA + sumaR) / notas.length,
        'Promedio aprobadas': aprobadas ? sumaA / aprobadas : 'Sin notas',
        'Promedio desaprobadas': reprobadas ? sumaR / reprobadas : 'Sin notas'
    });
}

agregar(
    9,
    'Estadísticas de notas',
    'Bucles',
    'Contar aprobados y desaprobados, calcular promedio general y por grupo.',
    [lista('Notas (0–20)', '8, 12, 15, 10, 20', 'Separa las notas con espacios, comas o saltos de línea.')],
    'Se clasifican las notas; se adopta 10.5 como mínimo de aprobación, consistente con el ejercicio 30. No se divide entre cero cuando un grupo está vacío.',
    ejercicio09
);

// Ejercicio 10: Suma de dígitos
function ejercicio10([numero]) {
    // Se extrae el último dígito con % 10 y se elimina con división entera. Se toma el valor absoluto para números negativos.
    numero = Math.abs(numero);
    let suma = 0;
    do {
        suma += numero % 10;
        numero = Math.floor(numero / 10);
    } while (numero !== 0);
    return salida({ 'Suma de dígitos': suma });
}

agregar(
    10,
    'Suma de dígitos',
    'Bucles',
    'Determinar la suma de los dígitos de un número entero.',
    [numero('Número entero', 12345, null, true)],
    'Se extrae el último dígito con % 10 y se elimina con división entera. Se toma el valor absoluto para números negativos.',
    ejercicio10
);

// Ejercicio 11: Factura con IVA
function ejercicio11([precio, cantidad]) {
    // Primero se calcula el subtotal, luego IVA, bruto y descuento. Se aplica el límite estrictamente mayor de 50 según el enunciado.
    let subtotal = precio * cantidad;
    let iva = Math.round(subtotal * 15) / 100;
    let bruto = subtotal + iva;
    let descuento = bruto > 50 ? Math.round(bruto * 5) / 100 : 0;
    return salida({
        Subtotal: subtotal,
        IVA: iva,
        'Precio bruto': bruto,
        Descuento: descuento,
        'Total a pagar': bruto - descuento
    });
}

agregar(
    11,
    'Factura con IVA',
    'Condicionales',
    'Calcular factura con IVA del 15% y descuento del 5% si el precio bruto supera 50 pesetas.',
    [numero('Precio unitario', 25, 0), numero('Cantidad', 3, 1, true)],
    'Primero se calcula el subtotal, luego IVA, bruto y descuento. Se aplica el límite estrictamente mayor de 50 según el enunciado.',
    ejercicio11
);

// Ejercicio 12: Clasificar 50 números
function ejercicio12([datos]) {
    // Se usa el módulo 2 para la paridad y se compara con cero para el signo. El cero es par, pero no positivo ni negativo.
    let valores = numeros(datos);
    exigir(valores.length === 50 && valores.every(Number.isSafeInteger), 'Se requieren exactamente 50 enteros.');
    let pares = 0, impares = 0, positivos = 0, negativos = 0, ceros = 0;
    for (let n of valores) {
        if (n % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
        if (n > 0) {
            positivos++;
        } else if (n < 0) {
            negativos++;
        } else {
            ceros++;
        }
    }
    return salida({
        Pares: pares,
        Impares: impares,
        Positivos: positivos,
        Negativos: negativos,
        Ceros: ceros
    });
}

agregar(
    12,
    'Clasificar 50 números',
    'Bucles',
    'Leer 50 enteros y contar pares, impares, positivos y negativos.',
    [lista('50 números', Array.from({ length: 50 }, (_, i) => i - 25).join(', '), 'Ingresa exactamente 50 enteros.')],
    'Se usa el módulo 2 para la paridad y se compara con cero para el signo. El cero es par, pero no positivo ni negativo.',
    ejercicio12
);

// Ejercicio 13: Factorial
function ejercicio13([n]) {
    // Se inicia con 1 y se multiplica por cada entero hasta N. BigInt evita pérdida de precisión en factoriales grandes; 0! = 1.
    exigir(n <= 1000, 'Máximo 1000.');
    let factorial = 1n;
    for (let i = 1; i <= n; i++) {
        factorial *= BigInt(i);
    }
    return salida({ Factorial: factorial });
}

agregar(
    13,
    'Factorial',
    'Bucles',
    'Calcular e imprimir el factorial de un entero no negativo.',
    [numero('Número', 10, 0, true)],
    'Se inicia con 1 y se multiplica por cada entero hasta N. BigInt evita pérdida de precisión en factoriales grandes; 0! = 1.',
    ejercicio13
);

// Ejercicio 14: Media de 100 números
function ejercicio14([datos]) {
    // El ciclo suma cada valor y divide el total entre 100.
    let valores = numeros(datos);
    exigir(valores.length === 100, 'Se requieren exactamente 100 números.');
    let suma = 0;
    for (let n of valores) {
        suma += n;
    }
    return salida({
        Suma: suma,
        Media: suma / 100
    });
}

agregar(
    14,
    'Media de 100 números',
    'Bucles',
    'Calcular la media aritmética de 100 números.',
    [lista('100 números', Array.from({ length: 100 }, (_, i) => i + 1).join(', '), 'Ingresa exactamente 100 valores.')],
    'El ciclo suma cada valor y divide el total entre 100.',
    ejercicio14
);

// Ejercicio 15: Suma y producto de pares
// Se recorre desde 20 hasta 400 de dos en dos. BigInt permite mostrar el producto exacto, que es demasiado grande para Number.
function ejercicio15() {
    let suma = 0, producto = 1n;
    for (let i = 20; i <= 400; i += 2) {
        suma = suma + i;
        producto *= BigInt(i);
    }
    return salida({
        Suma: suma,
        Producto: producto
    });
}

agregar(
    15,
    'Suma y producto de pares',
    'Bucles',
    'Calcular la suma y el producto de los pares entre 20 y 400, ambos inclusive.',
    [],
    'Se recorre desde 20 hasta 400 de dos en dos. BigInt permite mostrar el producto exacto, que es demasiado grande para Number.',
    ejercicio15
);

// Ejercicio 18: Primera vocal
function ejercicio18([cadena]) {
    // El ciclo revisa carácter por carácter y se detiene al encontrar una vocal. Se aceptan mayúsculas y vocales acentuadas.
    for (let caracter of cadena) {
        if ('aeiouáéíóúü'.includes(caracter.toLowerCase())) {
            return salida({ 'Primera vocal': caracter });
        }
    }
    return 'No se encontró ninguna vocal.';
}

agregar(
    18,
    'Primera vocal',
    'Bucles',
    'Mostrar la primera vocal leída, recorriendo los caracteres en orden.',
    [texto('Caracteres en orden', 'xyzAbc')],
    'El ciclo revisa carácter por carácter y se detiene al encontrar una vocal. Se aceptan mayúsculas y vocales acentuadas.',
    ejercicio18
);

// Ejercicio 19: Parte fraccionaria
function ejercicio19([n]) {
    // Math.trunc elimina la parte decimal. Si el valor original es distinto, tiene parte fraccionaria.
    return n === Math.trunc(n) ? 'No tiene parte fraccionaria.' : 'Tiene parte fraccionaria.';
}

agregar(
    19,
    'Parte fraccionaria',
    'Condicionales',
    'Determinar si un número tiene parte fraccionaria.',
    [numero('Número', 19.5)],
    'Math.trunc elimina la parte decimal. Si el valor original es distinto, tiene parte fraccionaria.',
    ejercicio19
);

// Ejercicio 20: Ecuación cuadrática
function ejercicio20([a, b, c]) {
    // Se calcula el discriminante b² − 4ac. Su signo determina si hay dos raíces reales, una repetida o dos complejas.
    exigir(a !== 0, 'a no puede ser cero en una ecuación cuadrática.');
    let d = b * b - 4 * a * c;
    if (d >= 0) {
        return salida({
            Discriminante: d,
            'Raíz 1': (-b + Math.sqrt(d)) / (2 * a),
            'Raíz 2': (-b - Math.sqrt(d)) / (2 * a)
        });
    }
    let real = -b / (2 * a), imaginaria = Math.sqrt(-d) / Math.abs(2 * a);
    return salida({
        Discriminante: d,
        'Raíz 1': `${formato(real)} + ${formato(imaginaria)}i`,
        'Raíz 2': `${formato(real)} − ${formato(imaginaria)}i`
    });
}

agregar(
    20,
    'Ecuación cuadrática',
    'Matemáticas',
    'Resolver ax² + bx + c = 0, incluyendo soluciones imaginarias.',
    [numero('Coeficiente a', 1), numero('Coeficiente b', 2), numero('Coeficiente c', 5)],
    'Se calcula el discriminante b² − 4ac. Su signo determina si hay dos raíces reales, una repetida o dos complejas.',
    ejercicio20
);

// Ejercicio 21: Diez operaciones aritméticas
function ejercicio21([datos]) {
    // El contador recorre los diez pares; la función operaciones evita dividir por cero.
    let filas = pares(datos);
    exigir(filas.length === 10 && filas.every(f => f.length === 2), 'Ingresa exactamente 10 pares.');
    let resultado = [];
    for (let i = 0; i < 10; i++) {
        resultado.push(`${i + 1}. ${operaciones(...filas[i])}`);
    }
    return resultado.join('\n');
}

agregar(
    21,
    'Diez operaciones aritméticas',
    'Bucles',
    'Realizar suma, resta, multiplicación y división de dos números durante exactamente 10 procesos.',
    [lista('10 pares de números', Array.from({ length: 10 }, (_, i) => `${i + 1}, 2`).join('\n'), 'Un par por línea, exactamente 10 líneas.')],
    'El contador recorre los diez pares; la función operaciones evita dividir por cero.',
    ejercicio21
);

// Ejercicio 22: Cubo y raíz cuadrada
function ejercicio22([datos]) {
    // Se recorre la lista hasta encontrar el centinela cero. Los negativos no tienen raíz cuadrada real.
    let valores = numeros(datos), resultado = [];
    exigir(valores.includes(0), 'Incluye un 0 para finalizar.');
    for (let n of valores) {
        if (n === 0) {
            break;
        }
        resultado.push(`${n}: cubo ${formato(n ** 3)}, raíz ${n < 0 ? 'No real' : formato(Math.sqrt(n))}`);
    }
    return [...resultado, 'Fin del proceso.'].join('\n');
}

agregar(
    22,
    'Cubo y raíz cuadrada',
    'Bucles',
    'Calcular el cubo y raíz cuadrada de números repetidamente hasta que se ingrese 0.',
    [lista('Números y cero final', '2, 9, -5, 0', 'El 0 termina el proceso; los valores posteriores se ignoran.')],
    'Se recorre la lista hasta encontrar el centinela cero. Los negativos no tienen raíz cuadrada real.',
    ejercicio22
);

// Ejercicio 23: Operaciones hasta cero
function ejercicio23([datos]) {
    // El primer número de cada fila se comprueba antes de pedir el segundo. Cero finaliza y no cuenta como operación.
    let filas = pares(datos), resultado = [], fin = false;
    for (let fila of filas) {
        if (fila[0] === 0) {
            fin = true;
            break;
        }
        exigir(fila.length === 2, 'Cada operación necesita dos números.');
        resultado.push(operaciones(...fila));
    }
    exigir(fin, 'Incluye una línea con 0 para finalizar.');
    return [...resultado, 'Fin del proceso.'].join('\n');
}

agregar(
    23,
    'Operaciones hasta cero',
    'Bucles',
    'Realizar operaciones aritméticas con pares de números hasta que el primer número sea cero.',
    [lista('Pares y cero final', '8, 2\n5, 0\n0', 'Cada línea contiene un par; una línea con 0 termina.')],
    'El primer número de cada fila se comprueba antes de pedir el segundo. Cero finaliza y no cuenta como operación.',
    ejercicio23
);

// Ejercicio 24: Área de un triángulo
function ejercicio24([a, b, c]) {
    // Se aplica la fórmula correcta de Herón: raíz de s(s−a)(s−b)(s−c), donde s es el semiperímetro. Los lados deben formar un triángulo.
    exigir(a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a, 'Los lados no forman un triángulo válido.');
    let s = (a + b + c) / 2;
    return salida({
        Semiperímetro: s,
        Área: Math.sqrt(s * (s - a) * (s - b) * (s - c))
    });
}

agregar(
    24,
    'Área de un triángulo',
    'Matemáticas',
    'Calcular el área de un triángulo cualquiera dados sus tres lados.',
    [numero('Lado A', 3, 0), numero('Lado B', 4, 0), numero('Lado C', 5, 0)],
    'Se aplica la fórmula correcta de Herón: raíz de s(s−a)(s−b)(s−c), donde s es el semiperímetro. Los lados deben formar un triángulo.',
    ejercicio24
);

// Ejercicio 25: Hipotenusa
function ejercicio25([a, b]) {
    // Por Pitágoras, la hipotenusa es la raíz cuadrada de la suma de los cuadrados de los catetos.
    exigir(a > 0 && b > 0, 'Los catetos deben ser positivos.');
    return salida({ Hipotenusa: Math.sqrt(a * a + b * b) });
}

agregar(
    25,
    'Hipotenusa',
    'Matemáticas',
    'Calcular la hipotenusa de un triángulo rectángulo dados sus dos catetos.',
    [numero('Cateto A', 3, 0), numero('Cateto B', 4, 0)],
    'Por Pitágoras, la hipotenusa es la raíz cuadrada de la suma de los cuadrados de los catetos.',
    ejercicio25
);

// Ejercicio 26: Círculo y esfera
function ejercicio26([r]) {
    // Se usa Math.PI: longitud 2πr, área πr² y volumen (4/3)πr³. En JavaScript 4/3 conserva la parte decimal.
    return salida({
        Longitud: 2 * Math.PI * r,
        Área: Math.PI * r * r,
        Volumen: (4 / 3) * Math.PI * r ** 3
    });
}

agregar(
    26,
    'Círculo y esfera',
    'Matemáticas',
    'Calcular longitud de circunferencia, área del círculo y volumen de esfera a partir del radio.',
    [numero('Radio', 4, 0)],
    'Se usa Math.PI: longitud 2πr, área πr² y volumen (4/3)πr³. En JavaScript 4/3 conserva la parte decimal.',
    ejercicio26
);

// Ejercicio 27: Consumos de restaurante
function ejercicio27([datos]) {
    // Se aplica el descuento de forma individual y se acumula el total neto.
    let consumos = numeros(datos);
    exigir(consumos.length === 130 && consumos.every(x => x >= 0), 'Se necesitan 130 importes no negativos.');
    let total = 0, descuento = 0;
    for (let n of consumos) {
        let d = n > 130 ? n * 0.15 : 0;
        descuento += d;
        total += n - d;
    }
    return salida({
        'Descuentos totales': descuento,
        'Total de pagos': total
    });
}

agregar(
    27,
    'Consumos de restaurante',
    'Bucles',
    'Procesar 130 consumos, aplicando descuento de 15% a cada consumo que exceda 130.',
    [lista('130 consumos', Array.from({ length: 130 }, (_, i) => i % 2 === 0 ? 150 : 100).join(', '), 'Ingresa exactamente 130 importes.')],
    'Se aplica el descuento de forma individual y se acumula el total neto.',
    ejercicio27
);

// Ejercicio 28: Serie desde ocho
function ejercicio28([n]) {
    // Se inicializa la suma en cero y se recorre desde 8 hasta N, inclusive.
    exigir(n <= 1000000, 'Máximo 1,000,000.');
    let suma = 0;
    for (let i = 8; i <= n; i++) {
        suma = suma + i;
    }
    return salida({ Suma: suma });
}

agregar(
    28,
    'Serie desde ocho',
    'Bucles',
    'Calcular 8 + 9 + 10 + … + N.',
    [numero('N', 15, 8, true)],
    'Se inicializa la suma en cero y se recorre desde 8 hasta N, inclusive.',
    ejercicio28
);

// Ejercicio 29: Control de caja
function ejercicio29([datos]) {
    // Se utiliza el saldo 3.71 del enunciado (el código original usa 371). El ciclo termina antes de sumar −1.
    let valores = numeros(datos);
    exigir(valores.includes(-1), 'Incluye −1 para finalizar.');
    let total = 0;
    for (let n of valores) {
        if (n === -1) {
            break;
        }
        exigir(n >= 0, 'Los egresos deben ser no negativos, excepto −1.');
        total += n;
    }
    return salida({
        'Caja inicial': 3.71,
        'Total de egresos': total,
        'Saldo restante': 3.71 - total
    });
}

agregar(
    29,
    'Control de caja',
    'Bucles',
    'Una caja inicia con $3.71. Acumular egresos hasta ingresar −1 y calcular el saldo restante.',
    [lista('Egresos y −1 final', '1, 0.5, 0.25, -1', 'El −1 es un centinela, no un egreso.')],
    'Se utiliza el saldo 3.71 del enunciado (el código original usa 371). El ciclo termina antes de sumar −1.',
    ejercicio29
);

// Ejercicio 30: Promedio de dos notas
function ejercicio30([a, b]) {
    // Se verifica la escala 0–20 y se compara el promedio con el mínimo de 10.5.
    exigir(a <= 20 && b <= 20, 'Las notas deben estar entre 0 y 20.');
    let promedio = (a + b) / 2;
    return salida({
        Promedio: promedio,
        Estado: promedio >= 10.5 ? 'Aprobado' : 'Desaprobado'
    });
}

agregar(
    30,
    'Promedio de dos notas',
    'Condicionales',
    'Calcular el promedio de dos notas y mostrar aprobado o desaprobado.',
    [numero('Primera nota', 14, 0), numero('Segunda nota', 12, 0)],
    'Se verifica la escala 0–20 y se compara el promedio con el mínimo de 10.5.',
    ejercicio30
);

// Ejercicio 31: Clasificación de deportes
function ejercicio31([datos]) {
    // Se normalizan los nombres y se incrementa un contador para cada deporte. El enunciado solicita 400, no 10.
    let deportes = datos.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().split(/[\s,;]+/);
    exigir(deportes.length === 400, 'Se requieren exactamente 400 personas.');
    let conteo = { ajedrez: 0, futbol: 0, voley: 0, basquet: 0 };
    for (let d of deportes) {
        exigir(Object.hasOwn(conteo, d), 'Deporte no válido: ' + d);
        conteo[d]++;
    }
    return salida(conteo);
}

agregar(
    31,
    'Clasificación de deportes',
    'Bucles',
    'Clasificar 400 personas según el deporte que practican: ajedrez, fútbol, vóley o básquet.',
    [lista('400 deportes', Array.from({ length: 400 }, (_, i) => ['ajedrez', 'futbol', 'voley', 'basquet'][i % 4]).join(', '), 'Usa los cuatro nombres separados por comas, espacios o líneas.')],
    'Se normalizan los nombres y se incrementa un contador para cada deporte. El enunciado solicita 400, no 10.',
    ejercicio31
);

// Ejercicio 32: Acceso a la fiesta
function ejercicio32([c1, c2, c3, c4, c5]) {
    // Se comparan las cinco claves con &&: todas deben ser verdaderas. Se normalizan espacios exteriores y mayúsculas. Es un ejercicio educativo, no autenticación real.
    let claves = [c1, c2, c3, c4, c5].map(x => x.trim().toUpperCase());
    if (claves[0] === 'TIENES' && claves[1] === 'QUE SER' && claves[2] === 'INVITADO' && claves[3] === 'PARA' && claves[4] === 'INGRESAR') {
        return 'BIENVENIDO A LA FIESTA';
    }
    return 'TE EQUIVOCASTE DE FIESTA';
}

agregar(
    32,
    'Acceso a la fiesta',
    'Condicionales',
    'Comprobar cinco claves. Si alguna es incorrecta, mostrar TE EQUIVOCASTE DE FIESTA; si todas coinciden, BIENVENIDO A LA FIESTA.',
    [texto('Clave 1', 'TIENES'), texto('Clave 2', 'QUE SER'), texto('Clave 3', 'INVITADO'), texto('Clave 4', 'PARA'), texto('Clave 5', 'INGRESAR')],
    'Se comparan las cinco claves con &&: todas deben ser verdaderas. Se normalizan espacios exteriores y mayúsculas. Es un ejercicio educativo, no autenticación real.',
    ejercicio32
);

if (typeof module !== 'undefined') {
    module.exports = { ejercicios, numeros, salario };
}
