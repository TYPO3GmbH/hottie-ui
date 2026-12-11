import { fragment } from '../helpers.js';

export default {
    title: "Navigation/Toggle",
    parameters: { docs: { description: { component: "A segmented switch, for example chart or table, or the view of a list.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`toggle`)." } } },
};

export const Buttons = {
    name: "Buttons",
    parameters: {"docs": {"description": {"story": "Buttons in `.toggle-group`; the active one has `aria-pressed=\"true\"`."}, "source": {"code": "<div class=\"toggle-group\" role=\"group\" aria-label=\"View\">\n            <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Chart</button>\n            <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Table</button>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"toggle-group\" role=\"group\" aria-label=\"View\">\n    {% for view in views %}\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"{{ view.active ? 'true' : 'false' }}\">{{ view.label }}</button>\n    {% endfor %}\n</div>", "data": "{\n    \"views\": [\n        {\n            \"label\": \"Chart\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Table\",\n            \"active\": false\n        }\n    ],\n    \"periods\": [\n        {\n            \"label\": \"Week\",\n            \"active\": false\n        },\n        {\n            \"label\": \"Month\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Year\",\n            \"active\": false\n        }\n    ],\n    \"versions\": [\n        {\n            \"label\": \"12.4\",\n            \"url\": \"#\",\n            \"active\": false\n        },\n        {\n            \"label\": \"13.4\",\n            \"url\": \"#\",\n            \"active\": true\n        },\n        {\n            \"label\": \"14.0\",\n            \"url\": \"#\",\n            \"active\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="toggle-group" role="group" aria-label="View">
            <button type="button" class="toggle-item" aria-pressed="true">Chart</button>
            <button type="button" class="toggle-item" aria-pressed="false">Table</button>
    </div>


`),
};

export const Links = {
    name: "Links",
    parameters: {"docs": {"description": {"story": "Links in a `<nav>`; the active one has `.is-active` and `aria-current`."}, "source": {"code": "<nav class=\"toggle-group\" aria-label=\"Period\">\n            <a class=\"toggle-item\" href=\"#\">Week</a>\n            <a class=\"toggle-item is-active\" href=\"#\" aria-current=\"page\">Month</a>\n            <a class=\"toggle-item\" href=\"#\">Year</a>\n    </nav>", "language": "html"}}, "hottie": {"twig": "<nav class=\"toggle-group\" aria-label=\"Period\">\n    {% for period in periods %}\n        <a class=\"toggle-item{{ period.active ? ' is-active' }}\" href=\"#\"{% if period.active %} aria-current=\"page\"{% endif %}>{{ period.label }}</a>\n    {% endfor %}\n</nav>", "data": "{\n    \"views\": [\n        {\n            \"label\": \"Chart\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Table\",\n            \"active\": false\n        }\n    ],\n    \"periods\": [\n        {\n            \"label\": \"Week\",\n            \"active\": false\n        },\n        {\n            \"label\": \"Month\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Year\",\n            \"active\": false\n        }\n    ],\n    \"versions\": [\n        {\n            \"label\": \"12.4\",\n            \"url\": \"#\",\n            \"active\": false\n        },\n        {\n            \"label\": \"13.4\",\n            \"url\": \"#\",\n            \"active\": true\n        },\n        {\n            \"label\": \"14.0\",\n            \"url\": \"#\",\n            \"active\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <nav class="toggle-group" aria-label="Period">
            <a class="toggle-item" href="#">Week</a>
            <a class="toggle-item is-active" href="#" aria-current="page">Month</a>
            <a class="toggle-item" href="#">Year</a>
    </nav>


`),
};

export const Sizes = {
    name: "Sizes",
    parameters: {"docs": {"description": {"story": "Like the inputs, `.toggle-group-sm` and `.toggle-group-lg` make the choices smaller or larger; without either, the toggle has the size of the text. In the head of a `.chart-card` a toggle takes `.toggle-group-sm`."}, "source": {"code": "<div class=\"d-flex flex-column align-items-start gap-3\">\n            <div class=\"toggle-group toggle-group-sm\" role=\"group\" aria-label=\"View\">\n                            <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Chart</button>\n                            <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Table</button>\n                    </div>\n            <div class=\"toggle-group\" role=\"group\" aria-label=\"View\">\n                            <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Chart</button>\n                            <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Table</button>\n                    </div>\n            <div class=\"toggle-group toggle-group-lg\" role=\"group\" aria-label=\"View\">\n                            <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Chart</button>\n                            <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Table</button>\n                    </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column align-items-start gap-3\">\n    {% for size in ['sm', null, 'lg'] %}\n        <div class=\"toggle-group{{ size ? ' toggle-group-' ~ size }}\" role=\"group\" aria-label=\"View\">\n            {% for view in views %}\n                <button type=\"button\" class=\"toggle-item\" aria-pressed=\"{{ view.active ? 'true' : 'false' }}\">{{ view.label }}</button>\n            {% endfor %}\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"views\": [\n        {\n            \"label\": \"Chart\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Table\",\n            \"active\": false\n        }\n    ],\n    \"periods\": [\n        {\n            \"label\": \"Week\",\n            \"active\": false\n        },\n        {\n            \"label\": \"Month\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Year\",\n            \"active\": false\n        }\n    ],\n    \"versions\": [\n        {\n            \"label\": \"12.4\",\n            \"url\": \"#\",\n            \"active\": false\n        },\n        {\n            \"label\": \"13.4\",\n            \"url\": \"#\",\n            \"active\": true\n        },\n        {\n            \"label\": \"14.0\",\n            \"url\": \"#\",\n            \"active\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column align-items-start gap-3">
            <div class="toggle-group toggle-group-sm" role="group" aria-label="View">
                            <button type="button" class="toggle-item" aria-pressed="true">Chart</button>
                            <button type="button" class="toggle-item" aria-pressed="false">Table</button>
                    </div>
            <div class="toggle-group" role="group" aria-label="View">
                            <button type="button" class="toggle-item" aria-pressed="true">Chart</button>
                            <button type="button" class="toggle-item" aria-pressed="false">Table</button>
                    </div>
            <div class="toggle-group toggle-group-lg" role="group" aria-label="View">
                            <button type="button" class="toggle-item" aria-pressed="true">Chart</button>
                            <button type="button" class="toggle-item" aria-pressed="false">Table</button>
                    </div>
    </div>


`),
};

export const Status = {
    name: "With a status",
    parameters: {"docs": {"description": {"story": "A `.status.is-plain` in a choice marks it, for example with what it saves. Its text has a contrast of 7:1 on its tint, so it stays readable on the gray of a choice that is not chosen, where the tint itself hardly shows."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-3 align-items-center\">\n    <div class=\"toggle-group toggle-group-sm\" role=\"group\" aria-label=\"Billing interval\">\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Yearly <span class=\"status status-success is-plain\">−8%</span></button>\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Monthly</button>\n    </div>\n    <div class=\"toggle-group toggle-group-sm\" role=\"group\" aria-label=\"Billing interval, monthly chosen\">\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Yearly <span class=\"status status-success is-plain\">−8%</span></button>\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Monthly</button>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-3 align-items-center\">\n    <div class=\"toggle-group toggle-group-sm\" role=\"group\" aria-label=\"Billing interval\">\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Yearly <span class=\"status status-success is-plain\">−8%</span></button>\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Monthly</button>\n    </div>\n    <div class=\"toggle-group toggle-group-sm\" role=\"group\" aria-label=\"Billing interval, monthly chosen\">\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Yearly <span class=\"status status-success is-plain\">−8%</span></button>\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Monthly</button>\n    </div>\n</div>", "data": "{\n    \"views\": [\n        {\n            \"label\": \"Chart\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Table\",\n            \"active\": false\n        }\n    ],\n    \"periods\": [\n        {\n            \"label\": \"Week\",\n            \"active\": false\n        },\n        {\n            \"label\": \"Month\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Year\",\n            \"active\": false\n        }\n    ],\n    \"versions\": [\n        {\n            \"label\": \"12.4\",\n            \"url\": \"#\",\n            \"active\": false\n        },\n        {\n            \"label\": \"13.4\",\n            \"url\": \"#\",\n            \"active\": true\n        },\n        {\n            \"label\": \"14.0\",\n            \"url\": \"#\",\n            \"active\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-3 align-items-center">
    <div class="toggle-group toggle-group-sm" role="group" aria-label="Billing interval">
        <button type="button" class="toggle-item" aria-pressed="true">Yearly <span class="status status-success is-plain">−8%</span></button>
        <button type="button" class="toggle-item" aria-pressed="false">Monthly</button>
    </div>
    <div class="toggle-group toggle-group-sm" role="group" aria-label="Billing interval, monthly chosen">
        <button type="button" class="toggle-item" aria-pressed="false">Yearly <span class="status status-success is-plain">−8%</span></button>
        <button type="button" class="toggle-item" aria-pressed="true">Monthly</button>
    </div>
</div>


`),
};

export const Page = {
    name: "On the gray of a page",
    parameters: {"docs": {"description": {"story": "`.toggle-group-page`: the pill a step darker, the choices wider, and it wraps when they do not fit in a row, for example the years above a report, here with `.toggle-group-sm`."}, "source": {"code": "<nav class=\"toggle-group toggle-group-page toggle-group-sm\" aria-label=\"Year\">\n            <a class=\"toggle-item\" href=\"#\">Week</a>\n            <a class=\"toggle-item is-active\" href=\"#\" aria-current=\"page\">Month</a>\n            <a class=\"toggle-item\" href=\"#\">Year</a>\n        <a class=\"toggle-item\" href=\"#\" title=\"Older\" aria-label=\"Older\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right\"></use></svg></span></span></a>\n</nav>", "language": "html"}}, "hottie": {"twig": "<nav class=\"toggle-group toggle-group-page toggle-group-sm\" aria-label=\"Year\">\n    {% for period in periods %}\n        <a class=\"toggle-item{{ period.active ? ' is-active' }}\" href=\"#\"{% if period.active %} aria-current=\"page\"{% endif %}>{{ period.label }}</a>\n    {% endfor %}\n    <a class=\"toggle-item\" href=\"#\" title=\"Older\" aria-label=\"Older\">{{ icon('actions-arrow-right') }}</a>\n</nav>", "data": "{\n    \"views\": [\n        {\n            \"label\": \"Chart\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Table\",\n            \"active\": false\n        }\n    ],\n    \"periods\": [\n        {\n            \"label\": \"Week\",\n            \"active\": false\n        },\n        {\n            \"label\": \"Month\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Year\",\n            \"active\": false\n        }\n    ],\n    \"versions\": [\n        {\n            \"label\": \"12.4\",\n            \"url\": \"#\",\n            \"active\": false\n        },\n        {\n            \"label\": \"13.4\",\n            \"url\": \"#\",\n            \"active\": true\n        },\n        {\n            \"label\": \"14.0\",\n            \"url\": \"#\",\n            \"active\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <nav class="toggle-group toggle-group-page toggle-group-sm" aria-label="Year">
            <a class="toggle-item" href="#">Week</a>
            <a class="toggle-item is-active" href="#" aria-current="page">Month</a>
            <a class="toggle-item" href="#">Year</a>
        <a class="toggle-item" href="#" title="Older" aria-label="Older"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right"></use></svg></span></span></a>
</nav>


`),
};

export const Version = {
    name: "In context",
    parameters: {"docs": {"description": {"story": ""}, "source": {"code": "<div class=\"d-flex align-items-center justify-content-between\">\n    <h3 class=\"h5 mb-0\">Open issues</h3>\n    <nav class=\"toggle-group\" aria-label=\"TYPO3 version\">\n                    <a class=\"toggle-item\" href=\"#\">12.4</a>\n                    <a class=\"toggle-item is-active\" href=\"#\" aria-current=\"page\">13.4</a>\n                    <a class=\"toggle-item\" href=\"#\">14.0</a>\n            </nav>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex align-items-center justify-content-between\">\n    <h3 class=\"h5 mb-0\">Open issues</h3>\n    <nav class=\"toggle-group\" aria-label=\"TYPO3 version\">\n        {% for version in versions %}\n            <a class=\"toggle-item{{ version.active ? ' is-active' }}\" href=\"{{ version.url }}\"{% if version.active %} aria-current=\"page\"{% endif %}>{{ version.label }}</a>\n        {% endfor %}\n    </nav>\n</div>", "data": "{\n    \"views\": [\n        {\n            \"label\": \"Chart\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Table\",\n            \"active\": false\n        }\n    ],\n    \"periods\": [\n        {\n            \"label\": \"Week\",\n            \"active\": false\n        },\n        {\n            \"label\": \"Month\",\n            \"active\": true\n        },\n        {\n            \"label\": \"Year\",\n            \"active\": false\n        }\n    ],\n    \"versions\": [\n        {\n            \"label\": \"12.4\",\n            \"url\": \"#\",\n            \"active\": false\n        },\n        {\n            \"label\": \"13.4\",\n            \"url\": \"#\",\n            \"active\": true\n        },\n        {\n            \"label\": \"14.0\",\n            \"url\": \"#\",\n            \"active\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-flex align-items-center justify-content-between">
    <h3 class="h5 mb-0">Open issues</h3>
    <nav class="toggle-group" aria-label="TYPO3 version">
                    <a class="toggle-item" href="#">12.4</a>
                    <a class="toggle-item is-active" href="#" aria-current="page">13.4</a>
                    <a class="toggle-item" href="#">14.0</a>
            </nav>
</div>


`),
};
