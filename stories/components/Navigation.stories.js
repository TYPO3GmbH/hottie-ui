import { fragment } from '../helpers.js';

export default {
    title: "Components/Navigation",
    parameters: { docs: { description: { component: "The main navigation: dropdowns in groups with icons, a search icon with its dialog, and a More dropdown for the items that don't fit." } } },
};

export const Groups = {
    name: "Dropdown in groups",
    parameters: {"docs": {"description": {"story": "The markup the navigation renders for a dropdown with headings and icons."}, "source": {"code": "<div class=\"dropdown-menu show position-static d-inline-block\">\n            <span class=\"dropdown-header\"><span class=\"nav-item-label\">Overview</span></span>\n                    <a class=\"dropdown-item active\" href=\"#\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request\"></use></svg></span></span>\n                <span class=\"nav-item-label\">Ready for review</span>\n            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request-draft\"></use></svg></span></span>\n                <span class=\"nav-item-label\">Work in progress</span>\n            </a>\n                    <span class=\"dropdown-header\"><span class=\"nav-item-label\">Needs action</span></span>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-comment\"></use></svg></span></span>\n                <span class=\"nav-item-label\">Needs review</span>\n            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle\"></use></svg></span></span>\n                <span class=\"nav-item-label\">Needs verification</span>\n            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh\"></use></svg></span></span>\n                <span class=\"nav-item-label\">Needs rebase</span>\n            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code-merge\"></use></svg></span></span>\n                <span class=\"nav-item-label\">Ready to merge</span>\n            </a>\n            </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"dropdown-menu show position-static d-inline-block\">\n    {% for group in groups %}\n        <span class=\"dropdown-header\"><span class=\"nav-item-label\">{{ group.label }}</span></span>\n        {% for item in group.items %}\n            <a class=\"dropdown-item{{ (item.active ?? false) ? ' active' }}\" href=\"#\">\n                {{ icon(item.icon) }}\n                <span class=\"nav-item-label\">{{ item.label }}</span>\n            </a>\n        {% endfor %}\n    {% endfor %}\n</div>", "data": "{\n    \"fillerCounts\": [\n        0,\n        4,\n        8,\n        12,\n        30\n    ],\n    \"groups\": [\n        {\n            \"label\": \"Overview\",\n            \"items\": [\n                {\n                    \"label\": \"Ready for review\",\n                    \"icon\": \"actions-code-pull-request\",\n                    \"active\": true\n                },\n                {\n                    \"label\": \"Work in progress\",\n                    \"icon\": \"actions-code-pull-request-draft\"\n                }\n            ]\n        },\n        {\n            \"label\": \"Needs action\",\n            \"items\": [\n                {\n                    \"label\": \"Needs review\",\n                    \"icon\": \"actions-comment\"\n                },\n                {\n                    \"label\": \"Needs verification\",\n                    \"icon\": \"actions-check-circle\"\n                },\n                {\n                    \"label\": \"Needs rebase\",\n                    \"icon\": \"actions-refresh\"\n                },\n                {\n                    \"label\": \"Ready to merge\",\n                    \"icon\": \"actions-code-merge\"\n                }\n            ]\n        }\n    ],\n    \"buttons\": {\n        \"link\": \"Documentation\",\n        \"items\": [\n            {\n                \"label\": \"Login\",\n                \"icon\": \"actions-unlock\",\n                \"class\": \"btn-lighter\"\n            },\n            {\n                \"label\": \"Register\",\n                \"icon\": \"actions-user\",\n                \"class\": \"btn-primary\"\n            }\n        ]\n    },\n    \"sidebar\": {\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-id-badge\"\n            },\n            {\n                \"label\": \"Profile\",\n                \"icon\": \"actions-document-edit\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Emails\",\n                \"icon\": \"actions-envelope\"\n            },\n            {\n                \"label\": \"Privacy\",\n                \"icon\": \"actions-lock\"\n            }\n        ]\n    },\n    \"notification\": {\n        \"account\": \"Petra Example\",\n        \"text\": \"2 unread system messages\",\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-cog\"\n            },\n            {\n                \"label\": \"System Messages\",\n                \"icon\": \"actions-newspaper\",\n                \"notification\": true\n            }\n        ]\n    },\n    \"tag\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false\n            }\n        ]\n    },\n    \"more\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": true,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": true\n            },\n            {\n                \"label\": \"Verein\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": true\n            }\n        ]\n    },\n    \"search\": {\n        \"label\": \"Search reviews and issues\",\n        \"help\": \"Words find the open ones, a number the issue and the change with it.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="dropdown-menu show position-static d-inline-block">
            <span class="dropdown-header"><span class="nav-item-label">Overview</span></span>
                    <a class="dropdown-item active" href="#">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request"></use></svg></span></span>
                <span class="nav-item-label">Ready for review</span>
            </a>
                    <a class="dropdown-item" href="#">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request-draft"></use></svg></span></span>
                <span class="nav-item-label">Work in progress</span>
            </a>
                    <span class="dropdown-header"><span class="nav-item-label">Needs action</span></span>
                    <a class="dropdown-item" href="#">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-comment"></use></svg></span></span>
                <span class="nav-item-label">Needs review</span>
            </a>
                    <a class="dropdown-item" href="#">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle"></use></svg></span></span>
                <span class="nav-item-label">Needs verification</span>
            </a>
                    <a class="dropdown-item" href="#">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-refresh"></use></svg></span></span>
                <span class="nav-item-label">Needs rebase</span>
            </a>
                    <a class="dropdown-item" href="#">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code-merge"></use></svg></span></span>
                <span class="nav-item-label">Ready to merge</span>
            </a>
            </div>


`),
};

export const Sidebar = {
    name: "Menu in the sidebar",
    parameters: {"docs": {"description": {"story": "The markup the template renders: a `.list-group.list-group-menu` of `a.list-group-item.list-group-item-action`, the current one with `.active`."}, "source": {"code": "<div class=\"row\">\n    <div class=\"col-sm-6 col-lg-4 col-xl-3\">\n        <div class=\"list-group list-group-menu\">\n                            <a class=\"list-group-item list-group-item-action\" href=\"#\">\n                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-id-badge\"></use></svg></span></span>\n                    Manage profile\n                </a>\n                            <a class=\"list-group-item list-group-item-action active\" href=\"#\" aria-current=\"page\">\n                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit\"></use></svg></span></span>\n                    Profile\n                </a>\n                            <a class=\"list-group-item list-group-item-action\" href=\"#\">\n                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-envelope\"></use></svg></span></span>\n                    Emails\n                </a>\n                            <a class=\"list-group-item list-group-item-action\" href=\"#\">\n                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lock\"></use></svg></span></span>\n                    Privacy\n                </a>\n                    </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"row\">\n    <div class=\"col-sm-6 col-lg-4 col-xl-3\">\n        <div class=\"list-group list-group-menu\">\n            {% for item in sidebar.items %}\n                <a class=\"list-group-item list-group-item-action{{ (item.active ?? false) ? ' active' }}\" href=\"#\"{% if item.active ?? false %} aria-current=\"page\"{% endif %}>\n                    {{ icon(item.icon) }}\n                    {{ item.label }}\n                </a>\n            {% endfor %}\n        </div>\n    </div>\n</div>", "data": "{\n    \"fillerCounts\": [\n        0,\n        4,\n        8,\n        12,\n        30\n    ],\n    \"groups\": [\n        {\n            \"label\": \"Overview\",\n            \"items\": [\n                {\n                    \"label\": \"Ready for review\",\n                    \"icon\": \"actions-code-pull-request\",\n                    \"active\": true\n                },\n                {\n                    \"label\": \"Work in progress\",\n                    \"icon\": \"actions-code-pull-request-draft\"\n                }\n            ]\n        },\n        {\n            \"label\": \"Needs action\",\n            \"items\": [\n                {\n                    \"label\": \"Needs review\",\n                    \"icon\": \"actions-comment\"\n                },\n                {\n                    \"label\": \"Needs verification\",\n                    \"icon\": \"actions-check-circle\"\n                },\n                {\n                    \"label\": \"Needs rebase\",\n                    \"icon\": \"actions-refresh\"\n                },\n                {\n                    \"label\": \"Ready to merge\",\n                    \"icon\": \"actions-code-merge\"\n                }\n            ]\n        }\n    ],\n    \"buttons\": {\n        \"link\": \"Documentation\",\n        \"items\": [\n            {\n                \"label\": \"Login\",\n                \"icon\": \"actions-unlock\",\n                \"class\": \"btn-lighter\"\n            },\n            {\n                \"label\": \"Register\",\n                \"icon\": \"actions-user\",\n                \"class\": \"btn-primary\"\n            }\n        ]\n    },\n    \"sidebar\": {\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-id-badge\"\n            },\n            {\n                \"label\": \"Profile\",\n                \"icon\": \"actions-document-edit\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Emails\",\n                \"icon\": \"actions-envelope\"\n            },\n            {\n                \"label\": \"Privacy\",\n                \"icon\": \"actions-lock\"\n            }\n        ]\n    },\n    \"notification\": {\n        \"account\": \"Petra Example\",\n        \"text\": \"2 unread system messages\",\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-cog\"\n            },\n            {\n                \"label\": \"System Messages\",\n                \"icon\": \"actions-newspaper\",\n                \"notification\": true\n            }\n        ]\n    },\n    \"tag\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false\n            }\n        ]\n    },\n    \"more\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": true,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": true\n            },\n            {\n                \"label\": \"Verein\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": true\n            }\n        ]\n    },\n    \"search\": {\n        \"label\": \"Search reviews and issues\",\n        \"help\": \"Words find the open ones, a number the issue and the change with it.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="row">
    <div class="col-sm-6 col-lg-4 col-xl-3">
        <div class="list-group list-group-menu">
                            <a class="list-group-item list-group-item-action" href="#">
                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-id-badge"></use></svg></span></span>
                    Manage profile
                </a>
                            <a class="list-group-item list-group-item-action active" href="#" aria-current="page">
                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit"></use></svg></span></span>
                    Profile
                </a>
                            <a class="list-group-item list-group-item-action" href="#">
                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-envelope"></use></svg></span></span>
                    Emails
                </a>
                            <a class="list-group-item list-group-item-action" href="#">
                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lock"></use></svg></span></span>
                    Privacy
                </a>
                    </div>
    </div>
</div>


`),
};

