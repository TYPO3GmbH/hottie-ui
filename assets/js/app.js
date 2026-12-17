import '../css/webfont.scss';
import '../css/fontawesome/fontawesome.scss';
import '../css/app.scss';
// After app.scss as before, so the overrides in _datepicker.scss keep winning the cascade.
import 'flatpickr/dist/flatpickr.min.css';
import 'flatpickr/dist/themes/light.css';

// Every component with a script: its markup, and the script that loads once that markup is on the
// page. A new component adds its line here; nothing else loads up front.
const components = [
    ['[data-bs-toggle="collapse"]', () => import('bootstrap/js/dist/collapse')],
    ['.accordion', () => import('./libs/accordion')],
    ['[data-bs-toggle="dropdown"], [data-dropdown-more], [data-dropdown-keep]', () => import('./libs/dropdown')],
    ['[data-bs-toggle="modal"], .modal', () => import('./libs/modal')],
    ['[data-confirm]', () => import('./libs/confirm')],
    ['[data-bs-dismiss="alert"]', () => import('bootstrap/js/dist/alert')],
    ['[data-bs-toggle="tab"], [data-bs-toggle="pill"], [data-bs-toggle="list"]', () => import('bootstrap/js/dist/tab')],
    ['.carousel', () => import('./libs/carousel')],
    ['[data-bs-toggle="offcanvas"], .offcanvas', () => import('bootstrap/js/dist/offcanvas')],
    ['[data-bs-toggle="button"]', () => import('bootstrap/js/dist/button')],
    ['[data-bs-spy="scroll"]', () => import('./libs/scrollspy')],
    ['[data-bs-toggle="popover"]', () => import('./libs/popover')],
    ['.alert-pagegroup-container [role="alert"]', () => import('./libs/alert')],
    ['details.details-menu', () => import('./libs/details-menu')],
    ['li.dropdown-hover', () => import('./libs/navbar')],
    ['.navbar-dropdown-click, .navbar-flyout', () => import('./libs/navbar-variants')],
    ['#aggregations', () => import('./libs/aggregations')],
    ['canvas.js-chart', () => import('./libs/charts')],
    ['[data-datepicker], [data-datetimepicker]', () => import('./libs/datepicker')],
    ['[data-day], [data-daypicker]', () => import('./libs/daypicker')],
    ['[data-search-suggest]', () => import('./libs/searchsuggest')],
    ['[data-person-picker]', () => import('./libs/person-picker')],
    ['[data-chip-select]', () => import('./libs/chip-select')],
    ['[data-chip-mode]', () => import('./libs/chip-mode')],
    ['.icon-picker', () => import('./libs/icon-picker')],
    ['.title-field-edit', () => import('./libs/title-field')],
    ['[data-fullscreen]', () => import('./libs/fullscreen')],
    ['[data-tip]', () => import('./libs/chart-tooltip')],
    ['[data-taginput]', () => import('./libs/taginput')],
    ['[data-copy-code]', () => import('./libs/codecopy')],
    ['[data-copy]', () => import('./libs/copy')],
    ['.code-fold', () => import('./libs/code-fold')],
    ['.nav-tree-toggle, .file-tree-toggle', () => import('./libs/tree')],
    ['.js-search-dialog-toggle', () => import('./libs/searchdialog')],
    ['.timer[data-timer-end]', () => import('./libs/timer')],
    ['.kanban-column-title', () => import('./libs/kanban')],
    ['.kanban[data-kanban-move]', () => import('./libs/kanban-move')],
    ['.toc', () => import('./libs/toc')],
    ['[data-formtype="collection"]', () => import('./form/collection')],
    ['[data-choicesjs]', () => import('./form/choices')],
    ['input[list]:not([data-source-url])', () => import('./form/local_datalist')],
    ['input[list][data-source-url]', () => import('./form/remote_datalist')],
    ['[data-show-when], [data-required-when]', () => import('./form/show-when')],
    ['select[data-select-link]', () => import('./form/select-link')],
    ['[data-length-bars] [maxlength]', () => import('./form/length-bar')],
    ['[data-file-upload]', () => import('./form/fileupload')],
    ['code[class*="language-"], pre[class*="language-"] > code, code[class*="lang-"], pre[class*="lang-"] > code', () => import('./libs/prism')],
    ['[data-processor]', () => import('./libs/dates')],
    ['.expander', () => import('./libs/expander')],
    ['a.lightbox', () => import('./libs/lightbox')],
];

const pending = new Map(components);

function load(root) {
    const all = [...pending.keys()].join(', ');
    if (!all || !(root.matches(all) || root.querySelector(all))) {
        return;
    }
    for (const [selector, loader] of pending) {
        if (root.matches(selector) || root.querySelector(selector)) {
            pending.delete(selector);
            loader().catch((error) => console.error(error));
        }
    }
}

load(document.documentElement);

// Markup that arrives later, from the parser or from a script, loads its script then.
const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => node.nodeType === Node.ELEMENT_NODE && load(node));
    }
    if (pending.size === 0) {
        observer.disconnect();
    }
});
observer.observe(document.documentElement, { childList: true, subtree: true });
