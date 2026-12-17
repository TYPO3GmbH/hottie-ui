import { fragment } from '../helpers.js';

export default {
    title: "Components/Avatar",
    parameters: { docs: { description: { component: "The round picture of a person, from Gravatar." } } },
};

export const Sizes = {
    name: "Sizes",
    parameters: {"docs": {"description": {"story": "`img.avatar` takes its size from `width` and `height`. The applications use 24, 32, 40 and 48 pixels. `{{ avatar(email, size) }}` renders the image with the Gravatar of an email address, `avatarUrl()` only its URL. The demos use the placeholder image."}, "source": {"code": "<div class=\"d-flex align-items-center gap-3\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"24\" height=\"24\" alt=\"\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"48\" height=\"48\" alt=\"\">\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex align-items-center gap-3\">\n    {% for size in sizes %}\n        <img class=\"avatar\" src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" width=\"{{ size }}\" height=\"{{ size }}\" alt=\"\">\n    {% endfor %}\n</div>", "data": "{\n    \"sizes\": [\n        24,\n        32,\n        40,\n        48\n    ],\n    \"people\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"count\": 42\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"count\": 17\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"count\": 9\n        }\n    ],\n    \"stack\": [\n        \"Benni Mack\",\n        \"Lina Wolf\",\n        \"Oliver Hader\",\n        \"Sybille Peters\",\n        \"Stefan Bürk\",\n        \"Torben Hansen\",\n        \"Wouter Wolters\"\n    ],\n    \"following\": {\n        \"count\": 7,\n        \"events\": \"1,284 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex align-items-center gap-3">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="24" height="24" alt="">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="48" height="48" alt="">
    </div>


`),
};

export const List = {
    name: "Beside a name",
    parameters: {"docs": {"description": {"story": "Leave `alt` empty when the name is next to the picture. The <a href=\"/styleguide/component/user\">user</a> component puts both together."}, "source": {"code": "<ul class=\"list-unstyled d-flex flex-column gap-2 mb-0\">\n            <li class=\"d-flex align-items-center gap-2\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\" loading=\"lazy\">\n            <span>Jane Doe</span>\n            <span class=\"text-muted ms-auto\">42</span>\n        </li>\n            <li class=\"d-flex align-items-center gap-2\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\" loading=\"lazy\">\n            <span>Lukas Berger</span>\n            <span class=\"text-muted ms-auto\">17</span>\n        </li>\n            <li class=\"d-flex align-items-center gap-2\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\" loading=\"lazy\">\n            <span>Mira Svensson</span>\n            <span class=\"text-muted ms-auto\">9</span>\n        </li>\n    </ul>", "language": "html"}}, "hottie": {"twig": "<ul class=\"list-unstyled d-flex flex-column gap-2 mb-0\">\n    {% for person in people %}\n        <li class=\"d-flex align-items-center gap-2\">\n            <img class=\"avatar\" src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" width=\"32\" height=\"32\" alt=\"\" loading=\"lazy\">\n            <span>{{ person.name }}</span>\n            <span class=\"text-muted ms-auto\">{{ person.count }}</span>\n        </li>\n    {% endfor %}\n</ul>", "data": "{\n    \"sizes\": [\n        24,\n        32,\n        40,\n        48\n    ],\n    \"people\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"count\": 42\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"count\": 17\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"count\": 9\n        }\n    ],\n    \"stack\": [\n        \"Benni Mack\",\n        \"Lina Wolf\",\n        \"Oliver Hader\",\n        \"Sybille Peters\",\n        \"Stefan Bürk\",\n        \"Torben Hansen\",\n        \"Wouter Wolters\"\n    ],\n    \"following\": {\n        \"count\": 7,\n        \"events\": \"1,284 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
            <li class="d-flex align-items-center gap-2">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="" loading="lazy">
            <span>Jane Doe</span>
            <span class="text-muted ms-auto">42</span>
        </li>
            <li class="d-flex align-items-center gap-2">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="" loading="lazy">
            <span>Lukas Berger</span>
            <span class="text-muted ms-auto">17</span>
        </li>
            <li class="d-flex align-items-center gap-2">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="" loading="lazy">
            <span>Mira Svensson</span>
            <span class="text-muted ms-auto">9</span>
        </li>
    </ul>


`),
};

export const Stack = {
    name: "Stack",
    parameters: {"docs": {"description": {"story": "`.avatar-stack` overlaps round avatars with a white ring: 24px each, half a rem over the one before. `.avatar-stack-lg` takes avatars of 40px, three quarters of a rem over each other. `.avatar-stack-more` is the \"+N\" bubble at the end. Name the people in the `title` of the stack or in the `alt` of each image, or hide the stack with `aria-hidden` when the text beside it says who they are."}, "source": {"code": "<div class=\"d-flex flex-column gap-3\">\n    <span class=\"avatar-stack\" title=\"Benni Mack, Lina Wolf, Oliver Hader, Sybille Peters, Stefan Bürk, Torben Hansen, Wouter Wolters\">\n                    <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"24\" height=\"24\" alt=\"Benni Mack\">\n                    <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"24\" height=\"24\" alt=\"Lina Wolf\">\n                    <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"24\" height=\"24\" alt=\"Oliver Hader\">\n                <span class=\"avatar-stack-more\">+4</span>\n    </span>\n    <span class=\"avatar-stack avatar-stack-lg\" title=\"Benni Mack, Lina Wolf, Oliver Hader, Sybille Peters, Stefan Bürk, Torben Hansen, Wouter Wolters\">\n                    <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"Benni Mack\">\n                    <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"Lina Wolf\">\n                    <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"Oliver Hader\">\n                    <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"Sybille Peters\">\n                    <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"Stefan Bürk\">\n                <span class=\"avatar-stack-more\">+2</span>\n    </span>\n</div>", "language": "html"}}, "hottie": {"twig": "{% set src = asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') %}\n<div class=\"d-flex flex-column gap-3\">\n    <span class=\"avatar-stack\" title=\"{{ stack|join(', ') }}\">\n        {% for person in stack|slice(0, 3) %}\n            <img class=\"avatar\" src=\"{{ src }}\" width=\"24\" height=\"24\" alt=\"{{ person }}\">\n        {% endfor %}\n        <span class=\"avatar-stack-more\">+{{ stack|length - 3 }}</span>\n    </span>\n    <span class=\"avatar-stack avatar-stack-lg\" title=\"{{ stack|join(', ') }}\">\n        {% for person in stack|slice(0, 5) %}\n            <img class=\"avatar\" src=\"{{ src }}\" width=\"40\" height=\"40\" alt=\"{{ person }}\">\n        {% endfor %}\n        <span class=\"avatar-stack-more\">+{{ stack|length - 5 }}</span>\n    </span>\n</div>", "data": "{\n    \"sizes\": [\n        24,\n        32,\n        40,\n        48\n    ],\n    \"people\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"count\": 42\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"count\": 17\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"count\": 9\n        }\n    ],\n    \"stack\": [\n        \"Benni Mack\",\n        \"Lina Wolf\",\n        \"Oliver Hader\",\n        \"Sybille Peters\",\n        \"Stefan Bürk\",\n        \"Torben Hansen\",\n        \"Wouter Wolters\"\n    ],\n    \"following\": {\n        \"count\": 7,\n        \"events\": \"1,284 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-3">
    <span class="avatar-stack" title="Benni Mack, Lina Wolf, Oliver Hader, Sybille Peters, Stefan Bürk, Torben Hansen, Wouter Wolters">
                    <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="24" height="24" alt="Benni Mack">
                    <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="24" height="24" alt="Lina Wolf">
                    <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="24" height="24" alt="Oliver Hader">
                <span class="avatar-stack-more">+4</span>
    </span>
    <span class="avatar-stack avatar-stack-lg" title="Benni Mack, Lina Wolf, Oliver Hader, Sybille Peters, Stefan Bürk, Torben Hansen, Wouter Wolters">
                    <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="Benni Mack">
                    <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="Lina Wolf">
                    <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="Oliver Hader">
                    <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="Sybille Peters">
                    <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="Stefan Bürk">
                <span class="avatar-stack-more">+2</span>
    </span>
</div>


`),
};

export const StackCard = {
    name: "In context: the head of a card",
    parameters: {"docs": {"description": {"story": "A large stack in the `.info-card-head` of an <a href=\"/styleguide/component/infocard\">info card</a>, in the place of the avatar of one person."}, "source": {"code": "<section class=\"info-card\" aria-label=\"People you follow\">\n    <div class=\"info-card-head\">\n        <span class=\"avatar-stack avatar-stack-lg\" aria-hidden=\"true\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"40\" height=\"40\" alt=\"\">\n                    </span>\n        <span class=\"info-card-who\">\n            <h2 class=\"info-card-name\">People you follow</h2>\n            <span class=\"info-card-meta\">7 people · 1,284 events in this time window</span>\n        </span>\n        <a class=\"btn btn-pill info-card-action\" href=\"#\">Manage</a>\n    </div>\n</section>", "language": "html"}}, "hottie": {"twig": "{% set src = asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') %}\n<section class=\"info-card\" aria-label=\"People you follow\">\n    <div class=\"info-card-head\">\n        <span class=\"avatar-stack avatar-stack-lg\" aria-hidden=\"true\">\n            {% for person in stack|slice(0, 5) %}\n                <img class=\"avatar\" src=\"{{ src }}\" width=\"40\" height=\"40\" alt=\"\">\n            {% endfor %}\n        </span>\n        <span class=\"info-card-who\">\n            <h2 class=\"info-card-name\">People you follow</h2>\n            <span class=\"info-card-meta\">{{ following.count }} people · {{ following.events }}</span>\n        </span>\n        <a class=\"btn btn-pill info-card-action\" href=\"#\">Manage</a>\n    </div>\n</section>", "data": "{\n    \"sizes\": [\n        24,\n        32,\n        40,\n        48\n    ],\n    \"people\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"count\": 42\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"count\": 17\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"count\": 9\n        }\n    ],\n    \"stack\": [\n        \"Benni Mack\",\n        \"Lina Wolf\",\n        \"Oliver Hader\",\n        \"Sybille Peters\",\n        \"Stefan Bürk\",\n        \"Torben Hansen\",\n        \"Wouter Wolters\"\n    ],\n    \"following\": {\n        \"count\": 7,\n        \"events\": \"1,284 events in this time window\"\n    }\n}"}},
    render: () => fragment(`
                <section class="info-card" aria-label="People you follow">
    <div class="info-card-head">
        <span class="avatar-stack avatar-stack-lg" aria-hidden="true">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="40" height="40" alt="">
                    </span>
        <span class="info-card-who">
            <h2 class="info-card-name">People you follow</h2>
            <span class="info-card-meta">7 people · 1,284 events in this time window</span>
        </span>
        <a class="btn btn-pill info-card-action" href="#">Manage</a>
    </div>
</section>


`),
};

export const Status = {
    name: "Status",
    parameters: {
        docs: { description: { story: "A dot on the avatar tells whether someone is there: `.avatar-status` in an `.avatar-container`, gray by default, `.is-online` or `.is-offline`. Say it in words as well." } },
    },
    render: () => fragment(`
<div class="d-flex gap-3">
    <span class="avatar-container"><span class="avatar-initials" style="--avatar-size: 2.5rem">BM</span><span class="avatar-status is-online" title="Connected"></span></span>
    <span class="avatar-container"><span class="avatar-initials" style="--avatar-size: 2.5rem">SP</span><span class="avatar-status is-offline" title="Disconnected"></span></span>
    <span class="avatar-container"><span class="avatar-initials" style="--avatar-size: 2.5rem">LW</span><span class="avatar-status" title="Not started"></span></span>
</div>`),
};
