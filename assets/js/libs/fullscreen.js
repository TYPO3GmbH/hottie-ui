import { onPage } from './on-page';

/**
 * A button that shows a part of the page in full screen, like the columns of a board on a shared screen.
 *
 * <button type="button" data-fullscreen="#board" title="Full screen" hidden>
 *     ... <span class="visually-hidden">Full screen</span>
 * </button>
 *
 * A second click or Escape ends it. The title and the text of the button follow the state. Keep it hidden in the
 * markup: it shows where the browser can.
 */
const SELECTOR = 'button[data-fullscreen]';

function showState(button) {
    const active = document.fullscreenElement !== null && document.fullscreenElement === document.querySelector(button.dataset.fullscreen);
    const text = active ? 'Exit full screen' : 'Full screen';
    button.setAttribute('aria-pressed', String(active));
    button.title = text;
    const label = button.querySelector('.visually-hidden');
    if (label) {
        label.textContent = text;
    }
}

if (document.fullscreenEnabled) {
    onPage(SELECTOR, (button) => {
        showState(button);
        button.hidden = false;
    });
    document.addEventListener('click', (event) => {
        const button = event.target.closest?.(SELECTOR);
        const target = button && document.querySelector(button.dataset.fullscreen);
        if (!target) {
            return;
        }
        const change = document.fullscreenElement === target ? document.exitFullscreen() : target.requestFullscreen();
        change.catch((error) => console.error(error));
    });
    document.addEventListener('fullscreenchange', () => document.querySelectorAll(SELECTOR).forEach(showState));
}