export const Notification = {
    name: "Notification dot",
    parameters: {"docs": {"description": {"story": "The markup the navigation renders: `.nav-item-notification` in the `.nav-item-image`, or beside the `.nav-item-label` of a link or a dropdown item."}, "source": {"code": "<ul class=\"navbar-nav flex-row gap-4 mb-3\">\n    <li class=\"nav-item\">\n        <a class=\"nav-link\" href=\"#\">\n            <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"><span class=\"nav-item-notification\"><span class=\"visually-hidden\">2 unread system messages</span></span></span>\n            <span class=\"nav-item-label\">Petra Example</span>\n        </a>\n    </li>\n    <li class=\"nav-item\">\n        <a class=\"nav-link\" href=\"#\">\n            <span class=\"nav-item-label\">Messages</span>\n            <span class=\"nav-item-notification\"><span class=\"visually-hidden\">2 unread system messages</span></span>\n        </a>\n    </li>\n</ul>\n<div class=\"dropdown-menu show position-static d-inline-block\">\n            <a class=\"dropdown-item\" href=\"#\">\n            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            <span class=\"nav-item-label\">Manage profile</span>\n                    </a>\n            <a class=\"dropdown-item\" href=\"#\">\n            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-newspaper\"></use></svg></span></span>\n            <span class=\"nav-item-label\">System Messages</span>\n            <span class=\"nav-item-notification\"><span class=\"visually-hidden\">2 unread system messages</span></span>        </a>\n    </div>", "language": "html"}}, "hottie": {"twig": "<ul class=\"navbar-nav flex-row gap-4 mb-3\">\n    <li class=\"nav-item\">\n        <a class=\"nav-link\" href=\"#\">\n            <span class=\"nav-item-image\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"><span class=\"nav-item-notification\"><span class=\"visually-hidden\">{{ notification.text }}</span></span></span>\n            <span class=\"nav-item-label\">{{ notification.account }}</span>\n        </a>\n    </li>\n    <li class=\"nav-item\">\n        <a class=\"nav-link\" href=\"#\">\n            <span class=\"nav-item-label\">Messages</span>\n            <span class=\"nav-item-notification\"><span class=\"visually-hidden\">{{ notification.text }}</span></span>\n        </a>\n    </li>\n</ul>\n<div class=\"dropdown-menu show position-static d-inline-block\">\n    {% for item in notification.items %}\n        <a class=\"dropdown-item\" href=\"#\">\n            {{ icon(item.icon) }}\n            <span class=\"nav-item-label\">{{ item.label }}</span>\n            {% if item.notification ?? false %}<span class=\"nav-item-notification\"><span class=\"visually-hidden\">{{ notification.text }}</span></span>{% endif %}\n        </a>\n    {% endfor %}\n</div>", "data": "{\n    \"fillerCounts\": [\n        0,\n        4,\n        8,\n        12,\n        30\n    ],\n    \"groups\": [\n        {\n            \"label\": \"Overview\",\n            \"items\": [\n                {\n                    \"label\": \"Ready for review\",\n                    \"icon\": \"actions-code-pull-request\",\n                    \"active\": true\n                },\n                {\n                    \"label\": \"Work in progress\",\n                    \"icon\": \"actions-code-pull-request-draft\"\n                }\n            ]\n        },\n        {\n            \"label\": \"Needs action\",\n            \"items\": [\n                {\n                    \"label\": \"Needs review\",\n                    \"icon\": \"actions-comment\"\n                },\n                {\n                    \"label\": \"Needs verification\",\n                    \"icon\": \"actions-check-circle\"\n                },\n                {\n                    \"label\": \"Needs rebase\",\n                    \"icon\": \"actions-refresh\"\n                },\n                {\n                    \"label\": \"Ready to merge\",\n                    \"icon\": \"actions-code-merge\"\n                }\n            ]\n        }\n    ],\n    \"buttons\": {\n        \"link\": \"Documentation\",\n        \"items\": [\n            {\n                \"label\": \"Login\",\n                \"icon\": \"actions-unlock\",\n                \"class\": \"btn-lighter\"\n            },\n            {\n                \"label\": \"Register\",\n                \"icon\": \"actions-user\",\n                \"class\": \"btn-primary\"\n            }\n        ]\n    },\n    \"sidebar\": {\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-id-badge\"\n            },\n            {\n                \"label\": \"Profile\",\n                \"icon\": \"actions-document-edit\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Emails\",\n                \"icon\": \"actions-envelope\"\n            },\n            {\n                \"label\": \"Privacy\",\n                \"icon\": \"actions-lock\"\n            }\n        ]\n    },\n    \"notification\": {\n        \"account\": \"Petra Example\",\n        \"text\": \"2 unread system messages\",\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-cog\"\n            },\n            {\n                \"label\": \"System Messages\",\n                \"icon\": \"actions-newspaper\",\n                \"notification\": true\n            }\n        ]\n    },\n    \"tag\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false\n            }\n        ]\n    },\n    \"more\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": true,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": true\n            },\n            {\n                \"label\": \"Verein\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": true\n            }\n        ]\n    },\n    \"search\": {\n        \"label\": \"Search reviews and issues\",\n        \"help\": \"Words find the open ones, a number the issue and the change with it.\"\n    }\n}"}},
    render: () => fragment(`
                <ul class="navbar-nav flex-row gap-4 mb-3">
    <li class="nav-item">
        <a class="nav-link" href="#">
            <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""><span class="nav-item-notification"><span class="visually-hidden">2 unread system messages</span></span></span>
            <span class="nav-item-label">Petra Example</span>
        </a>
    </li>
    <li class="nav-item">
        <a class="nav-link" href="#">
            <span class="nav-item-label">Messages</span>
            <span class="nav-item-notification"><span class="visually-hidden">2 unread system messages</span></span>
        </a>
    </li>
</ul>
<div class="dropdown-menu show position-static d-inline-block">
            <a class="dropdown-item" href="#">
            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span>
            <span class="nav-item-label">Manage profile</span>
                    </a>
            <a class="dropdown-item" href="#">
            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-newspaper"></use></svg></span></span>
            <span class="nav-item-label">System Messages</span>
            <span class="nav-item-notification"><span class="visually-hidden">2 unread system messages</span></span>        </a>
    </div>


`),
};

