import { fragment } from '../helpers.js';

export default {
    title: "Actions & forms/Live toggle",
    parameters: { docs: { description: { component: "A switch to turn an auto refresh on or off, with a pulsing dot and a live indicator.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`livetoggle`)." } } },
};

export const Toggle = {
    name: "Live toggle",
    parameters: {"docs": {"description": {"story": "A pill with a pulsing dot and a switch: `label.live-toggle` with `.live-toggle-dot`, `.live-toggle-text` and `input.switch[role=switch]`. The dot pulses while the switch is on."}, "source": {"code": "<label class=\"live-toggle\" title=\"Reloads the list every 30 seconds\">\n    <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n    <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every 30 s</span></span>\n    <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n</label>\n<label class=\"live-toggle\" title=\"Reloads the list every 30 seconds\">\n    <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n    <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every 30 s</span></span>\n    <input type=\"checkbox\" class=\"switch\" role=\"switch\">\n</label>", "language": "html"}}, "hottie": {"twig": "<label class=\"live-toggle\" title=\"Reloads the list every {{ interval }} seconds\">\n    <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n    <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every {{ interval }} s</span></span>\n    <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n</label>\n<label class=\"live-toggle\" title=\"Reloads the list every {{ interval }} seconds\">\n    <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n    <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every {{ interval }} s</span></span>\n    <input type=\"checkbox\" class=\"switch\" role=\"switch\">\n</label>", "data": "{\n    \"interval\": 30,\n    \"updatedAt\": \"14:32:08\",\n    \"region\": \"The latest runs, dimmed while the page loads them again.\"\n}"}},
    render: () => fragment(`
                <label class="live-toggle" title="Reloads the list every 30 seconds">
    <span class="live-toggle-dot" aria-hidden="true"></span>
    <span class="live-toggle-text">Live <span class="text-muted">· every 30 s</span></span>
    <input type="checkbox" class="switch" role="switch" checked="">
</label>
<label class="live-toggle" title="Reloads the list every 30 seconds">
    <span class="live-toggle-dot" aria-hidden="true"></span>
    <span class="live-toggle-text">Live <span class="text-muted">· every 30 s</span></span>
    <input type="checkbox" class="switch" role="switch">
</label>


`),
};

export const Switch = {
    name: "Switch",
    parameters: {"docs": {"description": {"story": "`input.switch[role=switch]` works on its own in any label. Switched on it is the neutral dark gray of a checked checkbox (`--checked`); in the pill it keeps the blue of the pill."}, "source": {"code": "<div class=\"d-flex flex-column gap-2\">\n    <label class=\"d-inline-flex align-items-center gap-2\">\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n        Notify me about new issues\n    </label>\n    <label class=\"d-inline-flex align-items-center gap-2\">\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\">\n        Include closed issues\n    </label>\n    <label class=\"d-inline-flex align-items-center gap-2\">\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\" disabled>\n        Weekly digest (not available)\n    </label>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-2\">\n    <label class=\"d-inline-flex align-items-center gap-2\">\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n        Notify me about new issues\n    </label>\n    <label class=\"d-inline-flex align-items-center gap-2\">\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\">\n        Include closed issues\n    </label>\n    <label class=\"d-inline-flex align-items-center gap-2\">\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\" disabled>\n        Weekly digest (not available)\n    </label>\n</div>", "data": "{\n    \"interval\": 30,\n    \"updatedAt\": \"14:32:08\",\n    \"region\": \"The latest runs, dimmed while the page loads them again.\"\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-2">
    <label class="d-inline-flex align-items-center gap-2">
        <input type="checkbox" class="switch" role="switch" checked="">
        Notify me about new issues
    </label>
    <label class="d-inline-flex align-items-center gap-2">
        <input type="checkbox" class="switch" role="switch">
        Include closed issues
    </label>
    <label class="d-inline-flex align-items-center gap-2">
        <input type="checkbox" class="switch" role="switch" disabled="">
        Weekly digest (not available)
    </label>
</div>


`),
};

export const Indicator = {
    name: "Live indicator",
    parameters: {"docs": {"description": {"story": "`.live-indicator`: a quiet line with a green dot that says data is current."}, "source": {"code": "<span class=\"live-indicator\">Updated 14:32:08</span>", "language": "html"}}, "hottie": {"twig": "<span class=\"live-indicator\">Updated {{ updatedAt }}</span>", "data": "{\n    \"interval\": 30,\n    \"updatedAt\": \"14:32:08\",\n    \"region\": \"The latest runs, dimmed while the page loads them again.\"\n}"}},
    render: () => fragment(`
                <span class="live-indicator">Updated 14:32:08</span>


`),
};

export const Region = {
    name: "Region that reloads",
    parameters: {"docs": {"description": {"story": "`.live-region` dims what a reload replaces while an element around it has `aria-busy=\"true\"`."}, "source": {"code": "<div aria-busy=\"true\">\n    <label class=\"live-toggle mb-3\">\n        <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n        <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every 30 s</span></span>\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n    </label>\n    <section class=\"live-region\">\n        <p class=\"mb-0\">The latest runs, dimmed while the page loads them again.</p>\n    </section>\n</div>", "language": "html"}}, "hottie": {"twig": "<div aria-busy=\"true\">\n    <label class=\"live-toggle mb-3\">\n        <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n        <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every {{ interval }} s</span></span>\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n    </label>\n    <section class=\"live-region\">\n        <p class=\"mb-0\">{{ region }}</p>\n    </section>\n</div>", "data": "{\n    \"interval\": 30,\n    \"updatedAt\": \"14:32:08\",\n    \"region\": \"The latest runs, dimmed while the page loads them again.\"\n}"}},
    render: () => fragment(`
                <div aria-busy="true">
    <label class="live-toggle mb-3">
        <span class="live-toggle-dot" aria-hidden="true"></span>
        <span class="live-toggle-text">Live <span class="text-muted">· every 30 s</span></span>
        <input type="checkbox" class="switch" role="switch" checked="">
    </label>
    <section class="live-region">
        <p class="mb-0">The latest runs, dimmed while the page loads them again.</p>
    </section>
</div>


`),
};

