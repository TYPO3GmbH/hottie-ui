import Carousel from 'bootstrap/js/dist/carousel';

// Bootstrap starts a carousel that rides on window load, which is over when app.js loads this module.
document.querySelectorAll('[data-bs-ride="carousel"]').forEach((element) => Carousel.getOrCreateInstance(element));
