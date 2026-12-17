import { onPage } from './on-page';

/**
 * A search field that lists what it finds below it while the user types, see css/modules/_search-field.scss.
 *
 * <div class="search-field" data-search-suggest data-url="/categories"> ... </div>
 * <div class="search-field" data-search-suggest="person" data-url="/people" data-filter="author"> ... </div>
 *
 * Where the results come from:
 *   data-url    an endpoint that answers GET <url>?term=<typed> with a JSON list
 *   data-items  or a static list in the attribute, filtered in the browser
 * A result is {name, key (optional, the name is the default), count (optional), avatar (optional URL)}. With
 * data-search-suggest="person" a result without an avatar shows the initials of the name in its place, and the
 * message says "Nobody matches" instead of "Nothing matches"; data-empty sets another word for it,
 * data-empty-hint a sentence after it.
 * A result with a preview, for example an issue, also has: prefix (its number before the name), meta (a line below
 * it), swatch (the class of a legend swatch before that line), icon (the name of a <template data-icon> in the
 * field) and disabled (it shows, but cannot be picked).
 * Other attributes: data-param (the query parameter, "term" by default), data-min-length (2 by default),
 * data-filter (checks the box "filters[<filter>][<key>]" of the form for the result picked, or adds it as a hidden
 * field; a result checked there is marked as selected), data-fields (the fields of the form a pick fills, as JSON
 * with the name of the field and of the property, {"person": "key"}), data-submit (sends the form around the input
 * after a pick), data-clear (empties the input after a pick, to pick the next one), data-first (Enter picks the
 * first suggestion), data-free (Enter sends what is typed when no suggestion is marked), data-show-keys (the key
 * beside the name) and data-keep (parameters of the page's own URL the endpoint gets as well, "query searchClosed").
 *
 * Arrow keys move through the suggestions, Enter picks one, or the only or exact match of what is typed, also
 * before the suggestions are there. Escape closes them. A pick fills the input with
 * the name and fires "searchfield:pick" (bubbles, detail is the result).
 */