export const Toolbar = {
    name: "With a pill button",
    parameters: {"docs": {"description": {"story": "`.btn.btn-pill` is a pill-shaped button for a toolbar beside a `.live-toggle` or a `.toggle-group`: white, the border of a field, normal weight, the same shape and height."}, "source": {"code": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <label class=\"live-toggle\" title=\"Reloads the runs every 30 seconds\">\n        <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n        <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every 30 s</span></span>\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n    </label>\n    <button type=\"button\" class=\"btn btn-pill\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-pause\"></use></svg></span></span> Pause all</button>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <label class=\"live-toggle\" title=\"Reloads the runs every {{ interval }} seconds\">\n        <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n        <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every {{ interval }} s</span></span>\n        <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n    </label>\n    <button type=\"button\" class=\"btn btn-pill\">{{ icon('actions-pause') }} Pause all</button>\n</div>", "data": "{\n    \"interval\": 30,\n    \"updatedAt\": \"14:32:08\",\n    \"region\": \"The latest runs, dimmed while the page loads them again.\"\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap align-items-center gap-2">
    <label class="live-toggle" title="Reloads the runs every 30 seconds">
        <span class="live-toggle-dot" aria-hidden="true"></span>
        <span class="live-toggle-text">Live <span class="text-muted">· every 30 s</span></span>
        <input type="checkbox" class="switch" role="switch" checked="">
    </label>
    <button type="button" class="btn btn-pill"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-pause"></use></svg></span></span> Pause all</button>
</div>


`),
};

export const Context = {
    name: "In context",
    parameters: {"docs": {"description": {"story": "Toggle and indicator in the actions of a page intro."}, "source": {"code": "<div class=\"page-intro\">\n    <div>\n        <h2 class=\"page-intro-title\">Command runs</h2>\n        <p class=\"page-intro-summary\">Scheduled imports and their latest results.</p>\n    </div>\n    <div class=\"page-intro-actions\">\n        <span class=\"live-indicator\">Updated 14:32:08</span>\n        <label class=\"live-toggle\">\n            <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n            <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every 30 s</span></span>\n            <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n        </label>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"page-intro\">\n    <div>\n        <h2 class=\"page-intro-title\">Command runs</h2>\n        <p class=\"page-intro-summary\">Scheduled imports and their latest results.</p>\n    </div>\n    <div class=\"page-intro-actions\">\n        <span class=\"live-indicator\">Updated {{ updatedAt }}</span>\n        <label class=\"live-toggle\">\n            <span class=\"live-toggle-dot\" aria-hidden=\"true\"></span>\n            <span class=\"live-toggle-text\">Live <span class=\"text-muted\">· every {{ interval }} s</span></span>\n            <input type=\"checkbox\" class=\"switch\" role=\"switch\" checked>\n        </label>\n    </div>\n</div>", "data": "{\n    \"interval\": 30,\n    \"updatedAt\": \"14:32:08\",\n    \"region\": \"The latest runs, dimmed while the page loads them again.\"\n}"}},
    render: () => fragment(`
                <div class="page-intro">
    <div>
        <h2 class="page-intro-title">Command runs</h2>
        <p class="page-intro-summary">Scheduled imports and their latest results.</p>
    </div>
    <div class="page-intro-actions">
        <span class="live-indicator">Updated 14:32:08</span>
        <label class="live-toggle">
            <span class="live-toggle-dot" aria-hidden="true"></span>
            <span class="live-toggle-text">Live <span class="text-muted">· every 30 s</span></span>
            <input type="checkbox" class="switch" role="switch" checked="">
        </label>
    </div>
</div>


`),
};

export const Busy = {
    name: "A busy region",
    parameters: {"docs": {"description": {"story": "`aria-busy=\"true\"` on the `.live-region` itself fades it as well, but only after .2s, so a quick load does not flicker."}, "source": {"code": "<section class=\"live-region\" aria-live=\"polite\" aria-busy=\"true\">\n    <p class=\"mb-0\">The latest runs, dimmed while the page loads them again.</p>\n</section>", "language": "html"}}, "hottie": {"twig": "{# The region itself is busy: it fades after .2s, a quick load does not flicker #}\n<section class=\"live-region\" aria-live=\"polite\" aria-busy=\"true\">\n    <p class=\"mb-0\">{{ region }}</p>\n</section>", "data": "{\n    \"interval\": 30,\n    \"updatedAt\": \"14:32:08\",\n    \"region\": \"The latest runs, dimmed while the page loads them again.\"\n}"}},
    render: () => fragment(`
                <section class="live-region" aria-live="polite" aria-busy="true">
    <p class="mb-0">The latest runs, dimmed while the page loads them again.</p>
</section>


`),
};
