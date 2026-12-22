import { fragment } from '../helpers.js';

export default {
    title: "Components/Text",
    parameters: { docs: { description: { component: "Headlines and text helpers." } } },
};

export const Headlines = {
    name: "Headlines",
    parameters: {"docs": {"description": {"story": "`h1` to `h6` take the sizes `--text-h1` to `--text-h6`, fixed steps in rem."}, "source": {"code": "<h1>TYPO3 14.0 release notes</h1>\n<h2>What is new for integrators</h2>\n<h3>Backend improvements</h3>\n<h4>Changes to the DataHandler</h4>\n<h5>Migration of existing code</h5>\n<h6>Further reading</h6>", "language": "html"}}, "hottie": {"twig": "{% for level, headline in headlines %}\n    <h{{ level }}>{{ headline }}</h{{ level }}>\n{% endfor %}", "data": "{\n    \"headlines\": {\n        \"1\": \"TYPO3 14.0 release notes\",\n        \"2\": \"What is new for integrators\",\n        \"3\": \"Backend improvements\",\n        \"4\": \"Changes to the DataHandler\",\n        \"5\": \"Migration of existing code\",\n        \"6\": \"Further reading\"\n    },\n    \"comment\": \"Done:\\n- the list view\\n- the inline editing\\n\\nPatch set 4 is rebased onto main.\"\n}"}},
    render: () => fragment(`
                    <h1>TYPO3 14.0 release notes</h1>
    <h2>What is new for integrators</h2>
    <h3>Backend improvements</h3>
    <h4>Changes to the DataHandler</h4>
    <h5>Migration of existing code</h5>
    <h6>Further reading</h6>


`),
};

export const Links = {
    name: "Links in running text",
    parameters: {"docs": {"description": {"story": "A link in a `p` or in an item of a plain list (`ul` or `ol` without a class) is underlined in the primary color. Lists of components, such as navs and menus, have a class and keep their own look, and so do the links of components such as `.btn`."}, "source": {"code": "<p>A link in a paragraph, such as the <a href=\"#\">regulations for reimbursements</a>, is underlined in the primary color.</p>\n<ol>\n    <li>Download the <a href=\"#\">budget agreement</a> and sign it.</li>\n    <li>Upload the signed agreement on the page of the budget.</li>\n    <li>A board member <a href=\"#\">activates the budget</a>.</li>\n</ol>\n<ul>\n    <li><a href=\"#\">Guidelines for budgets</a></li>\n    <li><a href=\"#\">Write to the budget team</a></li>\n</ul>", "language": "html"}}, "hottie": {"twig": "<p>A link in a paragraph, such as the <a href=\"#\">regulations for reimbursements</a>, is underlined in the primary color.</p>\n<ol>\n    <li>Download the <a href=\"#\">budget agreement</a> and sign it.</li>\n    <li>Upload the signed agreement on the page of the budget.</li>\n    <li>A board member <a href=\"#\">activates the budget</a>.</li>\n</ol>\n<ul>\n    <li><a href=\"#\">Guidelines for budgets</a></li>\n    <li><a href=\"#\">Write to the budget team</a></li>\n</ul>", "data": "{\n    \"headlines\": {\n        \"1\": \"TYPO3 14.0 release notes\",\n        \"2\": \"What is new for integrators\",\n        \"3\": \"Backend improvements\",\n        \"4\": \"Changes to the DataHandler\",\n        \"5\": \"Migration of existing code\",\n        \"6\": \"Further reading\"\n    },\n    \"comment\": \"Done:\\n- the list view\\n- the inline editing\\n\\nPatch set 4 is rebased onto main.\"\n}"}},
    render: () => fragment(`
                <p>A link in a paragraph, such as the <a href="#">regulations for reimbursements</a>, is underlined in the primary color.</p>
<ol>
    <li>Download the <a href="#">budget agreement</a> and sign it.</li>
    <li>Upload the signed agreement on the page of the budget.</li>
    <li>A board member <a href="#">activates the budget</a>.</li>
</ol>
<ul>
    <li><a href="#">Guidelines for budgets</a></li>
    <li><a href="#">Write to the budget team</a></li>
</ul>


`),
};

export const TextLinks = {
    name: "Links everywhere in a text",
    parameters: { docs: { description: { story: "`.text-links` on a content area underlines each link without a class, also in tables, definition lists and headings, for example in a manual. Without it these stay plain, as the tables of the apps want it." } } },
    render: () => `
<div class="text-links">
    <h3><a href="#">Mail configuration</a></h3>
    <table class="table">
        <thead><tr><th>Property</th><th>Type</th></tr></thead>
        <tbody>
            <tr><td><a href="#">cObject</a></td><td><a href="#">Content object</a></td></tr>
            <tr><td>value</td><td>string / <a href="#">stdWrap</a></td></tr>
        </tbody>
    </table>
    <dl>
        <dt><a href="#">transport</a></dt>
        <dd>See the <a href="#">Symfony mailer documentation</a>.</dd>
    </dl>
    <p><a class="btn btn-default" href="#">Edit on GitHub</a></p>
</div>`,
};

