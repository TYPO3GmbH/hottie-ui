import { asset, fragment, icon } from '../helpers.js';

export default {
    title: "Components/Button",
    parameters: { docs: { description: { component: "Buttons in all theme colors, as solid and as outline variant." } } },
};

export const Solid = {
    name: "Solid",
    parameters: {"docs": {"description": {"story": "`.btn.btn-<color>`"}, "source": {"code": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n            <button type=\"button\" class=\"btn btn-primary\">primary</button>\n            <button type=\"button\" class=\"btn btn-secondary\">secondary</button>\n            <button type=\"button\" class=\"btn btn-success\">success</button>\n            <button type=\"button\" class=\"btn btn-info\">info</button>\n            <button type=\"button\" class=\"btn btn-warning\">warning</button>\n            <button type=\"button\" class=\"btn btn-danger\">danger</button>\n            <button type=\"button\" class=\"btn btn-notice\">notice</button>\n            <button type=\"button\" class=\"btn btn-default\">default</button>\n            <button type=\"button\" class=\"btn btn-lighter\">lighter</button>\n            <button type=\"button\" class=\"btn btn-light\">light</button>\n            <button type=\"button\" class=\"btn btn-dark\">dark</button>\n            <button type=\"button\" class=\"btn btn-darker\">darker</button>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    {% for color in colors %}\n        <button type=\"button\" class=\"btn btn-{{ color }}\">{{ color }}</button>\n    {% endfor %}\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap align-items-center gap-2">
            <button type="button" class="btn btn-primary">primary</button>
            <button type="button" class="btn btn-secondary">secondary</button>
            <button type="button" class="btn btn-success">success</button>
            <button type="button" class="btn btn-info">info</button>
            <button type="button" class="btn btn-warning">warning</button>
            <button type="button" class="btn btn-danger">danger</button>
            <button type="button" class="btn btn-notice">notice</button>
            <button type="button" class="btn btn-default">default</button>
            <button type="button" class="btn btn-lighter">lighter</button>
            <button type="button" class="btn btn-light">light</button>
            <button type="button" class="btn btn-dark">dark</button>
            <button type="button" class="btn btn-darker">darker</button>
    </div>


`),
};

export const Outline = {
    name: "Outline",
    parameters: {"docs": {"description": {"story": "`.btn.btn-outline-<color>`"}, "source": {"code": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n            <button type=\"button\" class=\"btn btn-outline-primary\">primary</button>\n            <button type=\"button\" class=\"btn btn-outline-secondary\">secondary</button>\n            <button type=\"button\" class=\"btn btn-outline-success\">success</button>\n            <button type=\"button\" class=\"btn btn-outline-info\">info</button>\n            <button type=\"button\" class=\"btn btn-outline-warning\">warning</button>\n            <button type=\"button\" class=\"btn btn-outline-danger\">danger</button>\n            <button type=\"button\" class=\"btn btn-outline-notice\">notice</button>\n            <button type=\"button\" class=\"btn btn-outline-default\">default</button>\n            <button type=\"button\" class=\"btn btn-outline-lighter\">lighter</button>\n            <button type=\"button\" class=\"btn btn-outline-light\">light</button>\n            <button type=\"button\" class=\"btn btn-outline-dark\">dark</button>\n            <button type=\"button\" class=\"btn btn-outline-darker\">darker</button>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    {% for color in colors %}\n        <button type=\"button\" class=\"btn btn-outline-{{ color }}\">{{ color }}</button>\n    {% endfor %}\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap align-items-center gap-2">
            <button type="button" class="btn btn-outline-primary">primary</button>
            <button type="button" class="btn btn-outline-secondary">secondary</button>
            <button type="button" class="btn btn-outline-success">success</button>
            <button type="button" class="btn btn-outline-info">info</button>
            <button type="button" class="btn btn-outline-warning">warning</button>
            <button type="button" class="btn btn-outline-danger">danger</button>
            <button type="button" class="btn btn-outline-notice">notice</button>
            <button type="button" class="btn btn-outline-default">default</button>
            <button type="button" class="btn btn-outline-lighter">lighter</button>
            <button type="button" class="btn btn-outline-light">light</button>
            <button type="button" class="btn btn-outline-dark">dark</button>
            <button type="button" class="btn btn-outline-darker">darker</button>
    </div>


`),
};

export const BackgroundColors = {
    name: "Colors of Hottie",
    parameters: {"docs": {"description": {"story": "`.btn-<color>` in the colors of the frame backgrounds: `blue`, `red`, `green` and `violet`, each also as `<color>-soft`, `orange-soft` and `stone`; orange is `.btn-primary`, the dark neutral `.btn-secondary`. The strong colors also come as `.btn-outline-<color>`. Disabled they are gray."}, "source": {"code": "<div class=\"d-flex flex-wrap align-items-center gap-2 mb-3\">\n            <button type=\"button\" class=\"btn btn-orange-soft\">orange-soft</button>\n            <button type=\"button\" class=\"btn btn-blue\">blue</button>\n            <button type=\"button\" class=\"btn btn-blue-soft\">blue-soft</button>\n            <button type=\"button\" class=\"btn btn-red\">red</button>\n            <button type=\"button\" class=\"btn btn-red-soft\">red-soft</button>\n            <button type=\"button\" class=\"btn btn-green\">green</button>\n            <button type=\"button\" class=\"btn btn-green-soft\">green-soft</button>\n            <button type=\"button\" class=\"btn btn-violet\">violet</button>\n            <button type=\"button\" class=\"btn btn-violet-soft\">violet-soft</button>\n            <button type=\"button\" class=\"btn btn-stone\">stone</button>\n    </div>\n<div class=\"d-flex flex-wrap align-items-center gap-2 mb-3\">\n            <button type=\"button\" class=\"btn btn-outline-blue\">blue</button>\n            <button type=\"button\" class=\"btn btn-outline-red\">red</button>\n            <button type=\"button\" class=\"btn btn-outline-green\">green</button>\n            <button type=\"button\" class=\"btn btn-outline-violet\">violet</button>\n    </div>\n<div class=\"d-flex flex-wrap align-items-center gap-2\">\n            <button type=\"button\" class=\"btn btn-orange-soft\" disabled>orange-soft</button>\n            <button type=\"button\" class=\"btn btn-blue\" disabled>blue</button>\n            <button type=\"button\" class=\"btn btn-blue-soft\" disabled>blue-soft</button>\n            <button type=\"button\" class=\"btn btn-red\" disabled>red</button>\n            <button type=\"button\" class=\"btn btn-red-soft\" disabled>red-soft</button>\n            <button type=\"button\" class=\"btn btn-green\" disabled>green</button>\n            <button type=\"button\" class=\"btn btn-green-soft\" disabled>green-soft</button>\n            <button type=\"button\" class=\"btn btn-violet\" disabled>violet</button>\n            <button type=\"button\" class=\"btn btn-violet-soft\" disabled>violet-soft</button>\n            <button type=\"button\" class=\"btn btn-stone\" disabled>stone</button>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap align-items-center gap-2 mb-3\">\n    {% for color in backgroundColors %}\n        <button type=\"button\" class=\"btn btn-{{ color }}\">{{ color }}</button>\n    {% endfor %}\n</div>\n<div class=\"d-flex flex-wrap align-items-center gap-2 mb-3\">\n    {% for color in backgroundOutlineColors %}\n        <button type=\"button\" class=\"btn btn-outline-{{ color }}\">{{ color }}</button>\n    {% endfor %}\n</div>\n<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    {% for color in backgroundColors %}\n        <button type=\"button\" class=\"btn btn-{{ color }}\" disabled>{{ color }}</button>\n    {% endfor %}\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
            <button type="button" class="btn btn-orange-soft">orange-soft</button>
            <button type="button" class="btn btn-blue">blue</button>
            <button type="button" class="btn btn-blue-soft">blue-soft</button>
            <button type="button" class="btn btn-red">red</button>
            <button type="button" class="btn btn-red-soft">red-soft</button>
            <button type="button" class="btn btn-green">green</button>
            <button type="button" class="btn btn-green-soft">green-soft</button>
            <button type="button" class="btn btn-violet">violet</button>
            <button type="button" class="btn btn-violet-soft">violet-soft</button>
            <button type="button" class="btn btn-stone">stone</button>
    </div>
<div class="d-flex flex-wrap align-items-center gap-2 mb-3">
            <button type="button" class="btn btn-outline-blue">blue</button>
            <button type="button" class="btn btn-outline-red">red</button>
            <button type="button" class="btn btn-outline-green">green</button>
            <button type="button" class="btn btn-outline-violet">violet</button>
    </div>
<div class="d-flex flex-wrap align-items-center gap-2">
            <button type="button" class="btn btn-orange-soft" disabled="">orange-soft</button>
            <button type="button" class="btn btn-blue" disabled="">blue</button>
            <button type="button" class="btn btn-blue-soft" disabled="">blue-soft</button>
            <button type="button" class="btn btn-red" disabled="">red</button>
            <button type="button" class="btn btn-red-soft" disabled="">red-soft</button>
            <button type="button" class="btn btn-green" disabled="">green</button>
            <button type="button" class="btn btn-green-soft" disabled="">green-soft</button>
            <button type="button" class="btn btn-violet" disabled="">violet</button>
            <button type="button" class="btn btn-violet-soft" disabled="">violet-soft</button>
            <button type="button" class="btn btn-stone" disabled="">stone</button>
    </div>


`),
};

export const Sizes = {
    name: "Sizes and disabled",
    parameters: {"docs": {"description": {"story": "`.btn-lg`, `.btn-sm`, `.btn-xs` and the `disabled` attribute. `.btn-sm` has the small text and is 2rem high, as a `.form-control-sm` beside it; `.btn-xs` is lower still and of normal weight, for rows and toolbars."}, "source": {"code": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <button type=\"button\" class=\"btn btn-primary btn-lg\">Report an issue</button>\n    <button type=\"button\" class=\"btn btn-primary\">Report an issue</button>\n    <button type=\"button\" class=\"btn btn-primary btn-sm\">Report an issue</button>\n    <button type=\"button\" class=\"btn btn-primary btn-xs\">Report an issue</button>\n    <button type=\"button\" class=\"btn btn-primary\" disabled>Report an issue</button>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <button type=\"button\" class=\"btn btn-primary btn-lg\">Report an issue</button>\n    <button type=\"button\" class=\"btn btn-primary\">Report an issue</button>\n    <button type=\"button\" class=\"btn btn-primary btn-sm\">Report an issue</button>\n    <button type=\"button\" class=\"btn btn-primary btn-xs\">Report an issue</button>\n    <button type=\"button\" class=\"btn btn-primary\" disabled>Report an issue</button>\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap align-items-center gap-2">
    <button type="button" class="btn btn-primary btn-lg">Report an issue</button>
    <button type="button" class="btn btn-primary">Report an issue</button>
    <button type="button" class="btn btn-primary btn-sm">Report an issue</button>
    <button type="button" class="btn btn-primary btn-xs">Report an issue</button>
    <button type="button" class="btn btn-primary" disabled="">Report an issue</button>
</div>


`),
};

export const Compact = {
    name: "Compact",
    parameters: {"docs": {"description": {"story": "`.btn-xs` for actions inside table rows, row lists and toolbars: small text of normal weight, as high as a `.status` beside it. It works with every color and `.btn-link`. Keep `.btn-sm` and the default size for the actions of a page or a form."}, "source": {"code": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <span class=\"status status-success\">Scheduled</span>\n    <button type=\"button\" class=\"btn btn-default btn-xs\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-play\"></use></svg></span></span> Run now</button>\n    <button type=\"button\" class=\"btn btn-default btn-xs\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-pause\"></use></svg></span></span> Pause</button>\n    <button type=\"button\" class=\"btn btn-primary btn-xs\">Compare</button>\n    <button type=\"button\" class=\"btn btn-danger btn-xs\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-ban\"></use></svg></span></span> Exclude</button>\n    <button type=\"button\" class=\"btn btn-link btn-xs\">Details</button>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <span class=\"status status-success\">Scheduled</span>\n    <button type=\"button\" class=\"btn btn-default btn-xs\">{{ icon('actions-play') }} Run now</button>\n    <button type=\"button\" class=\"btn btn-default btn-xs\">{{ icon('actions-pause') }} Pause</button>\n    <button type=\"button\" class=\"btn btn-primary btn-xs\">Compare</button>\n    <button type=\"button\" class=\"btn btn-danger btn-xs\">{{ icon('actions-ban') }} Exclude</button>\n    <button type=\"button\" class=\"btn btn-link btn-xs\">Details</button>\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap align-items-center gap-2">
    <span class="status status-success">Scheduled</span>
    <button type="button" class="btn btn-default btn-xs"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-play"></use></svg></span></span> Run now</button>
    <button type="button" class="btn btn-default btn-xs"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-pause"></use></svg></span></span> Pause</button>
    <button type="button" class="btn btn-primary btn-xs">Compare</button>
    <button type="button" class="btn btn-danger btn-xs"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-ban"></use></svg></span></span> Exclude</button>
    <button type="button" class="btn btn-link btn-xs">Details</button>
</div>


`),
};

export const Pill = {
    name: "Pill",
    parameters: {"docs": {"description": {"story": "`.btn-pill` is a pill-shaped button for a toolbar beside a `.toggle-group` or a `.live-toggle`: white, the border of a field, normal weight, the same shape and height."}, "source": {"code": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <div class=\"toggle-group\" role=\"group\" aria-label=\"View\">\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Chart</button>\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Table</button>\n    </div>\n    <button type=\"button\" class=\"btn btn-pill\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-pause\"></use></svg></span></span> Pause all</button>\n    <a class=\"btn btn-pill\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-download\"></use></svg></span></span> Export</a>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <div class=\"toggle-group\" role=\"group\" aria-label=\"View\">\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"true\">Chart</button>\n        <button type=\"button\" class=\"toggle-item\" aria-pressed=\"false\">Table</button>\n    </div>\n    <button type=\"button\" class=\"btn btn-pill\">{{ icon('actions-pause') }} Pause all</button>\n    <a class=\"btn btn-pill\" href=\"#\">{{ icon('actions-download') }} Export</a>\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap align-items-center gap-2">
    <div class="toggle-group" role="group" aria-label="View">
        <button type="button" class="toggle-item" aria-pressed="true">Chart</button>
        <button type="button" class="toggle-item" aria-pressed="false">Table</button>
    </div>
    <button type="button" class="btn btn-pill"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-pause"></use></svg></span></span> Pause all</button>
    <a class="btn btn-pill" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-download"></use></svg></span></span> Export</a>
</div>


`),
};

export const Toggle = {
    name: "On and off",
    parameters: {"docs": {"description": {"story": "`.btn-toggle` is a button that is on or off, such as \"Follow\"; `aria-pressed` says which. Off (`\"false\"`) it is solid blue, a call to act; on (`\"true\"`) it steps back: white, a gray border, blue text, like the other states. Change the icon and the label with the state, for example an eye and \"Follow\", a check and \"Following\". `disabled` while the change is on its way keeps the colors, so the text stays readable, and shows a waiting cursor. With `.btn-pill` it is a pill, otherwise it takes the size classes of a button."}, "source": {"code": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <button type=\"button\" class=\"btn btn-pill btn-toggle\" aria-pressed=\"false\" title=\"Follow Jane Doe\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span><span>Follow</span></button>\n    <button type=\"button\" class=\"btn btn-pill btn-toggle\" aria-pressed=\"true\" title=\"Stop following Jane Doe\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span><span>Following</span></button>\n    <button type=\"button\" class=\"btn btn-pill btn-toggle\" aria-pressed=\"false\" disabled><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span><span>Follow</span></button>\n    <button type=\"button\" class=\"btn btn-pill btn-toggle\" aria-pressed=\"true\" disabled><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span><span>Following</span></button>\n    <button type=\"button\" class=\"btn btn-sm btn-toggle\" aria-pressed=\"false\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span><span>Follow</span></button>\n    <button type=\"button\" class=\"btn btn-sm btn-toggle\" aria-pressed=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span><span>Following</span></button>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap align-items-center gap-2\">\n    <button type=\"button\" class=\"btn btn-pill btn-toggle\" aria-pressed=\"false\" title=\"Follow {{ follow.name }}\">{{ icon('actions-eye') }}<span>Follow</span></button>\n    <button type=\"button\" class=\"btn btn-pill btn-toggle\" aria-pressed=\"true\" title=\"Stop following {{ follow.name }}\">{{ icon('actions-check') }}<span>Following</span></button>\n    <button type=\"button\" class=\"btn btn-pill btn-toggle\" aria-pressed=\"false\" disabled>{{ icon('actions-eye') }}<span>Follow</span></button>\n    <button type=\"button\" class=\"btn btn-pill btn-toggle\" aria-pressed=\"true\" disabled>{{ icon('actions-check') }}<span>Following</span></button>\n    <button type=\"button\" class=\"btn btn-sm btn-toggle\" aria-pressed=\"false\">{{ icon('actions-eye') }}<span>Follow</span></button>\n    <button type=\"button\" class=\"btn btn-sm btn-toggle\" aria-pressed=\"true\">{{ icon('actions-check') }}<span>Following</span></button>\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap align-items-center gap-2">
    <button type="button" class="btn btn-pill btn-toggle" aria-pressed="false" title="Follow Jane Doe"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span><span>Follow</span></button>
    <button type="button" class="btn btn-pill btn-toggle" aria-pressed="true" title="Stop following Jane Doe"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span><span>Following</span></button>
    <button type="button" class="btn btn-pill btn-toggle" aria-pressed="false" disabled=""><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span><span>Follow</span></button>
    <button type="button" class="btn btn-pill btn-toggle" aria-pressed="true" disabled=""><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span><span>Following</span></button>
    <button type="button" class="btn btn-sm btn-toggle" aria-pressed="false"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span><span>Follow</span></button>
    <button type="button" class="btn btn-sm btn-toggle" aria-pressed="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span><span>Following</span></button>
</div>


`),
};

export const ToggleCard = {
    name: "In context: follow a person",
    parameters: {"docs": {"description": {"story": "A `.btn-pill.btn-toggle` as the `.info-card-action` of an info card."}, "source": {"code": "<section class=\"info-card\" aria-label=\"Activity of Jane Doe\">\n    <div class=\"info-card-head\">\n        <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"48\" height=\"48\" alt=\"\">\n        <span class=\"info-card-who\">\n            <h2 class=\"info-card-name\">Jane Doe</h2>\n            <span class=\"info-card-meta\">jdoe · 312 events in this time window</span>\n        </span>\n        <button type=\"button\" class=\"btn btn-pill btn-toggle info-card-action\" aria-pressed=\"true\" title=\"Stop following Jane Doe\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span><span>Following</span></button>\n    </div>\n</section>", "language": "html"}}, "hottie": {"twig": "<section class=\"info-card\" aria-label=\"Activity of {{ follow.name }}\">\n    <div class=\"info-card-head\">\n        <img class=\"avatar\" src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" width=\"48\" height=\"48\" alt=\"\">\n        <span class=\"info-card-who\">\n            <h2 class=\"info-card-name\">{{ follow.name }}</h2>\n            <span class=\"info-card-meta\">{{ follow.meta }}</span>\n        </span>\n        <button type=\"button\" class=\"btn btn-pill btn-toggle info-card-action\" aria-pressed=\"true\" title=\"Stop following {{ follow.name }}\">{{ icon('actions-check') }}<span>Following</span></button>\n    </div>\n</section>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <section class="info-card" aria-label="Activity of Jane Doe">
    <div class="info-card-head">
        <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="48" height="48" alt="">
        <span class="info-card-who">
            <h2 class="info-card-name">Jane Doe</h2>
            <span class="info-card-meta">jdoe · 312 events in this time window</span>
        </span>
        <button type="button" class="btn btn-pill btn-toggle info-card-action" aria-pressed="true" title="Stop following Jane Doe"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span><span>Following</span></button>
    </div>
</section>


`),
};

export const Busy = {
    name: "On its way",
    parameters: {"docs": {"description": {"story": "`aria-busy=\"true\"` dims a button whose action is on its way. `.pending-note` says so where the buttons were, with a spinner icon and `role=\"status\"`."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-3 align-items-center\">\n    <button type=\"submit\" class=\"btn btn-xs btn-default\" aria-busy=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-play\"></use></svg></span></span><span>Run now</span></button>\n    <span class=\"pending-note\" role=\"status\"><span class=\"icon icon-size-auto icon-state-default icon-spin\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle\"></use></svg></span></span><span>Stopping within seconds: paused by mmuster</span></span>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-3 align-items-center\">\n    <button type=\"submit\" class=\"btn btn-xs btn-default\" aria-busy=\"true\">{{ icon('actions-play') }}<span>{{ busy.action }}</span></button>\n    <span class=\"pending-note\" role=\"status\">{{ icon('spinner-circle') }}<span>{{ busy.pending }}</span></span>\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-3 align-items-center">
    <button type="submit" class="btn btn-xs btn-default" aria-busy="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-play"></use></svg></span></span><span>Run now</span></button>
    <span class="pending-note" role="status"><span class="icon icon-size-auto icon-state-default icon-spin"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle"></use></svg></span></span><span>Stopping within seconds: paused by mmuster</span></span>
</div>


`),
};

export const BusySwap = {
    name: "On its way, with a spinner",
    parameters: {"docs": {"description": {"story": "Inside a button, `.btn-when-busy` shows only while `aria-busy=\"true\"` is set and `.btn-when-idle` only while it is not: the spinner takes the place of the icon, and the button keeps its size. A script sets `aria-busy` and `disabled`, nothing else; disabled, the button is gray and not faded. `icon('spinner-circle')` turns by itself."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-3 align-items-center\">\n            <button type=\"button\" class=\"btn btn-default\">\n            <span class=\"btn-when-busy\"><span class=\"icon icon-size-auto icon-state-default icon-spin\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle\"></use></svg></span></span></span>\n            <span class=\"btn-when-idle\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh\"></use></svg></span></span></span>\n            <span>Refresh</span>\n        </button>\n            <button type=\"button\" class=\"btn btn-default\" aria-busy=\"true\" disabled>\n            <span class=\"btn-when-busy\"><span class=\"icon icon-size-auto icon-state-default icon-spin\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle\"></use></svg></span></span></span>\n            <span class=\"btn-when-idle\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh\"></use></svg></span></span></span>\n            <span>Refresh</span>\n        </button>\n                <button type=\"button\" class=\"btn btn-primary\">\n            <span class=\"btn-when-busy\"><span class=\"icon icon-size-auto icon-state-default icon-spin\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle\"></use></svg></span></span></span>\n            <span class=\"btn-when-idle\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh\"></use></svg></span></span></span>\n            <span>Refresh</span>\n        </button>\n            <button type=\"button\" class=\"btn btn-primary\" aria-busy=\"true\" disabled>\n            <span class=\"btn-when-busy\"><span class=\"icon icon-size-auto icon-state-default icon-spin\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle\"></use></svg></span></span></span>\n            <span class=\"btn-when-idle\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh\"></use></svg></span></span></span>\n            <span>Refresh</span>\n        </button>\n                <button type=\"button\" class=\"btn btn-light\" title=\"Refresh\">\n            <span class=\"btn-when-busy\"><span class=\"icon icon-size-auto icon-state-default icon-spin\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle\"></use></svg></span></span></span>\n            <span class=\"btn-when-idle\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh\"></use></svg></span></span></span>\n        </button>\n            <button type=\"button\" class=\"btn btn-light\" title=\"Refresh\" aria-busy=\"true\" disabled>\n            <span class=\"btn-when-busy\"><span class=\"icon icon-size-auto icon-state-default icon-spin\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle\"></use></svg></span></span></span>\n            <span class=\"btn-when-idle\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh\"></use></svg></span></span></span>\n        </button>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-3 align-items-center\">\n    {% for state in [false, true] %}\n        <button type=\"button\" class=\"btn btn-default\"{% if state %} aria-busy=\"true\" disabled{% endif %}>\n            <span class=\"btn-when-busy\">{{ icon('spinner-circle') }}</span>\n            <span class=\"btn-when-idle\">{{ icon('actions-refresh') }}</span>\n            <span>{{ busy.swap }}</span>\n        </button>\n    {% endfor %}\n    {% for state in [false, true] %}\n        <button type=\"button\" class=\"btn btn-primary\"{% if state %} aria-busy=\"true\" disabled{% endif %}>\n            <span class=\"btn-when-busy\">{{ icon('spinner-circle') }}</span>\n            <span class=\"btn-when-idle\">{{ icon('actions-refresh') }}</span>\n            <span>{{ busy.swap }}</span>\n        </button>\n    {% endfor %}\n    {% for state in [false, true] %}\n        <button type=\"button\" class=\"btn btn-light\" title=\"{{ busy.swap }}\"{% if state %} aria-busy=\"true\" disabled{% endif %}>\n            <span class=\"btn-when-busy\">{{ icon('spinner-circle') }}</span>\n            <span class=\"btn-when-idle\">{{ icon('actions-refresh') }}</span>\n        </button>\n    {% endfor %}\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-3 align-items-center">
            <button type="button" class="btn btn-default">
            <span class="btn-when-busy"><span class="icon icon-size-auto icon-state-default icon-spin"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle"></use></svg></span></span></span>
            <span class="btn-when-idle"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh"></use></svg></span></span></span>
            <span>Refresh</span>
        </button>
            <button type="button" class="btn btn-default" aria-busy="true" disabled="">
            <span class="btn-when-busy"><span class="icon icon-size-auto icon-state-default icon-spin"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle"></use></svg></span></span></span>
            <span class="btn-when-idle"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh"></use></svg></span></span></span>
            <span>Refresh</span>
        </button>
                <button type="button" class="btn btn-primary">
            <span class="btn-when-busy"><span class="icon icon-size-auto icon-state-default icon-spin"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle"></use></svg></span></span></span>
            <span class="btn-when-idle"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh"></use></svg></span></span></span>
            <span>Refresh</span>
        </button>
            <button type="button" class="btn btn-primary" aria-busy="true" disabled="">
            <span class="btn-when-busy"><span class="icon icon-size-auto icon-state-default icon-spin"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle"></use></svg></span></span></span>
            <span class="btn-when-idle"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh"></use></svg></span></span></span>
            <span>Refresh</span>
        </button>
                <button type="button" class="btn btn-light" title="Refresh">
            <span class="btn-when-busy"><span class="icon icon-size-auto icon-state-default icon-spin"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle"></use></svg></span></span></span>
            <span class="btn-when-idle"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh"></use></svg></span></span></span>
        </button>
            <button type="button" class="btn btn-light" title="Refresh" aria-busy="true" disabled="">
            <span class="btn-when-busy"><span class="icon icon-size-auto icon-state-default icon-spin"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/spinner.2ceb97ea.svg#spinner-circle"></use></svg></span></span></span>
            <span class="btn-when-idle"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh"></use></svg></span></span></span>
        </button>
    </div>


`),
};

export const Split = {
    name: "Split button",
    parameters: {"docs": {"description": {"story": "A `.btn-group` of a button and a `.dropdown-toggle-split` with a dropdown for more ways of the same action. The toggle is as narrow as its arrow, and a line divides it from the button. Give the toggle a `.visually-hidden` label."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-3 align-items-center\">\n            <div class=\"btn-group\">\n            <a class=\"btn btn-primary\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span> Approve</a>\n            <button class=\"btn btn-primary dropdown-toggle dropdown-toggle-split\" type=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\"><span class=\"visually-hidden\">More ways to approve</span></button>\n            <ul class=\"dropdown-menu dropdown-menu-end\">\n                <li><a class=\"dropdown-item\" href=\"#\">Approve and notify</a></li>\n                <li><a class=\"dropdown-item\" href=\"#\">Approve all of this domain</a></li>\n            </ul>\n        </div>\n            <div class=\"btn-group\">\n            <a class=\"btn btn-success\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span> Approve</a>\n            <button class=\"btn btn-success dropdown-toggle dropdown-toggle-split\" type=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\"><span class=\"visually-hidden\">More ways to approve</span></button>\n            <ul class=\"dropdown-menu dropdown-menu-end\">\n                <li><a class=\"dropdown-item\" href=\"#\">Approve and notify</a></li>\n                <li><a class=\"dropdown-item\" href=\"#\">Approve all of this domain</a></li>\n            </ul>\n        </div>\n            <div class=\"btn-group\">\n            <a class=\"btn btn-default\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span> Approve</a>\n            <button class=\"btn btn-default dropdown-toggle dropdown-toggle-split\" type=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\"><span class=\"visually-hidden\">More ways to approve</span></button>\n            <ul class=\"dropdown-menu dropdown-menu-end\">\n                <li><a class=\"dropdown-item\" href=\"#\">Approve and notify</a></li>\n                <li><a class=\"dropdown-item\" href=\"#\">Approve all of this domain</a></li>\n            </ul>\n        </div>\n            <div class=\"btn-group\">\n            <a class=\"btn btn-outline-danger\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span> Approve</a>\n            <button class=\"btn btn-outline-danger dropdown-toggle dropdown-toggle-split\" type=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\"><span class=\"visually-hidden\">More ways to approve</span></button>\n            <ul class=\"dropdown-menu dropdown-menu-end\">\n                <li><a class=\"dropdown-item\" href=\"#\">Approve and notify</a></li>\n                <li><a class=\"dropdown-item\" href=\"#\">Approve all of this domain</a></li>\n            </ul>\n        </div>\n        <div class=\"btn-group\">\n        <a class=\"btn btn-sm btn-success\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span> Approve</a>\n        <button class=\"btn btn-sm btn-success dropdown-toggle dropdown-toggle-split\" type=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\"><span class=\"visually-hidden\">More ways to approve</span></button>\n        <ul class=\"dropdown-menu dropdown-menu-end\">\n            <li><a class=\"dropdown-item\" href=\"#\">Approve and notify</a></li>\n        </ul>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-3 align-items-center\">\n    {% for class in ['btn-primary', 'btn-success', 'btn-default', 'btn-outline-danger'] %}\n        <div class=\"btn-group\">\n            <a class=\"btn {{ class }}\" href=\"#\">{{ icon('actions-check') }} Approve</a>\n            <button class=\"btn {{ class }} dropdown-toggle dropdown-toggle-split\" type=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\"><span class=\"visually-hidden\">More ways to approve</span></button>\n            <ul class=\"dropdown-menu dropdown-menu-end\">\n                <li><a class=\"dropdown-item\" href=\"#\">Approve and notify</a></li>\n                <li><a class=\"dropdown-item\" href=\"#\">Approve all of this domain</a></li>\n            </ul>\n        </div>\n    {% endfor %}\n    <div class=\"btn-group\">\n        <a class=\"btn btn-sm btn-success\" href=\"#\">{{ icon('actions-check') }} Approve</a>\n        <button class=\"btn btn-sm btn-success dropdown-toggle dropdown-toggle-split\" type=\"button\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\"><span class=\"visually-hidden\">More ways to approve</span></button>\n        <ul class=\"dropdown-menu dropdown-menu-end\">\n            <li><a class=\"dropdown-item\" href=\"#\">Approve and notify</a></li>\n        </ul>\n    </div>\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-3 align-items-center">
            <div class="btn-group">
            <a class="btn btn-primary" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span> Approve</a>
            <button class="btn btn-primary dropdown-toggle dropdown-toggle-split" type="button" data-bs-toggle="dropdown" aria-expanded="false"><span class="visually-hidden">More ways to approve</span></button>
            <ul class="dropdown-menu dropdown-menu-end">
                <li><a class="dropdown-item" href="#">Approve and notify</a></li>
                <li><a class="dropdown-item" href="#">Approve all of this domain</a></li>
            </ul>
        </div>
            <div class="btn-group">
            <a class="btn btn-success" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span> Approve</a>
            <button class="btn btn-success dropdown-toggle dropdown-toggle-split" type="button" data-bs-toggle="dropdown" aria-expanded="false"><span class="visually-hidden">More ways to approve</span></button>
            <ul class="dropdown-menu dropdown-menu-end">
                <li><a class="dropdown-item" href="#">Approve and notify</a></li>
                <li><a class="dropdown-item" href="#">Approve all of this domain</a></li>
            </ul>
        </div>
            <div class="btn-group">
            <a class="btn btn-default" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span> Approve</a>
            <button class="btn btn-default dropdown-toggle dropdown-toggle-split" type="button" data-bs-toggle="dropdown" aria-expanded="false"><span class="visually-hidden">More ways to approve</span></button>
            <ul class="dropdown-menu dropdown-menu-end">
                <li><a class="dropdown-item" href="#">Approve and notify</a></li>
                <li><a class="dropdown-item" href="#">Approve all of this domain</a></li>
            </ul>
        </div>
            <div class="btn-group">
            <a class="btn btn-outline-danger" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span> Approve</a>
            <button class="btn btn-outline-danger dropdown-toggle dropdown-toggle-split" type="button" data-bs-toggle="dropdown" aria-expanded="false"><span class="visually-hidden">More ways to approve</span></button>
            <ul class="dropdown-menu dropdown-menu-end">
                <li><a class="dropdown-item" href="#">Approve and notify</a></li>
                <li><a class="dropdown-item" href="#">Approve all of this domain</a></li>
            </ul>
        </div>
        <div class="btn-group">
        <a class="btn btn-sm btn-success" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span> Approve</a>
        <button class="btn btn-sm btn-success dropdown-toggle dropdown-toggle-split" type="button" data-bs-toggle="dropdown" aria-expanded="false"><span class="visually-hidden">More ways to approve</span></button>
        <ul class="dropdown-menu dropdown-menu-end">
            <li><a class="dropdown-item" href="#">Approve and notify</a></li>
        </ul>
    </div>
</div>


`),
};

export const Context = {
    name: "In context",
    parameters: {"docs": {"description": {"story": "Buttons and icon buttons as links, next to each other."}, "source": {"code": "<div class=\"d-flex gap-2\">\n    <a href=\"#\" class=\"btn btn-primary\">Submit patch</a>\n    <a href=\"#\" class=\"btn btn-outline-secondary\">Cancel</a>\n    <a href=\"#\" class=\"btn btn-light\" title=\"Edit\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit\"></use></svg></span></span></a>\n    <a href=\"#\" class=\"btn btn-light\" title=\"Delete\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-delete\"></use></svg></span></span></a>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex gap-2\">\n    <a href=\"#\" class=\"btn btn-primary\">Submit patch</a>\n    <a href=\"#\" class=\"btn btn-outline-secondary\">Cancel</a>\n    <a href=\"#\" class=\"btn btn-light\" title=\"Edit\">{{ icon('actions-document-edit') }}</a>\n    <a href=\"#\" class=\"btn btn-light\" title=\"Delete\">{{ icon('actions-delete') }}</a>\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ],\n    \"backgroundColors\": [\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundOutlineColors\": [\n        \"blue\",\n        \"red\",\n        \"green\",\n        \"violet\"\n    ],\n    \"busy\": {\n        \"action\": \"Run now\",\n        \"pending\": \"Stopping within seconds: paused by mmuster\",\n        \"swap\": \"Refresh\"\n    },\n    \"follow\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jdoe · 312 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex gap-2">
    <a href="#" class="btn btn-primary">Submit patch</a>
    <a href="#" class="btn btn-outline-secondary">Cancel</a>
    <a href="#" class="btn btn-light" title="Edit"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit"></use></svg></span></span></a>
    <a href="#" class="btn btn-light" title="Delete"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-delete"></use></svg></span></span></a>
</div>


`),
};

export const ToggleButton = {
    name: "Toggle button",
    parameters: { docs: { description: { story: "A button with `data-bs-toggle=\"button\"` switches `.active` and `aria-pressed` on click." } } },
    render: () => fragment(`
<div class="d-flex gap-2">
    <button type="button" class="btn btn-default" data-bs-toggle="button" aria-pressed="false">Watch issue</button>
    <button type="button" class="btn btn-primary active" data-bs-toggle="button" aria-pressed="true">Subscribed</button>
</div>`),
};

export const ContentHorizontal = {
    decorators: [(story) => `<div class="editorial">${story()}</div>`],
    name: 'Buttons in a row',
    parameters: { docs: { description: { story: '`.buttons-group.buttons-horizontal`, here centred.' } } },
    render: () => `
<div class="buttons-group buttons-horizontal buttons-center">
    <a href="#" title="Products &amp; Services" class="btn btn-primary"><span class="btn-text">Products &amp; Services</span></a>
    <a href="#" title="Learn More About TYPO3" class="btn btn-default"><span class="btn-text">Learn More About TYPO3</span></a>
</div>
`,
};


export const ContentVertical = {
    decorators: [(story) => `<div class="editorial">${story()}</div>`],
    name: 'Buttons in a column',
    parameters: { docs: { description: { story: '`.buttons-group.buttons-vertical.buttons-block` with an icon in front.' } } },
    render: () => `
<div class="buttons-group buttons-vertical buttons-block" style="max-width: 18rem">
    <a href="#" title="Discover TYPO3 Suite" class="btn btn-primary"><span class="btn-icon">${icon('actions-chevron-end')}</span><span class="btn-text">Discover TYPO3 Suite</span></a>
    <a href="#" title="Find a Partner for Suite Access" class="btn btn-default"><span class="btn-icon">${icon('actions-chevron-end')}</span><span class="btn-text">Find a Partner for Suite Access</span></a>
</div>
`,
};


export const ContentIcongroup = {
    decorators: [(story) => `<div class="editorial">${story()}</div>`],
    name: 'Icon group',
    parameters: { docs: { description: { story: '`.icongroup` with the colours and sizes editors pick per item. Without a colour an icon takes the text colour.' } } },
    render: () => `
<div class="icongroup icongroup-align-left icongroup-columns-2 icongroup-iconposition-left-center">
    <div class="icongroup-item">
        <div class="icongroup-item-icon icongroup-item-icon-color-blue icongroup-item-icon-size-small">
            ${icon('actions-globe')}
        </div>
        <div class="icongroup-item-text">
            <h2 class="icongroup-item-text-header"><a href="#" title="Website">Website</a></h2>
        </div>
    </div>
    <div class="icongroup-item">
        <div class="icongroup-item-icon icongroup-item-icon-color-red icongroup-item-icon-size-small">
            ${icon('actions-envelope')}
        </div>
        <div class="icongroup-item-text">
            <h2 class="icongroup-item-text-header"><a href="#" title="Newsletter">Newsletter</a></h2>
        </div>
    </div>
    <div class="icongroup-item">
        <div class="icongroup-item-icon icongroup-item-icon-color-violet icongroup-item-icon-size-medium">
            ${icon('actions-link')}
        </div>
        <div class="icongroup-item-text">
            <h2 class="icongroup-item-text-header"><a href="#" title="Links">Links</a></h2>
        </div>
    </div>
    <div class="icongroup-item">
        <div class="icongroup-item-icon icongroup-item-icon-size-large">
            ${icon('actions-link')}
        </div>
        <div class="icongroup-item-text">
            <h2 class="icongroup-item-text-header"><a href="#" title="Without a colour">Without a colour</a></h2>
        </div>
    </div>
</div>
`,
};
