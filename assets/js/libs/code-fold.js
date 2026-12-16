/*
 * Folds the .code-fold lines of a .code-block. Each .code-fold-toggle opens the
 * lines after it, the button [data-code-unfold] all of them and folds them again.
 */
document.querySelectorAll('.code-block:has(.code-fold)').forEach((block) => {
    const all = block.querySelector('[data-code-unfold]');
    const toggles = [...block.querySelectorAll('.code-fold-toggle')];

    function fold(folded) {
        block.classList.toggle('is-folded', folded);
        block.querySelectorAll('.code-fold-toggle, .code-fold').forEach((element) => element.classList.remove('is-open'));
        if (all) {
            const label = folded ? 'Show all lines' : 'Fold lines';
            all.setAttribute('aria-label', label);
            all.title = label;
        }
    }

    toggles.forEach((toggle) => {
        toggle.addEventListener('click', () => {
            const lines = toggle.nextElementSibling;
            toggle.classList.add('is-open');
            lines.classList.add('is-open');
            if (toggles.every((other) => other.classList.contains('is-open'))) {
                fold(false);
            }
            // The button is gone: the focus goes on to the lines it opened
            lines.tabIndex = -1;
            lines.focus({ preventScroll: true });
        });
    });
    if (all) {
        all.addEventListener('click', () => fold(!block.classList.contains('is-folded')));
        all.hidden = false;
    }
    fold(true);
});
