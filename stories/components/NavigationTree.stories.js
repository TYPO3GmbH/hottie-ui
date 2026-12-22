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

export const Sticky = {
    name: "Beside a long page",
    parameters: {"layout": "fullscreen", "docs": {"story": {"inline": false, "iframeHeight": 520}, "description": {"story": "`.is-sticky` on the `.page-main-sidebar` keeps a long tree in view while the page scrolls, and the tree scrolls on its own. It fades out at the bottom, and its text lines up with the page. Below lg the sidebar stands above the content, or is an `.offcanvas-lg`."}, "source": {"code": "<div class=\"page-main-container\">\n    <div class=\"page-main-sidebar is-sticky\">\n        <nav class=\"nav-tree\" aria-label=\"Pages\">\n            <p class=\"nav-tree-heading\">Guide</p>\n            <ul class=\"nav-tree-list\">\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Introduction</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Installation</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link is-active\" href=\"#\">API A-Z</a>\n                        </div>\n                        <ul class=\"nav-tree-list\">\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\">Assets</a>\n                                </div>\n                            </li>\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\">Authentication</a>\n                                </div>\n                            </li>\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\">Autoloading</a>\n                                </div>\n                            </li>\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\">Backend APIs</a>\n                                </div>\n                            </li>\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\" aria-current=\"page\">Caching</a>\n                                </div>\n                            </li>\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\">Context API</a>\n                                </div>\n                            </li>\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\">Database</a>\n                                </div>\n                            </li>\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\">Events</a>\n                                </div>\n                            </li>\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\">File abstraction layer</a>\n                                </div>\n                            </li>\n                            <li>\n                                <div class=\"nav-tree-row\">\n                                    <a class=\"nav-tree-link\" href=\"#\">Logging</a>\n                                </div>\n                            </li>\n                        </ul>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Configuration</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Site handling</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">TypoScript</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Fluid templates</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Content elements</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Extension development</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Localization</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Security guidelines</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Performance</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Testing</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Debugging</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Deployment</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Upgrade guide</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Glossary</a>\n                        </div>\n                    </li>\n                    <li>\n                        <div class=\"nav-tree-row\">\n                            <a class=\"nav-tree-link\" href=\"#\">Sitemap</a>\n                        </div>\n                    </li>\n            </ul>\n        </nav>\n    </div>\n    <main class=\"page-main-content py-4\">\n        <h1>Caching</h1>\n        <h2>Cache entries</h2>\n        <p>An entry has an identifier, its data, a lifetime and tags. The identifier has to be unique within the cache.</p>\n        <h2>Identifier</h2>\n        <p>It stores and retrieves an entry, so it holds everything that tells one entry from another.</p>\n        <h2>Lifetime</h2>\n        <p>The seconds an entry is valid. An entry past its lifetime is not returned.</p>\n        <h2>Tags</h2>\n        <p>They remove a group of entries at once, for example all that belong to one page.</p>\n        <h2>Frontends</h2>\n        <p>A frontend checks the identifier and the tags and hands the data to the backend.</p>\n        <h2>Backends</h2>\n        <p>A backend stores the data: in the database, in files or in memory.</p>\n        <h2>Garbage collection</h2>\n        <p>It removes entries past their lifetime from backends that do not do so themselves.</p>\n        <h2>Configuration</h2>\n        <p>Each cache has a frontend, a backend and options, and belongs to one or more groups.</p>\n    </main>\n</div>", "language": "html"}}},
    render: () => fragment(`
<div class="page-main-container">
    <div class="page-main-sidebar is-sticky">
        <nav class="nav-tree" aria-label="Pages">
            <p class="nav-tree-heading">Guide</p>
            <ul class="nav-tree-list">
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Introduction</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Installation</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link is-active" href="#">API A-Z</a>
                        </div>
                        <ul class="nav-tree-list">
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#">Assets</a>
                                </div>
                            </li>
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#">Authentication</a>
                                </div>
                            </li>
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#">Autoloading</a>
                                </div>
                            </li>
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#">Backend APIs</a>
                                </div>
                            </li>
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#" aria-current="page">Caching</a>
                                </div>
                            </li>
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#">Context API</a>
                                </div>
                            </li>
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#">Database</a>
                                </div>
                            </li>
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#">Events</a>
                                </div>
                            </li>
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#">File abstraction layer</a>
                                </div>
                            </li>
                            <li>
                                <div class="nav-tree-row">
                                    <a class="nav-tree-link" href="#">Logging</a>
                                </div>
                            </li>
                        </ul>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Configuration</a>
                        </div>
                    </li>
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
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Fluid templates</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Content elements</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Extension development</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Localization</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Security guidelines</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Performance</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Testing</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Debugging</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Deployment</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Upgrade guide</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Glossary</a>
                        </div>
                    </li>
                    <li>
                        <div class="nav-tree-row">
                            <a class="nav-tree-link" href="#">Sitemap</a>
                        </div>
                    </li>
            </ul>
        </nav>
    </div>
    <main class="page-main-content py-4">
        <h1>Caching</h1>
        <h2>Cache entries</h2>
        <p>An entry has an identifier, its data, a lifetime and tags. The identifier has to be unique within the cache.</p>
        <h2>Identifier</h2>
        <p>It stores and retrieves an entry, so it holds everything that tells one entry from another.</p>
        <h2>Lifetime</h2>
        <p>The seconds an entry is valid. An entry past its lifetime is not returned.</p>
        <h2>Tags</h2>
        <p>They remove a group of entries at once, for example all that belong to one page.</p>
        <h2>Frontends</h2>
        <p>A frontend checks the identifier and the tags and hands the data to the backend.</p>
        <h2>Backends</h2>
        <p>A backend stores the data: in the database, in files or in memory.</p>
        <h2>Garbage collection</h2>
        <p>It removes entries past their lifetime from backends that do not do so themselves.</p>
        <h2>Configuration</h2>
        <p>Each cache has a frontend, a backend and options, and belongs to one or more groups.</p>
    </main>
</div>
`),
};