(function () {
    'use strict';

    const DELAY = 200;

    // The name with the typed part marked, built from text nodes only
    function highlighted(name, term) {
        const fragment = document.createDocumentFragment();
        const start = name.toLowerCase().indexOf(term.toLowerCase());
        if (start < 0) {
            fragment.append(name);
            return fragment;
        }
        const mark = document.createElement('mark');
        mark.textContent = name.slice(start, start + term.length);
        fragment.append(name.slice(0, start), mark, name.slice(start + term.length));
        return fragment;
    }

    function initials(name) {
        return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (part) {
            return part.charAt(0).toUpperCase();
        }).join('');
    }

    function part(className, ...content) {
        const span = document.createElement('span');
        span.className = className;
        span.append(...content);
        return span;
    }

    function init(container) {
        const field = container.querySelector('.search-field-input, .search-dialog-input');
        const results = container.querySelector('.search-field-results, .search-dialog-results');
        const message = container.querySelector('.search-field-message, .search-dialog-message');
        if (!field || !results || !message) {
            return;
        }
        const isPerson = container.dataset.searchSuggest === 'person';
        const nothing = container.dataset.empty || (isPerson ? 'Nobody' : 'Nothing');
        const idPrefix = (field.id || 'search-field') + '-option-';
        const minLength = parseInt(container.dataset.minLength || '2', 10);
        const param = container.dataset.param || 'term';
        const has = function (option) {
            return container.hasAttribute('data-' + option);
        };
        const fields = JSON.parse(container.dataset.fields || '{}');
        let staticPeople = null;
        const staticList = container.dataset.items;
        if (staticList) {
            try {
                staticPeople = JSON.parse(staticList);
            } catch (error) {
                staticPeople = [];
            }
        }
        const picked = new Set();
        let people = [];
        let active = -1;
        let loading = null;
        let timer = null;
        // The words typed that "people" and "loading" belong to
        let foundFor = null;
        let loadingFor = null;
        let pickedName = null;

        function keyOf(person) {
            return String(person.key !== undefined ? person.key : person.name);
        }

        function filterField(person) {
            const name = 'filters[' + container.dataset.filter + '][' + keyOf(person) + ']';
            return {name: name, input: field.form ? field.form.elements.namedItem(name) : null};
        }

        function isSelected(person) {
            if (container.dataset.filter && field.form) {
                const input = filterField(person).input;
                return input instanceof HTMLInputElement && (input.type === 'hidden' || input.checked);
            }
            return picked.has(keyOf(person));
        }

        // The result Enter means without the arrow keys
        function matching(term) {
            const free = people.filter(function (person) {
                return !person.disabled;
            });
            return free.find(function (person) {
                return person.name.toLowerCase() === term.toLowerCase();
            }) || (free.length === 1 || has('first') ? free[0] : null);
        }

        function showMessage(text) {
            message.textContent = text;
            message.hidden = text === '';
        }

        function close() {
            results.hidden = true;
            results.replaceChildren();
            field.setAttribute('aria-expanded', 'false');
            field.removeAttribute('aria-activedescendant');
            active = -1;
        }

        function setActive(index) {
            const options = results.querySelectorAll('.search-field-option');
            if (options.length === 0) {
                return;
            }
            active = (index + options.length) % options.length;
            options.forEach(function (option, position) {
                const isActive = position === active;
                option.classList.toggle('is-active', isActive);
                option.setAttribute('aria-selected', isActive ? 'true' : 'false');
                if (isActive) {
                    field.setAttribute('aria-activedescendant', option.id);
                    option.scrollIntoView({block: 'nearest'});
                }
            });
        }

        function pick(person) {
            if (person.disabled) {
                return;
            }
            if (!has('clear')) {
                picked.add(keyOf(person));
            }
            field.value = has('clear') ? '' : person.name;
            pickedName = person.name;
            if (container.dataset.filter && field.form) {
                const filter = filterField(person);
                if (filter.input instanceof HTMLInputElement) {
                    filter.input.checked = true;
                } else {
                    const hidden = document.createElement('input');
                    hidden.type = 'hidden';
                    hidden.name = filter.name;
                    hidden.value = 'true';
                    field.form.appendChild(hidden);
                }
            }
            Object.keys(fields).forEach(function (name) {
                const target = field.form && field.form.elements.namedItem(name);
                if (target) {
                    target.value = fields[name] === 'key' ? keyOf(person) : person[fields[name]];
                }
            });
            if (has('clear')) {
                people = [];
                foundFor = null;
            }
            close();
            showMessage('');
            container.dispatchEvent(new CustomEvent('searchfield:pick', {bubbles: true, detail: person}));
            if (has('submit') && field.form) {
                // A field that is disabled is not sent
                field.readOnly = field.name !== '';
                field.disabled = field.name === '';
                container.classList.add('is-loading');
                field.form.submit();
            }
        }

        function render(term) {
            close();
            if (people.length === 0) {
                showMessage(nothing + ' matches “' + term + '”. ' + (container.dataset.emptyHint || ''));
                return;
            }
            showMessage('');
            people.forEach(function (person, index) {
                const option = document.createElement('li');
                option.className = 'search-field-option';
                option.id = idPrefix + index;
                option.setAttribute('role', 'option');
                option.setAttribute('aria-selected', 'false');

                if (person.avatar) {
                    const avatar = document.createElement('img');
                    avatar.className = 'avatar';
                    avatar.src = person.avatar;
                    avatar.width = 28;
                    avatar.height = 28;
                    avatar.alt = '';
                    option.append(avatar);
                } else if (isPerson) {
                    const bubble = document.createElement('span');
                    bubble.className = 'avatar-initials';
                    bubble.setAttribute('aria-hidden', 'true');
                    bubble.textContent = initials(person.name);
                    option.append(bubble);
                }

                const name = part('search-field-label', highlighted(person.name, term));
                if (person.prefix) {
                    name.prepend(part('search-field-key', person.prefix), ' ');
                }
                const icon = person.icon && container.querySelector('template[data-icon="' + person.icon + '"]');
                if (icon) {
                    option.append(part('search-field-option-icon', icon.content.cloneNode(true)));
                }
                if (person.meta) {
                    const meta = part('search-field-meta', person.meta);
                    if (person.swatch) {
                        const swatch = part('legend-swatch ' + person.swatch);
                        swatch.setAttribute('aria-hidden', 'true');
                        meta.prepend(swatch);
                    }
                    option.append(part('search-field-option-body', name, meta));
                } else {
                    option.append(name);
                }
                if (has('show-keys')) {
                    option.append(part('small text-muted', keyOf(person)));
                }
                if (person.count !== undefined) {
                    const count = document.createElement('span');
                    count.className = 'search-field-count';
                    count.textContent = String(person.count);
                    option.append(count);
                }
                if (person.disabled) {
                    option.classList.add('is-selected');
                    option.setAttribute('aria-disabled', 'true');
                } else if (isSelected(person)) {
                    option.classList.add('is-selected');
                    option.title = 'Selected already';
                }
                // The field keeps the focus, which keeps the suggestions open
                option.addEventListener('mousedown', function (event) {
                    event.preventDefault();
                });
                option.addEventListener('click', function () {
                    pick(person);
                });
                option.addEventListener('mousemove', function () {
                    if (active !== index) {
                        setActive(index);
                    }
                });
                results.append(option);
            });
            results.hidden = false;
            field.setAttribute('aria-expanded', 'true');
            const first = people.findIndex(function (person) {
                return !person.disabled;
            });
            if (has('first') && first >= 0) {
                setActive(first);
            }
        }

        function find(term) {
            if (staticPeople !== null) {
                const needle = term.toLowerCase();
                return Promise.resolve(staticPeople.filter(function (person) {
                    return person.name.toLowerCase().indexOf(needle) >= 0;
                }));
            }
            const url = new URL(container.dataset.url, window.location.href);
            url.searchParams.set(param, term);
            const page = new URLSearchParams(window.location.search);
            (container.dataset.keep || '').split(/\s+/).filter(Boolean).forEach(function (name) {
                if (page.has(name)) {
                    url.searchParams.set(name, page.get(name));
                }
            });
            return fetch(url, {headers: {Accept: 'application/json'}}).then(function (response) {
                return response.ok ? response.json() : [];
            });
        }

        function load(term) {
            container.classList.add('is-loading');
            const request = find(term)
                .catch(function () {
                    return [];
                })
                .then(function (found) {
                    // An older request must not overwrite the answer to a newer one
                    if (loading !== request) {
                        return;
                    }
                    container.classList.remove('is-loading');
                    people = found;
                    foundFor = term;
                    render(term);
                });
            loading = request;
            loadingFor = term;
            return request;
        }

        field.addEventListener('input', function () {
            window.clearTimeout(timer);
            const term = field.value.trim();
            loading = null;
            loadingFor = null;
            pickedName = null;
            container.classList.remove('is-loading');
            if (term.length < minLength) {
                people = [];
                foundFor = null;
                close();
                showMessage('');
                return;
            }
            timer = window.setTimeout(function () {
                load(term);
            }, staticPeople !== null ? 0 : DELAY);
        });

        field.addEventListener('keydown', function (event) {
            switch (event.key) {
                case 'ArrowDown':
                case 'ArrowUp':
                    if (!results.hidden) {
                        event.preventDefault();
                        setActive(active + (event.key === 'ArrowDown' ? 1 : -1));
                    }
                    break;
                case 'Enter': {
                    const term = field.value.trim();
                    const marked = active >= 0 ? people[active] : null;
                    if (has('free') && !marked) {
                        break;
                    }
                    // Never sends the form with the search field as it is
                    event.preventDefault();
                    if (marked) {
                        pick(marked);
                    } else if (term.length >= minLength && pickedName === null) {
                        window.clearTimeout(timer);
                        const found = foundFor === term ? Promise.resolve() : (loadingFor === term ? loading : load(term));
                        found.then(function () {
                            const person = foundFor === term && pickedName === null && field.value.trim() === term ? matching(term) : null;
                            if (person) {
                                pick(person);
                            }
                        });
                    }
                    break;
                }
                case 'Escape':
                    if (!results.hidden || (has('clear') && field.value !== '')) {
                        event.preventDefault();
                        // The next Escape closes a menu around the field
                        event.stopPropagation();
                        close();
                    }
                    if (has('clear') && field.value !== '') {
                        field.value = '';
                        field.dispatchEvent(new Event('input', {bubbles: true}));
                    }
                    break;
            }
        });

        field.addEventListener('focus', function () {
            if (people.length > 0 && field.value.trim().length >= minLength) {
                render(field.value.trim());
            }
        });
        field.addEventListener('blur', close);
    }

    onPage('[data-search-suggest]', init);
}());
