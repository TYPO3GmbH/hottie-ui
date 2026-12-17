// A success message of the bundle's layout closes itself after 5 seconds. The time stops while the
// pointer or the focus is on it. Every other message stays until it is closed.
const DELAY = 5000;

document.querySelectorAll('.alert-pagegroup-container [role="alert"][data-severity="success"]').forEach((element) => {
    let timer;
    const stop = () => clearTimeout(timer);
    const start = () => {
        stop();
        if (!element.matches(':hover, :focus-within')) {
            timer = setTimeout(() => element.querySelector('[data-bs-dismiss="alert"]')?.click(), DELAY);
        }
    };
    element.addEventListener('mouseenter', stop);
    element.addEventListener('mouseleave', start);
    element.addEventListener('focusin', stop);
    // The focus leaves the message only after this event
    element.addEventListener('focusout', () => setTimeout(start));
    start();
});
