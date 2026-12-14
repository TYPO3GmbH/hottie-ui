// li.dropdown-hover opens its menu under the mouse while the toggler is hidden. On touch the first
// tap on its link opens the menu, the second follows the link.
const ITEM = 'li.dropdown-hover';
const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

const expanded = () => {
    const toggler = document.querySelector('.navbar-toggler');
    return toggler !== null && toggler.getClientRects().length === 0;
};

function setOpen(item, open) {
    item.classList.toggle('show', open);
    item.querySelector(':scope > .dropdown-toggle')?.setAttribute('aria-expanded', String(open));
    item.querySelector(':scope > .dropdown-menu')?.classList.toggle('show', open);
}

function open(item) {
    if (!expanded()) {
        return;
    }
    item.parentElement.parentElement.querySelectorAll('li').forEach((other) => other.classList.remove('show'));
    setOpen(item, true);
}

function close(item) {
    if (expanded()) {
        setOpen(item, false);
    }
}

// pointerenter and pointerleave do not bubble: caught in the capture phase on document.
document.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' && event.target.matches?.(ITEM)) {
        open(event.target);
    }
}, true);
document.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && event.target.matches?.(ITEM)) {
        close(event.target);
    }
}, true);
if (isSafari) {
    document.addEventListener('mouseenter', (event) => event.target.matches?.(ITEM) && open(event.target), true);
    document.addEventListener('mouseleave', (event) => event.target.matches?.(ITEM) && close(event.target), true);
}

document.addEventListener('click', (event) => {
    const link = event.target.closest?.('.nav-link');
    const item = link?.parentElement;
    if (!item || !item.matches(ITEM) || item.classList.contains('show')) {
        return;
    }
    item.parentElement.querySelectorAll('.dropdown-hover').forEach((other) => setOpen(other, false));
    setOpen(item, true);
    event.stopImmediatePropagation();
    event.preventDefault();
});
