const sections = ['about', 'products', 'solutions', 'customers'];
function showSection(section) {
    // Ocultar todas las secciones y desactivar botones
    sections.forEach(s => {
        document.getElementById(s).classList.remove('active');
        document.getElementById(`btn-${s}`).classList.remove('active');
    });
    // Mostrar la sección seleccionada y activar botón
    document.getElementById(section).classList.add('active');
    document.getElementById(`btn-${section}`).classList.add('active');
}