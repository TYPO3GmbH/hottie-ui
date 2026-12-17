/**
 * A title that is edited in place, see css/modules/_title-field.scss. The pen beside it opens the field, Enter or
 * leaving the field takes the new name, Escape keeps the old one.
 *
 * With a .title-field-input in the markup the field belongs to a form and is sent with it. An empty field stays
 * open: the form needs a name.
 *
 * With data-rename="<url>" on the .title-field-text the name is saved at once: a POST with "name" and "_token"
 * (data-rename-token) that answers {name, url} or {error}. With another url, the page goes on there. The text itself
 * opens the field as well. data-rename-label names the field for screen readers.
 */
function partsOf(target) {
    const root = target.closest?.('.title-field');
    return root && {
        root,
        text: root.querySelector('.title-field-text'),
        pen: root.querySelector('.title-field-edit'),
        input: root.querySelector('.title-field-input'),
    };
}

function toggle({ text, pen, input }, editing) {
    text.hidden = editing;
    if (pen) {
        pen.hidden = editing;
    }
    if (input) {
        input.hidden = !editing;
    }
}

function editInForm(parts) {
    const { text, pen, input } = parts;
    const before = input.value;
    const listeners = new AbortController();
    const close = (value) => {
        if (value === '') {
            return;
        }
        listeners.abort();
        input.value = value;
        text.textContent = value;
        toggle(parts, false);
    };
    toggle(parts, true);
    input.focus();
    input.select();
    input.addEventListener('blur', () => close(input.value.trim()), listeners);
    input.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== 'Escape') {
            return;
        }
        // Shows the name, does not send the form yet
        event.preventDefault();
        const value = event.key === 'Enter' ? input.value.trim() : before;
        close(value);
        if (value !== '') {
            pen?.focus();
        }
    }, listeners);
}

async function save(text, name) {
    const response = await fetch(text.dataset.rename, {
        method: 'POST',
        body: new URLSearchParams({ name, _token: text.dataset.renameToken || '' }),
        credentials: 'same-origin',
        headers: { Accept: 'application/json' },
    });
    const answer = await response.json();
    if (!response.ok || answer.name === undefined) {
        throw new Error(answer.error || 'The name was not saved.');
    }
    return answer;
}

function editAndSave(parts) {
    const { text } = parts;
    const old = text.textContent.trim();
    const input = Object.assign(document.createElement('input'), { type: 'text', className: 'title-field-input', value: old, maxLength: 200 });
    input.setAttribute('aria-label', text.dataset.renameLabel || 'Name');
    text.classList.remove('is-failed');
    text.after(input);
    toggle({ ...parts, input }, true);
    input.focus();
    input.select();

    let done = false;
    const close = (name) => {
        done = true;
        text.textContent = name;
        toggle(parts, false);
        input.remove();
    };
    const take = async () => {
        const name = input.value.trim();
        if (done) {
            return;
        }
        if (name === old || name === '') {
            close(old);
            return;
        }
        done = true;
        input.disabled = true;
        try {
            const answer = await save(text, name);
            // The address of the page follows its name: every link of the page fits again there
            if (answer.url !== undefined && answer.url !== window.location.pathname) {
                window.location.replace(answer.url + window.location.search);
                return;
            }
            close(answer.name);
            document.title = document.title.replace(old, () => answer.name);
            const crumb = document.querySelector('.breadcrumb [aria-current="page"]');
            if (crumb?.textContent.trim() === old) {
                crumb.textContent = answer.name;
            }
        } catch (error) {
            close(old);
            text.title = error instanceof SyntaxError ? 'The name was not saved.' : error.message;
            text.classList.add('is-failed');
        }
    };
    input.addEventListener('blur', take);
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            take();
        } else if (event.key === 'Escape') {
            close(old);
        }
    });
}

// On the document: a page may load the head with the title again
function open(event) {
    const target = event.target.closest?.('.title-field-edit, .title-field-text[data-rename]');
    const parts = target && partsOf(target);
    if (!parts?.text) {
        return;
    }
    if (parts.input) {
        editInForm(parts);
    } else if (parts.text.dataset.rename) {
        event.preventDefault();
        editAndSave(parts);
    }
}

document.addEventListener('click', open);
document.addEventListener('keydown', (event) => event.key === 'Enter' && event.target.matches?.('.title-field-text[data-rename]') && open(event));
