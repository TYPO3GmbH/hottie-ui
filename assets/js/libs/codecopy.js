/*
 * A button with "data-copy-code" copies the code of the <pre> beside it, or of
 * its .code-block, and says so for a moment with its label and the class
 * "is-copied", see the .code-copy of the code box. Screen readers hear it from
 * a status beside the button, which also works in a dialog.
 */
function say(button, text) {
    let status = button.nextElementSibling;
    if (!status?.matches('[data-copy-status]')) {
        status = Object.assign(document.createElement('span'), { className: 'visually-hidden' });
        status.dataset.copyStatus = '';
        status.setAttribute('role', 'status');
        button.after(status);
    }
    // A status is read when it changes, so it has to be there before its text
    status.textContent = '';
    window.setTimeout(() => { status.textContent = text; }, 100);
}

document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-copy-code]');
    if (!button) {
        return;
    }
    const box = button.closest('.code-block') ?? button.parentElement;
    const code = box.querySelector('pre code') ?? box.querySelector('pre');
    if (!code) {
        return;
    }
    // The icon is a span, too: the label is the one that is not
    const label = button.querySelector(':scope > span:not(.icon)');
    const text = label ? label.textContent : '';
    try {
        await navigator.clipboard.writeText(code.textContent);
        if (label) {
            label.textContent = 'Copied';
        }
        button.classList.add('is-copied');
        say(button, 'Copied');
    } catch {
        if (label) {
            label.textContent = 'Not copied';
        }
        say(button, 'Not copied');
    }
    window.setTimeout(() => {
        button.classList.remove('is-copied');
        if (label) {
            label.textContent = text;
        }
    }, 1500);
});
