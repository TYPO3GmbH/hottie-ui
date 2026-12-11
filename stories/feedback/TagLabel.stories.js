import { fragment } from '../helpers.js';

export default {
    title: "Feedback/Tag label",
    parameters: { docs: { description: { component: "Small framed tags, for example trackers, categories or the branches of a change.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`taglabel`)." } } },
};

export const Types = {
    name: "Types",
    parameters: {"docs": {"description": {"story": "`.tag-label` alone is neutral. `-bug`, `-bugfix`, `-feature`, `-task`, `-story` and `-epic` follow the issue types."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-2\">\n    <span class=\"tag-label\">Default</span>\n            <span class=\"tag-label tag-label-bug\">Bug</span>\n            <span class=\"tag-label tag-label-bugfix\">BUGFIX</span>\n            <span class=\"tag-label tag-label-feature\">Feature</span>\n            <span class=\"tag-label tag-label-task\">Task</span>\n            <span class=\"tag-label tag-label-story\">Story</span>\n            <span class=\"tag-label tag-label-epic\">Epic</span>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-2\">\n    <span class=\"tag-label\">Default</span>\n    {% for type in types %}\n        <span class=\"tag-label tag-label-{{ type.modifier }}\">{{ type.label }}</span>\n    {% endfor %}\n</div>", "data": "{\n    \"types\": [\n        {\n            \"label\": \"Bug\",\n            \"modifier\": \"bug\"\n        },\n        {\n            \"label\": \"BUGFIX\",\n            \"modifier\": \"bugfix\"\n        },\n        {\n            \"label\": \"Feature\",\n            \"modifier\": \"feature\"\n        },\n        {\n            \"label\": \"Task\",\n            \"modifier\": \"task\"\n        },\n        {\n            \"label\": \"Story\",\n            \"modifier\": \"story\"\n        },\n        {\n            \"label\": \"Epic\",\n            \"modifier\": \"epic\"\n        }\n    ],\n    \"branches\": [\n        \"main\",\n        \"14.0\",\n        \"13.4\",\n        \"12.4\"\n    ],\n    \"tags\": [\n        \"Backend\",\n        \"Frontend\",\n        \"Indexed Search\",\n        \"DataHandler\"\n    ],\n    \"issue\": {\n        \"number\": 105432,\n        \"title\": \"DataHandler loses the sorting of translated records\",\n        \"type\": \"bug\",\n        \"typeLabel\": \"Bug\",\n        \"category\": \"DataHandler\",\n        \"backports\": [\n            \"13.4\",\n            \"12.4\"\n        ]\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-2">
    <span class="tag-label">Default</span>
            <span class="tag-label tag-label-bug">Bug</span>
            <span class="tag-label tag-label-bugfix">BUGFIX</span>
            <span class="tag-label tag-label-feature">Feature</span>
            <span class="tag-label tag-label-task">Task</span>
            <span class="tag-label tag-label-story">Story</span>
            <span class="tag-label tag-label-epic">Epic</span>
    </div>


`),
};

export const Backport = {
    name: "Backport",
    parameters: {"docs": {"description": {"story": "`.is-backport` fills the tag to tell it apart from the default, for example a backport branch."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-2\">\n            <span class=\"tag-label\">main</span>\n            <span class=\"tag-label is-backport\">14.0</span>\n            <span class=\"tag-label is-backport\">13.4</span>\n            <span class=\"tag-label is-backport\">12.4</span>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-2\">\n    {% for branch in branches %}\n        <span class=\"tag-label{{ loop.first ? '' : ' is-backport' }}\">{{ branch }}</span>\n    {% endfor %}\n</div>", "data": "{\n    \"types\": [\n        {\n            \"label\": \"Bug\",\n            \"modifier\": \"bug\"\n        },\n        {\n            \"label\": \"BUGFIX\",\n            \"modifier\": \"bugfix\"\n        },\n        {\n            \"label\": \"Feature\",\n            \"modifier\": \"feature\"\n        },\n        {\n            \"label\": \"Task\",\n            \"modifier\": \"task\"\n        },\n        {\n            \"label\": \"Story\",\n            \"modifier\": \"story\"\n        },\n        {\n            \"label\": \"Epic\",\n            \"modifier\": \"epic\"\n        }\n    ],\n    \"branches\": [\n        \"main\",\n        \"14.0\",\n        \"13.4\",\n        \"12.4\"\n    ],\n    \"tags\": [\n        \"Backend\",\n        \"Frontend\",\n        \"Indexed Search\",\n        \"DataHandler\"\n    ],\n    \"issue\": {\n        \"number\": 105432,\n        \"title\": \"DataHandler loses the sorting of translated records\",\n        \"type\": \"bug\",\n        \"typeLabel\": \"Bug\",\n        \"category\": \"DataHandler\",\n        \"backports\": [\n            \"13.4\",\n            \"12.4\"\n        ]\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-2">
            <span class="tag-label">main</span>
            <span class="tag-label is-backport">14.0</span>
            <span class="tag-label is-backport">13.4</span>
            <span class="tag-label is-backport">12.4</span>
    </div>


`),
};

export const Link = {
    name: "As link",
    parameters: {"docs": {"description": {"story": "As `<a>` the frame darkens on hover and focus."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-2\">\n            <a class=\"tag-label\" href=\"#\">Backend</a>\n            <a class=\"tag-label\" href=\"#\">Frontend</a>\n            <a class=\"tag-label\" href=\"#\">Indexed Search</a>\n            <a class=\"tag-label\" href=\"#\">DataHandler</a>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-2\">\n    {% for tag in tags %}\n        <a class=\"tag-label\" href=\"#\">{{ tag }}</a>\n    {% endfor %}\n</div>", "data": "{\n    \"types\": [\n        {\n            \"label\": \"Bug\",\n            \"modifier\": \"bug\"\n        },\n        {\n            \"label\": \"BUGFIX\",\n            \"modifier\": \"bugfix\"\n        },\n        {\n            \"label\": \"Feature\",\n            \"modifier\": \"feature\"\n        },\n        {\n            \"label\": \"Task\",\n            \"modifier\": \"task\"\n        },\n        {\n            \"label\": \"Story\",\n            \"modifier\": \"story\"\n        },\n        {\n            \"label\": \"Epic\",\n            \"modifier\": \"epic\"\n        }\n    ],\n    \"branches\": [\n        \"main\",\n        \"14.0\",\n        \"13.4\",\n        \"12.4\"\n    ],\n    \"tags\": [\n        \"Backend\",\n        \"Frontend\",\n        \"Indexed Search\",\n        \"DataHandler\"\n    ],\n    \"issue\": {\n        \"number\": 105432,\n        \"title\": \"DataHandler loses the sorting of translated records\",\n        \"type\": \"bug\",\n        \"typeLabel\": \"Bug\",\n        \"category\": \"DataHandler\",\n        \"backports\": [\n            \"13.4\",\n            \"12.4\"\n        ]\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-2">
            <a class="tag-label" href="#">Backend</a>
            <a class="tag-label" href="#">Frontend</a>
            <a class="tag-label" href="#">Indexed Search</a>
            <a class="tag-label" href="#">DataHandler</a>
    </div>


`),
};

export const Context = {
    name: "In context",
    parameters: {"docs": {"description": {"story": ""}, "source": {"code": "<div class=\"d-flex flex-wrap gap-2 align-items-center\">\n    <strong>#105432</strong>\n    <span>DataHandler loses the sorting of translated records</span>\n    <span class=\"tag-label tag-label-bug\">Bug</span>\n    <a class=\"tag-label\" href=\"#\">DataHandler</a>\n            <span class=\"tag-label is-backport\">13.4</span>\n            <span class=\"tag-label is-backport\">12.4</span>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-2 align-items-center\">\n    <strong>#{{ issue.number }}</strong>\n    <span>{{ issue.title }}</span>\n    <span class=\"tag-label tag-label-{{ issue.type }}\">{{ issue.typeLabel }}</span>\n    <a class=\"tag-label\" href=\"#\">{{ issue.category }}</a>\n    {% for branch in issue.backports %}\n        <span class=\"tag-label is-backport\">{{ branch }}</span>\n    {% endfor %}\n</div>", "data": "{\n    \"types\": [\n        {\n            \"label\": \"Bug\",\n            \"modifier\": \"bug\"\n        },\n        {\n            \"label\": \"BUGFIX\",\n            \"modifier\": \"bugfix\"\n        },\n        {\n            \"label\": \"Feature\",\n            \"modifier\": \"feature\"\n        },\n        {\n            \"label\": \"Task\",\n            \"modifier\": \"task\"\n        },\n        {\n            \"label\": \"Story\",\n            \"modifier\": \"story\"\n        },\n        {\n            \"label\": \"Epic\",\n            \"modifier\": \"epic\"\n        }\n    ],\n    \"branches\": [\n        \"main\",\n        \"14.0\",\n        \"13.4\",\n        \"12.4\"\n    ],\n    \"tags\": [\n        \"Backend\",\n        \"Frontend\",\n        \"Indexed Search\",\n        \"DataHandler\"\n    ],\n    \"issue\": {\n        \"number\": 105432,\n        \"title\": \"DataHandler loses the sorting of translated records\",\n        \"type\": \"bug\",\n        \"typeLabel\": \"Bug\",\n        \"category\": \"DataHandler\",\n        \"backports\": [\n            \"13.4\",\n            \"12.4\"\n        ]\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-2 align-items-center">
    <strong>#105432</strong>
    <span>DataHandler loses the sorting of translated records</span>
    <span class="tag-label tag-label-bug">Bug</span>
    <a class="tag-label" href="#">DataHandler</a>
            <span class="tag-label is-backport">13.4</span>
            <span class="tag-label is-backport">12.4</span>
    </div>


`),
};
