import { onPage } from './on-page';

/**
 * The search and the preview of an icon picker, see css/modules/_icon-picker.scss: only the options whose title has
 * all the words typed stay, the head shows the picked icon and its value. Keep the search hidden in the markup: it
 * shows once it works.
 */
onPage('.icon-picker', (picker) => {
    const search = picker.querySelector('.icon-picker-search');
    const empty = picker.querySelector('.icon-picker-empty');
    const preview = picker.querySelector('.icon-picker-preview-icon');
    if (search) {
        search.hidden = false;
        search.addEventListener('input', () => {
            const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
            let shown = 0;
            picker.querySelectorAll('.icon-picker-option').forEach((option) => {
                option.hidden = !words.every((word) => option.title.toLowerCase().includes(word));
                shown += option.hidden ? 0 : 1;
            });
            if (empty) {
                empty.hidden = shown > 0;
            }
        });
        // Enter is for the search, not for the form around it
        search.addEventListener('keydown', (event) => event.key === 'Enter' && event.preventDefault());
    }
    picker.addEventListener('change', (event) => {
        const option = event.target.closest('.icon-picker-option');
        if (!option || !preview) {
            return;
        }
        const icon = option.querySelector('.icon, svg, img');
        preview.replaceChildren(...(icon ? [icon.cloneNode(true)] : []));
        if (preview.nextElementSibling) {
            preview.nextElementSibling.textContent = event.target.value;
        }
    });
});
