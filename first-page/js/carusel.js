let currentIndex = 1; // Индекс текущего активного изображения

function updateActiveImage() {
    const images = document.querySelectorAll('.main-content-actions-right-into-img');
    images.forEach((img, index) => {
        img.classList.remove('active');
        img.style.width = '66px';
        img.style.height = '84px';
        img.style.marginRight = '54px';
        if (index === currentIndex) {
            img.classList.add('active');
            img.style.width = '116px';
            img.style.height = '172px';
            img.style.marginRight = '48px';
        }
    });
}

function updateTextBelowCarousel(index) {
    const textBelowCarousel = document.querySelector('.text-below-carousel');
    switch(index) {
        case 0:
            textBelowCarousel.textContent = 'Газовая установка пожаротушения ZETA';
            break;
        case 1:
            textBelowCarousel.textContent = 'Автоматическая установка пожаротушения МГП';
            break;
        case 2:
            textBelowCarousel.textContent = 'Средство газового пожаротушения (СГП)';
            break;
        case 3:
            textBelowCarousel.textContent = 'Модуль газового пожаротушения подвесной (МГПП)';
            break;
        default:
            textBelowCarousel.textContent = 'Другой текст';
    }
}

function moveLeft() {
    const images = document.querySelectorAll('.main-content-actions-right-into-img');
    currentIndex = (currentIndex === 0) ? images.length - 1 : currentIndex - 1;
    updateActiveImage();
    updateTextBelowCarousel(currentIndex);
}

function moveRight() {
    const images = document.querySelectorAll('.main-content-actions-right-into-img');
    currentIndex = (currentIndex === images.length - 1) ? 0 : currentIndex + 1;
    updateActiveImage();
    updateTextBelowCarousel(currentIndex);
}

document.addEventListener('DOMContentLoaded', () => {
    updateActiveImage();
    updateTextBelowCarousel(currentIndex);
});
