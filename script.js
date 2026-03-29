/* =========================================
   EFECTO DE SCROLL EN LA BARRA DE NAVEGACIÓN
   ========================================= */
// Cuando el usuario hace scroll hacia abajo, le agregamos una sombra y fondo al menú
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    // Si bajamos más de 40 píxeles, se activa la clase 'scrolled'
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* =========================================
   MENÚ MÓVIL (TIPO HAMBURGUESA)
   ========================================= */
// Lógica para abrir y cerrar el menú en pantallas pequeñas
document.getElementById('hamburger').addEventListener('click', function() {
    const links = document.querySelector('.nav-links');
    const isOpen = links.style.display === 'flex';
    
    if (isOpen) {
        // Si está abierto, lo cerramos quitando los estilos en línea
        links.removeAttribute('style');
    } else {
        // Si está cerrado, le aplicamos estilos para mostrarlo como una lista desplegable
        Object.assign(links.style, {
            display: 'flex', 
            flexDirection: 'column', 
            position: 'absolute',
            top: '70px', 
            left: '0', 
            right: '0', 
            background: 'rgba(253,248,240,0.98)',
            padding: '20px 32px 28px', 
            gap: '20px',
            borderBottom: '2px solid rgba(200,92,48,0.15)', 
            zIndex: '199'
        });
    }
});