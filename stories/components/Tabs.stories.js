import { fragment } from '../helpers.js';

export default {
    title: "Components/Tabs",
    parameters: { docs: { description: { component: "Bootstrap tabs and pills: a `.nav` of buttons with `data-bs-toggle=\"tab\"` (or `pill`) switches the `.tab-pane` of a `.tab-content`. app.js loads the tab script where the markup is." } } },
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
