import { onPage } from './on-page';

// The messages above a page, as the layout of the bundle renders them, and those a script adds:
//
//   <div class="alert-pagegroup"><div role="alert" data-severity="danger">It was not saved.</div></div>
//
// Such a plain message becomes an alert here: with its icon and the button that closes it. A success message closes
// itself after 5 seconds. The time stops while the pointer or the focus is on it. Every other message stays until it
// is closed.
const DELAY = 5000;
const ICONS = { success: 'check', info: 'info', warning: 'warning', danger: 'exclamation' };

function complete(message) {
    const severity = message.dataset.severity in ICONS ? message.dataset.severity : 'info';
    const inner = Object.assign(document.createElement('div'), { className: 'alert-inner' });
    inner.innerHTML = `<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        <div class="alert-icon"><i class="fas fa-${ICONS[severity]}"></i></div>
        <div class="alert-message"></div>`;
    inner.querySelector('.alert-message').append(...message.childNodes);
    message.className = `alert alert-${severity} alert-dismissible fade show`;
    message.append(inner);
    message.scrollIntoView({ block: 'nearest' });
}

function closeItself(message) {
    let timer;
    const stop = () => clearTimeout(timer);
    const start = () => {
        stop();
        if (!message.matches(':hover, :focus-within')) {
            timer = setTimeout(() => message.querySelector('[data-bs-dismiss="alert"]')?.click(), DELAY);
        }
    };
    message.addEventListener('mouseenter', stop);
    message.addEventListener('mouseleave', start);
    message.addEventListener('focusin', stop);
    // The focus leaves the message only after this event
    message.addEventListener('focusout', () => setTimeout(start));
    start();
}

onPage('.alert-pagegroup-container [role="alert"]', (message) => {
    if (!message.classList.contains('alert')) {
        complete(message);
    }
    if (message.dataset.severity === 'success') {
        closeItself(message);
    }
});
