/**
 * Copies a value and says so in a toast, see css/modules/_toast.scss.
 *
 * <button type="button" data-copy="composer require t3g/hottie-ui">Copy</button>
 * <button type="button" data-copy data-copy-target="#token">Copy</button>   the value or the text of a target
 * <a href="/offer/12" data-copy>Copy the link</a>                           the full address of the link
 *
 * For the code of a code box, use data-copy-code, see codecopy.js.
 */
function textOf(element) {
    if (element.dataset.copy) {
        return element.dataset.copy;
    }
    if (element.dataset.copyTarget) {
        const target = document.querySelector(element.dataset.copyTarget);
        return target?.value ?? target?.textContent ?? '';
    }
    return element.href || '';
}

function say(text, tone) {
    let stack = document.querySelector('.toast-stack[data-copy-notes]');
    if (!stack) {
        stack = Object.assign(document.createElement('div'), { className: 'toast-stack' });
        stack.dataset.copyNotes = '';
        stack.setAttribute('role', 'status');
        document.body.append(stack);
    }
    const note = Object.assign(document.createElement('div'), { className: `toast-note toast-note-${tone}` });
    note.append(Object.assign(document.createElement('span'), { textContent: text }));
    stack.append(note);
    window.setTimeout(() => note.remove(), 2000);
}

document.addEventListener('click', async (event) => {
    const element = event.target.closest?.('[data-copy]');
    if (!element) {
        return;
    }
    event.preventDefault();
    const text = textOf(element);
    if (text === '') {
        return;
    }
    try {
        await navigator.clipboard.writeText(text);
        say('Copied', 'success');
    } catch {
        say('Not copied', 'danger');
    }
});
