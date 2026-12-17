import { onPage } from '../libs/on-page';

/**
 * Parts of a form that follow a choice in it.
 *
 * <fieldset data-show-when="payment[type]=bank paypal">   shows for one of these values
 * <div data-show-when="search[type]!=user">                shows for any other value
 * <div data-show-when="search[subscriptions]">             shows while the checkbox is checked
 * <input type="file" data-required-when="booking[type]=-1"> is required for this value
 *
 * The name is the one of the field, in the same form. The fields of a hidden part are disabled, so they are neither
 * required nor sent. Without JavaScript every part shows.
 */
const SELECTOR = '[data-show-when], [data-required-when]';

function holds(rule, form) {
    const [, name, operator, values] = rule.match(/^(.+?)(?:(!?=)(.*))?$/);
    const fields = [...form.elements].filter((field) => field.name === name);
    const value = fields.filter((field) => !['checkbox', 'radio'].includes(field.type) || field.checked).map((field) => field.value)[0];
    if (operator === undefined) {
        return value !== undefined && value !== '';
    }
    return values.split(' ').includes(value) === (operator === '=');
}

// What was disabled before stays so when its part shows again
const disabledHere = new WeakSet();

function enable(part, shown) {
    const fields = part.matches('fieldset') ? [part] : part.querySelectorAll('input, select, textarea, button');
    fields.forEach((field) => {
        if (!shown && !field.disabled) {
            field.disabled = true;
            disabledHere.add(field);
        } else if (shown && disabledHere.delete(field)) {
            field.disabled = false;
        }
    });
}

function update(form) {
    const parts = [...form.querySelectorAll(SELECTOR)];
    parts.forEach((part) => {
        if (part.dataset.showWhen !== undefined) {
            const shown = holds(part.dataset.showWhen, form);
            part.hidden = !shown;
            enable(part, shown);
        }
        if (part.dataset.requiredWhen !== undefined) {
            part.required = holds(part.dataset.requiredWhen, form);
        }
    });
}

const forms = new WeakSet();
onPage(SELECTOR, (part) => {
    const form = part.closest('form');
    if (!form) {
        return;
    }
    update(form);
    if (!forms.has(form)) {
        forms.add(form);
        form.addEventListener('change', () => update(form));
        // The fields have their old values again only after this event
        form.addEventListener('reset', () => window.setTimeout(() => update(form)));
    }
});
