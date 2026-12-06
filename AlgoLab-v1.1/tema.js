// Controla la apariencia de toda la web y recuerda la elección del usuario.
const botonTema = document.getElementById('cambiar-tema');

function aplicarTema(tema) {
    const oscuro = tema === 'oscuro';
    document.documentElement.dataset.tema = tema;
    botonTema.textContent = oscuro ? '☀ Modo claro' : '☾ Modo oscuro';
    botonTema.setAttribute('aria-pressed', String(oscuro));
}

// Si no hay una preferencia guardada, se conserva el diseño claro aprobado.
aplicarTema(document.documentElement.dataset.tema === 'oscuro' ? 'oscuro' : 'claro');

botonTema.addEventListener('click', function () {
    const temaActual = document.documentElement.dataset.tema;
    const nuevoTema = temaActual === 'oscuro' ? 'claro' : 'oscuro';
    aplicarTema(nuevoTema);

    // La preferencia se mantiene al recargar la página, si el navegador lo permite.
    try {
        localStorage.setItem('algolab-tema', nuevoTema);
    } catch (error) {
        // El cambio visual sigue funcionando aunque no se pueda guardar.
    }
});
