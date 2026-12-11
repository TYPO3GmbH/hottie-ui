import { fragment } from '../helpers.js';

export default {
    title: "Lists & data/Aggregation",
    parameters: { docs: { description: { component: "Filter sidebar with collapsible groups of checkboxes and result counts.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`aggregation`)." } } },
};

export const Default = {
    name: "Aggregations",
    parameters: {"docs": {"description": {"story": "`.aggregations` holds one `.aggregation` per filter group. `.aggregations-toggle` shows or hides the whole filter on small screens, `.form-check-label-hascount` adds the count."}, "source": {"code": "<div class=\"section-filter\">\n    <input type=\"checkbox\" id=\"toggleAggregations\" class=\"aggregations-checkbox\">\n    <label for=\"toggleAggregations\" class=\"aggregations-toggle\">\n        <span class=\"aggregations-toggle-icon\"><i class=\"fas fa-filter\"></i></span>\n        <span class=\"aggregations-toggle-text\">\n            <span class=\"aggregations-toggle-text-inactive\">Show</span>\n            <span class=\"sr-only\">/</span>\n            <span class=\"aggregations-toggle-text-active\">Hide</span>\n            Filter\n        </span>\n    </label>\n    <div class=\"aggregations\" id=\"aggregations\" role=\"tablist\">\n                                <div class=\"aggregation\">\n                <div class=\"aggregation-title\" id=\"aggregation-title-1\">\n                    <a class=\"aggregation-title-link\" data-bs-toggle=\"collapse\" href=\"#collapse-1\" aria-expanded=\"true\" aria-controls=\"collapse-1\">\n                        <span class=\"aggregation-title-text\">Version</span>\n                        <span class=\"aggregation-title-badge\"></span>\n                    </a>\n                </div>\n                <div id=\"collapse-1\" class=\"collapse show\" role=\"tabpanel\" aria-labelledby=\"aggregation-title-1\">\n                    <div class=\"aggregation-body\">\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-1-1\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-1-1\">\n                                    <span class=\"form-check-label-title\">14.0</span>\n                                    <span class=\"form-check-label-count\">18</span>\n                                </label>\n                            </div>\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-1-2\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-1-2\">\n                                    <span class=\"form-check-label-title\">13.4</span>\n                                    <span class=\"form-check-label-count\">142</span>\n                                </label>\n                            </div>\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-1-3\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-1-3\">\n                                    <span class=\"form-check-label-title\">12.4</span>\n                                    <span class=\"form-check-label-count\">96</span>\n                                </label>\n                            </div>\n                                            </div>\n                </div>\n            </div>\n                                <div class=\"aggregation\">\n                <div class=\"aggregation-title\" id=\"aggregation-title-2\">\n                    <a class=\"aggregation-title-link\" data-bs-toggle=\"collapse\" href=\"#collapse-2\" aria-expanded=\"true\" aria-controls=\"collapse-2\">\n                        <span class=\"aggregation-title-text\">Category</span>\n                        <span class=\"aggregation-title-badge\"></span>\n                    </a>\n                </div>\n                <div id=\"collapse-2\" class=\"collapse show\" role=\"tabpanel\" aria-labelledby=\"aggregation-title-2\">\n                    <div class=\"aggregation-body\">\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-2-1\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-2-1\">\n                                    <span class=\"form-check-label-title\">Backend</span>\n                                    <span class=\"form-check-label-count\">64</span>\n                                </label>\n                            </div>\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-2-2\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-2-2\">\n                                    <span class=\"form-check-label-title\">Frontend</span>\n                                    <span class=\"form-check-label-count\">37</span>\n                                </label>\n                            </div>\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-2-3\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-2-3\">\n                                    <span class=\"form-check-label-title\">Indexed Search</span>\n                                    <span class=\"form-check-label-count\">9</span>\n                                </label>\n                            </div>\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-2-4\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-2-4\">\n                                    <span class=\"form-check-label-title\">DataHandler</span>\n                                    <span class=\"form-check-label-count\">21</span>\n                                </label>\n                            </div>\n                                            </div>\n                </div>\n            </div>\n                                <div class=\"aggregation\">\n                <div class=\"aggregation-title\" id=\"aggregation-title-3\">\n                    <a class=\"aggregation-title-link\" data-bs-toggle=\"collapse\" href=\"#collapse-3\" aria-expanded=\"true\" aria-controls=\"collapse-3\">\n                        <span class=\"aggregation-title-text\">Tracker</span>\n                        <span class=\"aggregation-title-badge\"></span>\n                    </a>\n                </div>\n                <div id=\"collapse-3\" class=\"collapse show\" role=\"tabpanel\" aria-labelledby=\"aggregation-title-3\">\n                    <div class=\"aggregation-body\">\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-3-1\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-3-1\">\n                                    <span class=\"form-check-label-title\">Bug</span>\n                                    <span class=\"form-check-label-count\">112</span>\n                                </label>\n                            </div>\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-3-2\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-3-2\">\n                                    <span class=\"form-check-label-title\">Feature</span>\n                                    <span class=\"form-check-label-count\">31</span>\n                                </label>\n                            </div>\n                                                    <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-3-3\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-3-3\">\n                                    <span class=\"form-check-label-title\">Task</span>\n                                    <span class=\"form-check-label-count\">54</span>\n                                </label>\n                            </div>\n                                            </div>\n                </div>\n            </div>\n            </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"section-filter\">\n    <input type=\"checkbox\" id=\"toggleAggregations\" class=\"aggregations-checkbox\">\n    <label for=\"toggleAggregations\" class=\"aggregations-toggle\">\n        <span class=\"aggregations-toggle-icon\"><i class=\"fas fa-filter\"></i></span>\n        <span class=\"aggregations-toggle-text\">\n            <span class=\"aggregations-toggle-text-inactive\">Show</span>\n            <span class=\"sr-only\">/</span>\n            <span class=\"aggregations-toggle-text-active\">Hide</span>\n            Filter\n        </span>\n    </label>\n    <div class=\"aggregations\" id=\"aggregations\" role=\"tablist\">\n        {% for aggregation in aggregations %}\n            {% set aggregationIndex = loop.index %}\n            <div class=\"aggregation\">\n                <div class=\"aggregation-title\" id=\"aggregation-title-{{ aggregationIndex }}\">\n                    <a class=\"aggregation-title-link\" data-bs-toggle=\"collapse\" href=\"#collapse-{{ aggregationIndex }}\" aria-expanded=\"true\" aria-controls=\"collapse-{{ aggregationIndex }}\">\n                        <span class=\"aggregation-title-text\">{{ aggregation.title }}</span>\n                        <span class=\"aggregation-title-badge\"></span>\n                    </a>\n                </div>\n                <div id=\"collapse-{{ aggregationIndex }}\" class=\"collapse show\" role=\"tabpanel\" aria-labelledby=\"aggregation-title-{{ aggregationIndex }}\">\n                    <div class=\"aggregation-body\">\n                        {% for entry in aggregation.entries %}\n                            <div class=\"form-check\">\n                                <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregationElement-{{ aggregationIndex }}-{{ loop.index }}\">\n                                <label class=\"form-check-label form-check-label-hascount\" for=\"aggregationElement-{{ aggregationIndex }}-{{ loop.index }}\">\n                                    <span class=\"form-check-label-title\">{{ entry.label }}</span>\n                                    <span class=\"form-check-label-count\">{{ entry.count }}</span>\n                                </label>\n                            </div>\n                        {% endfor %}\n                    </div>\n                </div>\n            </div>\n        {% endfor %}\n    </div>\n</div>", "data": "{\n    \"authors\": [\n        {\n            \"name\": \"Benni Mack\",\n            \"key\": \"benni\",\n            \"count\": 53\n        },\n        {\n            \"name\": \"Sybille Peters\",\n            \"key\": \"sybille\",\n            \"count\": 42\n        },\n        {\n            \"name\": \"Lina Wolf\",\n            \"key\": \"lina\",\n            \"count\": 41\n        },\n        {\n            \"name\": \"Oliver Hader\",\n            \"key\": \"oliver\",\n            \"count\": 36\n        }\n    ],\n    \"peopleJson\": \"[{\\\"name\\\":\\\"Benni Mack\\\",\\\"key\\\":\\\"benni\\\",\\\"count\\\":53},{\\\"name\\\":\\\"Benjamin Franzke\\\",\\\"key\\\":\\\"franzke\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Sybille Peters\\\",\\\"key\\\":\\\"sybille\\\",\\\"count\\\":42},{\\\"name\\\":\\\"Lina Wolf\\\",\\\"key\\\":\\\"lina\\\",\\\"count\\\":41},{\\\"name\\\":\\\"Oliver Hader\\\",\\\"key\\\":\\\"oliver\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Oli Bartsch\\\",\\\"key\\\":\\\"oli\\\",\\\"count\\\":30}]\",\n    \"paths\": [\n        \"typo3/sysext/backend/Classes/Controller\",\n        \"typo3/sysext/core/Documentation/Changelog\"\n    ],\n    \"today\": \"2026-12-11\",\n    \"categories\": [\n        {\n            \"label\": \"AdminPanel\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Authentication\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Backend API\",\n            \"count\": 48\n        },\n        {\n            \"label\": \"Backend JavaScript\",\n            \"count\": 23\n        },\n        {\n            \"label\": \"Backend User Interface\",\n            \"count\": 279\n        },\n        {\n            \"label\": \"CLI\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Caching\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Categorization API\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Code Cleanup\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Content Rendering\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Content Security Policy\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Dashboard\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"DataHandler aka TCEmain\",\n            \"count\": 62\n        },\n        {\n            \"label\": \"Database API (Doctrine DBAL)\",\n            \"count\": 42\n        },\n        {\n            \"label\": \"Documentation\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Extbase\",\n            \"count\": 73\n        },\n        {\n            \"label\": \"Extbase + l10n\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Extension Manager\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"File Abstraction Layer (FAL)\",\n            \"count\": 46\n        },\n        {\n            \"label\": \"Fluid\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"Fluid Styled Content\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Form Framework\",\n            \"count\": 54\n        },\n        {\n            \"label\": \"FormEngine aka TCEforms\",\n            \"count\": 64\n        },\n        {\n            \"label\": \"Frontend\",\n            \"count\": 35\n        },\n        {\n            \"label\": \"Image Cropping\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Image Generation / GIFBUILDER\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"Import/Export (T3D)\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Indexed Search\",\n            \"count\": 1\n        },\n        {\n            \"label\": \"Install Tool\",\n            \"count\": 27\n        },\n        {\n            \"label\": \"Language Manager (backend)\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Link Handling & Redirect Handling\",\n            \"count\": 25\n        },\n        {\n            \"label\": \"Linkvalidator\",\n            \"count\": 18\n        },\n        {\n            \"label\": \"Localization\",\n            \"count\": 72\n        },\n        {\n            \"label\": \"Locking / Session Handling\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Logging\",\n            \"count\": 8\n        },\n        {\n            \"label\": \"Mailer API\",\n            \"count\": 7\n        },\n        {\n            \"label\": \"Miscellaneous\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Pagetree\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"Performance\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"RTE (rtehtmlarea + ckeditor)\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"Reports\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"SEO\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Security\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Site Handling, Site Sets & Routing\",\n            \"count\": 87\n        },\n        {\n            \"label\": \"System/Bootstrap/Configuration\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Tests\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Themes\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"TypoScript\",\n            \"count\": 22\n        },\n        {\n            \"label\": \"WebHooks - Incoming = Reactions + Outgoing\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Without category\",\n            \"count\": 204\n        },\n        {\n            \"label\": \"Workspaces\",\n            \"count\": 60\n        },\n        {\n            \"label\": \"composer / dependencies / third-party\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"felogin\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"scheduler\",\n            \"count\": 6\n        }\n    ],\n    \"aggregations\": [\n        {\n            \"title\": \"Version\",\n            \"entries\": [\n                {\n                    \"label\": \"14.0\",\n                    \"count\": 18\n                },\n                {\n                    \"label\": \"13.4\",\n                    \"count\": 142\n                },\n                {\n                    \"label\": \"12.4\",\n                    \"count\": 96\n                }\n            ]\n        },\n        {\n            \"title\": \"Category\",\n            \"entries\": [\n                {\n                    \"label\": \"Backend\",\n                    \"count\": 64\n                },\n                {\n                    \"label\": \"Frontend\",\n                    \"count\": 37\n                },\n                {\n                    \"label\": \"Indexed Search\",\n                    \"count\": 9\n                },\n                {\n                    \"label\": \"DataHandler\",\n                    \"count\": 21\n                }\n            ]\n        },\n        {\n            \"title\": \"Tracker\",\n            \"entries\": [\n                {\n                    \"label\": \"Bug\",\n                    \"count\": 112\n                },\n                {\n                    \"label\": \"Feature\",\n                    \"count\": 31\n                },\n                {\n                    \"label\": \"Task\",\n                    \"count\": 54\n                }\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="section-filter">
    <input type="checkbox" id="toggleAggregations" class="aggregations-checkbox">
    <label for="toggleAggregations" class="aggregations-toggle">
        <span class="aggregations-toggle-icon"><i class="fas fa-filter"></i></span>
        <span class="aggregations-toggle-text">
            <span class="aggregations-toggle-text-inactive">Show</span>
            <span class="sr-only">/</span>
            <span class="aggregations-toggle-text-active">Hide</span>
            Filter
        </span>
    </label>
    <div class="aggregations" id="aggregations" role="tablist">
                                <div class="aggregation">
                <div class="aggregation-title" id="aggregation-title-1">
                    <a class="aggregation-title-link" data-bs-toggle="collapse" href="#collapse-1" aria-expanded="true" aria-controls="collapse-1">
                        <span class="aggregation-title-text">Version</span>
                        <span class="aggregation-title-badge"></span>
                    </a>
                </div>
                <div id="collapse-1" class="collapse show" role="tabpanel" aria-labelledby="aggregation-title-1">
                    <div class="aggregation-body">
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-1-1">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-1-1">
                                    <span class="form-check-label-title">14.0</span>
                                    <span class="form-check-label-count">18</span>
                                </label>
                            </div>
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-1-2">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-1-2">
                                    <span class="form-check-label-title">13.4</span>
                                    <span class="form-check-label-count">142</span>
                                </label>
                            </div>
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-1-3">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-1-3">
                                    <span class="form-check-label-title">12.4</span>
                                    <span class="form-check-label-count">96</span>
                                </label>
                            </div>
                                            </div>
                </div>
            </div>
                                <div class="aggregation">
                <div class="aggregation-title" id="aggregation-title-2">
                    <a class="aggregation-title-link" data-bs-toggle="collapse" href="#collapse-2" aria-expanded="true" aria-controls="collapse-2">
                        <span class="aggregation-title-text">Category</span>
                        <span class="aggregation-title-badge"></span>
                    </a>
                </div>
                <div id="collapse-2" class="collapse show" role="tabpanel" aria-labelledby="aggregation-title-2">
                    <div class="aggregation-body">
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-2-1">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-2-1">
                                    <span class="form-check-label-title">Backend</span>
                                    <span class="form-check-label-count">64</span>
                                </label>
                            </div>
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-2-2">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-2-2">
                                    <span class="form-check-label-title">Frontend</span>
                                    <span class="form-check-label-count">37</span>
                                </label>
                            </div>
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-2-3">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-2-3">
                                    <span class="form-check-label-title">Indexed Search</span>
                                    <span class="form-check-label-count">9</span>
                                </label>
                            </div>
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-2-4">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-2-4">
                                    <span class="form-check-label-title">DataHandler</span>
                                    <span class="form-check-label-count">21</span>
                                </label>
                            </div>
                                            </div>
                </div>
            </div>
                                <div class="aggregation">
                <div class="aggregation-title" id="aggregation-title-3">
                    <a class="aggregation-title-link" data-bs-toggle="collapse" href="#collapse-3" aria-expanded="true" aria-controls="collapse-3">
                        <span class="aggregation-title-text">Tracker</span>
                        <span class="aggregation-title-badge"></span>
                    </a>
                </div>
                <div id="collapse-3" class="collapse show" role="tabpanel" aria-labelledby="aggregation-title-3">
                    <div class="aggregation-body">
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-3-1">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-3-1">
                                    <span class="form-check-label-title">Bug</span>
                                    <span class="form-check-label-count">112</span>
                                </label>
                            </div>
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-3-2">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-3-2">
                                    <span class="form-check-label-title">Feature</span>
                                    <span class="form-check-label-count">31</span>
                                </label>
                            </div>
                                                    <div class="form-check">
                                <input class="form-check-input" type="checkbox" value="" id="aggregationElement-3-3">
                                <label class="form-check-label form-check-label-hascount" for="aggregationElement-3-3">
                                    <span class="form-check-label-title">Task</span>
                                    <span class="form-check-label-count">54</span>
                                </label>
                            </div>
                                            </div>
                </div>
            </div>
            </div>
</div>


`),
};

export const People = {
    name: "People",
    parameters: {"docs": {"description": {"story": "A facet of people: person search on top finds the ones not listed, below it the people with the most results as checkboxes."}, "source": {"code": "<div class=\"aggregations\" style=\"max-width: 300px\">\n    <form action=\"#\" method=\"get\" class=\"aggregation\">\n        <div class=\"aggregation-title\">\n            <span class=\"aggregation-title-text\">Author</span>\n        </div>\n        <div class=\"aggregation-body\">\n            <div class=\"search-field\" data-search-suggest=\"person\" data-items=\"[{&quot;name&quot;:&quot;Benni Mack&quot;,&quot;key&quot;:&quot;benni&quot;,&quot;count&quot;:53},{&quot;name&quot;:&quot;Benjamin Franzke&quot;,&quot;key&quot;:&quot;franzke&quot;,&quot;count&quot;:36},{&quot;name&quot;:&quot;Sybille Peters&quot;,&quot;key&quot;:&quot;sybille&quot;,&quot;count&quot;:42},{&quot;name&quot;:&quot;Lina Wolf&quot;,&quot;key&quot;:&quot;lina&quot;,&quot;count&quot;:41},{&quot;name&quot;:&quot;Oliver Hader&quot;,&quot;key&quot;:&quot;oliver&quot;,&quot;count&quot;:36},{&quot;name&quot;:&quot;Oli Bartsch&quot;,&quot;key&quot;:&quot;oli&quot;,&quot;count&quot;:30}]\" data-filter=\"author\">\n    <label class=\"visually-hidden\" for=\"aggregation-people\">Find an author</label>\n    <div class=\"search-field-box\">\n        <span class=\"search-field-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span></span>\n        <input type=\"search\" id=\"aggregation-people\" class=\"form-control search-field-input\" placeholder=\"Find an author\" autocomplete=\"off\" spellcheck=\"false\" role=\"combobox\" aria-autocomplete=\"list\" aria-expanded=\"false\" aria-controls=\"aggregation-people-results\">\n    </div>\n    <ul class=\"search-field-results\" id=\"aggregation-people-results\" role=\"listbox\" aria-label=\"Find an author\" hidden></ul>\n    <p class=\"search-field-message\" aria-live=\"polite\" hidden></p>\n</div>\n                            <div class=\"form-check\">\n                    <input class=\"form-check-input\" type=\"checkbox\" name=\"filters[author][benni]\" value=\"true\" id=\"aggregation-author-1\">\n                    <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-author-1\">\n                        <span class=\"form-check-label-title\">\n                            <span class=\"user\" title=\"Benni Mack\">\n                                <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n                                <span class=\"user-name\">Benni Mack</span>\n                            </span>\n                        </span>\n                        <span class=\"form-check-label-count\">53</span>\n                    </label>\n                </div>\n                            <div class=\"form-check\">\n                    <input class=\"form-check-input\" type=\"checkbox\" name=\"filters[author][sybille]\" value=\"true\" id=\"aggregation-author-2\">\n                    <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-author-2\">\n                        <span class=\"form-check-label-title\">\n                            <span class=\"user\" title=\"Sybille Peters\">\n                                <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n                                <span class=\"user-name\">Sybille Peters</span>\n                            </span>\n                        </span>\n                        <span class=\"form-check-label-count\">42</span>\n                    </label>\n                </div>\n                            <div class=\"form-check\">\n                    <input class=\"form-check-input\" type=\"checkbox\" name=\"filters[author][lina]\" value=\"true\" id=\"aggregation-author-3\">\n                    <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-author-3\">\n                        <span class=\"form-check-label-title\">\n                            <span class=\"user\" title=\"Lina Wolf\">\n                                <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n                                <span class=\"user-name\">Lina Wolf</span>\n                            </span>\n                        </span>\n                        <span class=\"form-check-label-count\">41</span>\n                    </label>\n                </div>\n                            <div class=\"form-check\">\n                    <input class=\"form-check-input\" type=\"checkbox\" name=\"filters[author][oliver]\" value=\"true\" id=\"aggregation-author-4\">\n                    <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-author-4\">\n                        <span class=\"form-check-label-title\">\n                            <span class=\"user\" title=\"Oliver Hader\">\n                                <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n                                <span class=\"user-name\">Oliver Hader</span>\n                            </span>\n                        </span>\n                        <span class=\"form-check-label-count\">36</span>\n                    </label>\n                </div>\n                    </div>\n    </form>\n</div>", "language": "html"}, "story": {"inline": false, "iframeHeight": 327}}, "hottie": {"twig": "<div class=\"aggregations\" style=\"max-width: 300px\">\n    <form action=\"#\" method=\"get\" class=\"aggregation\">\n        <div class=\"aggregation-title\">\n            <span class=\"aggregation-title-text\">Author</span>\n        </div>\n        <div class=\"aggregation-body\">\n            {% include '@Template/styleguide/demo/personsearch/_field.html.twig' with {id: 'aggregation-people', label: 'Find an author', peopleJson: peopleJson, filter: 'author'} only %}\n            {% for person in authors %}\n                <div class=\"form-check\">\n                    <input class=\"form-check-input\" type=\"checkbox\" name=\"filters[author][{{ person.key }}]\" value=\"true\" id=\"aggregation-author-{{ loop.index }}\">\n                    <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-author-{{ loop.index }}\">\n                        <span class=\"form-check-label-title\">\n                            <span class=\"user\" title=\"{{ person.name }}\">\n                                <span class=\"user-avatar\" aria-hidden=\"true\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" alt=\"\" width=\"40\" height=\"40\"></span>\n                                <span class=\"user-name\">{{ person.name }}</span>\n                            </span>\n                        </span>\n                        <span class=\"form-check-label-count\">{{ person.count }}</span>\n                    </label>\n                </div>\n            {% endfor %}\n        </div>\n    </form>\n</div>", "data": "{\n    \"authors\": [\n        {\n            \"name\": \"Benni Mack\",\n            \"key\": \"benni\",\n            \"count\": 53\n        },\n        {\n            \"name\": \"Sybille Peters\",\n            \"key\": \"sybille\",\n            \"count\": 42\n        },\n        {\n            \"name\": \"Lina Wolf\",\n            \"key\": \"lina\",\n            \"count\": 41\n        },\n        {\n            \"name\": \"Oliver Hader\",\n            \"key\": \"oliver\",\n            \"count\": 36\n        }\n    ],\n    \"peopleJson\": \"[{\\\"name\\\":\\\"Benni Mack\\\",\\\"key\\\":\\\"benni\\\",\\\"count\\\":53},{\\\"name\\\":\\\"Benjamin Franzke\\\",\\\"key\\\":\\\"franzke\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Sybille Peters\\\",\\\"key\\\":\\\"sybille\\\",\\\"count\\\":42},{\\\"name\\\":\\\"Lina Wolf\\\",\\\"key\\\":\\\"lina\\\",\\\"count\\\":41},{\\\"name\\\":\\\"Oliver Hader\\\",\\\"key\\\":\\\"oliver\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Oli Bartsch\\\",\\\"key\\\":\\\"oli\\\",\\\"count\\\":30}]\",\n    \"paths\": [\n        \"typo3/sysext/backend/Classes/Controller\",\n        \"typo3/sysext/core/Documentation/Changelog\"\n    ],\n    \"today\": \"2026-12-11\",\n    \"categories\": [\n        {\n            \"label\": \"AdminPanel\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Authentication\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Backend API\",\n            \"count\": 48\n        },\n        {\n            \"label\": \"Backend JavaScript\",\n            \"count\": 23\n        },\n        {\n            \"label\": \"Backend User Interface\",\n            \"count\": 279\n        },\n        {\n            \"label\": \"CLI\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Caching\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Categorization API\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Code Cleanup\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Content Rendering\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Content Security Policy\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Dashboard\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"DataHandler aka TCEmain\",\n            \"count\": 62\n        },\n        {\n            \"label\": \"Database API (Doctrine DBAL)\",\n            \"count\": 42\n        },\n        {\n            \"label\": \"Documentation\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Extbase\",\n            \"count\": 73\n        },\n        {\n            \"label\": \"Extbase + l10n\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Extension Manager\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"File Abstraction Layer (FAL)\",\n            \"count\": 46\n        },\n        {\n            \"label\": \"Fluid\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"Fluid Styled Content\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Form Framework\",\n            \"count\": 54\n        },\n        {\n            \"label\": \"FormEngine aka TCEforms\",\n            \"count\": 64\n        },\n        {\n            \"label\": \"Frontend\",\n            \"count\": 35\n        },\n        {\n            \"label\": \"Image Cropping\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Image Generation / GIFBUILDER\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"Import/Export (T3D)\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Indexed Search\",\n            \"count\": 1\n        },\n        {\n            \"label\": \"Install Tool\",\n            \"count\": 27\n        },\n        {\n            \"label\": \"Language Manager (backend)\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Link Handling & Redirect Handling\",\n            \"count\": 25\n        },\n        {\n            \"label\": \"Linkvalidator\",\n            \"count\": 18\n        },\n        {\n            \"label\": \"Localization\",\n            \"count\": 72\n        },\n        {\n            \"label\": \"Locking / Session Handling\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Logging\",\n            \"count\": 8\n        },\n        {\n            \"label\": \"Mailer API\",\n            \"count\": 7\n        },\n        {\n            \"label\": \"Miscellaneous\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Pagetree\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"Performance\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"RTE (rtehtmlarea + ckeditor)\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"Reports\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"SEO\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Security\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Site Handling, Site Sets & Routing\",\n            \"count\": 87\n        },\n        {\n            \"label\": \"System/Bootstrap/Configuration\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Tests\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Themes\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"TypoScript\",\n            \"count\": 22\n        },\n        {\n            \"label\": \"WebHooks - Incoming = Reactions + Outgoing\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Without category\",\n            \"count\": 204\n        },\n        {\n            \"label\": \"Workspaces\",\n            \"count\": 60\n        },\n        {\n            \"label\": \"composer / dependencies / third-party\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"felogin\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"scheduler\",\n            \"count\": 6\n        }\n    ],\n    \"aggregations\": [\n        {\n            \"title\": \"Version\",\n            \"entries\": [\n                {\n                    \"label\": \"14.0\",\n                    \"count\": 18\n                },\n                {\n                    \"label\": \"13.4\",\n                    \"count\": 142\n                },\n                {\n                    \"label\": \"12.4\",\n                    \"count\": 96\n                }\n            ]\n        },\n        {\n            \"title\": \"Category\",\n            \"entries\": [\n                {\n                    \"label\": \"Backend\",\n                    \"count\": 64\n                },\n                {\n                    \"label\": \"Frontend\",\n                    \"count\": 37\n                },\n                {\n                    \"label\": \"Indexed Search\",\n                    \"count\": 9\n                },\n                {\n                    \"label\": \"DataHandler\",\n                    \"count\": 21\n                }\n            ]\n        },\n        {\n            \"title\": \"Tracker\",\n            \"entries\": [\n                {\n                    \"label\": \"Bug\",\n                    \"count\": 112\n                },\n                {\n                    \"label\": \"Feature\",\n                    \"count\": 31\n                },\n                {\n                    \"label\": \"Task\",\n                    \"count\": 54\n                }\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="aggregations" style="max-width: 300px">
    <form action="#" method="get" class="aggregation">
        <div class="aggregation-title">
            <span class="aggregation-title-text">Author</span>
        </div>
        <div class="aggregation-body">
            <div class="search-field" data-search-suggest="person" data-items="[{&quot;name&quot;:&quot;Benni Mack&quot;,&quot;key&quot;:&quot;benni&quot;,&quot;count&quot;:53},{&quot;name&quot;:&quot;Benjamin Franzke&quot;,&quot;key&quot;:&quot;franzke&quot;,&quot;count&quot;:36},{&quot;name&quot;:&quot;Sybille Peters&quot;,&quot;key&quot;:&quot;sybille&quot;,&quot;count&quot;:42},{&quot;name&quot;:&quot;Lina Wolf&quot;,&quot;key&quot;:&quot;lina&quot;,&quot;count&quot;:41},{&quot;name&quot;:&quot;Oliver Hader&quot;,&quot;key&quot;:&quot;oliver&quot;,&quot;count&quot;:36},{&quot;name&quot;:&quot;Oli Bartsch&quot;,&quot;key&quot;:&quot;oli&quot;,&quot;count&quot;:30}]" data-filter="author">
    <label class="visually-hidden" for="aggregation-people">Find an author</label>
    <div class="search-field-box">
        <span class="search-field-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span></span>
        <input type="search" id="aggregation-people" class="form-control search-field-input" placeholder="Find an author" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="aggregation-people-results">
    </div>
    <ul class="search-field-results" id="aggregation-people-results" role="listbox" aria-label="Find an author" hidden=""></ul>
    <p class="search-field-message" aria-live="polite" hidden=""></p>
</div>
                            <div class="form-check">
                    <input class="form-check-input" type="checkbox" name="filters[author][benni]" value="true" id="aggregation-author-1">
                    <label class="form-check-label form-check-label-hascount" for="aggregation-author-1">
                        <span class="form-check-label-title">
                            <span class="user" title="Benni Mack">
                                <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="40" height="40"></span>
                                <span class="user-name">Benni Mack</span>
                            </span>
                        </span>
                        <span class="form-check-label-count">53</span>
                    </label>
                </div>
                            <div class="form-check">
                    <input class="form-check-input" type="checkbox" name="filters[author][sybille]" value="true" id="aggregation-author-2">
                    <label class="form-check-label form-check-label-hascount" for="aggregation-author-2">
                        <span class="form-check-label-title">
                            <span class="user" title="Sybille Peters">
                                <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="40" height="40"></span>
                                <span class="user-name">Sybille Peters</span>
                            </span>
                        </span>
                        <span class="form-check-label-count">42</span>
                    </label>
                </div>
                            <div class="form-check">
                    <input class="form-check-input" type="checkbox" name="filters[author][lina]" value="true" id="aggregation-author-3">
                    <label class="form-check-label form-check-label-hascount" for="aggregation-author-3">
                        <span class="form-check-label-title">
                            <span class="user" title="Lina Wolf">
                                <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="40" height="40"></span>
                                <span class="user-name">Lina Wolf</span>
                            </span>
                        </span>
                        <span class="form-check-label-count">41</span>
                    </label>
                </div>
                            <div class="form-check">
                    <input class="form-check-input" type="checkbox" name="filters[author][oliver]" value="true" id="aggregation-author-4">
                    <label class="form-check-label form-check-label-hascount" for="aggregation-author-4">
                        <span class="form-check-label-title">
                            <span class="user" title="Oliver Hader">
                                <span class="user-avatar" aria-hidden="true"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="40" height="40"></span>
                                <span class="user-name">Oliver Hader</span>
                            </span>
                        </span>
                        <span class="form-check-label-count">36</span>
                    </label>
                </div>
                    </div>
    </form>
</div>


`),
};

export const Range = {
    name: "Range",
    parameters: {"docs": {"description": {"story": "`.aggregation-range` holds a daypicker instead of values to tick, then `.aggregation-range-actions`. A day is a seventh of the column."}, "source": {"code": "<div class=\"aggregations\" style=\"max-width: 300px\">\n    <form action=\"#\" method=\"get\" class=\"aggregation\">\n        <div class=\"aggregation-title\">\n            <span class=\"aggregation-title-text\">Created</span>\n        </div>\n        <div class=\"aggregation-body aggregation-range\">\n            <div class=\"daypicker\" data-daypicker data-name=\"filters[created]\" data-max=\"2026-12-11\"></div>\n            <div class=\"aggregation-range-actions\">\n                <button type=\"submit\" class=\"btn btn-secondary btn-sm\">Apply</button>\n                <button type=\"reset\" class=\"btn btn-link btn-sm\">Clear</button>\n            </div>\n        </div>\n    </form>\n</div>", "language": "html"}, "story": {"inline": false, "iframeHeight": 600}}, "hottie": {"twig": "<div class=\"aggregations\" style=\"max-width: 300px\">\n    <form action=\"#\" method=\"get\" class=\"aggregation\">\n        <div class=\"aggregation-title\">\n            <span class=\"aggregation-title-text\">Created</span>\n        </div>\n        <div class=\"aggregation-body aggregation-range\">\n            <div class=\"daypicker\" data-daypicker data-name=\"filters[created]\" data-max=\"{{ today }}\"></div>\n            <div class=\"aggregation-range-actions\">\n                <button type=\"submit\" class=\"btn btn-secondary btn-sm\">Apply</button>\n                <button type=\"reset\" class=\"btn btn-link btn-sm\">Clear</button>\n            </div>\n        </div>\n    </form>\n</div>", "data": "{\n    \"authors\": [\n        {\n            \"name\": \"Benni Mack\",\n            \"key\": \"benni\",\n            \"count\": 53\n        },\n        {\n            \"name\": \"Sybille Peters\",\n            \"key\": \"sybille\",\n            \"count\": 42\n        },\n        {\n            \"name\": \"Lina Wolf\",\n            \"key\": \"lina\",\n            \"count\": 41\n        },\n        {\n            \"name\": \"Oliver Hader\",\n            \"key\": \"oliver\",\n            \"count\": 36\n        }\n    ],\n    \"peopleJson\": \"[{\\\"name\\\":\\\"Benni Mack\\\",\\\"key\\\":\\\"benni\\\",\\\"count\\\":53},{\\\"name\\\":\\\"Benjamin Franzke\\\",\\\"key\\\":\\\"franzke\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Sybille Peters\\\",\\\"key\\\":\\\"sybille\\\",\\\"count\\\":42},{\\\"name\\\":\\\"Lina Wolf\\\",\\\"key\\\":\\\"lina\\\",\\\"count\\\":41},{\\\"name\\\":\\\"Oliver Hader\\\",\\\"key\\\":\\\"oliver\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Oli Bartsch\\\",\\\"key\\\":\\\"oli\\\",\\\"count\\\":30}]\",\n    \"paths\": [\n        \"typo3/sysext/backend/Classes/Controller\",\n        \"typo3/sysext/core/Documentation/Changelog\"\n    ],\n    \"today\": \"2026-12-11\",\n    \"categories\": [\n        {\n            \"label\": \"AdminPanel\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Authentication\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Backend API\",\n            \"count\": 48\n        },\n        {\n            \"label\": \"Backend JavaScript\",\n            \"count\": 23\n        },\n        {\n            \"label\": \"Backend User Interface\",\n            \"count\": 279\n        },\n        {\n            \"label\": \"CLI\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Caching\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Categorization API\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Code Cleanup\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Content Rendering\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Content Security Policy\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Dashboard\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"DataHandler aka TCEmain\",\n            \"count\": 62\n        },\n        {\n            \"label\": \"Database API (Doctrine DBAL)\",\n            \"count\": 42\n        },\n        {\n            \"label\": \"Documentation\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Extbase\",\n            \"count\": 73\n        },\n        {\n            \"label\": \"Extbase + l10n\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Extension Manager\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"File Abstraction Layer (FAL)\",\n            \"count\": 46\n        },\n        {\n            \"label\": \"Fluid\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"Fluid Styled Content\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Form Framework\",\n            \"count\": 54\n        },\n        {\n            \"label\": \"FormEngine aka TCEforms\",\n            \"count\": 64\n        },\n        {\n            \"label\": \"Frontend\",\n            \"count\": 35\n        },\n        {\n            \"label\": \"Image Cropping\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Image Generation / GIFBUILDER\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"Import/Export (T3D)\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Indexed Search\",\n            \"count\": 1\n        },\n        {\n            \"label\": \"Install Tool\",\n            \"count\": 27\n        },\n        {\n            \"label\": \"Language Manager (backend)\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Link Handling & Redirect Handling\",\n            \"count\": 25\n        },\n        {\n            \"label\": \"Linkvalidator\",\n            \"count\": 18\n        },\n        {\n            \"label\": \"Localization\",\n            \"count\": 72\n        },\n        {\n            \"label\": \"Locking / Session Handling\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Logging\",\n            \"count\": 8\n        },\n        {\n            \"label\": \"Mailer API\",\n            \"count\": 7\n        },\n        {\n            \"label\": \"Miscellaneous\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Pagetree\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"Performance\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"RTE (rtehtmlarea + ckeditor)\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"Reports\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"SEO\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Security\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Site Handling, Site Sets & Routing\",\n            \"count\": 87\n        },\n        {\n            \"label\": \"System/Bootstrap/Configuration\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Tests\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Themes\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"TypoScript\",\n            \"count\": 22\n        },\n        {\n            \"label\": \"WebHooks - Incoming = Reactions + Outgoing\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Without category\",\n            \"count\": 204\n        },\n        {\n            \"label\": \"Workspaces\",\n            \"count\": 60\n        },\n        {\n            \"label\": \"composer / dependencies / third-party\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"felogin\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"scheduler\",\n            \"count\": 6\n        }\n    ],\n    \"aggregations\": [\n        {\n            \"title\": \"Version\",\n            \"entries\": [\n                {\n                    \"label\": \"14.0\",\n                    \"count\": 18\n                },\n                {\n                    \"label\": \"13.4\",\n                    \"count\": 142\n                },\n                {\n                    \"label\": \"12.4\",\n                    \"count\": 96\n                }\n            ]\n        },\n        {\n            \"title\": \"Category\",\n            \"entries\": [\n                {\n                    \"label\": \"Backend\",\n                    \"count\": 64\n                },\n                {\n                    \"label\": \"Frontend\",\n                    \"count\": 37\n                },\n                {\n                    \"label\": \"Indexed Search\",\n                    \"count\": 9\n                },\n                {\n                    \"label\": \"DataHandler\",\n                    \"count\": 21\n                }\n            ]\n        },\n        {\n            \"title\": \"Tracker\",\n            \"entries\": [\n                {\n                    \"label\": \"Bug\",\n                    \"count\": 112\n                },\n                {\n                    \"label\": \"Feature\",\n                    \"count\": 31\n                },\n                {\n                    \"label\": \"Task\",\n                    \"count\": 54\n                }\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="aggregations" style="max-width: 300px">
    <form action="#" method="get" class="aggregation">
        <div class="aggregation-title">
            <span class="aggregation-title-text">Created</span>
        </div>
        <div class="aggregation-body aggregation-range">
            <div class="daypicker" data-daypicker="" data-name="filters[created]" data-max="2026-12-11"></div>
            <div class="aggregation-range-actions">
                <button type="submit" class="btn btn-secondary btn-sm">Apply</button>
                <button type="reset" class="btn btn-link btn-sm">Clear</button>
            </div>
        </div>
    </form>
</div>


`),
};

export const Values = {
    name: "Values and match",
    parameters: {"docs": {"description": {"story": "A filter of values typed in, such as paths, at the width of a narrow column. `.aggregation-typed` holds the `.aggregation-values` and the field that adds more, in the rhythm of the other parts of the `.aggregation-range`. Each `.aggregation-value` is a row as wide as the facet in the blue of a picked value: its `.aggregation-value-text` wraps and breaks anywhere (a `<wbr>` after each slash lets a path break there first), its `.aggregation-value-remove` on the first line takes it away. `.aggregation-match` says whether all or any of them must match."}, "source": {"code": "<div class=\"aggregations\" style=\"max-width: 220px\">\n    <form action=\"#\" method=\"get\" class=\"aggregation\">\n        <div class=\"aggregation-title\">\n            <span class=\"aggregation-title-text\">File</span>\n        </div>\n        <div class=\"aggregation-body aggregation-range\">\n            <div class=\"aggregation-typed\">\n                <ul class=\"aggregation-values\">\n                                            <li class=\"aggregation-value\">\n                                                        <span class=\"aggregation-value-text\">typo3/<wbr>sysext/<wbr>backend/<wbr>Classes/<wbr>Controller</span>\n                            <button type=\"button\" class=\"aggregation-value-remove\" aria-label=\"Remove typo3/sysext/backend/Classes/Controller\" title=\"Remove typo3/sysext/backend/Classes/Controller\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-close\"></use></svg></span></span></button>\n                        </li>\n                                            <li class=\"aggregation-value\">\n                                                        <span class=\"aggregation-value-text\">typo3/<wbr>sysext/<wbr>core/<wbr>Documentation/<wbr>Changelog</span>\n                            <button type=\"button\" class=\"aggregation-value-remove\" aria-label=\"Remove typo3/sysext/core/Documentation/Changelog\" title=\"Remove typo3/sysext/core/Documentation/Changelog\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-close\"></use></svg></span></span></button>\n                        </li>\n                                    </ul>\n                <label class=\"visually-hidden\" for=\"aggregation-values-add\">Add a path</label>\n                <input type=\"text\" id=\"aggregation-values-add\" class=\"form-control form-control-sm\" placeholder=\"typo3/sysext/core\" autocomplete=\"off\">\n            </div>\n            <fieldset class=\"aggregation-match\">\n                <legend class=\"aggregation-match-legend\">A change touches</legend>\n                <div class=\"form-check form-check-inline\">\n                    <input class=\"form-check-input\" type=\"radio\" name=\"match\" id=\"aggregation-match-all\" checked>\n                    <label class=\"form-check-label\" for=\"aggregation-match-all\">all paths</label>\n                </div>\n                <div class=\"form-check form-check-inline\">\n                    <input class=\"form-check-input\" type=\"radio\" name=\"match\" id=\"aggregation-match-any\">\n                    <label class=\"form-check-label\" for=\"aggregation-match-any\">any path</label>\n                </div>\n            </fieldset>\n            <div class=\"aggregation-range-actions\">\n                <button type=\"submit\" class=\"btn btn-secondary btn-sm\">Apply</button>\n                <button type=\"reset\" class=\"btn btn-link btn-sm\">Clear</button>\n            </div>\n        </div>\n    </form>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"aggregations\" style=\"max-width: 220px\">\n    <form action=\"#\" method=\"get\" class=\"aggregation\">\n        <div class=\"aggregation-title\">\n            <span class=\"aggregation-title-text\">File</span>\n        </div>\n        <div class=\"aggregation-body aggregation-range\">\n            <div class=\"aggregation-typed\">\n                <ul class=\"aggregation-values\">\n                    {% for path in paths %}\n                        <li class=\"aggregation-value\">\n                            {# A path breaks after its slashes first #}\n                            <span class=\"aggregation-value-text\">{{ path|e|replace({'/': '/<wbr>'})|raw }}</span>\n                            <button type=\"button\" class=\"aggregation-value-remove\" aria-label=\"Remove {{ path }}\" title=\"Remove {{ path }}\">{{ icon('actions-close') }}</button>\n                        </li>\n                    {% endfor %}\n                </ul>\n                <label class=\"visually-hidden\" for=\"aggregation-values-add\">Add a path</label>\n                <input type=\"text\" id=\"aggregation-values-add\" class=\"form-control form-control-sm\" placeholder=\"typo3/sysext/core\" autocomplete=\"off\">\n            </div>\n            <fieldset class=\"aggregation-match\">\n                <legend class=\"aggregation-match-legend\">A change touches</legend>\n                <div class=\"form-check form-check-inline\">\n                    <input class=\"form-check-input\" type=\"radio\" name=\"match\" id=\"aggregation-match-all\" checked>\n                    <label class=\"form-check-label\" for=\"aggregation-match-all\">all paths</label>\n                </div>\n                <div class=\"form-check form-check-inline\">\n                    <input class=\"form-check-input\" type=\"radio\" name=\"match\" id=\"aggregation-match-any\">\n                    <label class=\"form-check-label\" for=\"aggregation-match-any\">any path</label>\n                </div>\n            </fieldset>\n            <div class=\"aggregation-range-actions\">\n                <button type=\"submit\" class=\"btn btn-secondary btn-sm\">Apply</button>\n                <button type=\"reset\" class=\"btn btn-link btn-sm\">Clear</button>\n            </div>\n        </div>\n    </form>\n</div>", "data": "{\n    \"authors\": [\n        {\n            \"name\": \"Benni Mack\",\n            \"key\": \"benni\",\n            \"count\": 53\n        },\n        {\n            \"name\": \"Sybille Peters\",\n            \"key\": \"sybille\",\n            \"count\": 42\n        },\n        {\n            \"name\": \"Lina Wolf\",\n            \"key\": \"lina\",\n            \"count\": 41\n        },\n        {\n            \"name\": \"Oliver Hader\",\n            \"key\": \"oliver\",\n            \"count\": 36\n        }\n    ],\n    \"peopleJson\": \"[{\\\"name\\\":\\\"Benni Mack\\\",\\\"key\\\":\\\"benni\\\",\\\"count\\\":53},{\\\"name\\\":\\\"Benjamin Franzke\\\",\\\"key\\\":\\\"franzke\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Sybille Peters\\\",\\\"key\\\":\\\"sybille\\\",\\\"count\\\":42},{\\\"name\\\":\\\"Lina Wolf\\\",\\\"key\\\":\\\"lina\\\",\\\"count\\\":41},{\\\"name\\\":\\\"Oliver Hader\\\",\\\"key\\\":\\\"oliver\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Oli Bartsch\\\",\\\"key\\\":\\\"oli\\\",\\\"count\\\":30}]\",\n    \"paths\": [\n        \"typo3/sysext/backend/Classes/Controller\",\n        \"typo3/sysext/core/Documentation/Changelog\"\n    ],\n    \"today\": \"2026-12-11\",\n    \"categories\": [\n        {\n            \"label\": \"AdminPanel\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Authentication\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Backend API\",\n            \"count\": 48\n        },\n        {\n            \"label\": \"Backend JavaScript\",\n            \"count\": 23\n        },\n        {\n            \"label\": \"Backend User Interface\",\n            \"count\": 279\n        },\n        {\n            \"label\": \"CLI\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Caching\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Categorization API\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Code Cleanup\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Content Rendering\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Content Security Policy\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Dashboard\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"DataHandler aka TCEmain\",\n            \"count\": 62\n        },\n        {\n            \"label\": \"Database API (Doctrine DBAL)\",\n            \"count\": 42\n        },\n        {\n            \"label\": \"Documentation\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Extbase\",\n            \"count\": 73\n        },\n        {\n            \"label\": \"Extbase + l10n\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Extension Manager\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"File Abstraction Layer (FAL)\",\n            \"count\": 46\n        },\n        {\n            \"label\": \"Fluid\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"Fluid Styled Content\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Form Framework\",\n            \"count\": 54\n        },\n        {\n            \"label\": \"FormEngine aka TCEforms\",\n            \"count\": 64\n        },\n        {\n            \"label\": \"Frontend\",\n            \"count\": 35\n        },\n        {\n            \"label\": \"Image Cropping\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Image Generation / GIFBUILDER\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"Import/Export (T3D)\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Indexed Search\",\n            \"count\": 1\n        },\n        {\n            \"label\": \"Install Tool\",\n            \"count\": 27\n        },\n        {\n            \"label\": \"Language Manager (backend)\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Link Handling & Redirect Handling\",\n            \"count\": 25\n        },\n        {\n            \"label\": \"Linkvalidator\",\n            \"count\": 18\n        },\n        {\n            \"label\": \"Localization\",\n            \"count\": 72\n        },\n        {\n            \"label\": \"Locking / Session Handling\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Logging\",\n            \"count\": 8\n        },\n        {\n            \"label\": \"Mailer API\",\n            \"count\": 7\n        },\n        {\n            \"label\": \"Miscellaneous\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Pagetree\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"Performance\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"RTE (rtehtmlarea + ckeditor)\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"Reports\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"SEO\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Security\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Site Handling, Site Sets & Routing\",\n            \"count\": 87\n        },\n        {\n            \"label\": \"System/Bootstrap/Configuration\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Tests\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Themes\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"TypoScript\",\n            \"count\": 22\n        },\n        {\n            \"label\": \"WebHooks - Incoming = Reactions + Outgoing\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Without category\",\n            \"count\": 204\n        },\n        {\n            \"label\": \"Workspaces\",\n            \"count\": 60\n        },\n        {\n            \"label\": \"composer / dependencies / third-party\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"felogin\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"scheduler\",\n            \"count\": 6\n        }\n    ],\n    \"aggregations\": [\n        {\n            \"title\": \"Version\",\n            \"entries\": [\n                {\n                    \"label\": \"14.0\",\n                    \"count\": 18\n                },\n                {\n                    \"label\": \"13.4\",\n                    \"count\": 142\n                },\n                {\n                    \"label\": \"12.4\",\n                    \"count\": 96\n                }\n            ]\n        },\n        {\n            \"title\": \"Category\",\n            \"entries\": [\n                {\n                    \"label\": \"Backend\",\n                    \"count\": 64\n                },\n                {\n                    \"label\": \"Frontend\",\n                    \"count\": 37\n                },\n                {\n                    \"label\": \"Indexed Search\",\n                    \"count\": 9\n                },\n                {\n                    \"label\": \"DataHandler\",\n                    \"count\": 21\n                }\n            ]\n        },\n        {\n            \"title\": \"Tracker\",\n            \"entries\": [\n                {\n                    \"label\": \"Bug\",\n                    \"count\": 112\n                },\n                {\n                    \"label\": \"Feature\",\n                    \"count\": 31\n                },\n                {\n                    \"label\": \"Task\",\n                    \"count\": 54\n                }\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="aggregations" style="max-width: 220px">
    <form action="#" method="get" class="aggregation">
        <div class="aggregation-title">
            <span class="aggregation-title-text">File</span>
        </div>
        <div class="aggregation-body aggregation-range">
            <div class="aggregation-typed">
                <ul class="aggregation-values">
                                            <li class="aggregation-value">
                                                        <span class="aggregation-value-text">typo3/<wbr>sysext/<wbr>backend/<wbr>Classes/<wbr>Controller</span>
                            <button type="button" class="aggregation-value-remove" aria-label="Remove typo3/sysext/backend/Classes/Controller" title="Remove typo3/sysext/backend/Classes/Controller"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-close"></use></svg></span></span></button>
                        </li>
                                            <li class="aggregation-value">
                                                        <span class="aggregation-value-text">typo3/<wbr>sysext/<wbr>core/<wbr>Documentation/<wbr>Changelog</span>
                            <button type="button" class="aggregation-value-remove" aria-label="Remove typo3/sysext/core/Documentation/Changelog" title="Remove typo3/sysext/core/Documentation/Changelog"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-close"></use></svg></span></span></button>
                        </li>
                                    </ul>
                <label class="visually-hidden" for="aggregation-values-add">Add a path</label>
                <input type="text" id="aggregation-values-add" class="form-control form-control-sm" placeholder="typo3/sysext/core" autocomplete="off">
            </div>
            <fieldset class="aggregation-match">
                <legend class="aggregation-match-legend">A change touches</legend>
                <div class="form-check form-check-inline">
                    <input class="form-check-input" type="radio" name="match" id="aggregation-match-all" checked="">
                    <label class="form-check-label" for="aggregation-match-all">all paths</label>
                </div>
                <div class="form-check form-check-inline">
                    <input class="form-check-input" type="radio" name="match" id="aggregation-match-any">
                    <label class="form-check-label" for="aggregation-match-any">any path</label>
                </div>
            </fieldset>
            <div class="aggregation-range-actions">
                <button type="submit" class="btn btn-secondary btn-sm">Apply</button>
                <button type="reset" class="btn btn-link btn-sm">Clear</button>
            </div>
        </div>
    </form>
</div>


`),
};

export const Long = {
    name: "Long facet",
    parameters: {"docs": {"description": {"story": "A facet with many values shows the first ten; `.show-more-rows` holds the rest and the empty `<details class=\"show-more\">` after it opens them. Open it from the start when one of the hidden values is selected."}, "source": {"code": "<div class=\"aggregations\" style=\"max-width: 20rem\">\n    <div class=\"aggregation\">\n        <div class=\"aggregation-title\">\n            <a class=\"aggregation-title-link\" data-bs-toggle=\"collapse\" href=\"#aggregation-long\" aria-expanded=\"true\" aria-controls=\"aggregation-long\">\n                <span class=\"aggregation-title-text\">Category</span>\n            </a>\n        </div>\n        <div id=\"aggregation-long\" class=\"collapse show\">\n            <div class=\"aggregation-body\">\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-1\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-1\">\n            <span class=\"form-check-label-title\">AdminPanel</span>\n            <span class=\"form-check-label-count\">11</span>\n        </label>\n    </div>\n\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-2\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-2\">\n            <span class=\"form-check-label-title\">Authentication</span>\n            <span class=\"form-check-label-count\">21</span>\n        </label>\n    </div>\n\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-3\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-3\">\n            <span class=\"form-check-label-title\">Backend API</span>\n            <span class=\"form-check-label-count\">48</span>\n        </label>\n    </div>\n\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-4\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-4\">\n            <span class=\"form-check-label-title\">Backend JavaScript</span>\n            <span class=\"form-check-label-count\">23</span>\n        </label>\n    </div>\n\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-5\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-5\">\n            <span class=\"form-check-label-title\">Backend User Interface</span>\n            <span class=\"form-check-label-count\">279</span>\n        </label>\n    </div>\n\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-6\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-6\">\n            <span class=\"form-check-label-title\">CLI</span>\n            <span class=\"form-check-label-count\">9</span>\n        </label>\n    </div>\n\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-7\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-7\">\n            <span class=\"form-check-label-title\">Caching</span>\n            <span class=\"form-check-label-count\">17</span>\n        </label>\n    </div>\n\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-8\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-8\">\n            <span class=\"form-check-label-title\">Categorization API</span>\n            <span class=\"form-check-label-count\">3</span>\n        </label>\n    </div>\n\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-9\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-9\">\n            <span class=\"form-check-label-title\">Code Cleanup</span>\n            <span class=\"form-check-label-count\">5</span>\n        </label>\n    </div>\n\n                                        <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-10\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-10\">\n            <span class=\"form-check-label-title\">Content Rendering</span>\n            <span class=\"form-check-label-count\">11</span>\n        </label>\n    </div>\n\n                                <div class=\"show-more-rows\">\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-11\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-11\">\n            <span class=\"form-check-label-title\">Content Security Policy</span>\n            <span class=\"form-check-label-count\">12</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-12\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-12\">\n            <span class=\"form-check-label-title\">Dashboard</span>\n            <span class=\"form-check-label-count\">10</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-13\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-13\">\n            <span class=\"form-check-label-title\">DataHandler aka TCEmain</span>\n            <span class=\"form-check-label-count\">62</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-14\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-14\">\n            <span class=\"form-check-label-title\">Database API (Doctrine DBAL)</span>\n            <span class=\"form-check-label-count\">42</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-15\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-15\">\n            <span class=\"form-check-label-title\">Documentation</span>\n            <span class=\"form-check-label-count\">6</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-16\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-16\">\n            <span class=\"form-check-label-title\">Extbase</span>\n            <span class=\"form-check-label-count\">73</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-17\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-17\">\n            <span class=\"form-check-label-title\">Extbase + l10n</span>\n            <span class=\"form-check-label-count\">17</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-18\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-18\">\n            <span class=\"form-check-label-title\">Extension Manager</span>\n            <span class=\"form-check-label-count\">11</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-19\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-19\">\n            <span class=\"form-check-label-title\">File Abstraction Layer (FAL)</span>\n            <span class=\"form-check-label-count\">46</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-20\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-20\">\n            <span class=\"form-check-label-title\">Fluid</span>\n            <span class=\"form-check-label-count\">15</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-21\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-21\">\n            <span class=\"form-check-label-title\">Fluid Styled Content</span>\n            <span class=\"form-check-label-count\">3</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-22\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-22\">\n            <span class=\"form-check-label-title\">Form Framework</span>\n            <span class=\"form-check-label-count\">54</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-23\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-23\">\n            <span class=\"form-check-label-title\">FormEngine aka TCEforms</span>\n            <span class=\"form-check-label-count\">64</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-24\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-24\">\n            <span class=\"form-check-label-title\">Frontend</span>\n            <span class=\"form-check-label-count\">35</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-25\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-25\">\n            <span class=\"form-check-label-title\">Image Cropping</span>\n            <span class=\"form-check-label-count\">6</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-26\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-26\">\n            <span class=\"form-check-label-title\">Image Generation / GIFBUILDER</span>\n            <span class=\"form-check-label-count\">4</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-27\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-27\">\n            <span class=\"form-check-label-title\">Import/Export (T3D)</span>\n            <span class=\"form-check-label-count\">9</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-28\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-28\">\n            <span class=\"form-check-label-title\">Indexed Search</span>\n            <span class=\"form-check-label-count\">1</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-29\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-29\">\n            <span class=\"form-check-label-title\">Install Tool</span>\n            <span class=\"form-check-label-count\">27</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-30\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-30\">\n            <span class=\"form-check-label-title\">Language Manager (backend)</span>\n            <span class=\"form-check-label-count\">2</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-31\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-31\">\n            <span class=\"form-check-label-title\">Link Handling &amp; Redirect Handling</span>\n            <span class=\"form-check-label-count\">25</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-32\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-32\">\n            <span class=\"form-check-label-title\">Linkvalidator</span>\n            <span class=\"form-check-label-count\">18</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-33\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-33\">\n            <span class=\"form-check-label-title\">Localization</span>\n            <span class=\"form-check-label-count\">72</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-34\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-34\">\n            <span class=\"form-check-label-title\">Locking / Session Handling</span>\n            <span class=\"form-check-label-count\">2</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-35\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-35\">\n            <span class=\"form-check-label-title\">Logging</span>\n            <span class=\"form-check-label-count\">8</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-36\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-36\">\n            <span class=\"form-check-label-title\">Mailer API</span>\n            <span class=\"form-check-label-count\">7</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-37\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-37\">\n            <span class=\"form-check-label-title\">Miscellaneous</span>\n            <span class=\"form-check-label-count\">2</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-38\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-38\">\n            <span class=\"form-check-label-title\">Pagetree</span>\n            <span class=\"form-check-label-count\">10</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-39\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-39\">\n            <span class=\"form-check-label-title\">Performance</span>\n            <span class=\"form-check-label-count\">16</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-40\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-40\">\n            <span class=\"form-check-label-title\">RTE (rtehtmlarea + ckeditor)</span>\n            <span class=\"form-check-label-count\">16</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-41\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-41\">\n            <span class=\"form-check-label-title\">Reports</span>\n            <span class=\"form-check-label-count\">4</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-42\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-42\">\n            <span class=\"form-check-label-title\">SEO</span>\n            <span class=\"form-check-label-count\">9</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-43\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-43\">\n            <span class=\"form-check-label-title\">Security</span>\n            <span class=\"form-check-label-count\">21</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-44\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-44\">\n            <span class=\"form-check-label-title\">Site Handling, Site Sets &amp; Routing</span>\n            <span class=\"form-check-label-count\">87</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-45\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-45\">\n            <span class=\"form-check-label-title\">System/Bootstrap/Configuration</span>\n            <span class=\"form-check-label-count\">12</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-46\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-46\">\n            <span class=\"form-check-label-title\">Tests</span>\n            <span class=\"form-check-label-count\">5</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-47\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-47\">\n            <span class=\"form-check-label-title\">Themes</span>\n            <span class=\"form-check-label-count\">15</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-48\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-48\">\n            <span class=\"form-check-label-title\">TypoScript</span>\n            <span class=\"form-check-label-count\">22</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-49\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-49\">\n            <span class=\"form-check-label-title\">WebHooks - Incoming = Reactions + Outgoing</span>\n            <span class=\"form-check-label-count\">3</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-50\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-50\">\n            <span class=\"form-check-label-title\">Without category</span>\n            <span class=\"form-check-label-count\">204</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-51\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-51\">\n            <span class=\"form-check-label-title\">Workspaces</span>\n            <span class=\"form-check-label-count\">60</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-52\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-52\">\n            <span class=\"form-check-label-title\">composer / dependencies / third-party</span>\n            <span class=\"form-check-label-count\">4</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-53\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-53\">\n            <span class=\"form-check-label-title\">felogin</span>\n            <span class=\"form-check-label-count\">9</span>\n        </label>\n    </div>\n\n                                                <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-54\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-54\">\n            <span class=\"form-check-label-title\">scheduler</span>\n            <span class=\"form-check-label-count\">6</span>\n        </label>\n    </div>\n\n                                    </div>\n                <details class=\"show-more\">\n                    <summary><span class=\"show-more-closed\">Show all 54</span><span class=\"show-more-open\">Show fewer</span> <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down\"></use></svg></span></span></summary>\n                </details>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% set limit = 10 %}\n{% macro bucket(index, entry) %}\n    <div class=\"form-check\">\n        <input class=\"form-check-input\" type=\"checkbox\" value=\"\" id=\"aggregation-long-{{ index }}\">\n        <label class=\"form-check-label form-check-label-hascount\" for=\"aggregation-long-{{ index }}\">\n            <span class=\"form-check-label-title\">{{ entry.label }}</span>\n            <span class=\"form-check-label-count\">{{ entry.count }}</span>\n        </label>\n    </div>\n{% endmacro %}\n{% import _self as facet %}\n<div class=\"aggregations\" style=\"max-width: 20rem\">\n    <div class=\"aggregation\">\n        <div class=\"aggregation-title\">\n            <a class=\"aggregation-title-link\" data-bs-toggle=\"collapse\" href=\"#aggregation-long\" aria-expanded=\"true\" aria-controls=\"aggregation-long\">\n                <span class=\"aggregation-title-text\">Category</span>\n            </a>\n        </div>\n        <div id=\"aggregation-long\" class=\"collapse show\">\n            <div class=\"aggregation-body\">\n                {% for entry in categories|slice(0, limit) %}\n                    {{ facet.bucket(loop.index, entry) }}\n                {% endfor %}\n                <div class=\"show-more-rows\">\n                    {% for entry in categories|slice(limit) %}\n                        {{ facet.bucket(limit + loop.index, entry) }}\n                    {% endfor %}\n                </div>\n                <details class=\"show-more\">\n                    <summary><span class=\"show-more-closed\">Show all {{ categories|length }}</span><span class=\"show-more-open\">Show fewer</span> {{ icon('actions-chevron-down') }}</summary>\n                </details>\n            </div>\n        </div>\n    </div>\n</div>", "data": "{\n    \"authors\": [\n        {\n            \"name\": \"Benni Mack\",\n            \"key\": \"benni\",\n            \"count\": 53\n        },\n        {\n            \"name\": \"Sybille Peters\",\n            \"key\": \"sybille\",\n            \"count\": 42\n        },\n        {\n            \"name\": \"Lina Wolf\",\n            \"key\": \"lina\",\n            \"count\": 41\n        },\n        {\n            \"name\": \"Oliver Hader\",\n            \"key\": \"oliver\",\n            \"count\": 36\n        }\n    ],\n    \"peopleJson\": \"[{\\\"name\\\":\\\"Benni Mack\\\",\\\"key\\\":\\\"benni\\\",\\\"count\\\":53},{\\\"name\\\":\\\"Benjamin Franzke\\\",\\\"key\\\":\\\"franzke\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Sybille Peters\\\",\\\"key\\\":\\\"sybille\\\",\\\"count\\\":42},{\\\"name\\\":\\\"Lina Wolf\\\",\\\"key\\\":\\\"lina\\\",\\\"count\\\":41},{\\\"name\\\":\\\"Oliver Hader\\\",\\\"key\\\":\\\"oliver\\\",\\\"count\\\":36},{\\\"name\\\":\\\"Oli Bartsch\\\",\\\"key\\\":\\\"oli\\\",\\\"count\\\":30}]\",\n    \"paths\": [\n        \"typo3/sysext/backend/Classes/Controller\",\n        \"typo3/sysext/core/Documentation/Changelog\"\n    ],\n    \"today\": \"2026-12-11\",\n    \"categories\": [\n        {\n            \"label\": \"AdminPanel\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Authentication\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Backend API\",\n            \"count\": 48\n        },\n        {\n            \"label\": \"Backend JavaScript\",\n            \"count\": 23\n        },\n        {\n            \"label\": \"Backend User Interface\",\n            \"count\": 279\n        },\n        {\n            \"label\": \"CLI\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Caching\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Categorization API\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Code Cleanup\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Content Rendering\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"Content Security Policy\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Dashboard\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"DataHandler aka TCEmain\",\n            \"count\": 62\n        },\n        {\n            \"label\": \"Database API (Doctrine DBAL)\",\n            \"count\": 42\n        },\n        {\n            \"label\": \"Documentation\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Extbase\",\n            \"count\": 73\n        },\n        {\n            \"label\": \"Extbase + l10n\",\n            \"count\": 17\n        },\n        {\n            \"label\": \"Extension Manager\",\n            \"count\": 11\n        },\n        {\n            \"label\": \"File Abstraction Layer (FAL)\",\n            \"count\": 46\n        },\n        {\n            \"label\": \"Fluid\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"Fluid Styled Content\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Form Framework\",\n            \"count\": 54\n        },\n        {\n            \"label\": \"FormEngine aka TCEforms\",\n            \"count\": 64\n        },\n        {\n            \"label\": \"Frontend\",\n            \"count\": 35\n        },\n        {\n            \"label\": \"Image Cropping\",\n            \"count\": 6\n        },\n        {\n            \"label\": \"Image Generation / GIFBUILDER\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"Import/Export (T3D)\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Indexed Search\",\n            \"count\": 1\n        },\n        {\n            \"label\": \"Install Tool\",\n            \"count\": 27\n        },\n        {\n            \"label\": \"Language Manager (backend)\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Link Handling & Redirect Handling\",\n            \"count\": 25\n        },\n        {\n            \"label\": \"Linkvalidator\",\n            \"count\": 18\n        },\n        {\n            \"label\": \"Localization\",\n            \"count\": 72\n        },\n        {\n            \"label\": \"Locking / Session Handling\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Logging\",\n            \"count\": 8\n        },\n        {\n            \"label\": \"Mailer API\",\n            \"count\": 7\n        },\n        {\n            \"label\": \"Miscellaneous\",\n            \"count\": 2\n        },\n        {\n            \"label\": \"Pagetree\",\n            \"count\": 10\n        },\n        {\n            \"label\": \"Performance\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"RTE (rtehtmlarea + ckeditor)\",\n            \"count\": 16\n        },\n        {\n            \"label\": \"Reports\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"SEO\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"Security\",\n            \"count\": 21\n        },\n        {\n            \"label\": \"Site Handling, Site Sets & Routing\",\n            \"count\": 87\n        },\n        {\n            \"label\": \"System/Bootstrap/Configuration\",\n            \"count\": 12\n        },\n        {\n            \"label\": \"Tests\",\n            \"count\": 5\n        },\n        {\n            \"label\": \"Themes\",\n            \"count\": 15\n        },\n        {\n            \"label\": \"TypoScript\",\n            \"count\": 22\n        },\n        {\n            \"label\": \"WebHooks - Incoming = Reactions + Outgoing\",\n            \"count\": 3\n        },\n        {\n            \"label\": \"Without category\",\n            \"count\": 204\n        },\n        {\n            \"label\": \"Workspaces\",\n            \"count\": 60\n        },\n        {\n            \"label\": \"composer / dependencies / third-party\",\n            \"count\": 4\n        },\n        {\n            \"label\": \"felogin\",\n            \"count\": 9\n        },\n        {\n            \"label\": \"scheduler\",\n            \"count\": 6\n        }\n    ],\n    \"aggregations\": [\n        {\n            \"title\": \"Version\",\n            \"entries\": [\n                {\n                    \"label\": \"14.0\",\n                    \"count\": 18\n                },\n                {\n                    \"label\": \"13.4\",\n                    \"count\": 142\n                },\n                {\n                    \"label\": \"12.4\",\n                    \"count\": 96\n                }\n            ]\n        },\n        {\n            \"title\": \"Category\",\n            \"entries\": [\n                {\n                    \"label\": \"Backend\",\n                    \"count\": 64\n                },\n                {\n                    \"label\": \"Frontend\",\n                    \"count\": 37\n                },\n                {\n                    \"label\": \"Indexed Search\",\n                    \"count\": 9\n                },\n                {\n                    \"label\": \"DataHandler\",\n                    \"count\": 21\n                }\n            ]\n        },\n        {\n            \"title\": \"Tracker\",\n            \"entries\": [\n                {\n                    \"label\": \"Bug\",\n                    \"count\": 112\n                },\n                {\n                    \"label\": \"Feature\",\n                    \"count\": 31\n                },\n                {\n                    \"label\": \"Task\",\n                    \"count\": 54\n                }\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="aggregations" style="max-width: 20rem">
    <div class="aggregation">
        <div class="aggregation-title">
            <a class="aggregation-title-link" data-bs-toggle="collapse" href="#aggregation-long" aria-expanded="true" aria-controls="aggregation-long">
                <span class="aggregation-title-text">Category</span>
            </a>
        </div>
        <div id="aggregation-long" class="collapse show">
            <div class="aggregation-body">
                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-1">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-1">
            <span class="form-check-label-title">AdminPanel</span>
            <span class="form-check-label-count">11</span>
        </label>
    </div>

                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-2">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-2">
            <span class="form-check-label-title">Authentication</span>
            <span class="form-check-label-count">21</span>
        </label>
    </div>

                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-3">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-3">
            <span class="form-check-label-title">Backend API</span>
            <span class="form-check-label-count">48</span>
        </label>
    </div>

                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-4">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-4">
            <span class="form-check-label-title">Backend JavaScript</span>
            <span class="form-check-label-count">23</span>
        </label>
    </div>

                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-5">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-5">
            <span class="form-check-label-title">Backend User Interface</span>
            <span class="form-check-label-count">279</span>
        </label>
    </div>

                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-6">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-6">
            <span class="form-check-label-title">CLI</span>
            <span class="form-check-label-count">9</span>
        </label>
    </div>

                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-7">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-7">
            <span class="form-check-label-title">Caching</span>
            <span class="form-check-label-count">17</span>
        </label>
    </div>

                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-8">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-8">
            <span class="form-check-label-title">Categorization API</span>
            <span class="form-check-label-count">3</span>
        </label>
    </div>

                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-9">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-9">
            <span class="form-check-label-title">Code Cleanup</span>
            <span class="form-check-label-count">5</span>
        </label>
    </div>

                                        <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-10">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-10">
            <span class="form-check-label-title">Content Rendering</span>
            <span class="form-check-label-count">11</span>
        </label>
    </div>

                                <div class="show-more-rows">
                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-11">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-11">
            <span class="form-check-label-title">Content Security Policy</span>
            <span class="form-check-label-count">12</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-12">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-12">
            <span class="form-check-label-title">Dashboard</span>
            <span class="form-check-label-count">10</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-13">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-13">
            <span class="form-check-label-title">DataHandler aka TCEmain</span>
            <span class="form-check-label-count">62</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-14">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-14">
            <span class="form-check-label-title">Database API (Doctrine DBAL)</span>
            <span class="form-check-label-count">42</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-15">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-15">
            <span class="form-check-label-title">Documentation</span>
            <span class="form-check-label-count">6</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-16">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-16">
            <span class="form-check-label-title">Extbase</span>
            <span class="form-check-label-count">73</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-17">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-17">
            <span class="form-check-label-title">Extbase + l10n</span>
            <span class="form-check-label-count">17</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-18">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-18">
            <span class="form-check-label-title">Extension Manager</span>
            <span class="form-check-label-count">11</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-19">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-19">
            <span class="form-check-label-title">File Abstraction Layer (FAL)</span>
            <span class="form-check-label-count">46</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-20">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-20">
            <span class="form-check-label-title">Fluid</span>
            <span class="form-check-label-count">15</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-21">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-21">
            <span class="form-check-label-title">Fluid Styled Content</span>
            <span class="form-check-label-count">3</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-22">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-22">
            <span class="form-check-label-title">Form Framework</span>
            <span class="form-check-label-count">54</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-23">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-23">
            <span class="form-check-label-title">FormEngine aka TCEforms</span>
            <span class="form-check-label-count">64</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-24">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-24">
            <span class="form-check-label-title">Frontend</span>
            <span class="form-check-label-count">35</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-25">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-25">
            <span class="form-check-label-title">Image Cropping</span>
            <span class="form-check-label-count">6</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-26">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-26">
            <span class="form-check-label-title">Image Generation / GIFBUILDER</span>
            <span class="form-check-label-count">4</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-27">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-27">
            <span class="form-check-label-title">Import/Export (T3D)</span>
            <span class="form-check-label-count">9</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-28">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-28">
            <span class="form-check-label-title">Indexed Search</span>
            <span class="form-check-label-count">1</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-29">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-29">
            <span class="form-check-label-title">Install Tool</span>
            <span class="form-check-label-count">27</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-30">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-30">
            <span class="form-check-label-title">Language Manager (backend)</span>
            <span class="form-check-label-count">2</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-31">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-31">
            <span class="form-check-label-title">Link Handling &amp; Redirect Handling</span>
            <span class="form-check-label-count">25</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-32">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-32">
            <span class="form-check-label-title">Linkvalidator</span>
            <span class="form-check-label-count">18</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-33">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-33">
            <span class="form-check-label-title">Localization</span>
            <span class="form-check-label-count">72</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-34">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-34">
            <span class="form-check-label-title">Locking / Session Handling</span>
            <span class="form-check-label-count">2</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-35">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-35">
            <span class="form-check-label-title">Logging</span>
            <span class="form-check-label-count">8</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-36">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-36">
            <span class="form-check-label-title">Mailer API</span>
            <span class="form-check-label-count">7</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-37">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-37">
            <span class="form-check-label-title">Miscellaneous</span>
            <span class="form-check-label-count">2</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-38">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-38">
            <span class="form-check-label-title">Pagetree</span>
            <span class="form-check-label-count">10</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-39">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-39">
            <span class="form-check-label-title">Performance</span>
            <span class="form-check-label-count">16</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-40">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-40">
            <span class="form-check-label-title">RTE (rtehtmlarea + ckeditor)</span>
            <span class="form-check-label-count">16</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-41">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-41">
            <span class="form-check-label-title">Reports</span>
            <span class="form-check-label-count">4</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-42">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-42">
            <span class="form-check-label-title">SEO</span>
            <span class="form-check-label-count">9</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-43">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-43">
            <span class="form-check-label-title">Security</span>
            <span class="form-check-label-count">21</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-44">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-44">
            <span class="form-check-label-title">Site Handling, Site Sets &amp; Routing</span>
            <span class="form-check-label-count">87</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-45">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-45">
            <span class="form-check-label-title">System/Bootstrap/Configuration</span>
            <span class="form-check-label-count">12</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-46">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-46">
            <span class="form-check-label-title">Tests</span>
            <span class="form-check-label-count">5</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-47">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-47">
            <span class="form-check-label-title">Themes</span>
            <span class="form-check-label-count">15</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-48">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-48">
            <span class="form-check-label-title">TypoScript</span>
            <span class="form-check-label-count">22</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-49">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-49">
            <span class="form-check-label-title">WebHooks - Incoming = Reactions + Outgoing</span>
            <span class="form-check-label-count">3</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-50">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-50">
            <span class="form-check-label-title">Without category</span>
            <span class="form-check-label-count">204</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-51">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-51">
            <span class="form-check-label-title">Workspaces</span>
            <span class="form-check-label-count">60</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-52">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-52">
            <span class="form-check-label-title">composer / dependencies / third-party</span>
            <span class="form-check-label-count">4</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-53">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-53">
            <span class="form-check-label-title">felogin</span>
            <span class="form-check-label-count">9</span>
        </label>
    </div>

                                                <div class="form-check">
        <input class="form-check-input" type="checkbox" value="" id="aggregation-long-54">
        <label class="form-check-label form-check-label-hascount" for="aggregation-long-54">
            <span class="form-check-label-title">scheduler</span>
            <span class="form-check-label-count">6</span>
        </label>
    </div>

                                    </div>
                <details class="show-more">
                    <summary><span class="show-more-closed">Show all 54</span><span class="show-more-open">Show fewer</span> <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down"></use></svg></span></span></summary>
                </details>
            </div>
        </div>
    </div>
</div>


`),
};
