/**
 * A select that leads to another page: the values of its options are addresses, an empty one stays here.
 *
 * <select class="form-select" data-select-link aria-label="Version"><option value="/notes/13">13</option></select>
 */
document.addEventListener('change', (event) => {
    if (event.target.matches('select[data-select-link]') && event.target.value !== '') {
        window.location.assign(event.target.value);
    }
});