export const Tag = {
    name: "Tag after the label",
    parameters: {"docs": {"description": {"story": "The markup the navigation renders: `.tag-label.nav-item-tag` after the `.nav-item-label`, on items with an image and without, also on the active one."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-4 align-items-start\">\n    <div class=\"dropdown-menu show position-static\">\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">Petra Example</span>\n                            </a>\n                    <a class=\"dropdown-item active\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">Example Agency</span>\n                <span class=\"tag-label nav-item-tag\">Partner</span>            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">Max-Planck-Institut für Innovation und Wettbewerb</span>\n                <span class=\"tag-label nav-item-tag\">Partner</span>            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">Stadt Musterhausen</span>\n                            </a>\n            </div>\n    <div class=\"dropdown-menu show position-static\">\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"nav-item-label\">Petra Example</span>\n                            </a>\n                    <a class=\"dropdown-item active\" href=\"#\">\n                <span class=\"nav-item-label\">Example Agency</span>\n                <span class=\"tag-label nav-item-tag\">Partner</span>            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"nav-item-label\">Max-Planck-Institut für Innovation und Wettbewerb</span>\n                <span class=\"tag-label nav-item-tag\">Partner</span>            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"nav-item-label\">Stadt Musterhausen</span>\n                            </a>\n            </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-4 align-items-start\">\n    <div class=\"dropdown-menu show position-static\">\n        {% for item in tag.items %}\n            <a class=\"dropdown-item{{ item.active ? ' active' }}\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">{{ item.label }}</span>\n                {% if item.tag %}<span class=\"tag-label nav-item-tag\">{{ item.tag }}</span>{% endif %}\n            </a>\n        {% endfor %}\n    </div>\n    <div class=\"dropdown-menu show position-static\">\n        {% for item in tag.items %}\n            <a class=\"dropdown-item{{ item.active ? ' active' }}\" href=\"#\">\n                <span class=\"nav-item-label\">{{ item.label }}</span>\n                {% if item.tag %}<span class=\"tag-label nav-item-tag\">{{ item.tag }}</span>{% endif %}\n            </a>\n        {% endfor %}\n    </div>\n</div>", "data": "{\n    \"fillerCounts\": [\n        0,\n        4,\n        8,\n        12,\n        30\n    ],\n    \"groups\": [\n        {\n            \"label\": \"Overview\",\n            \"items\": [\n                {\n                    \"label\": \"Ready for review\",\n                    \"icon\": \"actions-code-pull-request\",\n                    \"active\": true\n                },\n                {\n                    \"label\": \"Work in progress\",\n                    \"icon\": \"actions-code-pull-request-draft\"\n                }\n            ]\n        },\n        {\n            \"label\": \"Needs action\",\n            \"items\": [\n                {\n                    \"label\": \"Needs review\",\n                    \"icon\": \"actions-comment\"\n                },\n                {\n                    \"label\": \"Needs verification\",\n                    \"icon\": \"actions-check-circle\"\n                },\n                {\n                    \"label\": \"Needs rebase\",\n                    \"icon\": \"actions-refresh\"\n                },\n                {\n                    \"label\": \"Ready to merge\",\n                    \"icon\": \"actions-code-merge\"\n                }\n            ]\n        }\n    ],\n    \"buttons\": {\n        \"link\": \"Documentation\",\n        \"items\": [\n            {\n                \"label\": \"Login\",\n                \"icon\": \"actions-unlock\",\n                \"class\": \"btn-lighter\"\n            },\n            {\n                \"label\": \"Register\",\n                \"icon\": \"actions-user\",\n                \"class\": \"btn-primary\"\n            }\n        ]\n    },\n    \"sidebar\": {\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-id-badge\"\n            },\n            {\n                \"label\": \"Profile\",\n                \"icon\": \"actions-document-edit\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Emails\",\n                \"icon\": \"actions-envelope\"\n            },\n            {\n                \"label\": \"Privacy\",\n                \"icon\": \"actions-lock\"\n            }\n        ]\n    },\n    \"notification\": {\n        \"account\": \"Petra Example\",\n        \"text\": \"2 unread system messages\",\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-cog\"\n            },\n            {\n                \"label\": \"System Messages\",\n                \"icon\": \"actions-newspaper\",\n                \"notification\": true\n            }\n        ]\n    },\n    \"tag\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false\n            }\n        ]\n    },\n    \"more\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": true,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": true\n            },\n            {\n                \"label\": \"Verein\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": true\n            }\n        ]\n    },\n    \"search\": {\n        \"label\": \"Search reviews and issues\",\n        \"help\": \"Words find the open ones, a number the issue and the change with it.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-4 align-items-start">
    <div class="dropdown-menu show position-static">
                    <a class="dropdown-item" href="#">
                <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
                <span class="nav-item-label">Petra Example</span>
                            </a>
                    <a class="dropdown-item active" href="#">
                <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
                <span class="nav-item-label">Example Agency</span>
                <span class="tag-label nav-item-tag">Partner</span>            </a>
                    <a class="dropdown-item" href="#">
                <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
                <span class="nav-item-label">Max-Planck-Institut für Innovation und Wettbewerb</span>
                <span class="tag-label nav-item-tag">Partner</span>            </a>
                    <a class="dropdown-item" href="#">
                <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
                <span class="nav-item-label">Stadt Musterhausen</span>
                            </a>
            </div>
    <div class="dropdown-menu show position-static">
                    <a class="dropdown-item" href="#">
                <span class="nav-item-label">Petra Example</span>
                            </a>
                    <a class="dropdown-item active" href="#">
                <span class="nav-item-label">Example Agency</span>
                <span class="tag-label nav-item-tag">Partner</span>            </a>
                    <a class="dropdown-item" href="#">
                <span class="nav-item-label">Max-Planck-Institut für Innovation und Wettbewerb</span>
                <span class="tag-label nav-item-tag">Partner</span>            </a>
                    <a class="dropdown-item" href="#">
                <span class="nav-item-label">Stadt Musterhausen</span>
                            </a>
            </div>
</div>


`),
};

export const Buttons = {
    name: "Buttons in the navigation",
    parameters: {"docs": {"description": {"story": "The markup the navigation renders: `li.nav-item > a.btn`. Above the breakpoint two buttons in a row are `--space-3` apart; a button keeps the distance of the links to a link before it."}, "source": {"code": "<div class=\"navbar navbar-breakpoint-lg p-0\">\n    <ul class=\"navbar-nav\">\n        <li class=\"nav-item\">\n            <a class=\"nav-link\" href=\"#\"><span class=\"nav-item-label\">Documentation</span></a>\n        </li>\n                    <li class=\"nav-item\">\n                <a class=\"btn btn-lighter\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-unlock\"></use></svg></span></span><span class=\"nav-item-label\">Login</span></a>\n            </li>\n                    <li class=\"nav-item\">\n                <a class=\"btn btn-primary\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-user\"></use></svg></span></span><span class=\"nav-item-label\">Register</span></a>\n            </li>\n            </ul>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"navbar navbar-breakpoint-lg p-0\">\n    <ul class=\"navbar-nav\">\n        <li class=\"nav-item\">\n            <a class=\"nav-link\" href=\"#\"><span class=\"nav-item-label\">{{ buttons.link }}</span></a>\n        </li>\n        {% for button in buttons.items %}\n            <li class=\"nav-item\">\n                <a class=\"btn {{ button.class }}\" href=\"#\">{{ icon(button.icon) }}<span class=\"nav-item-label\">{{ button.label }}</span></a>\n            </li>\n        {% endfor %}\n    </ul>\n</div>", "data": "{\n    \"fillerCounts\": [\n        0,\n        4,\n        8,\n        12,\n        30\n    ],\n    \"groups\": [\n        {\n            \"label\": \"Overview\",\n            \"items\": [\n                {\n                    \"label\": \"Ready for review\",\n                    \"icon\": \"actions-code-pull-request\",\n                    \"active\": true\n                },\n                {\n                    \"label\": \"Work in progress\",\n                    \"icon\": \"actions-code-pull-request-draft\"\n                }\n            ]\n        },\n        {\n            \"label\": \"Needs action\",\n            \"items\": [\n                {\n                    \"label\": \"Needs review\",\n                    \"icon\": \"actions-comment\"\n                },\n                {\n                    \"label\": \"Needs verification\",\n                    \"icon\": \"actions-check-circle\"\n                },\n                {\n                    \"label\": \"Needs rebase\",\n                    \"icon\": \"actions-refresh\"\n                },\n                {\n                    \"label\": \"Ready to merge\",\n                    \"icon\": \"actions-code-merge\"\n                }\n            ]\n        }\n    ],\n    \"buttons\": {\n        \"link\": \"Documentation\",\n        \"items\": [\n            {\n                \"label\": \"Login\",\n                \"icon\": \"actions-unlock\",\n                \"class\": \"btn-lighter\"\n            },\n            {\n                \"label\": \"Register\",\n                \"icon\": \"actions-user\",\n                \"class\": \"btn-primary\"\n            }\n        ]\n    },\n    \"sidebar\": {\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-id-badge\"\n            },\n            {\n                \"label\": \"Profile\",\n                \"icon\": \"actions-document-edit\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Emails\",\n                \"icon\": \"actions-envelope\"\n            },\n            {\n                \"label\": \"Privacy\",\n                \"icon\": \"actions-lock\"\n            }\n        ]\n    },\n    \"notification\": {\n        \"account\": \"Petra Example\",\n        \"text\": \"2 unread system messages\",\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-cog\"\n            },\n            {\n                \"label\": \"System Messages\",\n                \"icon\": \"actions-newspaper\",\n                \"notification\": true\n            }\n        ]\n    },\n    \"tag\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false\n            }\n        ]\n    },\n    \"more\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": true,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": true\n            },\n            {\n                \"label\": \"Verein\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": true\n            }\n        ]\n    },\n    \"search\": {\n        \"label\": \"Search reviews and issues\",\n        \"help\": \"Words find the open ones, a number the issue and the change with it.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="navbar navbar-breakpoint-lg p-0">
    <ul class="navbar-nav">
        <li class="nav-item">
            <a class="nav-link" href="#"><span class="nav-item-label">Documentation</span></a>
        </li>
                    <li class="nav-item">
                <a class="btn btn-lighter" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-unlock"></use></svg></span></span><span class="nav-item-label">Login</span></a>
            </li>
                    <li class="nav-item">
                <a class="btn btn-primary" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-user"></use></svg></span></span><span class="nav-item-label">Register</span></a>
            </li>
            </ul>
</div>


`),
};

