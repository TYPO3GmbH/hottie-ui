import { fragment } from '../helpers.js';

export default {
    title: "Navigation/Breadcrumb",
    parameters: { docs: { description: { component: "The trail of a page, in a band of its own below the header.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`breadcrumb`)." } } },
};

export const Default = {
    name: "Macro with home",
    parameters: {"docs": {"description": {"story": "`breadcrumb.trail(items)` starts with the route `routes.home`, labeled `breadcrumb.home_label`. Items without `url` are no links; the last one is the page itself."}, "source": {"code": "<nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n    <ol class=\"breadcrumb breadcrumb-trail\">\n                        <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                        <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Issues\">Issues</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">#105432</li>\n                                </ol>\n</nav>", "language": "html"}}, "hottie": {"twig": "{% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n{{ breadcrumb.trail(trail) }}", "data": "{\n    \"trail\": [\n        {\n            \"label\": \"Issues\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"#105432\"\n        }\n    ],\n    \"longTrail\": [\n        {\n            \"label\": \"Tools\"\n        },\n        {\n            \"label\": \"Reports\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"Issues by month\"\n        }\n    ],\n    \"customHome\": {\n        \"label\": \"Dashboard\",\n        \"url\": \"#\"\n    },\n    \"contexts\": [\n        {\n            \"home\": {\n                \"label\": \"Jane Doe\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Transfer exam access: TCCI\"\n                }\n            ]\n        },\n        {\n            \"home\": {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb & Max-Planck-Institut für Steuerrecht und Öffentliche Finanzen\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Buy Exam Access\"\n                }\n            ]\n        }\n    ],\n    \"page\": {\n        \"title\": \"Issue #105432\",\n        \"summary\": \"DataHandler loses the sorting of translated records.\",\n        \"trail\": [\n            {\n                \"label\": \"Issues\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"DataHandler\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"#105432\"\n            }\n        ]\n    }\n}"}},
    render: () => fragment(`
                                    <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Home">Home</a></li>
                                                            <li class="breadcrumb-item"><a href="#" title="Issues">Issues</a></li>
                                                                <li class="breadcrumb-item active" aria-current="page">#105432</li>
                                    </ol>
    </nav>



`),
};

export const CustomHome = {
    name: "Custom home",
    parameters: {"docs": {"description": {"story": "The second argument replaces the first item with `{label, url}`."}, "source": {"code": "<nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n    <ol class=\"breadcrumb breadcrumb-trail\">\n                        <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Dashboard\">Dashboard</a></li>\n                                                        <li class=\"breadcrumb-item active\">Tools</li>\n                                                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Reports\">Reports</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Issues by month</li>\n                                </ol>\n</nav>", "language": "html"}}, "hottie": {"twig": "{% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n{{ breadcrumb.trail(longTrail, customHome) }}", "data": "{\n    \"trail\": [\n        {\n            \"label\": \"Issues\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"#105432\"\n        }\n    ],\n    \"longTrail\": [\n        {\n            \"label\": \"Tools\"\n        },\n        {\n            \"label\": \"Reports\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"Issues by month\"\n        }\n    ],\n    \"customHome\": {\n        \"label\": \"Dashboard\",\n        \"url\": \"#\"\n    },\n    \"contexts\": [\n        {\n            \"home\": {\n                \"label\": \"Jane Doe\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Transfer exam access: TCCI\"\n                }\n            ]\n        },\n        {\n            \"home\": {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb & Max-Planck-Institut für Steuerrecht und Öffentliche Finanzen\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Buy Exam Access\"\n                }\n            ]\n        }\n    ],\n    \"page\": {\n        \"title\": \"Issue #105432\",\n        \"summary\": \"DataHandler loses the sorting of translated records.\",\n        \"trail\": [\n            {\n                \"label\": \"Issues\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"DataHandler\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"#105432\"\n            }\n        ]\n    }\n}"}},
    render: () => fragment(`
                        <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Dashboard">Dashboard</a></li>
                                                            <li class="breadcrumb-item active">Tools</li>
                                                                <li class="breadcrumb-item"><a href="#" title="Reports">Reports</a></li>
                                                                <li class="breadcrumb-item active" aria-current="page">Issues by month</li>
                                    </ol>
    </nav>



`),
};

export const Context = {
    name: "Context as first item",
    parameters: {"docs": {"description": {"story": "A service of the application that implements `BreadcrumbContextProviderInterface` names what the request is about, for example the user or the organization of a page: its `{label, url}` takes the place of the home item in every trail, without a second argument. With `breadcrumb.page_title: true` a page below a menu item follows as the last item, labeled with its `title` block, and the menu item links to its own page. A long name in a link is cut at 20rem with an ellipsis and has its full text as `title`; the last item is never cut."}, "source": {"code": "<nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n    <ol class=\"breadcrumb breadcrumb-trail\">\n                        <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Jane Doe\">Jane Doe</a></li>\n                                                        <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Certifications\">Certifications</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Transfer exam access: TCCI</li>\n                                </ol>\n</nav>\n\n        <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n    <ol class=\"breadcrumb breadcrumb-trail\">\n                        <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Max-Planck-Institut für Innovation und Wettbewerb &amp; Max-Planck-Institut für Steuerrecht und Öffentliche Finanzen\">Max-Planck-Institut für Innovation und Wettbewerb &amp; Max-Planck-Institut für Steuerrecht und Öffentliche Finanzen</a></li>\n                                                        <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Certifications\">Certifications</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Buy Exam Access</li>\n                                </ol>\n</nav>", "language": "html"}}, "hottie": {"twig": "{% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n{% for context in contexts %}\n    {{ breadcrumb.trail(context.trail, context.home) }}\n{% endfor %}", "data": "{\n    \"trail\": [\n        {\n            \"label\": \"Issues\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"#105432\"\n        }\n    ],\n    \"longTrail\": [\n        {\n            \"label\": \"Tools\"\n        },\n        {\n            \"label\": \"Reports\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"Issues by month\"\n        }\n    ],\n    \"customHome\": {\n        \"label\": \"Dashboard\",\n        \"url\": \"#\"\n    },\n    \"contexts\": [\n        {\n            \"home\": {\n                \"label\": \"Jane Doe\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Transfer exam access: TCCI\"\n                }\n            ]\n        },\n        {\n            \"home\": {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb & Max-Planck-Institut für Steuerrecht und Öffentliche Finanzen\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Buy Exam Access\"\n                }\n            ]\n        }\n    ],\n    \"page\": {\n        \"title\": \"Issue #105432\",\n        \"summary\": \"DataHandler loses the sorting of translated records.\",\n        \"trail\": [\n            {\n                \"label\": \"Issues\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"DataHandler\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"#105432\"\n            }\n        ]\n    }\n}"}},
    render: () => fragment(`
                            <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Jane Doe">Jane Doe</a></li>
                                                            <li class="breadcrumb-item"><a href="#" title="Certifications">Certifications</a></li>
                                                                <li class="breadcrumb-item active" aria-current="page">Transfer exam access: TCCI</li>
                                    </ol>
    </nav>

            <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Max-Planck-Institut für Innovation und Wettbewerb &amp; Max-Planck-Institut für Steuerrecht und Öffentliche Finanzen">Max-Planck-Institut für Innovation und Wettbewerb &amp; Max-Planck-Institut für Steuerrecht und Öffentliche Finanzen</a></li>
                                                            <li class="breadcrumb-item"><a href="#" title="Certifications">Certifications</a></li>
                                                                <li class="breadcrumb-item active" aria-current="page">Buy Exam Access</li>
                                    </ol>
    </nav>



`),
};

export const NoHome = {
    name: "Without home",
    parameters: {"docs": {"description": {"story": "Pass `false` as second argument for no home item."}, "source": {"code": "<nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n    <ol class=\"breadcrumb breadcrumb-trail\">\n                                                        <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Issues\">Issues</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">#105432</li>\n                                </ol>\n</nav>", "language": "html"}}, "hottie": {"twig": "{% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n{{ breadcrumb.trail(trail, false) }}", "data": "{\n    \"trail\": [\n        {\n            \"label\": \"Issues\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"#105432\"\n        }\n    ],\n    \"longTrail\": [\n        {\n            \"label\": \"Tools\"\n        },\n        {\n            \"label\": \"Reports\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"Issues by month\"\n        }\n    ],\n    \"customHome\": {\n        \"label\": \"Dashboard\",\n        \"url\": \"#\"\n    },\n    \"contexts\": [\n        {\n            \"home\": {\n                \"label\": \"Jane Doe\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Transfer exam access: TCCI\"\n                }\n            ]\n        },\n        {\n            \"home\": {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb & Max-Planck-Institut für Steuerrecht und Öffentliche Finanzen\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Buy Exam Access\"\n                }\n            ]\n        }\n    ],\n    \"page\": {\n        \"title\": \"Issue #105432\",\n        \"summary\": \"DataHandler loses the sorting of translated records.\",\n        \"trail\": [\n            {\n                \"label\": \"Issues\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"DataHandler\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"#105432\"\n            }\n        ]\n    }\n}"}},
    render: () => fragment(`
                        <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                                                            <li class="breadcrumb-item"><a href="#" title="Issues">Issues</a></li>
                                                                <li class="breadcrumb-item active" aria-current="page">#105432</li>
                                    </ol>
    </nav>



`),
};

export const Layout = {
    name: "Layout blocks",
    parameters: {"docs": {"description": {"story": "The layout shows `{% verbatim %}{% block breadcrumb %}{% endverbatim %}` in a band of its own with a line below it, then the title in `page_title`, the buttons in `page_actions` and the line in `page_summary`. With `template.application.breadcrumb.enabled: true`, pages without the block show the trail of their current menu item, from the menus in `breadcrumb.menus`; the home page has none. This page itself is an example: the styleguide layout sets all four blocks."}, "source": {"code": "<div class=\"frame-container frame-container-default\">\n                            <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Issues\">Issues</a></li>\n                                                                <li class=\"breadcrumb-item\"><a href=\"#\" title=\"DataHandler\">DataHandler</a></li>\n                                                                <li class=\"breadcrumb-item active\" aria-current=\"page\">#105432</li>\n                                    </ol>\n    </nav>\n\n</div>\n<div class=\"page-intro-bar\">\n    <div class=\"frame-container frame-container-default\">\n        <header class=\"page-intro\">\n            <h1 class=\"page-intro-title\">Issue #105432</h1>\n            <div class=\"page-intro-actions\"><a class=\"btn btn-default\" href=\"#\">Edit</a></div>\n            <p class=\"page-intro-summary\">DataHandler loses the sorting of translated records.</p>\n        </header>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{# What the layout renders from the blocks of a page #}\n<div class=\"frame-container frame-container-default\">\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail(page.trail) }}\n</div>\n<div class=\"page-intro-bar\">\n    <div class=\"frame-container frame-container-default\">\n        <header class=\"page-intro\">\n            <h1 class=\"page-intro-title\">{{ page.title }}</h1>\n            <div class=\"page-intro-actions\"><a class=\"btn btn-default\" href=\"#\">Edit</a></div>\n            <p class=\"page-intro-summary\">{{ page.summary }}</p>\n        </header>\n    </div>\n</div>", "data": "{\n    \"trail\": [\n        {\n            \"label\": \"Issues\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"#105432\"\n        }\n    ],\n    \"longTrail\": [\n        {\n            \"label\": \"Tools\"\n        },\n        {\n            \"label\": \"Reports\",\n            \"url\": \"#\"\n        },\n        {\n            \"label\": \"Issues by month\"\n        }\n    ],\n    \"customHome\": {\n        \"label\": \"Dashboard\",\n        \"url\": \"#\"\n    },\n    \"contexts\": [\n        {\n            \"home\": {\n                \"label\": \"Jane Doe\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Transfer exam access: TCCI\"\n                }\n            ]\n        },\n        {\n            \"home\": {\n                \"label\": \"Max-Planck-Institut für Innovation und Wettbewerb & Max-Planck-Institut für Steuerrecht und Öffentliche Finanzen\",\n                \"url\": \"#\"\n            },\n            \"trail\": [\n                {\n                    \"label\": \"Certifications\",\n                    \"url\": \"#\"\n                },\n                {\n                    \"label\": \"Buy Exam Access\"\n                }\n            ]\n        }\n    ],\n    \"page\": {\n        \"title\": \"Issue #105432\",\n        \"summary\": \"DataHandler loses the sorting of translated records.\",\n        \"trail\": [\n            {\n                \"label\": \"Issues\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"DataHandler\",\n                \"url\": \"#\"\n            },\n            {\n                \"label\": \"#105432\"\n            }\n        ]\n    }\n}"}},
    render: () => fragment(`
                <div class="frame-container frame-container-default">
                            <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Home">Home</a></li>
                                                            <li class="breadcrumb-item"><a href="#" title="Issues">Issues</a></li>
                                                                <li class="breadcrumb-item"><a href="#" title="DataHandler">DataHandler</a></li>
                                                                <li class="breadcrumb-item active" aria-current="page">#105432</li>
                                    </ol>
    </nav>

</div>
<div class="page-intro-bar">
    <div class="frame-container frame-container-default">
        <header class="page-intro">
            <h1 class="page-intro-title">Issue #105432</h1>
            <div class="page-intro-actions"><a class="btn btn-default" href="#">Edit</a></div>
            <p class="page-intro-summary">DataHandler loses the sorting of translated records.</p>
        </header>
    </div>
</div>


`),
};
