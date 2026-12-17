import { onPage } from './on-page';

/**
 * A filter that either picks values or leaves them out, never both, see .chip-filter in css/modules/_chip.scss.
 *
 * <div class="chip-filter" data-chip-mode="only" data-chip-mode-subject="The board" data-chip-mode-noun="tracker"
 *      data-chip-mode-hide="hide it, like epics">
 *     <div class="chip-filter-head">
 *         <span class="chip-filter-label">Trackers</span>
 *         <span class="toggle-group" role="group" hidden>
 *             <button type="button" class="toggle-item" data-chip-mode-set="only">Show only</button>
 *             <button type="button" class="toggle-item" data-chip-mode-set="except">Hide</button>
 *         </span>
 *     </div>
 *     <div class="chip-choices" data-chip-mode-group="only">...</div>
 *     <div class="chip-choices is-excluding" data-chip-mode-group="except">...</div>
 *     <p class="chip-filter-summary" aria-live="polite"></p>
 * </div>
 *
 * The switch moves the chips picked from one row to the other, by their values, so the form never sends both. The
 * summary says what they mean together. Without JavaScript both rows show.
 */
const other = (mode) => (mode === 'only' ? 'except' : 'only');

function listed(names) {
    return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

onPage('.chip-filter[data-chip-mode]', (filter) => {
    const group = (mode) => filter.querySelector(`[data-chip-mode-group="${mode}"]`);
    const boxes = (mode) => [...group(mode).querySelectorAll('input[type="checkbox"]')];
    const buttons = filter.querySelectorAll('[data-chip-mode-set]');
    const summary = filter.querySelector('.chip-filter-summary');
    if (!group('only') || !group('except') || buttons.length === 0) {
        return;
    }
    const current = () => (filter.dataset.chipMode === 'except' ? 'except' : 'only');

    function describe() {
        if (!summary) {
            return;
        }
        const mode = current();
        const { chipModeSubject: subject = 'The list', chipModeNoun: noun = 'value', chipModeHide: hide = 'hide it' } = filter.dataset;
        const picked = boxes(mode).filter((box) => box.checked).map((box) => box.value);
        if (picked.length === 0) {
            summary.textContent = `${subject} shows every ${noun}. Click one to ${mode === 'only' ? 'show only it' : hide}.`;
        } else {
            summary.textContent = `${subject} shows ${mode === 'only' ? 'only' : `every ${noun} except`} ${listed(picked)}.`;
        }
    }

    function show(mode) {
        filter.dataset.chipMode = mode;
        group(mode).hidden = false;
        group(other(mode)).hidden = true;
        buttons.forEach((button) => {
            const active = button.dataset.chipModeSet === mode;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        describe();
    }

    const clear = (mode) => boxes(mode).forEach((box) => { box.checked = false; });

    function move(mode) {
        const picked = boxes(other(mode)).filter((box) => box.checked).map((box) => box.value);
        if (picked.length > 0) {
            boxes(mode).forEach((box) => { box.checked = picked.includes(box.value); });
        }
        clear(other(mode));
        show(mode);
        boxes(mode)[0]?.dispatchEvent(new Event('change', { bubbles: true }));
    }

    buttons[0].parentElement.hidden = false;
    filter.classList.add('has-switch');
    filter.addEventListener('change', describe);
    buttons.forEach((button) => button.addEventListener('click', () => {
        if (button.dataset.chipModeSet !== current()) {
            move(button.dataset.chipModeSet);
        }
    }));
    clear(other(current()));
    show(current());
});
