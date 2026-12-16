import { fragment } from '../helpers.js';

export default {
    title: "Components/Reference card",
    parameters: { docs: { description: { component: "One entry of a reference, for example a configuration value, a PHP method or a command." } } },
};

export const Default = {
    name: "Configuration value",
    parameters: {"docs": {"description": {"story": "The `.reference-card-head` holds the `.reference-card-name`, its `.heading-anchor` and the `.reference-card-actions`; the body starts with the facts in a `dl.fact-list.is-aligned`."}, "source": {"code": "<section class=\"reference-card\" id=\"ref-text\">\n    <div class=\"reference-card-head\">\n        <code class=\"reference-card-name\">TEXT</code>\n        <a class=\"heading-anchor\" href=\"#ref-text\" aria-label=\"Link to TEXT\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>\n        <div class=\"reference-card-actions\">\n            <a class=\"code-block-action\" href=\"#\" aria-label=\"Back to the list\" title=\"Back to the list\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up\"></use></svg></span></span></a>\n            <a class=\"code-block-action\" href=\"#\" aria-label=\"Edit on GitHub\" title=\"Edit on GitHub\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github\"></use></svg></span></span></a>\n        </div>\n    </div>\n    <div class=\"reference-card-body\">\n        <dl class=\"fact-list is-aligned\">\n            <div><dt>Type</dt><dd><a href=\"#\">cObject</a></dd></div>\n            <div><dt>Required</dt><dd>No</dd></div>\n        </dl>\n        <p>Outputs static text or HTML.</p>\n    </div>\n</section>", "language": "html"}}},
    render: () => fragment(`
<section class="reference-card" id="ref-text">
    <div class="reference-card-head">
        <code class="reference-card-name">TEXT</code>
        <a class="heading-anchor" href="#ref-text" aria-label="Link to TEXT"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>
        <div class="reference-card-actions">
            <a class="code-block-action" href="#" aria-label="Back to the list" title="Back to the list"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up"></use></svg></span></span></a>
            <a class="code-block-action" href="#" aria-label="Edit on GitHub" title="Edit on GitHub"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github"></use></svg></span></span></a>
        </div>
    </div>
    <div class="reference-card-body">
        <dl class="fact-list is-aligned">
            <div><dt>Type</dt><dd><a href="#">cObject</a></dd></div>
            <div><dt>Required</dt><dd>No</dd></div>
        </dl>
        <p>Outputs static text or HTML.</p>
    </div>
</section>
`),
};

export const Nested = {
    name: "Entries below an entry",
    parameters: {"docs": {"description": {"story": "A card in the body of another one has no frame: an indent with a line shows its level."}, "source": {"code": "<section class=\"reference-card\" id=\"ref-cache\">\n    <div class=\"reference-card-head\">\n        <code class=\"reference-card-name\">cache</code>\n        <a class=\"heading-anchor\" href=\"#ref-cache\" aria-label=\"Link to cache\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>\n        <div class=\"reference-card-actions\">\n            <a class=\"code-block-action\" href=\"#\" aria-label=\"Back to the list\" title=\"Back to the list\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up\"></use></svg></span></span></a>\n            <a class=\"code-block-action\" href=\"#\" aria-label=\"Edit on GitHub\" title=\"Edit on GitHub\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github\"></use></svg></span></span></a>\n        </div>\n    </div>\n    <div class=\"reference-card-body\">\n        <dl class=\"fact-list is-aligned\">\n            <div><dt>Type</dt><dd>Array</dd></div>\n        </dl>\n        <p>Keeps the rendered content in the cache.</p>\n        <section class=\"reference-card\" id=\"ref-lifetime\">\n            <div class=\"reference-card-head\">\n                <code class=\"reference-card-name\">cache.lifetime</code>\n                <a class=\"heading-anchor\" href=\"#ref-lifetime\" aria-label=\"Link to cache.lifetime\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>\n            </div>\n            <div class=\"reference-card-body\">\n                <dl class=\"fact-list is-aligned\">\n                    <div><dt>Type</dt><dd><a href=\"#\">integer</a> / <a href=\"#\">stdWrap</a></dd></div>\n                    <div><dt>Default</dt><dd><code class=\"code-inline\">0</code></dd></div>\n                </dl>\n                <p>Lifetime of the content in the cache, in seconds.</p>\n            </div>\n        </section>\n    </div>\n</section>", "language": "html"}}},
    render: () => fragment(`
<section class="reference-card" id="ref-cache">
    <div class="reference-card-head">
        <code class="reference-card-name">cache</code>
        <a class="heading-anchor" href="#ref-cache" aria-label="Link to cache"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>
        <div class="reference-card-actions">
            <a class="code-block-action" href="#" aria-label="Back to the list" title="Back to the list"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up"></use></svg></span></span></a>
            <a class="code-block-action" href="#" aria-label="Edit on GitHub" title="Edit on GitHub"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github"></use></svg></span></span></a>
        </div>
    </div>
    <div class="reference-card-body">
        <dl class="fact-list is-aligned">
            <div><dt>Type</dt><dd>Array</dd></div>
        </dl>
        <p>Keeps the rendered content in the cache.</p>
        <section class="reference-card" id="ref-lifetime">
            <div class="reference-card-head">
                <code class="reference-card-name">cache.lifetime</code>
                <a class="heading-anchor" href="#ref-lifetime" aria-label="Link to cache.lifetime"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>
            </div>
            <div class="reference-card-body">
                <dl class="fact-list is-aligned">
                    <div><dt>Type</dt><dd><a href="#">integer</a> / <a href="#">stdWrap</a></dd></div>
                    <div><dt>Default</dt><dd><code class="code-inline">0</code></dd></div>
                </dl>
                <p>Lifetime of the content in the cache, in seconds.</p>
            </div>
        </section>
    </div>
</section>
`),
};

