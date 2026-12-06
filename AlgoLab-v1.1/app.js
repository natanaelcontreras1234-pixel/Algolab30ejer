// El visor utiliza la función real: no guarda una segunda copia del algoritmo.
function mostrarCodigo(id, codigo) {
    const elemento = document.getElementById(id);
    elemento.textContent = codigo;
    elemento.className = 'language-javascript';
    document.getElementById('lineas-' + id).textContent = codigo
        .split('\n').map((linea, indice) => indice + 1).join('\n');
    if (window.Prism) {
        Prism.highlightElement(elemento);
    }
}

function activarCopia(idBoton, idCodigo) {
    const boton = document.getElementById(idBoton);
    boton.addEventListener('click', async function () {
        const codigo = document.getElementById(idCodigo).textContent;
        const estado = document.getElementById('estado-copia');
        try {
            if (!navigator.clipboard) throw new Error('Portapapeles no disponible');
            await navigator.clipboard.writeText(codigo);
            estado.textContent = 'Código copiado.';
        } catch (error) {
            // Alternativa para abrir index.html directamente sin servidor.
            const area = document.createElement('textarea');
            area.value = codigo;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            let copiado = false;
            try { copiado = document.execCommand('copy'); } catch (error) { /* No autorizado. */ }
            area.remove();
            boton.focus();
            estado.textContent = copiado ? 'Código copiado.' : 'Selecciona el código y cópialo con Ctrl+C.';
        }
    });
}