export const Long = {
    name: "Long label",
    parameters: {"docs": {"description": {"story": "The `.nav-item-label` of a `.nav-link.dropdown-toggle` and of a `.dropdown-item` is cut with an ellipsis."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-4 align-items-start\">\n    <div class=\"navbar navbar-breakpoint-lg p-0\">\n        <ul class=\"navbar-nav\">\n            <li class=\"nav-item dropdown\">\n                <a class=\"nav-link dropdown-toggle\" href=\"#\" role=\"button\" aria-expanded=\"false\">\n                    <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                    <span class=\"nav-item-label\">Max-Planck-Institut für Innovation und Wettbewerb</span>\n                </a>\n            </li>\n        </ul>\n    </div>\n    <div class=\"dropdown-menu show position-static\">\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">Petra Example</span>\n            </a>\n                    <a class=\"dropdown-item active\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">Example Agency</span>\n            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">Max-Planck-Institut für Innovation und Wettbewerb</span>\n            </a>\n                    <a class=\"dropdown-item\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">Stadt Musterhausen</span>\n            </a>\n            </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-4 align-items-start\">\n    <div class=\"navbar navbar-breakpoint-lg p-0\">\n        <ul class=\"navbar-nav\">\n            <li class=\"nav-item dropdown\">\n                <a class=\"nav-link dropdown-toggle\" href=\"#\" role=\"button\" aria-expanded=\"false\">\n                    <span class=\"nav-item-image\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                    <span class=\"nav-item-label\">{{ tag.items[2].label }}</span>\n                </a>\n            </li>\n        </ul>\n    </div>\n    <div class=\"dropdown-menu show position-static\">\n        {% for item in tag.items %}\n            <a class=\"dropdown-item{{ item.active ? ' active' }}\" href=\"#\">\n                <span class=\"nav-item-image\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n                <span class=\"nav-item-label\">{{ item.label }}</span>\n            </a>\n        {% endfor %}\n    </div>\n</div>", "data": "{\n    \"fillerCounts\": [\n        0,\n        4,\n        8,\n        12,\n        30\n    ],\n    \"groups\": [\n        {\n            \"label\": \"Overview\",\n            \"items\": [\n                {\n                    \"label\": \"Ready for review\",\n                    \"icon\": \"actions-code-pull-request\",\n                    \"active\": true\n                },\n                {\n                    \"label\": \"Work in progress\",\n                    \"icon\": \"actions-code-pull-request-draft\"\n                }\n            ]\n        },\n        {\n            \"label\": \"Needs action\",\n            \"items\": [\n                {\n                    \"label\": \"Needs review\",\n                    \"icon\": \"actions-comment\"\n                },\n                {\n                    \"label\": \"Needs verification\",\n                    \"icon\": \"actions-check-circle\"\n                },\n                {\n                    \"label\": \"Needs rebase\",\n                    \"icon\": \"actions-refresh\"\n                },\n                {\n                    \"label\": \"Ready to merge\",\n                    \"icon\": \"actions-code-merge\"\n                }\n            ]\n        }\n    ],\n    \"buttons\": {\n        \"link\": \"Documentation\",\n        \"items\": [\n            {\n                \"label\": \"Login\",\n                \"icon\": \"actions-unlock\",\n                \"class\": \"btn-lighter\"\n            },\n            {\n                \"label\": \"Register\",\n                \"icon\": \"actions-user\",\n                \"class\": \"btn-primary\"\n            }\n        ]\n    },\n    \"sidebar\": {\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-id-badge\"\n            },\n            {\n                \"label\": \"Profile\",\n                \"icon\": \"actions-document-edit\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Emails\",\n                \"icon\": \"actions-envelope\"\n            },\n            {\n                \"label\": \"Privacy\",\n                \"icon\": \"actions-lock\"\n            }\n        ]\n    },\n    \"notification\": {\n        \"account\": \"Petra Example\",\n        \"text\": \"2 unread system messages\",\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-cog\"\n            },\n            {\n                \"label\": \"System Messages\",\n                \"icon\": \"actions-newspaper\",\n                \"notification\": true\n            }\n        ]\n    },\n    \"tag\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false\n            }\n        ]\n    },\n    \"more\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": true,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": true\n            },\n            {\n                \"label\": \"Verein\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": true\n            }\n        ]\n    },\n    \"search\": {\n        \"label\": \"Search reviews and issues\",\n        \"help\": \"Words find the open ones, a number the issue and the change with it.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-4 align-items-start">
    <div class="navbar navbar-breakpoint-lg p-0">
        <ul class="navbar-nav">
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" role="button" aria-expanded="false">
                    <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
                    <span class="nav-item-label">Max-Planck-Institut für Innovation und Wettbewerb</span>
                </a>
            </li>
        </ul>
    </div>
    <div class="dropdown-menu show position-static">
                    <a class="dropdown-item" href="#">
                <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
                <span class="nav-item-label">Petra Example</span>
            </a>
                    <a class="dropdown-item active" href="#">
                <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
                <span class="nav-item-label">Example Agency</span>
            </a>
                    <a class="dropdown-item" href="#">
                <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
                <span class="nav-item-label">Max-Planck-Institut für Innovation und Wettbewerb</span>
            </a>
                    <a class="dropdown-item" href="#">
                <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
                <span class="nav-item-label">Stadt Musterhausen</span>
            </a>
            </div>
</div>


`),
};

export const More = {
    name: "Items behind \"Show more\"",
    parameters: {"docs": {"description": {"story": "The markup the navigation renders: `.is-collapsible` on the items and a `button.dropdown-item.dropdown-more[data-dropdown-more]` with `aria-expanded`. The script sets `.is-expanded` on the `.dropdown-menu`."}, "source": {"code": "<div class=\"dropdown-menu show position-static d-inline-block\">\n            <a class=\"dropdown-item active\" href=\"#\">\n            <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n            <span class=\"nav-item-label\">Petra Example</span>\n                    </a>\n            <a class=\"dropdown-item\" href=\"#\">\n            <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n            <span class=\"nav-item-label\">Example Agency</span>\n            <span class=\"tag-label nav-item-tag\">Partner</span>        </a>\n            <a class=\"dropdown-item\" href=\"#\">\n            <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n            <span class=\"nav-item-label\">Stadt Musterhausen</span>\n                    </a>\n            <a class=\"dropdown-item is-collapsible\" href=\"#\">\n            <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n            <span class=\"nav-item-label\">Max-Planck-Institut für Innovation und Wettbewerb</span>\n            <span class=\"tag-label nav-item-tag\">Partner</span>        </a>\n            <a class=\"dropdown-item is-collapsible\" href=\"#\">\n            <span class=\"nav-item-image\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n            <span class=\"nav-item-label\">Verein</span>\n                    </a>\n        <button type=\"button\" class=\"dropdown-item dropdown-more\" data-dropdown-more aria-expanded=\"false\">\n        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down\"></use></svg></span></span>\n        <span class=\"nav-item-label dropdown-more-show\">Show more</span>\n        <span class=\"nav-item-label dropdown-more-hide\">Show less</span>\n    </button>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"dropdown-menu show position-static d-inline-block\">\n    {% for item in more.items %}\n        <a class=\"dropdown-item{{ item.active ? ' active' }}{{ item.collapsed ? ' is-collapsible' }}\" href=\"#\">\n            <span class=\"nav-item-image\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" width=\"32\" height=\"32\" alt=\"\"></span>\n            <span class=\"nav-item-label\">{{ item.label }}</span>\n            {% if item.tag %}<span class=\"tag-label nav-item-tag\">{{ item.tag }}</span>{% endif %}\n        </a>\n    {% endfor %}\n    <button type=\"button\" class=\"dropdown-item dropdown-more\" data-dropdown-more aria-expanded=\"false\">\n        {{ icon('actions-chevron-down') }}\n        <span class=\"nav-item-label dropdown-more-show\">Show more</span>\n        <span class=\"nav-item-label dropdown-more-hide\">Show less</span>\n    </button>\n</div>", "data": "{\n    \"fillerCounts\": [\n        0,\n        4,\n        8,\n        12,\n        30\n    ],\n    \"groups\": [\n        {\n            \"label\": \"Overview\",\n            \"items\": [\n                {\n                    \"label\": \"Ready for review\",\n                    \"icon\": \"actions-code-pull-request\",\n                    \"active\": true\n                },\n                {\n                    \"label\": \"Work in progress\",\n                    \"icon\": \"actions-code-pull-request-draft\"\n                }\n            ]\n        },\n        {\n            \"label\": \"Needs action\",\n            \"items\": [\n                {\n                    \"label\": \"Needs review\",\n                    \"icon\": \"actions-comment\"\n                },\n                {\n                    \"label\": \"Needs verification\",\n                    \"icon\": \"actions-check-circle\"\n                },\n                {\n                    \"label\": \"Needs rebase\",\n                    \"icon\": \"actions-refresh\"\n                },\n                {\n                    \"label\": \"Ready to merge\",\n                    \"icon\": \"actions-code-merge\"\n                }\n            ]\n        }\n    ],\n    \"buttons\": {\n        \"link\": \"Documentation\",\n        \"items\": [\n            {\n                \"label\": \"Login\",\n                \"icon\": \"actions-unlock\",\n                \"class\": \"btn-lighter\"\n            },\n            {\n                \"label\": \"Register\",\n                \"icon\": \"actions-user\",\n                \"class\": \"btn-primary\"\n            }\n        ]\n    },\n    \"sidebar\": {\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-id-badge\"\n            },\n            {\n                \"label\": \"Profile\",\n                \"icon\": \"actions-document-edit\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Emails\",\n                \"icon\": \"actions-envelope\"\n            },\n            {\n                \"label\": \"Privacy\",\n                \"icon\": \"actions-lock\"\n            }\n        ]\n    },\n    \"notification\": {\n        \"account\": \"Petra Example\",\n        \"text\": \"2 unread system messages\",\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-cog\"\n            },\n            {\n                \"label\": \"System Messages\",\n                \"icon\": \"actions-newspaper\",\n                \"notification\": true\n            }\n        ]\n    },\n    \"tag\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false\n            }\n        ]\n    },\n    \"more\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": true,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": true\n            },\n            {\n                \"label\": \"Verein\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": true\n            }\n        ]\n    },\n    \"search\": {\n        \"label\": \"Search reviews and issues\",\n        \"help\": \"Words find the open ones, a number the issue and the change with it.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="dropdown-menu show position-static d-inline-block">
            <a class="dropdown-item active" href="#">
            <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
            <span class="nav-item-label">Petra Example</span>
                    </a>
            <a class="dropdown-item" href="#">
            <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
            <span class="nav-item-label">Example Agency</span>
            <span class="tag-label nav-item-tag">Partner</span>        </a>
            <a class="dropdown-item" href="#">
            <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
            <span class="nav-item-label">Stadt Musterhausen</span>
                    </a>
            <a class="dropdown-item is-collapsible" href="#">
            <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
            <span class="nav-item-label">Max-Planck-Institut für Innovation und Wettbewerb</span>
            <span class="tag-label nav-item-tag">Partner</span>        </a>
            <a class="dropdown-item is-collapsible" href="#">
            <span class="nav-item-image"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" width="32" height="32" alt=""></span>
            <span class="nav-item-label">Verein</span>
                    </a>
        <button type="button" class="dropdown-item dropdown-more" data-dropdown-more="" aria-expanded="false">
        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down"></use></svg></span></span>
        <span class="nav-item-label dropdown-more-show">Show more</span>
        <span class="nav-item-label dropdown-more-hide">Show less</span>
    </button>
</div>


`),
};