export const Method = {
    name: "PHP method",
    parameters: {"docs": {"description": {"story": "A long signature breaks anywhere, so it never makes the page wider."}, "source": {"code": "<section class=\"reference-card\" id=\"ref-make\">\n    <div class=\"reference-card-head\">\n        <code class=\"reference-card-name\">makeInstance(string $className, mixed ...$constructorArguments): object</code>\n        <a class=\"heading-anchor\" href=\"#ref-make\" aria-label=\"Link to makeInstance(string $className, mixed ...$constructorArguments): object\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>\n        <div class=\"reference-card-actions\">\n            <a class=\"code-block-action\" href=\"#\" aria-label=\"Back to the list\" title=\"Back to the list\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up\"></use></svg></span></span></a>\n            <a class=\"code-block-action\" href=\"#\" aria-label=\"Edit on GitHub\" title=\"Edit on GitHub\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github\"></use></svg></span></span></a>\n        </div>\n    </div>\n    <div class=\"reference-card-body\">\n        <dl class=\"fact-list is-aligned\">\n            <div><dt>$className</dt><dd><code class=\"code-inline\">class-string</code> Name of the class</dd></div>\n            <div><dt>Returns</dt><dd><code class=\"code-inline\">object</code></dd></div>\n        </dl>\n        <p>Creates an instance of a class, or returns the one of a singleton.</p>\n    </div>\n</section>", "language": "html"}}},
    render: () => fragment(`
<section class="reference-card" id="ref-make">
    <div class="reference-card-head">
        <code class="reference-card-name">makeInstance(string $className, mixed ...$constructorArguments): object</code>
        <a class="heading-anchor" href="#ref-make" aria-label="Link to makeInstance(string $className, mixed ...$constructorArguments): object"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>
        <div class="reference-card-actions">
            <a class="code-block-action" href="#" aria-label="Back to the list" title="Back to the list"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-up"></use></svg></span></span></a>
            <a class="code-block-action" href="#" aria-label="Edit on GitHub" title="Edit on GitHub"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github"></use></svg></span></span></a>
        </div>
    </div>
    <div class="reference-card-body">
        <dl class="fact-list is-aligned">
            <div><dt>$className</dt><dd><code class="code-inline">class-string</code> Name of the class</dd></div>
            <div><dt>Returns</dt><dd><code class="code-inline">object</code></dd></div>
        </dl>
        <p>Creates an instance of a class, or returns the one of a singleton.</p>
    </div>
</section>
`),
};

export const Overview = {
    name: "Overview of entries",
    parameters: {"docs": {"description": {"story": "In a table of the entries a `.reference-name` is indented by its `--reference-level`."}, "source": {"code": "<div class=\"table-responsive\">\n    <table class=\"table\">\n        <thead><tr><th scope=\"col\">Name</th><th scope=\"col\">Type</th></tr></thead>\n        <tbody>\n            <tr><td><a class=\"reference-name\" style=\"--reference-level: 0\" href=\"#\">cache</a></td><td>Array</td></tr>\n            <tr><td><a class=\"reference-name\" style=\"--reference-level: 1\" href=\"#\">cache.lifetime</a></td><td>integer</td></tr>\n            <tr><td><a class=\"reference-name\" style=\"--reference-level: 1\" href=\"#\">cache.tags</a></td><td>string</td></tr>\n            <tr><td><a class=\"reference-name\" style=\"--reference-level: 0\" href=\"#\">value</a></td><td>string</td></tr>\n        </tbody>\n    </table>\n</div>", "language": "html"}}},
    render: () => fragment(`
<div class="table-responsive">
    <table class="table">
        <thead><tr><th scope="col">Name</th><th scope="col">Type</th></tr></thead>
        <tbody>
            <tr><td><a class="reference-name" style="--reference-level: 0" href="#">cache</a></td><td>Array</td></tr>
            <tr><td><a class="reference-name" style="--reference-level: 1" href="#">cache.lifetime</a></td><td>integer</td></tr>
            <tr><td><a class="reference-name" style="--reference-level: 1" href="#">cache.tags</a></td><td>string</td></tr>
            <tr><td><a class="reference-name" style="--reference-level: 0" href="#">value</a></td><td>string</td></tr>
        </tbody>
    </table>
</div>
`),
};
