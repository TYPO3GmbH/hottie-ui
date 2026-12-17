/*
 * The button of an entry in a .nav-tree or a .file-tree opens and closes the
 * list below it: the CSS follows its aria-expanded.
 */
document.addEventListener('click', (event) => {
    const button = event.target.closest('.nav-tree-toggle, .file-tree-toggle');
    if (button) {
        button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
    }
});
