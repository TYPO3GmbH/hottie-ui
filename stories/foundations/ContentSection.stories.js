import { fragment } from '../helpers.js';

export default {
    title: "Foundations/Content section",
    parameters: { docs: { description: { component: "A band of the page with vertical space above and below it.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`contentsection`)." } } },
};

export const Sizes = {
    name: "Sizes",
    parameters: {"docs": {"description": {"story": "`.content-section` gives a band its vertical padding, more on larger screens. `.content-section-smallest`, `-small` and `-large` change it, `-none` removes it. Put a `.container` inside. Most pages use <a href=\"/styleguide/component/frame\">frame</a> instead, which brings its own spacing."}, "source": {"code": "<section class=\"content-section content-section-smallest bg-light\">\n    <div class=\"container\">\n        <p><strong>Smallest</strong> <code>.content-section-smallest</code></p>\n    </div>\n</section>\n<section class=\"content-section content-section-small\">\n    <div class=\"container\">\n        <p><strong>Small</strong> <code>.content-section-small</code></p>\n    </div>\n</section>\n<section class=\"content-section  bg-light\">\n    <div class=\"container\">\n        <p><strong>Default</strong></p>\n    </div>\n</section>\n<section class=\"content-section content-section-large\">\n    <div class=\"container\">\n        <p><strong>Large</strong> <code>.content-section-large</code></p>\n    </div>\n</section>", "language": "html"}}, "hottie": {"twig": "{% for size in sizes %}\n    <section class=\"content-section {{ size.class }}{{ loop.index is odd ? ' bg-light' }}\">\n        <div class=\"container\">\n            <p><strong>{{ size.label }}</strong>{% if size.class %} <code>.{{ size.class }}</code>{% endif %}</p>\n        </div>\n    </section>\n{% endfor %}", "data": "{\n    \"sizes\": [\n        {\n            \"class\": \"content-section-smallest\",\n            \"label\": \"Smallest\"\n        },\n        {\n            \"class\": \"content-section-small\",\n            \"label\": \"Small\"\n        },\n        {\n            \"class\": \"\",\n            \"label\": \"Default\"\n        },\n        {\n            \"class\": \"content-section-large\",\n            \"label\": \"Large\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                    <section class="content-section content-section-smallest bg-light">
        <div class="container">
            <p><strong>Smallest</strong> <code>.content-section-smallest</code></p>
        </div>
    </section>
    <section class="content-section content-section-small">
        <div class="container">
            <p><strong>Small</strong> <code>.content-section-small</code></p>
        </div>
    </section>
    <section class="content-section  bg-light">
        <div class="container">
            <p><strong>Default</strong></p>
        </div>
    </section>
    <section class="content-section content-section-large">
        <div class="container">
            <p><strong>Large</strong> <code>.content-section-large</code></p>
        </div>
    </section>


`),
};

export const Collapsible = {
    name: "Same background",
    parameters: {"docs": {"description": {"story": "Two sections in a row with the same `.bg-*` class move together: the second one loses the space above it."}, "source": {"code": "<section class=\"content-section content-section-small bg-light\">\n    <div class=\"container\">\n        <h2 class=\"h4\">Two sections with the same background</h2>\n    </div>\n</section>\n<section class=\"content-section content-section-small bg-light\">\n    <div class=\"container\">\n        <p>The second section moves up, so the two read as one.</p>\n    </div>\n</section>\n<section class=\"content-section content-section-small\">\n    <div class=\"container\">\n        <p>A section with another background keeps its own space.</p>\n    </div>\n</section>", "language": "html"}}, "hottie": {"twig": "<section class=\"content-section content-section-small bg-light\">\n    <div class=\"container\">\n        <h2 class=\"h4\">Two sections with the same background</h2>\n    </div>\n</section>\n<section class=\"content-section content-section-small bg-light\">\n    <div class=\"container\">\n        <p>The second section moves up, so the two read as one.</p>\n    </div>\n</section>\n<section class=\"content-section content-section-small\">\n    <div class=\"container\">\n        <p>A section with another background keeps its own space.</p>\n    </div>\n</section>", "data": "{\n    \"sizes\": [\n        {\n            \"class\": \"content-section-smallest\",\n            \"label\": \"Smallest\"\n        },\n        {\n            \"class\": \"content-section-small\",\n            \"label\": \"Small\"\n        },\n        {\n            \"class\": \"\",\n            \"label\": \"Default\"\n        },\n        {\n            \"class\": \"content-section-large\",\n            \"label\": \"Large\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <section class="content-section content-section-small bg-light">
    <div class="container">
        <h2 class="h4">Two sections with the same background</h2>
    </div>
</section>
<section class="content-section content-section-small bg-light">
    <div class="container">
        <p>The second section moves up, so the two read as one.</p>
    </div>
</section>
<section class="content-section content-section-small">
    <div class="container">
        <p>A section with another background keeps its own space.</p>
    </div>
</section>


`),
};

export const Centered = {
    name: "Centered",
    parameters: {"docs": {"description": {"story": "`.content-section-centered` narrows the container to 35rem, `-centered-wide` to 55rem. `-valign` and `-grow` let a section fill the height of a flex column."}, "source": {"code": "<section class=\"content-section content-section-small content-section-centered bg-light\">\n    <div class=\"container text-center\">\n        <h2 class=\"h4\">Access management for personal users</h2>\n        <p>Since access tokens and keys are personal you will need to switch into user context in order to manage your access tokens/keys.</p>\n    </div>\n</section>", "language": "html"}}, "hottie": {"twig": "<section class=\"content-section content-section-small content-section-centered bg-light\">\n    <div class=\"container text-center\">\n        <h2 class=\"h4\">Access management for personal users</h2>\n        <p>Since access tokens and keys are personal you will need to switch into user context in order to manage your access tokens/keys.</p>\n    </div>\n</section>", "data": "{\n    \"sizes\": [\n        {\n            \"class\": \"content-section-smallest\",\n            \"label\": \"Smallest\"\n        },\n        {\n            \"class\": \"content-section-small\",\n            \"label\": \"Small\"\n        },\n        {\n            \"class\": \"\",\n            \"label\": \"Default\"\n        },\n        {\n            \"class\": \"content-section-large\",\n            \"label\": \"Large\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <section class="content-section content-section-small content-section-centered bg-light">
    <div class="container text-center">
        <h2 class="h4">Access management for personal users</h2>
        <p>Since access tokens and keys are personal you will need to switch into user context in order to manage your access tokens/keys.</p>
    </div>
</section>


`),
};
