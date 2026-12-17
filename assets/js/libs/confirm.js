import { iconMarkup } from './icons';

/**
 * Asks before something is deleted, in a dialog of the page, see css/modules/_dialog.scss.
 *
 * <form method="post" data-confirm="It stays in Forge." data-confirm-title="Unpin it?" data-confirm-button="Unpin">
 * <a href="/board/delete" data-confirm="It is gone for good." data-confirm-post="/board/delete" data-confirm-token="...">
 *
 * A form is sent only after the button of the dialog. A link with data-confirm-post sends a POST there with the
 * token as "_token"; without JavaScript it opens its page, which asks itself.
 */
let dialog = null;

function build() {
    dialog = Object.assign(document.createElement('dialog'), { className: 'confirm-dialog' });
    dialog.setAttribute('aria-labelledby', 'confirm-dialog-title');
    dialog.setAttribute('aria-describedby', 'confirm-dialog-text');
    dialog.innerHTML = `<form method="dialog" class="confirm-dialog-form">
        <span class="confirm-dialog-tile" aria-hidden="true">${iconMarkup('delete')}</span>
        <div><h2 class="confirm-dialog-title" id="confirm-dialog-title"></h2><p class="confirm-dialog-text" id="confirm-dialog-text"></p></div>
        <div class="confirm-dialog-buttons">
            <button type="submit" value="cancel" class="btn btn-default" autofocus>Cancel</button>
            <button type="submit" value="confirm" class="btn btn-danger"></button>
        </div>
    </form>`;
    document.body.append(dialog);
}

function ask(source, confirmed) {
    if (dialog === null) {
        build();
    }
    if (dialog.open) {
        return;
    }
    dialog.querySelector('.confirm-dialog-title').textContent = source.dataset.confirmTitle || 'Delete it?';
    dialog.querySelector('.confirm-dialog-text').textContent = source.dataset.confirm;
    dialog.querySelector('.btn-danger').textContent = source.dataset.confirmButton || 'Delete';
    dialog.returnValue = '';
    dialog.addEventListener('close', () => dialog.returnValue === 'confirm' && confirmed(), { once: true });
    dialog.showModal();
}

function post(link) {
    const form = Object.assign(document.createElement('form'), { method: 'post', action: link.dataset.confirmPost });
    form.append(Object.assign(document.createElement('input'), { type: 'hidden', name: '_token', value: link.dataset.confirmToken || '' }));
    document.body.append(form);
    form.submit();
}

const sending = new WeakSet();

// Capturing, so the question comes before any other handler of the form
document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!form.matches('form[data-confirm]') || sending.delete(form)) {
        return;
    }
    event.preventDefault();
    event.stopPropagation();
    const submitter = event.submitter;
    ask(form, () => {
        sending.add(form);
        form.requestSubmit(submitter);
        // Still there when the browser found a field invalid and sent nothing
        sending.delete(form);
    });
}, true);

document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[data-confirm][data-confirm-post]');
    if (link) {
        event.preventDefault();
        ask(link, () => post(link));
    }
});
