import { fragment } from '../helpers.js';

export default {
    title: "Components/Navigation tree",
    parameters: { docs: { description: { component: "The pages of a manual in as many levels as it has, beside its content." } } },
};

export const Default = {
    name: "Pages of a manual",
    parameters: {"docs": {"description": {"story": "A `nav.nav-tree` holds a `.nav-tree-list`; each entry is a `.nav-tree-row` with its `a.nav-tree-link` and, where pages lie below it, a `button.nav-tree-toggle` and the next `.nav-tree-list`. The `aria-expanded` of the button opens and closes the list, so the server renders the branch of the current page open. `aria-current=\"page\"` marks the page shown, `.is-active` the pages above it."}, "source": {"code": "<nav class=\"nav-tree\" aria-label=\"Pages\" style=\"max-width: 18rem\">\n    <ul class=\"nav-tree-list\">\n        <li>\n            <div class=\"nav-tree-row\">\n                <a class=\"nav-tree-link\" href=\"#\">Introduction</a>\n                <button type=\"button\" class=\"nav-tree-toggle\" aria-expanded=\"false\" aria-label=\"Pages below Introduction\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n            </div>\n            <ul class=\"nav-tree-list\">\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">A basic installation</a>\n                    </div>\n                </li>\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">About this manual</a>\n                    </div>\n                </li>\n            </ul>\n        </li>\n        <li>\n            <div class=\"nav-tree-row\">\n                <a class=\"nav-tree-link is-active\" href=\"#\">API A-Z</a>\n                <button type=\"button\" class=\"nav-tree-toggle\" aria-expanded=\"true\" aria-label=\"Pages below API A-Z\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n            </div>\n            <ul class=\"nav-tree-list\">\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">Assets (CSS, JavaScript, media)</a>\n                    </div>\n                </li>\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">Authentication</a>\n                        <button type=\"button\" class=\"nav-tree-toggle\" aria-expanded=\"false\" aria-label=\"Pages below Authentication\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n                    </div>\n                    <ul class=\"nav-tree-list\">\n                        <li>\n                            <div class=\"nav-tree-row\">\n                                <a class=\"nav-tree-link\" href=\"#\">Multi-factor authentication</a>\n                            </div>\n                        </li>\n                        <li>\n                            <div class=\"nav-tree-row\">\n                                <a class=\"nav-tree-link\" href=\"#\">Password policies</a>\n                            </div>\n                        </li>\n                    </ul>\n                </li>\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link is-active\" href=\"#\">Caching</a>\n                        <button type=\"button\" class=\"nav-tree-toggle\" aria-expanded=\"true\" aria-label=\"Pages below Caching\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n                    </div>\n                    <ul class=\"nav-tree-list\">\n                        <li>\n                            <div class=\"nav-tree-row\">\n                                <a class=\"nav-tree-link\" href=\"#\">Quick start</a>\n                            </div>\n                        </li>\n                        <li>\n                            <div class=\"nav-tree-row\">\n                                <a class=\"nav-tree-link\" href=\"#\" aria-current=\"page\">Caching framework</a>\n                                <button type=\"button\" class=\"nav-tree-toggle\" aria-expanded=\"true\" aria-label=\"Pages below Caching framework\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n                            </div>\n                            <ul class=\"nav-tree-list\">\n                                <li>\n                                    <div class=\"nav-tree-row\">\n                                        <a class=\"nav-tree-link\" href=\"#\">Configuration</a>\n                                    </div>\n                                </li>\n                                <li>\n                                    <div class=\"nav-tree-row\">\n                                        <a class=\"nav-tree-link\" href=\"#\">Architecture</a>\n                                    </div>\n                                </li>\n                                <li>\n                                    <div class=\"nav-tree-row\">\n                                        <a class=\"nav-tree-link\" href=\"#\">Developer information</a>\n                                    </div>\n                                </li>\n                            </ul>\n                        </li>\n                        <li>\n                            <div class=\"nav-tree-row\">\n                                <a class=\"nav-tree-link\" href=\"#\">Cache events</a>\n                            </div>\n                        </li>\n                    </ul>\n                </li>\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">Content Security Policy</a>\n                    </div>\n                </li>\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">DependencyInjectionContainerConfigurationFactory</a>\n                    </div>\n                </li>\n            </ul>\n        </li>\n        <li>\n            <div class=\"nav-tree-row\">\n                <a class=\"nav-tree-link\" href=\"#\">Configuration</a>\n                <button type=\"button\" class=\"nav-tree-toggle\" aria-expanded=\"false\" aria-label=\"Pages below Configuration\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n            </div>\n            <ul class=\"nav-tree-list\">\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">Site handling</a>\n                    </div>\n                </li>\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">TypoScript</a>\n                    </div>\n                </li>\n            </ul>\n        </li>\n        <li>\n            <div class=\"nav-tree-row\">\n                <a class=\"nav-tree-link\" href=\"#\">Security guidelines</a>\n            </div>\n        </li>\n    </ul>\n</nav>", "language": "html"}}},
    render: () => fragment(`
<nav class="nav-tree" aria-label="Pages" style="max-width: 18rem">
    <ul class="nav-tree-list">
        <li>
            <div class="nav-tree-row">
                <a class="nav-tree-link" href="#">Introduction</a>
                <button type="button" class="nav-tree-toggle" aria-expanded="false" aria-label="Pages below Introduction"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
            </div>
            <ul class="nav-tree-list">
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">A basic installation</a>
                    </div>
                </li>
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">About this manual</a>
                    </div>
                </li>
            </ul>
        </li>
        <li>
            <div class="nav-tree-row">
                <a class="nav-tree-link is-active" href="#">API A-Z</a>
                <button type="button" class="nav-tree-toggle" aria-expanded="true" aria-label="Pages below API A-Z"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
            </div>
            <ul class="nav-tree-list">
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">Assets (CSS, JavaScript, media)</a>
                    </div>
                </li>
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">Authentication</a>
                        <button type="button" class="nav-tree-toggle" aria-expanded="false" aria-label="Pages below Authentication"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
                    </div>
                    <ul class="nav-tree-list">
                        <li>
                            <div class="nav-tree-row">
                                <a class="nav-tree-link" href="#">Multi-factor authentication</a>
                            </div>
                        </li>
                        <li>
                            <div class="nav-tree-row">
                                <a class="nav-tree-link" href="#">Password policies</a>
                            </div>
                        </li>
                    </ul>
                </li>
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link is-active" href="#">Caching</a>
                        <button type="button" class="nav-tree-toggle" aria-expanded="true" aria-label="Pages below Caching"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
                    </div>
                    <ul class="nav-tree-list">
                        <li>
                            <div class="nav-tree-row">
                                <a class="nav-tree-link" href="#">Quick start</a>
                            </div>
                        </li>
                        <li>
                            <div class="nav-tree-row">
                                <a class="nav-tree-link" href="#" aria-current="page">Caching framework</a>
                                <button type="button" class="nav-tree-toggle" aria-expanded="true" aria-label="Pages below Caching framework"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
                            </div>
                            <ul class="nav-tree-list">
                                <li>
                                    <div class="nav-tree-row">
                                        <a class="nav-tree-link" href="#">Configuration</a>
                                    </div>
                                </li>
                                <li>
                                    <div class="nav-tree-row">
                                        <a class="nav-tree-link" href="#">Architecture</a>
                                    </div>
                                </li>
                                <li>
                                    <div class="nav-tree-row">
                                        <a class="nav-tree-link" href="#">Developer information</a>
                                    </div>
                                </li>
                            </ul>
                        </li>
                        <li>
                            <div class="nav-tree-row">
                                <a class="nav-tree-link" href="#">Cache events</a>
                            </div>
                        </li>
                    </ul>
                </li>
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">Content Security Policy</a>
                    </div>
                </li>
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">DependencyInjectionContainerConfigurationFactory</a>
                    </div>
                </li>
            </ul>
        </li>
        <li>
            <div class="nav-tree-row">
                <a class="nav-tree-link" href="#">Configuration</a>
                <button type="button" class="nav-tree-toggle" aria-expanded="false" aria-label="Pages below Configuration"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
            </div>
            <ul class="nav-tree-list">
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">Site handling</a>
                    </div>
                </li>
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">TypoScript</a>
                    </div>
                </li>
            </ul>
        </li>
        <li>
            <div class="nav-tree-row">
                <a class="nav-tree-link" href="#">Security guidelines</a>
            </div>
        </li>
    </ul>
</nav>
`),
};

