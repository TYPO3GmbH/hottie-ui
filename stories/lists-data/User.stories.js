import { fragment } from '../helpers.js';

export default {
    title: "Lists & data/User",
    parameters: { docs: { description: { component: "A person inline: a small round avatar and the name.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`user`)." } } },
};

export const Default = {
    name: "Default",
    parameters: {"docs": {"description": {"story": "`.user` with `.user-avatar` and `.user-name`."}, "source": {"code": "<span class=\"user\" title=\"Author: Jane Doe\">\n    <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n    <span class=\"user-name\">Jane Doe</span>\n</span>", "language": "html"}}, "hottie": {"twig": "<span class=\"user\" title=\"Author: {{ users[0].name }}\">\n    <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n    <span class=\"user-name\">{{ users[0].name }}</span>\n</span>", "data": "{\n    \"users\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"url\": \"#\",\n            \"role\": \"Author\"\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"url\": \"#\",\n            \"role\": \"Reviewer\"\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"url\": null,\n            \"role\": \"Assignee\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <span class="user" title="Author: Jane Doe">
    <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="40" height="40"></span>
    <span class="user-name">Jane Doe</span>
</span>


`),
};

export const Link = {
    name: "Name as link",
    parameters: {"docs": {"description": {"story": "Put an `<a>` in `.user-name`."}, "source": {"code": "<span class=\"user\">\n    <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n    <span class=\"user-name\"><a href=\"#\">Lukas Berger</a></span>\n</span>", "language": "html"}}, "hottie": {"twig": "<span class=\"user\">\n    <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n    <span class=\"user-name\"><a href=\"{{ users[1].url }}\">{{ users[1].name }}</a></span>\n</span>", "data": "{\n    \"users\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"url\": \"#\",\n            \"role\": \"Author\"\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"url\": \"#\",\n            \"role\": \"Reviewer\"\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"url\": null,\n            \"role\": \"Assignee\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <span class="user">
    <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="40" height="40"></span>
    <span class="user-name"><a href="#">Lukas Berger</a></span>
</span>


`),
};

export const Large = {
    name: "Large",
    parameters: {"docs": {"description": {"story": "`.user-large` has a larger avatar and gap."}, "source": {"code": "<span class=\"user user-large\">\n    <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"48\" height=\"48\"></span>\n    <span class=\"user-name\">Jane Doe</span>\n</span>", "language": "html"}}, "hottie": {"twig": "<span class=\"user user-large\">\n    <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" alt=\"\" width=\"48\" height=\"48\"></span>\n    <span class=\"user-name\">{{ users[0].name }}</span>\n</span>", "data": "{\n    \"users\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"url\": \"#\",\n            \"role\": \"Author\"\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"url\": \"#\",\n            \"role\": \"Reviewer\"\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"url\": null,\n            \"role\": \"Assignee\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <span class="user user-large">
    <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="48" height="48"></span>
    <span class="user-name">Jane Doe</span>
</span>


`),
};

export const Context = {
    name: "In context",
    parameters: {"docs": {"description": {"story": ""}, "source": {"code": "<ul class=\"list-unstyled d-flex flex-column gap-2 mb-0\">\n            <li class=\"d-flex align-items-center gap-3\">\n            <span class=\"text-muted\" style=\"min-width: 6rem;\">Author</span>\n            <span class=\"user\">\n                <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n                <span class=\"user-name\"><a href=\"#\">Jane Doe</a></span>\n            </span>\n        </li>\n            <li class=\"d-flex align-items-center gap-3\">\n            <span class=\"text-muted\" style=\"min-width: 6rem;\">Reviewer</span>\n            <span class=\"user\">\n                <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n                <span class=\"user-name\"><a href=\"#\">Lukas Berger</a></span>\n            </span>\n        </li>\n            <li class=\"d-flex align-items-center gap-3\">\n            <span class=\"text-muted\" style=\"min-width: 6rem;\">Assignee</span>\n            <span class=\"user\">\n                <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n                <span class=\"user-name\">Mira Svensson</span>\n            </span>\n        </li>\n    </ul>", "language": "html"}}, "hottie": {"twig": "<ul class=\"list-unstyled d-flex flex-column gap-2 mb-0\">\n    {% for user in users %}\n        <li class=\"d-flex align-items-center gap-3\">\n            <span class=\"text-muted\" style=\"min-width: 6rem;\">{{ user.role }}</span>\n            <span class=\"user\">\n                <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n                <span class=\"user-name\">{% if user.url %}<a href=\"{{ user.url }}\">{{ user.name }}</a>{% else %}{{ user.name }}{% endif %}</span>\n            </span>\n        </li>\n    {% endfor %}\n</ul>", "data": "{\n    \"users\": [\n        {\n            \"name\": \"Jane Doe\",\n            \"url\": \"#\",\n            \"role\": \"Author\"\n        },\n        {\n            \"name\": \"Lukas Berger\",\n            \"url\": \"#\",\n            \"role\": \"Reviewer\"\n        },\n        {\n            \"name\": \"Mira Svensson\",\n            \"url\": null,\n            \"role\": \"Assignee\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
            <li class="d-flex align-items-center gap-3">
            <span class="text-muted" style="min-width: 6rem;">Author</span>
            <span class="user">
                <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="40" height="40"></span>
                <span class="user-name"><a href="#">Jane Doe</a></span>
            </span>
        </li>
            <li class="d-flex align-items-center gap-3">
            <span class="text-muted" style="min-width: 6rem;">Reviewer</span>
            <span class="user">
                <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="40" height="40"></span>
                <span class="user-name"><a href="#">Lukas Berger</a></span>
            </span>
        </li>
            <li class="d-flex align-items-center gap-3">
            <span class="text-muted" style="min-width: 6rem;">Assignee</span>
            <span class="user">
                <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="40" height="40"></span>
                <span class="user-name">Mira Svensson</span>
            </span>
        </li>
    </ul>


`),
};
