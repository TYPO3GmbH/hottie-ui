import { fragment } from '../helpers.js';

export default {
    title: "Components/Tabs",
    parameters: { docs: { description: { component: "Bootstrap tabs and pills: a `.nav` of buttons with `data-bs-toggle=\"tab\"` (or `pill`) switches the `.tab-pane` of a `.tab-content`. app.js loads the tab script where the markup is. In print every panel shows below the name of its tab, which needs `role=\"tabpanel\"` and `aria-labelledby`." } } },
};

const panes = (prefix) => `
<div class="tab-content pt-3">
    <div class="tab-pane fade show active" id="${prefix}-overview" role="tabpanel" aria-labelledby="${prefix}-overview-tab" tabindex="0">Issue #105432: the page tree loses its state after a reload.</div>
    <div class="tab-pane fade" id="${prefix}-history" role="tabpanel" aria-labelledby="${prefix}-history-tab" tabindex="0">Patch set 3 was uploaded by Jane Doe.</div>
    <div class="tab-pane fade" id="${prefix}-related" role="tabpanel" aria-labelledby="${prefix}-related-tab" tabindex="0">Related: #105398, #105377.</div>
</div>`;

const nav = (prefix, kind) => `
<ul class="nav nav-${kind}s" role="tablist">
    <li class="nav-item" role="presentation"><button class="nav-link active" id="${prefix}-overview-tab" data-bs-toggle="${kind === 'tab' ? 'tab' : 'pill'}" data-bs-target="#${prefix}-overview" type="button" role="tab" aria-controls="${prefix}-overview" aria-selected="true">Overview</button></li>
    <li class="nav-item" role="presentation"><button class="nav-link" id="${prefix}-history-tab" data-bs-toggle="${kind === 'tab' ? 'tab' : 'pill'}" data-bs-target="#${prefix}-history" type="button" role="tab" aria-controls="${prefix}-history" aria-selected="false">History</button></li>
    <li class="nav-item" role="presentation"><button class="nav-link" id="${prefix}-related-tab" data-bs-toggle="${kind === 'tab' ? 'tab' : 'pill'}" data-bs-target="#${prefix}-related" type="button" role="tab" aria-controls="${prefix}-related" aria-selected="false">Related</button></li>
</ul>`;

export const Tabs = {
    name: "Tabs",
    render: () => fragment(nav('tabs', 'tab') + panes('tabs')),
};

export const Pills = {
    name: "Pills",
    render: () => fragment(nav('pills', 'pill') + panes('pills')),
};

export const Nested = {
    name: "Nested",
    parameters: { docs: { description: { story: "**Avoid tabs inside of tabs.** Readers miss content that is hidden twice; use headings or separate pages instead. Where it cannot be avoided, the inner tabs are a toggle: `.toggle-group` with `role=\"tablist\"` and `.toggle-item` for the buttons, so the two levels differ. Never add a third level." } } },
    render: () => fragment(`
<ul class="nav nav-tabs" role="tablist">
    <li class="nav-item" role="presentation"><button class="nav-link active" id="nested-composer-tab" data-bs-toggle="tab" data-bs-target="#nested-composer" type="button" role="tab" aria-controls="nested-composer" aria-selected="true">Composer</button></li>
    <li class="nav-item" role="presentation"><button class="nav-link" id="nested-classic-tab" data-bs-toggle="tab" data-bs-target="#nested-classic" type="button" role="tab" aria-controls="nested-classic" aria-selected="false">Classic</button></li>
</ul>
<div class="tab-content pt-3">
    <div class="tab-pane fade show active" id="nested-composer" role="tabpanel" aria-labelledby="nested-composer-tab">
        <ul class="toggle-group" role="tablist">
            <li role="presentation"><button class="toggle-item active" id="nested-linux-tab" data-bs-toggle="tab" data-bs-target="#nested-linux" type="button" role="tab" aria-controls="nested-linux" aria-selected="true">Linux</button></li>
            <li role="presentation"><button class="toggle-item" id="nested-mac-tab" data-bs-toggle="tab" data-bs-target="#nested-mac" type="button" role="tab" aria-controls="nested-mac" aria-selected="false">macOS</button></li>
            <li role="presentation"><button class="toggle-item" id="nested-win-tab" data-bs-toggle="tab" data-bs-target="#nested-win" type="button" role="tab" aria-controls="nested-win" aria-selected="false">Windows</button></li>
        </ul>
        <div class="tab-content pt-3">
            <div class="tab-pane fade show active" id="nested-linux" role="tabpanel" aria-labelledby="nested-linux-tab" tabindex="0">Install Composer with the package manager.</div>
            <div class="tab-pane fade" id="nested-mac" role="tabpanel" aria-labelledby="nested-mac-tab" tabindex="0">Install Composer with Homebrew.</div>
            <div class="tab-pane fade" id="nested-win" role="tabpanel" aria-labelledby="nested-win-tab" tabindex="0">Run the Composer installer.</div>
        </div>
    </div>
    <div class="tab-pane fade" id="nested-classic" role="tabpanel" aria-labelledby="nested-classic-tab" tabindex="0">Download the package and extract it.</div>
</div>`),
};
