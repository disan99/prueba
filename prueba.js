const grid = [13, 13]; // Definimos la rejilla
const container = document.querySelector('#background-grid');

// 1. Generar los puntos en el HTML
for (let i = 0; i < grid[0] * grid[1]; i++) {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    container.appendChild(dot);
}

// 2. Animación de la Ola Expansiva
anime({
    targets: '.dot',
    scale: [
        {value: 1, easing: 'easeOutSine', duration: 500}, // Se encogen un poco
        {value: 0.2, easing: 'easeInOutQuad', duration: 200}, // Se agrandan (la ola)
        {value: 1, easing: 'easeInOutQuad', duration: 500}  // Vuelven a su tamaño
    ],
    delay: anime.stagger(50, {
        grid: grid,
        from: 'center' // <--- Aquí es donde nace la ola
    }),
    loop: true // Para que sea infinito
});