/* Control de navegación, formularios y resultados. No realiza los cálculos: los delega a algoritmos.js. */
const contenido = document.getElementById('contenido');
const categorias = ['Todos', 'Condicionales', 'Bucles', 'Matemáticas'];
const idTexto = id => String(id).padStart(2, '0');
const escapar = valor => String(valor).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function tarjeta(e) {
    return `<a class="tarjeta" href="#ejercicio/${e.id}">
        <small>${idTexto(e.id)} / ${e.categoria}</small>
        <h3>${escapar(e.titulo)}</h3>
        <p>${escapar(e.enunciado)}</p>
        <div class="enlace">Abrir ejercicio <span>↗</span>
        </div>
        </a>`;
}
function inicio() {
    contenido.innerHTML = `<section class="hero">
        <div>
        <div class="mini">Laboratorio de programación</div>
        <h1>La lógica se aprende practicando<span class="punto">.</span>
        </h1>
        <p>Explora, experimenta y transforma tus conocimientos en soluciones. Un ejercicio a la vez.</p>
        <a href="#ejercicios" class="btn acento">Explorar ejercicios ↗</a>
        </div>
        <svg viewBox="0 0 300 270" role="img" aria-label="Ilustración de un editor de código">
        <circle cx="150" cy="135" r="112" fill="none" stroke="#0F4C3A" opacity=".12"/>
        <circle cx="150" cy="135" r="91" fill="none" stroke="#0F4C3A" opacity=".22" stroke-dasharray="3 5"/>
        <rect x="69" y="60" width="174" height="151" rx="12" fill="#D9CFBB" transform="rotate(9 150 135)"/>
        <rect x="46" y="50" width="188" height="150" rx="12" fill="#0F4C3A" transform="rotate(-5 140 125)"/>
        <rect x="58" y="39" width="188" height="150" rx="11" fill="#FFFDF9" stroke="#0F4C3A" stroke-width="1.5"/>
        <path d="M58 64H246" stroke="#D8CCBC"/>
        <circle cx="73" cy="52" r="3.3" fill="#EE4129"/>
        <circle cx="86" cy="52" r="3.3" fill="#D8CCBC"/>
        <circle cx="99" cy="52" r="3.3" fill="#0F4C3A"/>
        <g font-family="monospace" font-size="12" fill="#0F4C3A">
        <text x="75" y="90">01  pensar();</text>
        <text x="75" y="114">02  programar();</text>
        <text x="75" y="138">03  aprender();</text>
        <text x="75" y="164" fill="#B53220">    → solución</text>
        </g>
        <rect x="198" y="163" width="70" height="70" rx="14" fill="#0F4C3A"/>
        <path d="M219 198l10 10 20-23" fill="none" stroke="#F3EBDD" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M29 172h16m-8-8v16M253 20h18m-9-9v18" stroke="#0F4C3A" stroke-width="2"/>
        <circle cx="74" cy="230" r="5" fill="#EE4129"/>
        </svg>
        </section>
        <section class="metricas" aria-label="Características">
        <div>
        <strong>${ejercicios.length}</strong>
        <span>Ejercicios prácticos</span>
        </div>
        <div>
        <strong>JS</strong>
        <span>JavaScript puro</span>
        </div>
        <div>
        <strong>100%</strong>
        <span>Interactivo</span>
        </div>
        </section>
        <section class="seccion">
        <div class="mini">Tu espacio de aprendizaje</div>
        <h2>Empieza por lo esencial.</h2>
        <div class="rejilla">${ejercicios.slice(0, 3).map(tarjeta).join('')}</div>
        <p style="margin-top:24px">
        <a class="btn sec" href="#ejercicios">Ver los 30 ejercicios →</a>
        </p>
        </section>`;
}
function catalogo() {
    contenido.innerHTML = `<section class="encabezado">
        <div class="mini">Elige tu próximo reto</div>
        <h1>Laboratorio de ejercicios<span class="punto">.</span>
        </h1>
        <p>Busca por número o nombre. Selecciona un ejercicio para ejecutar su algoritmo.</p>
        </section>
        <label for="buscar">Buscar ejercicio</label>
        <input id="buscar" type="search" placeholder="Ejemplo: 13, factorial, salario...">
        <div class="filtros" aria-label="Categorías">${categorias.map((c, i) => `<button class="filtro${i === 0 ? ' activo' : ''}" aria-pressed="${i === 0}" data-categoria="${c}">${c}</button>`).join('')}</div>
        <p id="cantidad" aria-live="polite">
        </p>
        <div id="catalogo" class="rejilla">
        </div>`;
    let categoria = 'Todos';
    const buscar = document.getElementById('buscar');
    const normalizar = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    function actualizar() {
        let q = normalizar(buscar.value.trim());
        let items = ejercicios.filter(e => (categoria === 'Todos' || e.categoria === categoria) && normalizar(`${idTexto(e.id)} ${e.id} ${e.titulo} ${e.enunciado}`).includes(q));
        document.getElementById('cantidad').textContent = `${items.length} de ${ejercicios.length} ejercicios`;
        document.getElementById('catalogo').innerHTML = items.length ? items.map(tarjeta).join('') : '<p class="vacio">No se encontraron ejercicios.</p>';
    }
    buscar.addEventListener('input', actualizar);
    document.querySelectorAll('.filtro').forEach(b => b.addEventListener('click', () => {
        categoria = b.dataset.categoria;
        document.querySelectorAll('.filtro').forEach(x => {
            x.classList.toggle('activo', x === b);
            x.setAttribute('aria-pressed', x === b);
        });
        actualizar();
    }));
    actualizar();
}
function campo(c, i) {
    let id = 'campo-' + i;
    return `<div class="campo">
        <label for="${id}">${escapar(c.etiqueta)}</label>${c.tipo === 'textarea' ? `<textarea id="${id}" required placeholder="${escapar(c.ayuda || '')}" spellcheck="false">
        </textarea>` : `<input id="${id}" type="${c.tipo}" ${c.tipo === 'number' ? `step="${c.entero ? '1' : 'any'}" ${c.min !== null ? 'min="' + c.min + '"' : ''}` : ''} required>`}${c.ayuda ? `<span class="ayuda">${escapar(c.ayuda)}</span>` : ''}</div>`;
}
function leerCampos(e) {
    return e.campos.map((c, i) => {
        let v = document.getElementById('campo-' + i).value;
        exigir(v.trim() !== '', 'Completa ' + c.etiqueta + '.');
        if (c.tipo !== 'number') {
            return v;
        }
        let n = Number(v);
        exigir(Number.isFinite(n), 'Ingresa un número válido.');
        exigir(c.min === null || n >= c.min, 'El mínimo de ' + c.etiqueta + ' es ' + c.min + '.');
        exigir(!c.entero || Number.isSafeInteger(n), 'Ingresa un entero válido.');
        return n;
    });
}
function detalle(e) {
    contenido.innerHTML = `<section class="encabezado">
        <a class="migas" href="#ejercicios">← Todos los ejercicios</a>
        <div class="mini">Ejercicio ${idTexto(e.id)} · ${e.categoria}</div>
        <h1>${escapar(e.titulo)}<span class="punto">.</span>
        </h1>
        <p>${escapar(e.enunciado)}</p>
        </section>
        <div class="filtros" aria-label="Vista del ejercicio">${['Ejecutar', 'Explicación', 'Código fuente'].map((t, i) => `<button class="tab${i === 0 ? ' activo' : ''}" aria-pressed="${i === 0}" data-tab="${i}">${t}</button>`).join('')}</div>
        <section id="vista-0" class="detalle">
        <form id="formulario" class="panel" novalidate>
        <h2>Datos de entrada</h2>${e.campos.length ? e.campos.map(campo).join('') : '<p>Este ejercicio no necesita datos. Pulsa Ejecutar para calcular la serie.</p>'}<div class="acciones">
        <button type="submit" class="btn acento">▶ Ejecutar</button>
        <button type="button" class="btn sec" id="limpiar">Limpiar</button>${e.campos.length ? '<button type="button" class="btn sec" id="ejemplo">Cargar ejemplo</button>' : ''}</div>
        <p id="error" class="error" role="alert">
        </p>
        </form>
        <aside class="resultado" aria-live="polite">
        <h2>Resultado</h2>
        <pre id="salida">Completa los datos y ejecuta el ejercicio.</pre>
        </aside>
        </section>
        <section id="vista-1" class="panel oculto">
        <h2>¿Cómo funciona?</h2>
        <p>${escapar(e.explicacion)}</p>
        <h3>Entrada → proceso → salida</h3>
        <p>
        <strong>Entrada:</strong> ${escapar(e.campos.map(c => c.etiqueta).join(', ') || 'Ninguna; el rango está definido.')}</p>
        <p>
        <strong>Proceso:</strong> ${escapar(e.explicacion)}</p>
        <p>
        <strong>Salida:</strong> resultado del cálculo o clasificación.</p>
        </section>
        <section id="vista-2" class="panel oculto">
        <h2>Algoritmo en JavaScript</h2>
        <p>Esta es la función real que se ejecuta al enviar el formulario. Recibe los datos ya validados.</p>
        <div class="cabecera-codigo">
        <span>JavaScript · función ejecutable</span>
        <button type="button" class="btn sec copiar" id="copiar-codigo">Copiar código</button>
        </div>
        <div class="visor-codigo">
        <pre class="numeros-linea" id="lineas-codigo" aria-hidden="true">
        </pre>
        <pre class="codigo">
        <code id="codigo">
        </code>
        </pre>
        </div>
        <h3 style="margin-top:24px">Funciones auxiliares</h3>
        <p>Se reutilizan las siguientes funciones para validar, leer listas y presentar resultados. Consulta algoritmos.js para estudiar el código completo.</p>
        <div class="cabecera-codigo">
        <span>Funciones reutilizables</span>
        <button type="button" class="btn sec copiar" id="copiar-auxiliares">Copiar funciones</button>
        </div>
        <div class="visor-codigo">
        <pre class="numeros-linea" id="lineas-auxiliares" aria-hidden="true">
        </pre>
        <pre class="codigo">
        <code id="auxiliares">
        </code>
        </pre>
        </div>
        <p id="estado-copia" class="ayuda" role="status">
        </p>
        </section>
        <div class="acciones" style="margin-top:28px">${ejercicios.indexOf(e) > 0 ? `<a class="btn sec" href="#ejercicio/${ejercicios[ejercicios.indexOf(e) - 1].id}">← Anterior</a>` : ''}${ejercicios.indexOf(e) < ejercicios.length - 1 ? `<a class="btn sec" href="#ejercicio/${ejercicios[ejercicios.indexOf(e) + 1].id}">Siguiente →</a>` : ''}</div>`;

    const form = document.getElementById('formulario'), error = document.getElementById('error'), resultado = document.getElementById('salida');
    mostrarCodigo('codigo', e.calcular.toString());
    let auxiliares = [exigir, numeros, pares, formato, salida, salario, operaciones].filter(f => e.calcular.toString().includes(f.name + '('));
    if (auxiliares.some(f => f === salida || f === operaciones) && !auxiliares.includes(formato)) {
        auxiliares.push(formato);
    }
    if (auxiliares.includes(pares) && !auxiliares.includes(numeros)) {
        auxiliares.push(numeros);
    }
    mostrarCodigo('auxiliares', auxiliares.length ? auxiliares.map(f => f.toString()).join('\n\n') : '// No utiliza funciones auxiliares.');
    activarCopia('copiar-codigo', 'codigo');
    activarCopia('copiar-auxiliares', 'auxiliares');

    form.addEventListener('submit', evento => {
        evento.preventDefault();
        error.textContent = '';
        try {
            resultado.textContent = e.calcular(leerCampos(e));
        } catch (err) {
            error.textContent = err.message;
            resultado.textContent = 'Corrige los datos y vuelve a intentarlo.';
        }
    });
    document.getElementById('limpiar').addEventListener('click', () => {
        form.reset();
        error.textContent = '';
        resultado.textContent = 'Completa los datos y ejecuta el ejercicio.';
    });
    document.getElementById('ejemplo')?.addEventListener('click', () => {
        e.campos.forEach((c, i) => document.getElementById('campo-' + i).value = c.ejemplo);
        error.textContent = '';
        resultado.textContent = 'Ejemplo cargado. Pulsa Ejecutar.';
    });
    document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(x => {
            x.classList.toggle('activo', x === b);
            x.setAttribute('aria-pressed', x === b);
            document.getElementById('vista-' + x.dataset.tab).classList.toggle('oculto', x !== b);
        });
    }));
}
function acerca() {
    contenido.innerHTML = `<section class="encabezado">
        <div class="mini">Sobre el proyecto</div>
        <h1>Aprender haciendo<span class="punto">.</span>
        </h1>
        <p>AlgoLab es un laboratorio académico de 30 ejercicios de programación convertidos de C# a JavaScript.</p>
        </section>
        <section class="panel">
        <h2>Objetivo</h2>
        <p>Practicar operadores, estructuras condicionales, ciclos, validación y funciones a través de ejercicios interactivos.</p>
        <h3>Tecnologías</h3>
        <p>HTML para la estructura, CSS para el diseño y JavaScript para el comportamiento. No necesita servidor ni base de datos.</p>
        <h3>Material de referencia</h3>
        <p>Ejercicios de C# de Braulio Ricardo Alvarez Gonzaga. Se conserva la numeración original: 01–15 y 18–32. Se aplicaron correcciones y decisiones documentadas en README.md.</p>
        <h3>Autor</h3>
        <p>Natanael Contreras · Proyecto académico de programación.</p>
        <a class="btn acento" href="#ejercicios">Practicar ejercicios ↗</a>
        </section>`;
}
function navegar() {
    let ruta = location.hash.slice(1) || 'inicio';
    if (ruta === 'inicio') {
        inicio();
    } else if (ruta === 'ejercicios') {
        catalogo();
    } else if (ruta === 'acerca') {
        acerca();
    } else if (/^ejercicio\/\d+$/.test(ruta)) {
        let e = ejercicios.find(x => x.id === Number(ruta.split('/')[1]));
        if (e) {
            detalle(e);
        } else {
            catalogo();
        }
    } else {
        catalogo();
    }
    document.querySelectorAll('nav a').forEach(a => {
        let activo = a.hash === ('#' + ruta) || a.hash === '#ejercicios' && ruta.startsWith('ejercicio/');
        if (activo) {
            a.setAttribute('aria-current', 'page');
        } else {
            a.removeAttribute('aria-current');
        }
    });
    window.scrollTo(0, 0);
    contenido.focus({ preventScroll: true });
} window.addEventListener('hashchange', navegar); navegar();
