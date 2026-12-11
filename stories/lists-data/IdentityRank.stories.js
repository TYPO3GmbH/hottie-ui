import { fragment } from '../helpers.js';

export default {
    title: "Lists & data/Identity & rank",
    parameters: { docs: { description: { component: "A person with a name and a key, the place in a ranking and how it moved, and the sign of two matching names.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`identity`)." } } },
};

export const Identity = {
    name: "Identity",
    parameters: {"docs": {"description": {"story": "`.identity` with an avatar and `.identity-text`: the `.identity-name` and the `.identity-key` (a username or an address) below it."}, "source": {"code": "<div class=\"d-flex flex-column gap-3 align-items-start\">\n            <a class=\"identity\" href=\"#\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\">\n            <span class=\"identity-text\">\n                <span class=\"identity-name\">Jane Doe</span>\n                <span class=\"identity-key\">jane.doe</span>\n            </span>\n        </a>\n            <a class=\"identity\" href=\"#\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\">\n            <span class=\"identity-text\">\n                <span class=\"identity-name\">Lukas Berger</span>\n                <span class=\"identity-key\">lukas.berger@example.org</span>\n            </span>\n        </a>\n            <a class=\"identity\" href=\"#\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\">\n            <span class=\"identity-text\">\n                <span class=\"identity-name\">Mira Svensson</span>\n                <span class=\"identity-key\">msvensson</span>\n            </span>\n        </a>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-3 align-items-start\">\n    {% for person in people %}\n        <a class=\"identity\" href=\"#\">\n            <img class=\"avatar\" src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" width=\"32\" height=\"32\" alt=\"\">\n            <span class=\"identity-text\">\n                <span class=\"identity-name\">{{ person.name }}</span>\n                <span class=\"identity-key\">{{ person.key }}</span>\n            </span>\n        </a>\n    {% endfor %}\n</div>", "data": "{\n    \"people\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\"\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger@example.org\"\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\"\n        }\n    ],\n    \"accounts\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"did\": \"1,284 events, last 2026\",\n            \"link\": null\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"forge:36415\",\n            \"did\": \"Not found (404)\",\n            \"link\": {\n                \"label\": \"forge:36415\",\n                \"title\": \"The user on Forge\"\n            }\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"did\": null,\n            \"link\": {\n                \"label\": \"my.typo3.org\",\n                \"title\": \"The profile on my.typo3.org\"\n            }\n        }\n    ],\n    \"ranking\": [\n        {\n            \"place\": 1,\n            \"move\": 2,\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger\",\n            \"closed\": 48,\n            \"merged\": 71,\n            \"comments\": 312\n        },\n        {\n            \"place\": 2,\n            \"move\": -1,\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"closed\": 52,\n            \"merged\": 64,\n            \"comments\": 405\n        },\n        {\n            \"place\": 3,\n            \"move\": 0,\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"closed\": 37,\n            \"merged\": 55,\n            \"comments\": 198\n        },\n        {\n            \"place\": 4,\n            \"move\": null,\n            \"name\": \"Tomas Novak\",\n            \"key\": \"tnovak\",\n            \"closed\": 21,\n            \"merged\": 33,\n            \"comments\": 87\n        },\n        {\n            \"place\": 5,\n            \"move\": -2,\n            \"name\": \"Anna Keller\",\n            \"key\": \"akeller\",\n            \"closed\": 19,\n            \"merged\": 28,\n            \"comments\": 143\n        }\n    ],\n    \"matches\": [\n        {\n            \"left\": \"Jane Doe\",\n            \"right\": \"Jane Doe\",\n            \"same\": true\n        },\n        {\n            \"left\": \"Lukas Berger\",\n            \"right\": \"L. Berger-Meyer\",\n            \"same\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-3 align-items-start">
            <a class="identity" href="#">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="">
            <span class="identity-text">
                <span class="identity-name">Jane Doe</span>
                <span class="identity-key">jane.doe</span>
            </span>
        </a>
            <a class="identity" href="#">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="">
            <span class="identity-text">
                <span class="identity-name">Lukas Berger</span>
                <span class="identity-key">lukas.berger@example.org</span>
            </span>
        </a>
            <a class="identity" href="#">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="">
            <span class="identity-text">
                <span class="identity-name">Mira Svensson</span>
                <span class="identity-key">msvensson</span>
            </span>
        </a>
    </div>


`),
};

export const Note = {
    name: "With a line below",
    parameters: {"docs": {"description": {"story": "`.identity-note` in the `.identity-text` is a small muted line below the name and the key, for example what the person did, or a link to the account elsewhere. It lines up with the name by itself; the avatar stays at the top. When the line holds a link, make `.identity` a `<div>` and only the name a link: `a.identity-name`."}, "source": {"code": "<div class=\"d-flex flex-column gap-3 align-items-start\">\n            <div class=\"identity\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\">\n            <span class=\"identity-text\">\n                <a class=\"identity-name\" href=\"#\">Jane Doe</a>\n                <code class=\"identity-key\">jane.doe</code>\n                <span class=\"identity-note\">1,284 events, last 2026</span>\n            </span>\n        </div>\n            <div class=\"identity\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\">\n            <span class=\"identity-text\">\n                <a class=\"identity-name\" href=\"#\">Lukas Berger</a>\n                <code class=\"identity-key\">forge:36415</code>\n                <span class=\"identity-note\">Not found (404) · <a class=\"font-monospace text-nowrap\" href=\"#\" target=\"_blank\" rel=\"noopener\" title=\"The user on Forge\">forge:36415 <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open\"></use></svg></span></span></a></span>\n            </span>\n        </div>\n            <div class=\"identity\">\n            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"32\" height=\"32\" alt=\"\">\n            <span class=\"identity-text\">\n                <a class=\"identity-name\" href=\"#\">Mira Svensson</a>\n                <code class=\"identity-key\">msvensson</code>\n                <span class=\"identity-note\"><a class=\"font-monospace text-nowrap\" href=\"#\" target=\"_blank\" rel=\"noopener\" title=\"The profile on my.typo3.org\">my.typo3.org <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open\"></use></svg></span></span></a></span>\n            </span>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-3 align-items-start\">\n    {% for account in accounts %}\n        <div class=\"identity\">\n            <img class=\"avatar\" src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" width=\"32\" height=\"32\" alt=\"\">\n            <span class=\"identity-text\">\n                <a class=\"identity-name\" href=\"#\">{{ account.name }}</a>\n                <code class=\"identity-key\">{{ account.key }}</code>\n                <span class=\"identity-note\">\n                    {{- account.did -}}\n                    {%- if account.did and account.link %} · {% endif -%}\n                    {%- if account.link -%}\n                        <a class=\"font-monospace text-nowrap\" href=\"#\" target=\"_blank\" rel=\"noopener\" title=\"{{ account.link.title }}\">{{ account.link.label }} {{ icon('actions-window-open') }}</a>\n                    {%- endif -%}\n                </span>\n            </span>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"people\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\"\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger@example.org\"\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\"\n        }\n    ],\n    \"accounts\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"did\": \"1,284 events, last 2026\",\n            \"link\": null\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"forge:36415\",\n            \"did\": \"Not found (404)\",\n            \"link\": {\n                \"label\": \"forge:36415\",\n                \"title\": \"The user on Forge\"\n            }\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"did\": null,\n            \"link\": {\n                \"label\": \"my.typo3.org\",\n                \"title\": \"The profile on my.typo3.org\"\n            }\n        }\n    ],\n    \"ranking\": [\n        {\n            \"place\": 1,\n            \"move\": 2,\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger\",\n            \"closed\": 48,\n            \"merged\": 71,\n            \"comments\": 312\n        },\n        {\n            \"place\": 2,\n            \"move\": -1,\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"closed\": 52,\n            \"merged\": 64,\n            \"comments\": 405\n        },\n        {\n            \"place\": 3,\n            \"move\": 0,\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"closed\": 37,\n            \"merged\": 55,\n            \"comments\": 198\n        },\n        {\n            \"place\": 4,\n            \"move\": null,\n            \"name\": \"Tomas Novak\",\n            \"key\": \"tnovak\",\n            \"closed\": 21,\n            \"merged\": 33,\n            \"comments\": 87\n        },\n        {\n            \"place\": 5,\n            \"move\": -2,\n            \"name\": \"Anna Keller\",\n            \"key\": \"akeller\",\n            \"closed\": 19,\n            \"merged\": 28,\n            \"comments\": 143\n        }\n    ],\n    \"matches\": [\n        {\n            \"left\": \"Jane Doe\",\n            \"right\": \"Jane Doe\",\n            \"same\": true\n        },\n        {\n            \"left\": \"Lukas Berger\",\n            \"right\": \"L. Berger-Meyer\",\n            \"same\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-3 align-items-start">
            <div class="identity">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="">
            <span class="identity-text">
                <a class="identity-name" href="#">Jane Doe</a>
                <code class="identity-key">jane.doe</code>
                <span class="identity-note">1,284 events, last 2026</span>
            </span>
        </div>
            <div class="identity">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="">
            <span class="identity-text">
                <a class="identity-name" href="#">Lukas Berger</a>
                <code class="identity-key">forge:36415</code>
                <span class="identity-note">Not found (404) · <a class="font-monospace text-nowrap" href="#" target="_blank" rel="noopener" title="The user on Forge">forge:36415 <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open"></use></svg></span></span></a></span>
            </span>
        </div>
            <div class="identity">
            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="32" height="32" alt="">
            <span class="identity-text">
                <a class="identity-name" href="#">Mira Svensson</a>
                <code class="identity-key">msvensson</code>
                <span class="identity-note"><a class="font-monospace text-nowrap" href="#" target="_blank" rel="noopener" title="The profile on my.typo3.org">my.typo3.org <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open"></use></svg></span></span></a></span>
            </span>
        </div>
    </div>


`),
};

export const Rank = {
    name: "Place and move",
    parameters: {"docs": {"description": {"story": "`.rank-place` is the number, `.rank-move` says how it changed: `.is-up`, `.is-down`, `.is-new` or neither (the same place)."}, "source": {"code": "<ol class=\"list-unstyled d-flex flex-column gap-2 mb-0\">\n            <li>\n            <span class=\"rank-place\">1</span>\n                            <span class=\"rank-move is-up\" title=\"Was place 3\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up\"></use></svg></span></span>2</span>\n                        Lukas Berger\n        </li>\n            <li>\n            <span class=\"rank-place\">2</span>\n                            <span class=\"rank-move is-down\" title=\"Was place 1\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-down\"></use></svg></span></span>1</span>\n                        Mira Svensson\n        </li>\n            <li>\n            <span class=\"rank-place\">3</span>\n                            <span class=\"rank-move\" title=\"The same place as before\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-minus\"></use></svg></span></span></span>\n                        Jane Doe\n        </li>\n            <li>\n            <span class=\"rank-place\">4</span>\n                            <span class=\"rank-move is-new\" title=\"Nothing to count in the window before\">New</span>\n                        Tomas Novak\n        </li>\n            <li>\n            <span class=\"rank-place\">5</span>\n                            <span class=\"rank-move is-down\" title=\"Was place 3\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-down\"></use></svg></span></span>2</span>\n                        Anna Keller\n        </li>\n    </ol>", "language": "html"}}, "hottie": {"twig": "<ol class=\"list-unstyled d-flex flex-column gap-2 mb-0\">\n    {% for row in ranking %}\n        <li>\n            <span class=\"rank-place\">{{ row.place }}</span>\n            {% if row.move is null %}\n                <span class=\"rank-move is-new\" title=\"Nothing to count in the window before\">New</span>\n            {% elseif row.move > 0 %}\n                <span class=\"rank-move is-up\" title=\"Was place {{ row.place + row.move }}\">{{ icon('actions-arrow-up') }}{{ row.move }}</span>\n            {% elseif row.move < 0 %}\n                <span class=\"rank-move is-down\" title=\"Was place {{ row.place + row.move }}\">{{ icon('actions-arrow-down') }}{{ -row.move }}</span>\n            {% else %}\n                <span class=\"rank-move\" title=\"The same place as before\">{{ icon('actions-minus') }}</span>\n            {% endif %}\n            {{ row.name }}\n        </li>\n    {% endfor %}\n</ol>", "data": "{\n    \"people\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\"\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger@example.org\"\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\"\n        }\n    ],\n    \"accounts\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"did\": \"1,284 events, last 2026\",\n            \"link\": null\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"forge:36415\",\n            \"did\": \"Not found (404)\",\n            \"link\": {\n                \"label\": \"forge:36415\",\n                \"title\": \"The user on Forge\"\n            }\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"did\": null,\n            \"link\": {\n                \"label\": \"my.typo3.org\",\n                \"title\": \"The profile on my.typo3.org\"\n            }\n        }\n    ],\n    \"ranking\": [\n        {\n            \"place\": 1,\n            \"move\": 2,\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger\",\n            \"closed\": 48,\n            \"merged\": 71,\n            \"comments\": 312\n        },\n        {\n            \"place\": 2,\n            \"move\": -1,\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"closed\": 52,\n            \"merged\": 64,\n            \"comments\": 405\n        },\n        {\n            \"place\": 3,\n            \"move\": 0,\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"closed\": 37,\n            \"merged\": 55,\n            \"comments\": 198\n        },\n        {\n            \"place\": 4,\n            \"move\": null,\n            \"name\": \"Tomas Novak\",\n            \"key\": \"tnovak\",\n            \"closed\": 21,\n            \"merged\": 33,\n            \"comments\": 87\n        },\n        {\n            \"place\": 5,\n            \"move\": -2,\n            \"name\": \"Anna Keller\",\n            \"key\": \"akeller\",\n            \"closed\": 19,\n            \"merged\": 28,\n            \"comments\": 143\n        }\n    ],\n    \"matches\": [\n        {\n            \"left\": \"Jane Doe\",\n            \"right\": \"Jane Doe\",\n            \"same\": true\n        },\n        {\n            \"left\": \"Lukas Berger\",\n            \"right\": \"L. Berger-Meyer\",\n            \"same\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ol class="list-unstyled d-flex flex-column gap-2 mb-0">
            <li>
            <span class="rank-place">1</span>
                            <span class="rank-move is-up" title="Was place 3"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up"></use></svg></span></span>2</span>
                        Lukas Berger
        </li>
            <li>
            <span class="rank-place">2</span>
                            <span class="rank-move is-down" title="Was place 1"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-down"></use></svg></span></span>1</span>
                        Mira Svensson
        </li>
            <li>
            <span class="rank-place">3</span>
                            <span class="rank-move" title="The same place as before"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-minus"></use></svg></span></span></span>
                        Jane Doe
        </li>
            <li>
            <span class="rank-place">4</span>
                            <span class="rank-move is-new" title="Nothing to count in the window before">New</span>
                        Tomas Novak
        </li>
            <li>
            <span class="rank-place">5</span>
                            <span class="rank-move is-down" title="Was place 3"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-down"></use></svg></span></span>2</span>
                        Anna Keller
        </li>
    </ol>


`),
};

export const Match = {
    name: "Match badge",
    parameters: {"docs": {"description": {"story": "`.match-badge` with `.is-same` or `.is-other`: two accounts that carry the same name or another one."}, "source": {"code": "<div class=\"d-flex flex-column gap-2 align-items-start\">\n            <span class=\"d-inline-flex gap-3 align-items-center\">\n            <span>Jane Doe</span>\n            <span class=\"match-badge is-same\" title=\"The names match\">=</span>\n            <span>Jane Doe</span>\n        </span>\n            <span class=\"d-inline-flex gap-3 align-items-center\">\n            <span>Lukas Berger</span>\n            <span class=\"match-badge is-other\" title=\"The names differ\">≠</span>\n            <span>L. Berger-Meyer</span>\n        </span>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-2 align-items-start\">\n    {% for match in matches %}\n        <span class=\"d-inline-flex gap-3 align-items-center\">\n            <span>{{ match.left }}</span>\n            <span class=\"match-badge is-{{ match.same ? 'same' : 'other' }}\" title=\"{{ match.same ? 'The names match' : 'The names differ' }}\">{{ match.same ? '=' : '≠' }}</span>\n            <span>{{ match.right }}</span>\n        </span>\n    {% endfor %}\n</div>", "data": "{\n    \"people\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\"\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger@example.org\"\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\"\n        }\n    ],\n    \"accounts\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"did\": \"1,284 events, last 2026\",\n            \"link\": null\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"forge:36415\",\n            \"did\": \"Not found (404)\",\n            \"link\": {\n                \"label\": \"forge:36415\",\n                \"title\": \"The user on Forge\"\n            }\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"did\": null,\n            \"link\": {\n                \"label\": \"my.typo3.org\",\n                \"title\": \"The profile on my.typo3.org\"\n            }\n        }\n    ],\n    \"ranking\": [\n        {\n            \"place\": 1,\n            \"move\": 2,\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger\",\n            \"closed\": 48,\n            \"merged\": 71,\n            \"comments\": 312\n        },\n        {\n            \"place\": 2,\n            \"move\": -1,\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"closed\": 52,\n            \"merged\": 64,\n            \"comments\": 405\n        },\n        {\n            \"place\": 3,\n            \"move\": 0,\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"closed\": 37,\n            \"merged\": 55,\n            \"comments\": 198\n        },\n        {\n            \"place\": 4,\n            \"move\": null,\n            \"name\": \"Tomas Novak\",\n            \"key\": \"tnovak\",\n            \"closed\": 21,\n            \"merged\": 33,\n            \"comments\": 87\n        },\n        {\n            \"place\": 5,\n            \"move\": -2,\n            \"name\": \"Anna Keller\",\n            \"key\": \"akeller\",\n            \"closed\": 19,\n            \"merged\": 28,\n            \"comments\": 143\n        }\n    ],\n    \"matches\": [\n        {\n            \"left\": \"Jane Doe\",\n            \"right\": \"Jane Doe\",\n            \"same\": true\n        },\n        {\n            \"left\": \"Lukas Berger\",\n            \"right\": \"L. Berger-Meyer\",\n            \"same\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-2 align-items-start">
            <span class="d-inline-flex gap-3 align-items-center">
            <span>Jane Doe</span>
            <span class="match-badge is-same" title="The names match">=</span>
            <span>Jane Doe</span>
        </span>
            <span class="d-inline-flex gap-3 align-items-center">
            <span>Lukas Berger</span>
            <span class="match-badge is-other" title="The names differ">≠</span>
            <span>L. Berger-Meyer</span>
        </span>
    </div>


`),
};

export const Leaderboard = {
    name: "In context: a leaderboard",
    parameters: {"docs": {"description": {"story": "Place, move and identity in the first column of a `.data-table`. `.is-sorted` on the head and the cells marks the sorted column."}, "source": {"code": "<div class=\"count-table-frame\">\n    <table class=\"data-table\">\n        <thead>\n            <tr>\n                <th scope=\"col\">Person</th>\n                <th scope=\"col\">Issues closed</th>\n                <th scope=\"col\" class=\"is-sorted\"><a href=\"#\">Changes merged</a></th>\n                <th scope=\"col\">Comments</th>\n            </tr>\n        </thead>\n        <tbody>\n                            <tr>\n                    <th scope=\"row\">\n                        <span class=\"rank-place\">1</span>\n                                                    <span class=\"rank-move is-up\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up\"></use></svg></span></span>2</span>\n                                                <span class=\"identity\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"24\" height=\"24\" alt=\"\">\n                            <span class=\"identity-text\">\n                                <span class=\"identity-name\">Lukas Berger</span>\n                                <span class=\"identity-key\">lukas.berger</span>\n                            </span>\n                        </span>\n                    </th>\n                    <td>48</td>\n                    <td class=\"is-sorted\">71</td>\n                    <td>312</td>\n                </tr>\n                            <tr>\n                    <th scope=\"row\">\n                        <span class=\"rank-place\">2</span>\n                                                    <span class=\"rank-move is-down\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-down\"></use></svg></span></span>1</span>\n                                                <span class=\"identity\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"24\" height=\"24\" alt=\"\">\n                            <span class=\"identity-text\">\n                                <span class=\"identity-name\">Mira Svensson</span>\n                                <span class=\"identity-key\">msvensson</span>\n                            </span>\n                        </span>\n                    </th>\n                    <td>52</td>\n                    <td class=\"is-sorted\">64</td>\n                    <td>405</td>\n                </tr>\n                            <tr>\n                    <th scope=\"row\">\n                        <span class=\"rank-place\">3</span>\n                                                    <span class=\"rank-move\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-minus\"></use></svg></span></span></span>\n                                                <span class=\"identity\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"24\" height=\"24\" alt=\"\">\n                            <span class=\"identity-text\">\n                                <span class=\"identity-name\">Jane Doe</span>\n                                <span class=\"identity-key\">jane.doe</span>\n                            </span>\n                        </span>\n                    </th>\n                    <td>37</td>\n                    <td class=\"is-sorted\">55</td>\n                    <td>198</td>\n                </tr>\n                            <tr>\n                    <th scope=\"row\">\n                        <span class=\"rank-place\">4</span>\n                                                    <span class=\"rank-move is-new\">New</span>\n                                                <span class=\"identity\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"24\" height=\"24\" alt=\"\">\n                            <span class=\"identity-text\">\n                                <span class=\"identity-name\">Tomas Novak</span>\n                                <span class=\"identity-key\">tnovak</span>\n                            </span>\n                        </span>\n                    </th>\n                    <td>21</td>\n                    <td class=\"is-sorted\">33</td>\n                    <td>87</td>\n                </tr>\n                            <tr>\n                    <th scope=\"row\">\n                        <span class=\"rank-place\">5</span>\n                                                    <span class=\"rank-move is-down\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-down\"></use></svg></span></span>2</span>\n                                                <span class=\"identity\">\n                            <img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"24\" height=\"24\" alt=\"\">\n                            <span class=\"identity-text\">\n                                <span class=\"identity-name\">Anna Keller</span>\n                                <span class=\"identity-key\">akeller</span>\n                            </span>\n                        </span>\n                    </th>\n                    <td>19</td>\n                    <td class=\"is-sorted\">28</td>\n                    <td>143</td>\n                </tr>\n                    </tbody>\n    </table>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"count-table-frame\">\n    <table class=\"data-table\">\n        <thead>\n            <tr>\n                <th scope=\"col\">Person</th>\n                <th scope=\"col\">Issues closed</th>\n                <th scope=\"col\" class=\"is-sorted\"><a href=\"#\">Changes merged</a></th>\n                <th scope=\"col\">Comments</th>\n            </tr>\n        </thead>\n        <tbody>\n            {% for row in ranking %}\n                <tr>\n                    <th scope=\"row\">\n                        <span class=\"rank-place\">{{ row.place }}</span>\n                        {% if row.move is null %}\n                            <span class=\"rank-move is-new\">New</span>\n                        {% elseif row.move > 0 %}\n                            <span class=\"rank-move is-up\">{{ icon('actions-arrow-up') }}{{ row.move }}</span>\n                        {% elseif row.move < 0 %}\n                            <span class=\"rank-move is-down\">{{ icon('actions-arrow-down') }}{{ -row.move }}</span>\n                        {% else %}\n                            <span class=\"rank-move\">{{ icon('actions-minus') }}</span>\n                        {% endif %}\n                        <span class=\"identity\">\n                            <img class=\"avatar\" src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" width=\"24\" height=\"24\" alt=\"\">\n                            <span class=\"identity-text\">\n                                <span class=\"identity-name\">{{ row.name }}</span>\n                                <span class=\"identity-key\">{{ row.key }}</span>\n                            </span>\n                        </span>\n                    </th>\n                    <td>{{ row.closed }}</td>\n                    <td class=\"is-sorted\">{{ row.merged }}</td>\n                    <td>{{ row.comments }}</td>\n                </tr>\n            {% endfor %}\n        </tbody>\n    </table>\n</div>", "data": "{\n    \"people\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\"\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger@example.org\"\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\"\n        }\n    ],\n    \"accounts\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"did\": \"1,284 events, last 2026\",\n            \"link\": null\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"key\": \"forge:36415\",\n            \"did\": \"Not found (404)\",\n            \"link\": {\n                \"label\": \"forge:36415\",\n                \"title\": \"The user on Forge\"\n            }\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"did\": null,\n            \"link\": {\n                \"label\": \"my.typo3.org\",\n                \"title\": \"The profile on my.typo3.org\"\n            }\n        }\n    ],\n    \"ranking\": [\n        {\n            \"place\": 1,\n            \"move\": 2,\n            \"name\": \"Lukas Berger\",\n            \"key\": \"lukas.berger\",\n            \"closed\": 48,\n            \"merged\": 71,\n            \"comments\": 312\n        },\n        {\n            \"place\": 2,\n            \"move\": -1,\n            \"name\": \"Mira Svensson\",\n            \"key\": \"msvensson\",\n            \"closed\": 52,\n            \"merged\": 64,\n            \"comments\": 405\n        },\n        {\n            \"place\": 3,\n            \"move\": 0,\n            \"name\": \"Jane Doe\",\n            \"key\": \"jane.doe\",\n            \"closed\": 37,\n            \"merged\": 55,\n            \"comments\": 198\n        },\n        {\n            \"place\": 4,\n            \"move\": null,\n            \"name\": \"Tomas Novak\",\n            \"key\": \"tnovak\",\n            \"closed\": 21,\n            \"merged\": 33,\n            \"comments\": 87\n        },\n        {\n            \"place\": 5,\n            \"move\": -2,\n            \"name\": \"Anna Keller\",\n            \"key\": \"akeller\",\n            \"closed\": 19,\n            \"merged\": 28,\n            \"comments\": 143\n        }\n    ],\n    \"matches\": [\n        {\n            \"left\": \"Jane Doe\",\n            \"right\": \"Jane Doe\",\n            \"same\": true\n        },\n        {\n            \"left\": \"Lukas Berger\",\n            \"right\": \"L. Berger-Meyer\",\n            \"same\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="count-table-frame">
    <table class="data-table">
        <thead>
            <tr>
                <th scope="col">Person</th>
                <th scope="col">Issues closed</th>
                <th scope="col" class="is-sorted"><a href="#">Changes merged</a></th>
                <th scope="col">Comments</th>
            </tr>
        </thead>
        <tbody>
                            <tr>
                    <th scope="row">
                        <span class="rank-place">1</span>
                                                    <span class="rank-move is-up"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up"></use></svg></span></span>2</span>
                                                <span class="identity">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="24" height="24" alt="">
                            <span class="identity-text">
                                <span class="identity-name">Lukas Berger</span>
                                <span class="identity-key">lukas.berger</span>
                            </span>
                        </span>
                    </th>
                    <td>48</td>
                    <td class="is-sorted">71</td>
                    <td>312</td>
                </tr>
                            <tr>
                    <th scope="row">
                        <span class="rank-place">2</span>
                                                    <span class="rank-move is-down"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-down"></use></svg></span></span>1</span>
                                                <span class="identity">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="24" height="24" alt="">
                            <span class="identity-text">
                                <span class="identity-name">Mira Svensson</span>
                                <span class="identity-key">msvensson</span>
                            </span>
                        </span>
                    </th>
                    <td>52</td>
                    <td class="is-sorted">64</td>
                    <td>405</td>
                </tr>
                            <tr>
                    <th scope="row">
                        <span class="rank-place">3</span>
                                                    <span class="rank-move"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-minus"></use></svg></span></span></span>
                                                <span class="identity">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="24" height="24" alt="">
                            <span class="identity-text">
                                <span class="identity-name">Jane Doe</span>
                                <span class="identity-key">jane.doe</span>
                            </span>
                        </span>
                    </th>
                    <td>37</td>
                    <td class="is-sorted">55</td>
                    <td>198</td>
                </tr>
                            <tr>
                    <th scope="row">
                        <span class="rank-place">4</span>
                                                    <span class="rank-move is-new">New</span>
                                                <span class="identity">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="24" height="24" alt="">
                            <span class="identity-text">
                                <span class="identity-name">Tomas Novak</span>
                                <span class="identity-key">tnovak</span>
                            </span>
                        </span>
                    </th>
                    <td>21</td>
                    <td class="is-sorted">33</td>
                    <td>87</td>
                </tr>
                            <tr>
                    <th scope="row">
                        <span class="rank-place">5</span>
                                                    <span class="rank-move is-down"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-down"></use></svg></span></span>2</span>
                                                <span class="identity">
                            <img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="24" height="24" alt="">
                            <span class="identity-text">
                                <span class="identity-name">Anna Keller</span>
                                <span class="identity-key">akeller</span>
                            </span>
                        </span>
                    </th>
                    <td>19</td>
                    <td class="is-sorted">28</td>
                    <td>143</td>
                </tr>
                    </tbody>
    </table>
</div>


`),
};