export const Search = {
    name: "Search dialog",
    parameters: {"docs": {"description": {"story": "A toggle with the class `js-search-dialog-toggle` opens the dialog its `aria-controls` names. The search icon at the top of this page opens the search of the styleguide."}, "source": {"code": "<a class=\"btn btn-default js-search-dialog-toggle\" href=\"#\" aria-controls=\"search-dialog-demo\">\n    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span> Open the search\n</a>\n<dialog class=\"search-dialog\" id=\"search-dialog-demo\" aria-label=\"Search reviews and issues\">\n    <form action=\"#\" method=\"get\" class=\"search-dialog-form\" role=\"search\">\n        <span class=\"search-dialog-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span></span>\n        <input type=\"search\" name=\"query\" value=\"\" class=\"search-dialog-input\" placeholder=\"Search reviews and issues\" aria-label=\"Search reviews and issues\" aria-describedby=\"search-dialog-demo-help\" autocomplete=\"off\">\n        <kbd class=\"search-dialog-hint\" title=\"Closes the search\">Esc</kbd>\n    </form>\n            <p class=\"search-dialog-help\" id=\"search-dialog-demo-help\">Words find the open ones, a number the issue and the change with it.</p>\n    </dialog>", "language": "html"}}, "hottie": {"twig": "<a class=\"btn btn-default js-search-dialog-toggle\" href=\"#\" aria-controls=\"search-dialog-demo\">\n    {{ icon('actions-search') }} Open the search\n</a>\n{% include '@Template/search/dialog.html.twig' with {\n    id: 'search-dialog-demo',\n    action: '#',\n    label: search.label,\n    help: search.help,\n} only %}", "data": "{\n    \"fillerCounts\": [\n        0,\n        4,\n        8,\n        12,\n        30\n    ],\n    \"groups\": [\n        {\n            \"label\": \"Overview\",\n            \"items\": [\n                {\n                    \"label\": \"Ready for review\",\n                    \"icon\": \"actions-code-pull-request\",\n                    \"active\": true\n                },\n                {\n                    \"label\": \"Work in progress\",\n                    \"icon\": \"actions-code-pull-request-draft\"\n                }\n            ]\n        },\n        {\n            \"label\": \"Needs action\",\n            \"items\": [\n                {\n                    \"label\": \"Needs review\",\n                    \"icon\": \"actions-comment\"\n                },\n                {\n                    \"label\": \"Needs verification\",\n                    \"icon\": \"actions-check-circle\"\n                },\n                {\n                    \"label\": \"Needs rebase\",\n                    \"icon\": \"actions-refresh\"\n                },\n                {\n                    \"label\": \"Ready to merge\",\n                    \"icon\": \"actions-code-merge\"\n                }\n            ]\n        }\n    ],\n    \"buttons\": {\n        \"link\": \"Documentation\",\n        \"items\": [\n            {\n                \"label\": \"Login\",\n                \"icon\": \"actions-unlock\",\n                \"class\": \"btn-lighter\"\n            },\n            {\n                \"label\": \"Register\",\n                \"icon\": \"actions-user\",\n                \"class\": \"btn-primary\"\n            }\n        ]\n    },\n    \"sidebar\": {\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-id-badge\"\n            },\n            {\n                \"label\": \"Profile\",\n                \"icon\": \"actions-document-edit\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Emails\",\n                \"icon\": \"actions-envelope\"\n            },\n            {\n                \"label\": \"Privacy\",\n                \"icon\": \"actions-lock\"\n            }\n        ]\n    },\n    \"notification\": {\n        \"account\": \"Petra Example\",\n        \"text\": \"2 unread system messages\",\n        \"items\": [\n            {\n                \"label\": \"Manage profile\",\n                \"icon\": \"actions-cog\"\n            },\n            {\n                \"label\": \"System Messages\",\n                \"icon\": \"actions-newspaper\",\n                \"notification\": true\n            }\n        ]\n    },\n    \"tag\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": true\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false\n            }\n        ]\n    },\n    \"more\": {\n        \"items\": [\n            {\n                \"label\": \"Petra Example\",\n                \"tag\": null,\n                \"active\": true,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Example Agency\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Stadt Musterhausen\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": false\n            },\n            {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb\",\n                \"tag\": \"Partner\",\n                \"active\": false,\n                \"collapsed\": true\n            },\n            {\n                \"label\": \"Verein\",\n                \"tag\": null,\n                \"active\": false,\n                \"collapsed\": true\n            }\n        ]\n    },\n    \"search\": {\n        \"label\": \"Search reviews and issues\",\n        \"help\": \"Words find the open ones, a number the issue and the change with it.\"\n    }\n}"}},
    render: () => fragment(`
                <a class="btn btn-default js-search-dialog-toggle" href="#" aria-controls="search-dialog-demo">
    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span> Open the search
</a>
<dialog class="search-dialog" id="search-dialog-demo" aria-label="Search reviews and issues">
    <form action="#" method="get" class="search-dialog-form" role="search">
        <span class="search-dialog-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span></span>
        <input type="search" name="query" value="" class="search-dialog-input" placeholder="Search reviews and issues" aria-label="Search reviews and issues" aria-describedby="search-dialog-demo-help" autocomplete="off">
        <kbd class="search-dialog-hint" title="Closes the search">Esc</kbd>
    </form>
            <p class="search-dialog-help" id="search-dialog-demo-help">Words find the open ones, a number the issue and the change with it.</p>
    </dialog>


`),
};

