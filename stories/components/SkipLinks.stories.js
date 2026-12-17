import { fragment } from '../helpers.js';

export default {
    title: "Components/Skip links",
    parameters: { docs: { description: { component: "The first thing in the `body`: keyboard users jump to the parts of a page instead of tabbing through the header." } } },
};

export const Default = {
    name: "On a page",
    parameters: {"docs": {"description": {"story": "`.skip-links` shows as soon as one of its links has the focus. Every target needs an `id` and `tabindex=\"-1\"`. Link only to parts that are visible: a navigation that is collapsed on phones takes `d-none d-lg-block` on its `li`."}, "source": {"code": "<nav class=\"skip-links\" aria-label=\"Skip links\">\n    <p class=\"skip-links-label\">Skip to</p>\n    <ul class=\"skip-links-list\">\n        <li><a class=\"skip-links-link\" href=\"#skip-content\">Content</a></li>\n        <li><a class=\"skip-links-link\" href=\"#skip-navigation\">Navigation</a></li>\n        <li><a class=\"skip-links-link\" href=\"#skip-footer\">Footer</a></li>\n    </ul>\n</nav>\n<header><a href=\"#\">A link in the header</a></header>\n<nav id=\"skip-navigation\" tabindex=\"-1\" aria-label=\"Main\"><a href=\"#\">A link in the navigation</a></nav>\n<main id=\"skip-content\" tabindex=\"-1\">\n    <p>Press Tab: the links show at the top. Enter jumps, the next Tab goes on from there.</p>\n    <a href=\"#\">A link in the content</a>\n</main>\n<footer id=\"skip-footer\" tabindex=\"-1\"><a href=\"#\">A link in the footer</a></footer>", "language": "html"}}},
    render: () => fragment(`
<nav class="skip-links" aria-label="Skip links">
    <p class="skip-links-label">Skip to</p>
    <ul class="skip-links-list">
        <li><a class="skip-links-link" href="#skip-content">Content</a></li>
        <li><a class="skip-links-link" href="#skip-navigation">Navigation</a></li>
        <li><a class="skip-links-link" href="#skip-footer">Footer</a></li>
    </ul>
</nav>
<header><a href="#">A link in the header</a></header>
<nav id="skip-navigation" tabindex="-1" aria-label="Main"><a href="#">A link in the navigation</a></nav>
<main id="skip-content" tabindex="-1">
    <p>Press Tab: the links show at the top. Enter jumps, the next Tab goes on from there.</p>
    <a href="#">A link in the content</a>
</main>
<footer id="skip-footer" tabindex="-1"><a href="#">A link in the footer</a></footer>
`),
};

export const Shown = {
    name: "Shown, static preview",
    parameters: {"docs": {"description": {"story": "The panel as it looks with the focus on a link. The inline style is only for this preview."}, "source": {"code": "<nav class=\"skip-links\" aria-label=\"Skip links\" style=\"position: static; display: inline-flex; transform: none;\">\n    <p class=\"skip-links-label\">Skip to</p>\n    <ul class=\"skip-links-list\">\n        <li><a class=\"skip-links-link\" href=\"#content\">Content</a></li>\n        <li><a class=\"skip-links-link\" href=\"#navigation\">Navigation</a></li>\n        <li><a class=\"skip-links-link\" href=\"#footer\">Footer</a></li>\n    </ul>\n</nav>", "language": "html"}}},
    render: () => fragment(`
<nav class="skip-links" aria-label="Skip links" style="position: static; display: inline-flex; transform: none;">
    <p class="skip-links-label">Skip to</p>
    <ul class="skip-links-list">
        <li><a class="skip-links-link" href="#content">Content</a></li>
        <li><a class="skip-links-link" href="#navigation">Navigation</a></li>
        <li><a class="skip-links-link" href="#footer">Footer</a></li>
    </ul>
</nav>
`),
};
