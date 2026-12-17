import { removeButton } from './icons';
import { onPage } from './on-page';

/**
 * A list of people picked with a person search, see css/modules/_person-search.scss.
 *
 * <div class="person-picker" data-person-picker>
 *     <ul class="person-picked">
 *         <li class="person-picked-item" data-key="benni"><span class="user">...</span>
 *             <button type="button" class="person-picked-remove" title="Remove">...</button></li>
 *     </ul>
 *     <p class="person-picked-empty" hidden>Nobody yet.</p>
 *     <input name="members" value="benni" data-person-picker-value>
 *     <div class="search-field" data-search-suggest="person" data-url="/people" data-clear hidden>...</div>
 * </div>
 *
 * The field keeps the keys, separated by commas, and fires "change". The list and the search stand in for it, also
 * for its .form-text; without JavaScript the field itself shows.
 */
function itemOf(person) {
    const item = Object.assign(document.createElement('li'), { className: 'person-picked-item' });
    item.dataset.key = person.key;
    const user = Object.assign(document.createElement('span'), { className: 'user' });
    if (person.avatar) {
        const frame = Object.assign(document.createElement('span'), { className: 'user-avatar' });
        frame.append(Object.assign(document.createElement('img'), { className: 'avatar', src: person.avatar, width: 24, height: 24, alt: '' }));
        user.append(frame);
    }
    user.append(Object.assign(document.createElement('span'), { className: 'user-name', textContent: person.name }));
    item.append(user, removeButton('person-picked-remove', 'Remove'));
    return item;
}

onPage('[data-person-picker]', (picker) => {
    const value = picker.querySelector('[data-person-picker-value]');
    const list = picker.querySelector('.person-picked');
    const empty = picker.querySelector('.person-picked-empty');
    const search = picker.querySelector('[data-search-suggest]');
    if (!value || !list || !search) {
        return;
    }
    value.hidden = true;
    picker.querySelector('.form-text')?.setAttribute('hidden', '');
    search.hidden = false;

    const keys = () => [...list.querySelectorAll('[data-key]')].map((item) => item.dataset.key);
    const update = () => {
        value.value = keys().join(', ');
        value.dispatchEvent(new Event('change', { bubbles: true }));
        if (empty) {
            empty.hidden = keys().length > 0;
        }
    };
    list.addEventListener('click', (event) => {
        const button = event.target.closest('.person-picked-remove');
        if (button) {
            button.closest('[data-key]').remove();
            update();
            search.querySelector('input').focus();
        }
    });
    search.addEventListener('searchfield:pick', (event) => {
        if (!keys().includes(String(event.detail.key))) {
            list.append(itemOf(event.detail));
            update();
        }
    });
});