export const SearchAsField = {
    name: "Search as a field",
    parameters: {"docs": {"description": {"story": "`.is-field` on the `.nav-item-search` shows the search as a field instead of an icon, for a site that people come to for its search. It opens the same dialog. The empty `kbd.search-dialog-hint` gets the shortcut of the platform."}, "source": {"code": "<nav class=\"navbar navbar-mainnavigation navbar-breakpoint-lg p-0\" aria-label=\"Navigation with a search field\">\n    <ul class=\"navbar-nav\">\n        <li class=\"nav-item nav-item-search is-field\">\n            <a class=\"nav-link js-search-dialog-toggle\" href=\"#\" aria-controls=\"search-dialog-field\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n                <span class=\"nav-item-label\">Search</span>\n                <kbd class=\"search-dialog-hint\" aria-hidden=\"true\"></kbd>\n            </a>\n        </li>\n        <li class=\"nav-item\">\n            <a class=\"nav-link\" href=\"#\"><span class=\"nav-item-label\">Options</span></a>\n        </li>\n    </ul>\n</nav>\n<dialog class=\"search-dialog\" id=\"search-dialog-field\" aria-label=\"Search the documentation\">\n    <form action=\"#\" method=\"get\" class=\"search-dialog-form\" role=\"search\">\n        <span class=\"search-dialog-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span></span>\n        <input type=\"search\" name=\"query\" value=\"\" class=\"search-dialog-input\" placeholder=\"Search the documentation\" aria-label=\"Search the documentation\" autocomplete=\"off\">\n        <kbd class=\"search-dialog-hint\" title=\"Closes the search\">Esc</kbd>\n    </form>\n</dialog>", "language": "html"}}},
    render: () => fragment(`
<nav class="navbar navbar-mainnavigation navbar-breakpoint-lg p-0" aria-label="Navigation with a search field">
    <ul class="navbar-nav">
        <li class="nav-item nav-item-search is-field">
            <a class="nav-link js-search-dialog-toggle" href="#" aria-controls="search-dialog-field">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
                <span class="nav-item-label">Search</span>
                <kbd class="search-dialog-hint" aria-hidden="true"></kbd>
            </a>
        </li>
        <li class="nav-item">
            <a class="nav-link" href="#"><span class="nav-item-label">Options</span></a>
        </li>
    </ul>
</nav>
<dialog class="search-dialog" id="search-dialog-field" aria-label="Search the documentation">
    <form action="#" method="get" class="search-dialog-form" role="search">
        <span class="search-dialog-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span></span>
        <input type="search" name="query" value="" class="search-dialog-input" placeholder="Search the documentation" aria-label="Search the documentation" autocomplete="off">
        <kbd class="search-dialog-hint" title="Closes the search">Esc</kbd>
    </form>
</dialog>
`),
};

