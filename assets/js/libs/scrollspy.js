import ScrollSpy from 'bootstrap/js/dist/scrollspy';

// Bootstrap starts scrollspy on window load, which is over when app.js loads this module.
document.querySelectorAll('[data-bs-spy="scroll"]').forEach((element) => ScrollSpy.getOrCreateInstance(element));
