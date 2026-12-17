import { removeButton } from './icons';
import { onPage } from './on-page';

/**
 * A field to pick several of many values, in place of a <select multiple data-chip-select>, see
 * css/modules/_chip-select.scss. The select stays in the form, hidden, keeps what is picked and fires "change".
 *
 * Arrow keys move through the suggestions, Enter picks one, Escape closes them, Backspace in the empty field removes
 * the last chip. Without JavaScript the select itself shows.
 */
const MAX_SUGGESTIONS = 50;
let count = 0;

onPage('select[multiple][data-chip-select]', (select) => {
    count += 1;
    const id = select.id || `chip-select-${count}`;
    const label = select.labels[0];
    const name = (label?.textContent || select.getAttribute('aria-label') || '').trim();
    const chips = Object.assign(document.createElement('ul'), { className: 'chip-select-chips' });
    const field = Object.assign(document.createElement('input'), {
        type: 'search',
        id: `${id}-search`,
        className: 'form-control form-control-sm chip-select-field',
        placeholder: 'Search and add …',
        autocomplete: 'off',
    });
    const menu = Object.assign(document.createElement('ul'), { id: `${id}-menu`, className: 'chip-select-menu', hidden: true });
    const box = Object.assign(document.createElement('div'), { className: 'chip-select' });
    field.setAttribute('role', 'combobox');
    field.setAttribute('aria-autocomplete', 'list');
    field.setAttribute('aria-expanded', 'false');
    field.setAttribute('aria-controls', menu.id);
    field.setAttribute('aria-label', `Add ${name.toLowerCase()}`.trim());
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', name || 'Suggestions');
    box.append(chips, field, menu);
    select.after(box);
    select.hidden = true;
    // The label leads to the field that stands in for the select
    label?.setAttribute('for', field.id);

    let suggestions = [];
    let active = -1;

    function renderChips() {
        chips.replaceChildren(...[...select.selectedOptions].map((option) => {
            const chip = Object.assign(document.createElement('li'), { className: 'chip-select-chip', textContent: option.text });
            const remove = removeButton('chip-select-remove', `Remove ${option.text}`);
            remove.addEventListener('click', () => {
                change(option, false);
                field.focus();
            });
            chip.append(remove);
            return chip;
        }));
    }

    function change(option, selected) {
        option.selected = selected;
        select.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function close() {
        menu.hidden = true;
        field.setAttribute('aria-expanded', 'false');
        field.removeAttribute('aria-activedescendant');
    }

    function setActive(index) {
        active = index;
        [...menu.children].forEach((item, position) => {
            item.classList.toggle('is-active', position === index);
            item.setAttribute('aria-selected', String(position === index));
        });
        const item = menu.children[index];
        if (item) {
            field.setAttribute('aria-activedescendant', item.id);
            item.scrollIntoView({ block: 'nearest' });
        }
    }

    function renderMenu() {
        const term = field.value.trim().toLowerCase();
        suggestions = [...select.options]
            .filter((option) => !option.selected && !option.disabled && option.text.trim() !== '' && option.text.toLowerCase().includes(term))
            .slice(0, MAX_SUGGESTIONS);
        menu.replaceChildren(...suggestions.map((option, index) => {
            const item = Object.assign(document.createElement('li'), { id: `${menu.id}-${index}`, className: 'chip-select-option', textContent: option.text });
            item.setAttribute('role', 'option');
            // The field keeps the focus, which keeps the menu open
            item.addEventListener('mousedown', (event) => event.preventDefault());
            item.addEventListener('click', () => pick(option));
            return item;
        }));
        if (document.activeElement !== field || suggestions.length === 0) {
            close();
            return;
        }
        menu.hidden = false;
        field.setAttribute('aria-expanded', 'true');
        setActive(0);
    }

    function pick(option) {
        field.value = '';
        change(option, true);
        renderMenu();
    }

    field.addEventListener('input', renderMenu);
    field.addEventListener('focus', renderMenu);
    field.addEventListener('blur', close);
    field.addEventListener('keydown', (event) => {
        if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && suggestions.length > 0) {
            event.preventDefault();
            if (menu.hidden) {
                renderMenu();
            } else {
                setActive((active + (event.key === 'ArrowDown' ? 1 : -1) + suggestions.length) % suggestions.length);
            }
        } else if (event.key === 'Enter') {
            // Picks a value, never sends the form
            event.preventDefault();
            if (!menu.hidden && suggestions[active]) {
                pick(suggestions[active]);
            }
        } else if (event.key === 'Escape' && !menu.hidden) {
            event.preventDefault();
            close();
        } else if (event.key === 'Backspace' && field.value === '' && select.selectedOptions.length > 0) {
            change(select.selectedOptions[select.selectedOptions.length - 1], false);
            renderMenu();
        }
    });
    // Another script sets or clears the values, or the form resets: the chips follow
    select.addEventListener('change', renderChips);
    select.form?.addEventListener('reset', () => setTimeout(renderChips));
    renderChips();
});