export const SearchNextToMenu = {
    name: "Search next to the menu",
    parameters: {"layout": "fullscreen", "docs": {"story": {"inline": false, "iframeHeight": 420}, "description": {"story": "A `.navbar-search` before the `.navbar-toggler` keeps the search one tap away while the navigation is collapsed. The `.nav-item-search` in the menu then only shows above the breakpoint. Shown collapsed here at every width."}, "source": {"code": "<nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-collapsed\" aria-label=\"Navigation with the search next to the menu\">\n    <div class=\"container\">\n        <a class=\"navbar-brand\" href=\"#\">\n            <span class=\"navbar-brand-text\">\n                <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Documentation</span>\n            </span>\n        </a>\n        <a class=\"navbar-search js-search-dialog-toggle\" href=\"#\" aria-label=\"Search\" aria-controls=\"search-dialog-phone\" aria-expanded=\"false\">\n            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n        </a>\n        <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navigation-search-phone\" aria-controls=\"navigation-search-phone\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n            <span class=\"navbar-toggler-icon\"></span>\n        </button>\n        <div class=\"collapse navbar-collapse\" id=\"navigation-search-phone\">\n            <ul class=\"navbar-nav\">\n                <li class=\"nav-item\">\n                    <a class=\"nav-link\" href=\"#\"><span class=\"nav-item-label\">All documentation</span></a>\n                </li>\n                <li class=\"nav-item nav-item-search is-field\">\n                    <a class=\"nav-link js-search-dialog-toggle\" href=\"#\" aria-controls=\"search-dialog-phone\">\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n                        <span class=\"nav-item-label\">Search</span>\n                    </a>\n                </li>\n            </ul>\n        </div>\n    </div>\n</nav>\n<dialog class=\"search-dialog\" id=\"search-dialog-phone\" aria-label=\"Search the documentation\">\n    <form action=\"#\" method=\"get\" class=\"search-dialog-form\" role=\"search\">\n        <span class=\"search-dialog-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span></span>\n        <input type=\"search\" name=\"query\" value=\"\" class=\"search-dialog-input\" placeholder=\"Search the documentation\" aria-label=\"Search the documentation\" autocomplete=\"off\">\n        <kbd class=\"search-dialog-hint\" title=\"Closes the search\">Esc</kbd>\n    </form>\n</dialog>"}}},
    render: () => fragment(`
<nav class="navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-collapsed" aria-label="Navigation with the search next to the menu">
    <div class="container">
        <a class="navbar-brand" href="#">
            <span class="navbar-brand-text">
                <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Documentation</span>
            </span>
        </a>
        <a class="navbar-search js-search-dialog-toggle" href="#" aria-label="Search" aria-controls="search-dialog-phone" aria-expanded="false">
            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navigation-search-phone" aria-controls="navigation-search-phone" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navigation-search-phone">
            <ul class="navbar-nav">
                <li class="nav-item">
                    <a class="nav-link" href="#"><span class="nav-item-label">All documentation</span></a>
                </li>
                <li class="nav-item nav-item-search is-field">
                    <a class="nav-link js-search-dialog-toggle" href="#" aria-controls="search-dialog-phone">
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
                        <span class="nav-item-label">Search</span>
                    </a>
                </li>
            </ul>
        </div>
    </div>
</nav>
<dialog class="search-dialog" id="search-dialog-phone" aria-label="Search the documentation">
    <form action="#" method="get" class="search-dialog-form" role="search">
        <span class="search-dialog-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span></span>
        <input type="search" name="query" value="" class="search-dialog-input" placeholder="Search the documentation" aria-label="Search the documentation" autocomplete="off">
        <kbd class="search-dialog-hint" title="Closes the search">Esc</kbd>
    </form>
</dialog>
`),
};