export const Abbreviations = {
    name: "Abbreviations",
    parameters: {"docs": {"description": {"story": "`abbr` with a `title` has a fine dotted line in the color of the text. It breaks at letters such as g and p."}, "source": {"code": "<p>Set it in <abbr title=\"Page TypoScript configuration\">page TSconfig</abbr>, the page is rendered as <abbr title=\"HyperText Markup Language\">HTML</abbr>.</p>", "language": "html"}}},
    render: () => fragment(`
<p>Set it in <abbr title="Page TypoScript configuration">page TSconfig</abbr>, the page is rendered as <abbr title="HyperText Markup Language">HTML</abbr>.</p>
`),
};

export const Utilities = {
    name: "Text helpers",
    parameters: {"docs": {"description": {"story": "`.text-muted`, `.text-underline` and `.text-inherit`. `.text-pre-wrap` keeps the line breaks and spaces of a text and wraps its long lines, for example a comment from a plain text field; Bootstrap has `.text-wrap`, `.text-nowrap` and `.text-break`."}, "source": {"code": "<p>\n    Read the <a href=\"#\">upgrade guide</a> before you update to 14.0.\n    <span class=\"text-muted\">Muted text for secondary information.</span>\n    <span class=\"text-underline\">Underlined text.</span>\n</p>\n<p><a href=\"#\" class=\"text-inherit\">A link that keeps the color of its surroundings.</a></p>\n<p class=\"text-pre-wrap\">Done:\n- the list view\n- the inline editing\n\nPatch set 4 is rebased onto main.</p>", "language": "html"}}, "hottie": {"twig": "<p>\n    Read the <a href=\"#\">upgrade guide</a> before you update to 14.0.\n    <span class=\"text-muted\">Muted text for secondary information.</span>\n    <span class=\"text-underline\">Underlined text.</span>\n</p>\n<p><a href=\"#\" class=\"text-inherit\">A link that keeps the color of its surroundings.</a></p>\n<p class=\"text-pre-wrap\">{{ comment }}</p>", "data": "{\n    \"headlines\": {\n        \"1\": \"TYPO3 14.0 release notes\",\n        \"2\": \"What is new for integrators\",\n        \"3\": \"Backend improvements\",\n        \"4\": \"Changes to the DataHandler\",\n        \"5\": \"Migration of existing code\",\n        \"6\": \"Further reading\"\n    },\n    \"comment\": \"Done:\\n- the list view\\n- the inline editing\\n\\nPatch set 4 is rebased onto main.\"\n}"}},
    render: () => fragment(`
                <p>
    Read the <a href="#">upgrade guide</a> before you update to 14.0.
    <span class="text-muted">Muted text for secondary information.</span>
    <span class="text-underline">Underlined text.</span>
</p>
<p><a href="#" class="text-inherit">A link that keeps the color of its surroundings.</a></p>
<p class="text-pre-wrap">Done:
- the list view
- the inline editing

Patch set 4 is rebased onto main.</p>


`),
};

export const ContentRteBlocks = {
    name: "Content page: Box, text columns, indent",
    decorators: [(story) => `<main class="page-main editorial"><div class="frame frame-default frame-size-default"><div class="frame-container"><div class="frame-inner">${story()}</div></div></div></main>`],
    parameters: { docs: { description: { story: "The blocks of the rich text editor's plugins: a box `.well`, text in two columns `.text-column` from `sm` and an indented `.text-indent`. A code block without a language (`pre`) is dark like the code element; its link keeps the color of the code." } } },
    render: () => `
<div class="well">
    <p>Membership fees and donations fund the TYPO3 Association. They pay for code sprints, the infrastructure of typo3.org and the work of the teams.</p>
</div>
<div class="text-column">
    <p>Members of the TYPO3 Association support the project with a yearly fee. Companies join as gold or platinum members and are listed in the member directory.</p>
    <p>Individuals can donate any amount at any time. Every donation goes to a budget that the community decides on, from documentation to accessibility.</p>
</div>
<div class="text-indent">
    <p>The association publishes its budget and the decisions of the board on typo3.org.</p>
</div>
<pre><code>TYPO3 Association
Mathias Bolt Lesniak
<a href="#">media(at)typo3.com</a></code></pre>
`,
};
