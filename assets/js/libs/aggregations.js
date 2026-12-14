import Collapse from 'bootstrap/js/dist/collapse';

// Remembers which panels of #aggregations are open; without a stored state the first one opens.
const CONTAINER = '#aggregations';
const STORAGE_KEY = 'aggregations';
const PREFIX = 'aggregation.visible.';

const getStorage = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');

function setStorage(identifier, value) {
    const storage = getStorage();
    storage[identifier] = value;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storage));
}

const container = document.querySelector(CONTAINER);
if (container) {
    container.addEventListener('show.bs.collapse', (event) => setStorage(PREFIX + event.target.id, true));
    container.addEventListener('hide.bs.collapse', (event) => setStorage(PREFIX + event.target.id, false));

    const stored = Object.entries(getStorage()).filter(([key]) => key.startsWith(PREFIX));
    if (stored.length > 0) {
        stored.forEach(([key, visible]) => {
            const panel = document.getElementById(key.substring(PREFIX.length));
            if (panel) {
                Collapse.getOrCreateInstance(panel, { toggle: false })[visible ? 'show' : 'hide']();
            }
        });
    } else {
        const first = container.querySelector(`[data-parent="${CONTAINER}"]`);
        if (first) {
            Collapse.getOrCreateInstance(first, { toggle: false }).show();
        }
    }
}