export const Headings = {
    name: "Parts with headings",
    parameters: {"docs": {"description": {"story": "A `.nav-tree-heading` names a part of the manual above its own `.nav-tree-list`."}, "source": {"code": "<nav class=\"nav-tree\" aria-label=\"Pages\" style=\"max-width: 18rem\">\n    <p class=\"nav-tree-heading\">Guide</p>\n    <ul class=\"nav-tree-list\">\n        <li>\n            <div class=\"nav-tree-row\">\n                <a class=\"nav-tree-link\" href=\"#\">Installation</a>\n                <button type=\"button\" class=\"nav-tree-toggle\" aria-expanded=\"false\" aria-label=\"Pages below Installation\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n            </div>\n            <ul class=\"nav-tree-list\">\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">With Composer</a>\n                    </div>\n                </li>\n                <li>\n                    <div class=\"nav-tree-row\">\n                        <a class=\"nav-tree-link\" href=\"#\">Without Composer</a>\n                    </div>\n                </li>\n            </ul>\n        </li>\n        <li>\n            <div class=\"nav-tree-row\">\n                <a class=\"nav-tree-link\" href=\"#\" aria-current=\"page\">Upgrade</a>\n            </div>\n        </li>\n    </ul>\n    <p class=\"nav-tree-heading\">Reference</p>\n    <ul class=\"nav-tree-list\">\n        <li>\n            <div class=\"nav-tree-row\">\n                <a class=\"nav-tree-link\" href=\"#\">TCA</a>\n            </div>\n        </li>\n        <li>\n            <div class=\"nav-tree-row\">\n                <a class=\"nav-tree-link\" href=\"#\">TSconfig</a>\n            </div>\n        </li>\n    </ul>\n</nav>", "language": "html"}}},
    render: () => fragment(`
<nav class="nav-tree" aria-label="Pages" style="max-width: 18rem">
    <p class="nav-tree-heading">Guide</p>
    <ul class="nav-tree-list">
        <li>
            <div class="nav-tree-row">
                <a class="nav-tree-link" href="#">Installation</a>
                <button type="button" class="nav-tree-toggle" aria-expanded="false" aria-label="Pages below Installation"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
            </div>
            <ul class="nav-tree-list">
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">With Composer</a>
                    </div>
                </li>
                <li>
                    <div class="nav-tree-row">
                        <a class="nav-tree-link" href="#">Without Composer</a>
                    </div>
                </li>
            </ul>
        </li>
        <li>
            <div class="nav-tree-row">
                <a class="nav-tree-link" href="#" aria-current="page">Upgrade</a>
            </div>
        </li>
    </ul>
    <p class="nav-tree-heading">Reference</p>
    <ul class="nav-tree-list">
        <li>
            <div class="nav-tree-row">
                <a class="nav-tree-link" href="#">TCA</a>
            </div>
        </li>
        <li>
            <div class="nav-tree-row">
                <a class="nav-tree-link" href="#">TSconfig</a>
            </div>
        </li>
    </ul>
</nav>
`),
};
