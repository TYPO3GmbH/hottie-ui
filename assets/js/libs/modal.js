import Modal from 'bootstrap/js/dist/modal';
import { onPage } from './on-page';

/**
 * The modal of Bootstrap. A script of an application opens and closes it with an attribute, without Bootstrap of
 * its own and also before this script is there:
 *
 *   modal.dataset.modal = 'open';
 *   modal.dataset.modal = 'closed';
 *
 * The attribute follows when the reader closes the modal. Bootstrap's events tell the steps.
 */
onPage('.modal', (element) => {
    let moving = false;
    const isOpen = () => element.classList.contains('show');
    const settle = () => {
        const wanted = element.dataset.modal;
        if (moving || wanted === undefined || (wanted === 'open') === isOpen()) {
            return;
        }
        Modal.getOrCreateInstance(element)[wanted === 'open' ? 'show' : 'hide']();
    };
    const follow = (state) => (event) => {
        if (event.target !== element) {
            return;
        }
        // Other listeners may still keep the modal as it is
        window.setTimeout(() => {
            if (!event.defaultPrevented && element.dataset.modal !== undefined) {
                element.dataset.modal = state;
            }
        });
    };
    const start = (event) => {
        if (event.target === element) {
            queueMicrotask(() => { moving = !event.defaultPrevented; });
        }
    };
    const stop = (event) => {
        if (event.target === element) {
            moving = false;
            settle();
        }
    };
    element.addEventListener('show.bs.modal', start);
    element.addEventListener('show.bs.modal', follow('open'));
    element.addEventListener('hide.bs.modal', start);
    element.addEventListener('hide.bs.modal', follow('closed'));
    element.addEventListener('shown.bs.modal', stop);
    element.addEventListener('hidden.bs.modal', stop);
    new MutationObserver(settle).observe(element, { attributes: true, attributeFilter: ['data-modal'] });
    settle();
});
