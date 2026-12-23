import { fragment } from '../helpers.js';

export default {
    title: "Components/Inline code",
    parameters: { docs: { description: { component: "Code in a line of text, with an optional button that explains it." } } },
};

export const Default = {
    name: "In a text",
    parameters: {"docs": {"description": {"story": "`code.code-inline` sets a name or a value in a text. A `span.code-inline` around the `code` and a `button.code-inline-info` adds the button that opens more about it, for example a dialog. In a heading the box is left out."}, "source": {"code": "<h3>The property <code class=\"code-inline\">stdWrap</code></h3>\n<p>The path <code class=\"code-inline\">typo3conf/ext</code> holds local extensions. Use <span class=\"code-inline\"><code>GeneralUtility</code><button type=\"button\" class=\"code-inline-info\" aria-label=\"About GeneralUtility\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-question-circle\"></use></svg></span></span></button></span> to create an instance, or let <code class=\"code-inline\">\\TYPO3\\CMS\\Core\\DependencyInjection\\ContainerBuilder</code> inject it.</p>", "language": "html"}}},
    render: () => fragment(`
<h3>The property <code class="code-inline">stdWrap</code></h3>
<p>The path <code class="code-inline">typo3conf/ext</code> holds local extensions. Use <span class="code-inline"><code>GeneralUtility</code><button type="button" class="code-inline-info" aria-label="About GeneralUtility"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-question-circle"></use></svg></span></span></button></span> to create an instance, or let <code class="code-inline">\\TYPO3\\CMS\\Core\\DependencyInjection\\ContainerBuilder</code> inject it.</p>
`),
};

export const Link = {
    name: "As a link",
    parameters: { docs: { description: { story: "`a.code-inline`: the whole name opens the explanation. The icon in the `.code-inline-info` only shows it, so it is hidden from screen readers." } } },
    render: () => fragment(`
<p>Hooks go into <a class="code-inline" href="#"><code>ext_localconf.php</code><span class="code-inline-info" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-question-circle"></use></svg></span></span></span></a>, the settings of the package into <code class="code-inline">composer.json</code>.</p>`),
};

export const Keys = {
    name: "Keys",
    parameters: {"docs": {"description": {"story": "`kbd` shows a key or a shortcut, one element for each key."}, "source": {"code": "<p>Save with <kbd>Ctrl</kbd> + <kbd>S</kbd>, open the search with <kbd>⌘K</kbd>.</p>"}}},
    render: () => fragment(`
<p>Save with <kbd>Ctrl</kbd> + <kbd>S</kbd>, open the search with <kbd>⌘K</kbd>.</p>
`),
};

export const InterfaceLabels = {
    name: "Interface labels",
    parameters: {"docs": {"description": {"story": "`.guilabel` marks the name of a button, a field or a menu, as it is written in the interface. In a heading the box is left out."}, "source": {"code": "<h3>The module <span class=\"guilabel\">Content &gt; Records</span></h3>\n<p>Open <span class=\"guilabel\">Content &gt; Records</span>, set <code class=\"code-inline\">hidden</code> to 1 and click <span class=\"guilabel\">Save</span> or press <kbd>Ctrl</kbd> + <kbd>S</kbd>.</p>", "language": "html"}}},
    render: () => fragment(`
<h3>The module <span class="guilabel">Content &gt; Records</span></h3>
<p>Open <span class="guilabel">Content &gt; Records</span>, set <code class="code-inline">hidden</code> to 1 and click <span class="guilabel">Save</span> or press <kbd>Ctrl</kbd> + <kbd>S</kbd>.</p>
`),
};