export const FlyoutGroups = {
    name: "Flyout with groups",
    parameters: {"layout": "fullscreen", "docs": {"story": {"inline": false, "iframeHeight": 620}, "description": {"story": "`.flyout-groups` in the `.flyout-menu` of a `.navbar-flyout` holds many short links in groups: each has a `.flyout-group-title` and a `.flyout-group-list` of `.flyout-group-link`. Three columns from xl, two from lg, below that as many as fit. The versions of an entry are `.tag-label`, the current one with `.is-current`. The arrow opens the menu."}, "source": {"code": "<nav class=\"navbar navbar-mainnavigation navbar-flyout navbar-light bg-white navbar-breakpoint-lg\" aria-label=\"Navigation with groups\">\n    <div class=\"container\">\n        <ul class=\"navbar-nav\">\n            <li class=\"nav-item dropdown nav-flyout\">\n                <a class=\"nav-link dropdown-toggle\" href=\"#\"><span class=\"nav-item-label\">All documentation</span></a>\n                <button type=\"button\" class=\"nav-dropdown-toggle\" aria-expanded=\"false\" aria-label=\"Show all documentation\">\n                    <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m4 6 4 4 4-4\"></path></svg>\n                </button>\n                <div class=\"dropdown-menu flyout-menu\">\n                    <div class=\"container\">\n                        <div class=\"flyout-groups\">\n                            <div>\n                                <p class=\"flyout-group-title\">References</p>\n                                <ul class=\"flyout-group-list\">\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Changelog</a>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Core API</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Templating</a>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">ViewHelper reference</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">TCA reference</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">TypoScript</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Exceptions</a>\n                                    </li>\n                                </ul>\n                            </div>\n                            <div>\n                                <p class=\"flyout-group-title\">Guides</p>\n                                <ul class=\"flyout-group-list\">\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Getting started</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Site package</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Administration</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Extension development</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Localization</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Editors</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                </ul>\n                            </div>\n                            <div>\n                                <p class=\"flyout-group-title\">API</p>\n                                <ul class=\"flyout-group-list\">\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Version 15.0-dev</a>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Version 14.3 LTS</a>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Version 13.4 LTS</a>\n                                    </li>\n                                </ul>\n                            </div>\n                            <div>\n                                <p class=\"flyout-group-title\">Contribution</p>\n                                <ul class=\"flyout-group-list\">\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Core contribution</a>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">How to document</a>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Writing guide</a>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">Project governance</a>\n                                    </li>\n                                </ul>\n                            </div>\n                            <div>\n                                <p class=\"flyout-group-title\">Extensions A–Q</p>\n                                <ul class=\"flyout-group-list\">\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">adminpanel</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">dashboard</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">felogin</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">form</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">impexp</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">linkvalidator</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">lowlevel</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                </ul>\n                            </div>\n                            <div>\n                                <p class=\"flyout-group-title\">Extensions R–Z</p>\n                                <ul class=\"flyout-group-list\">\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">reactions</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">recycler</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">redirects</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">reports</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">scheduler</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">seo</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                    <li>\n                                        <a class=\"flyout-group-link\" href=\"#\">workspaces</a>\n                                        <div class=\"d-flex flex-wrap gap-1\">\n                                            <a class=\"tag-label is-current\" href=\"#\" title=\"Current version\">14.3</a>\n                                            <a class=\"tag-label\" href=\"#\">13.4</a>\n                                            <a class=\"tag-label\" href=\"#\">15.0-dev</a>\n                                        </div>\n                                    </li>\n                                </ul>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            </li>\n            <li class=\"nav-item\"><a class=\"nav-link\" href=\"#\"><span class=\"nav-item-label\">Options</span></a></li>\n        </ul>\n    </div>\n</nav>", "language": "html"}}},
    render: () => fragment(`
<nav class="navbar navbar-mainnavigation navbar-flyout navbar-light bg-white navbar-breakpoint-lg" aria-label="Navigation with groups">
    <div class="container">
        <ul class="navbar-nav">
            <li class="nav-item dropdown nav-flyout">
                <a class="nav-link dropdown-toggle" href="#"><span class="nav-item-label">All documentation</span></a>
                <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-label="Show all documentation">
                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m4 6 4 4 4-4"></path></svg>
                </button>
                <div class="dropdown-menu flyout-menu">
                    <div class="container">
                        <div class="flyout-groups">
                            <div>
                                <p class="flyout-group-title">References</p>
                                <ul class="flyout-group-list">
                                    <li>
                                        <a class="flyout-group-link" href="#">Changelog</a>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Core API</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Templating</a>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">ViewHelper reference</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">TCA reference</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">TypoScript</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Exceptions</a>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <p class="flyout-group-title">Guides</p>
                                <ul class="flyout-group-list">
                                    <li>
                                        <a class="flyout-group-link" href="#">Getting started</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Site package</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Administration</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Extension development</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Localization</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Editors</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <p class="flyout-group-title">API</p>
                                <ul class="flyout-group-list">
                                    <li>
                                        <a class="flyout-group-link" href="#">Version 15.0-dev</a>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Version 14.3 LTS</a>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Version 13.4 LTS</a>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <p class="flyout-group-title">Contribution</p>
                                <ul class="flyout-group-list">
                                    <li>
                                        <a class="flyout-group-link" href="#">Core contribution</a>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">How to document</a>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Writing guide</a>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">Project governance</a>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <p class="flyout-group-title">Extensions A–Q</p>
                                <ul class="flyout-group-list">
                                    <li>
                                        <a class="flyout-group-link" href="#">adminpanel</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">dashboard</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">felogin</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">form</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">impexp</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">linkvalidator</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">lowlevel</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <p class="flyout-group-title">Extensions R–Z</p>
                                <ul class="flyout-group-list">
                                    <li>
                                        <a class="flyout-group-link" href="#">reactions</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">recycler</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">redirects</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">reports</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">scheduler</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">seo</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                    <li>
                                        <a class="flyout-group-link" href="#">workspaces</a>
                                        <div class="d-flex flex-wrap gap-1">
                                            <a class="tag-label is-current" href="#" title="Current version">14.3</a>
                                            <a class="tag-label" href="#">13.4</a>
                                            <a class="tag-label" href="#">15.0-dev</a>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </li>
            <li class="nav-item"><a class="nav-link" href="#"><span class="nav-item-label">Options</span></a></li>
        </ul>
    </div>
</nav>
`),
};

export const Filler = {
    name: "Try it",
    parameters: {"docs": {"description": {"story": "Add filler items to the main navigation, then resize the window between 992 and 1400&nbsp;pixels. The `navbar-items` parameter only works in the bundle's dev app. Two filler items have a submenu: the second last one has a page of its own, the fourth last has none."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-2\">\n                    <a class=\"btn btn-primary\" href=\"#\" aria-current=\"page\">\n            No filler items\n        </a>\n                    <a class=\"btn btn-outline-primary\" href=\"#\">\n            4 filler items\n        </a>\n                    <a class=\"btn btn-outline-primary\" href=\"#\">\n            8 filler items\n        </a>\n                    <a class=\"btn btn-outline-primary\" href=\"#\">\n            12 filler items\n        </a>\n                    <a class=\"btn btn-outline-primary\" href=\"#\">\n            30 filler items\n        </a>\n    </div>", "language": "html"}}, "hottie": {}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-2">
                    <a class="btn btn-primary" href="#" aria-current="page">
            No filler items
        </a>
                    <a class="btn btn-outline-primary" href="#">
            4 filler items
        </a>
                    <a class="btn btn-outline-primary" href="#">
            8 filler items
        </a>
                    <a class="btn btn-outline-primary" href="#">
            12 filler items
        </a>
                    <a class="btn btn-outline-primary" href="#">
            30 filler items
        </a>
    </div>


`),
};
