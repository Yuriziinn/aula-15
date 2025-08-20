function moveSlide(containerId, n) {
    const container = document.getElementById(containerId);
    const items = container.querySelectorAll('.carousel-item');
    let currentIndex = -1;

    // Encontra o item ativo
    for (let i = 0; i < items.length; i++) {
        if (items [i].classList.contains('active')) {
            currentIndex = i;
            break;
        }
    }

    if (currentIndex !== -1) {
        // Remove a classe 'active' do item atual
        items [currentIndex].classList.remove('active');

        // Calcula o novo índice
        let newIndex = (currentIndex + n + items.length) % items.length;

        // Adiciona a classe 'active' ao novo item
        items [newIndex].classList.add('active');
    }
}

// Inicializa o primeiro slide de cada carrossel
document.addEventListener('DOMContentLoaded', function() {
    const carCarousel = document.getElementById('car-carousel');
    if (carCarousel && carCarousel.querySelectorAll('.carousel-item').length > 0) {
        carCarousel.querySelector('.carousel-item').classList.add('active');
    }

    const bikeCarousel = document.getElementById('bike-carousel');
    if (bikeCarousel && bikeCarousel.querySelectorAll('.carousel-item').length > 0) {
        bikeCarousel.querySelector('.carousel-item').classList.add('active');
    }
});