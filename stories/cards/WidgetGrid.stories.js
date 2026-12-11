import { fragment } from '../helpers.js';

export default {
    title: "Cards/Widget grid",
    parameters: { docs: { description: { component: "A dashboard grid that changes its columns by the width of its container, not of the window.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`widgetgrid`)." } } },
};

export const Sizes = {
    name: "Sizes",
    parameters: {"docs": {"description": {"story": "`.widget-grid-container` is the query container. `.widget-grid` has 2 columns, 4 from 51rem and 6 from 77rem of the container. A `.widget` spans all columns, or `.is-s` (1), `.is-m` (2), `.is-l` (3), `.is-xl` (4) of 6. Narrower grids give small ones one column and the others half or all. Resize the window to see it."}, "source": {"code": "<div class=\"widget-grid-container\">\n    <div class=\"widget-grid\">\n                    <div class=\"widget is-s\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">Small</h3>\n                    <p class=\"info-card-text\">.is-s: one column.</p>\n                </div>\n            </div>\n                    <div class=\"widget is-s\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">Small</h3>\n                    <p class=\"info-card-text\">.is-s: one column.</p>\n                </div>\n            </div>\n                    <div class=\"widget is-s\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">Small</h3>\n                    <p class=\"info-card-text\">.is-s: one column.</p>\n                </div>\n            </div>\n                    <div class=\"widget is-s\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">Small</h3>\n                    <p class=\"info-card-text\">.is-s: one column.</p>\n                </div>\n            </div>\n                    <div class=\"widget is-m\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">Medium</h3>\n                    <p class=\"info-card-text\">.is-m: two columns.</p>\n                </div>\n            </div>\n                    <div class=\"widget is-l\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">Large</h3>\n                    <p class=\"info-card-text\">.is-l: three columns.</p>\n                </div>\n            </div>\n                    <div class=\"widget is-xl\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">Extra large</h3>\n                    <p class=\"info-card-text\">.is-xl: four columns.</p>\n                </div>\n            </div>\n                    <div class=\"widget is-m\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">Medium</h3>\n                    <p class=\"info-card-text\">.is-m: two columns.</p>\n                </div>\n            </div>\n                    <div class=\"widget is-full\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">Full</h3>\n                    <p class=\"info-card-text\">.is-full: all columns, also without a size class.</p>\n                </div>\n            </div>\n            </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"widget-grid-container\">\n    <div class=\"widget-grid\">\n        {% for widget in sizes %}\n            <div class=\"widget is-{{ widget.size }}\">\n                <div class=\"info-card\">\n                    <h3 class=\"info-card-title\">{{ widget.title }}</h3>\n                    <p class=\"info-card-text\">{{ widget.text }}</p>\n                </div>\n            </div>\n        {% endfor %}\n    </div>\n</div>", "data": "{\n    \"sizes\": [\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"m\",\n            \"title\": \"Medium\",\n            \"text\": \".is-m: two columns.\"\n        },\n        {\n            \"size\": \"l\",\n            \"title\": \"Large\",\n            \"text\": \".is-l: three columns.\"\n        },\n        {\n            \"size\": \"xl\",\n            \"title\": \"Extra large\",\n            \"text\": \".is-xl: four columns.\"\n        },\n        {\n            \"size\": \"m\",\n            \"title\": \"Medium\",\n            \"text\": \".is-m: two columns.\"\n        },\n        {\n            \"size\": \"full\",\n            \"title\": \"Full\",\n            \"text\": \".is-full: all columns, also without a size class.\"\n        }\n    ],\n    \"tiles\": [\n        {\n            \"label\": \"Open issues\",\n            \"value\": \"1,284\",\n            \"note\": \"32 new this week\"\n        },\n        {\n            \"label\": \"Open reviews\",\n            \"value\": \"216\",\n            \"note\": \"18 ready to merge\"\n        },\n        {\n            \"label\": \"Merged\",\n            \"value\": \"71\",\n            \"note\": \"in the last 30 days\"\n        },\n        {\n            \"label\": \"Contributors\",\n            \"value\": \"48\",\n            \"note\": \"6 for the first time\"\n        }\n    ],\n    \"bars\": [\n        35,\n        50,\n        42,\n        8,\n        62,\n        71,\n        55,\n        80,\n        66,\n        25,\n        90,\n        74,\n        58,\n        100,\n        47,\n        69,\n        52,\n        12,\n        85,\n        60\n    ],\n    \"categories\": [\n        {\n            \"name\": \"Backend\",\n            \"count\": 312,\n            \"share\": 100\n        },\n        {\n            \"name\": \"Frontend\",\n            \"count\": 205,\n            \"share\": 66\n        },\n        {\n            \"name\": \"Indexed Search\",\n            \"count\": 118,\n            \"share\": 38\n        },\n        {\n            \"name\": \"DataHandler\",\n            \"count\": 87,\n            \"share\": 28\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="widget-grid-container">
    <div class="widget-grid">
                    <div class="widget is-s">
                <div class="info-card">
                    <h3 class="info-card-title">Small</h3>
                    <p class="info-card-text">.is-s: one column.</p>
                </div>
            </div>
                    <div class="widget is-s">
                <div class="info-card">
                    <h3 class="info-card-title">Small</h3>
                    <p class="info-card-text">.is-s: one column.</p>
                </div>
            </div>
                    <div class="widget is-s">
                <div class="info-card">
                    <h3 class="info-card-title">Small</h3>
                    <p class="info-card-text">.is-s: one column.</p>
                </div>
            </div>
                    <div class="widget is-s">
                <div class="info-card">
                    <h3 class="info-card-title">Small</h3>
                    <p class="info-card-text">.is-s: one column.</p>
                </div>
            </div>
                    <div class="widget is-m">
                <div class="info-card">
                    <h3 class="info-card-title">Medium</h3>
                    <p class="info-card-text">.is-m: two columns.</p>
                </div>
            </div>
                    <div class="widget is-l">
                <div class="info-card">
                    <h3 class="info-card-title">Large</h3>
                    <p class="info-card-text">.is-l: three columns.</p>
                </div>
            </div>
                    <div class="widget is-xl">
                <div class="info-card">
                    <h3 class="info-card-title">Extra large</h3>
                    <p class="info-card-text">.is-xl: four columns.</p>
                </div>
            </div>
                    <div class="widget is-m">
                <div class="info-card">
                    <h3 class="info-card-title">Medium</h3>
                    <p class="info-card-text">.is-m: two columns.</p>
                </div>
            </div>
                    <div class="widget is-full">
                <div class="info-card">
                    <h3 class="info-card-title">Full</h3>
                    <p class="info-card-text">.is-full: all columns, also without a size class.</p>
                </div>
            </div>
            </div>
</div>


`),
};

export const Busy = {
    name: "While it loads anew",
    parameters: {"docs": {"description": {"story": "A grid whose widgets load anew while the old ones stay in sight: `.live-region` on the `.widget-grid-container` and `aria-busy=\"true\"` while it loads. After .2s it dims to .6, so a quick load does not flicker. The same works on any part that loads anew, for example the `.activity-days` of a feed; see the live toggle."}, "source": {"code": "<div class=\"widget-grid-container live-region\" aria-busy=\"true\">\n    <div class=\"widget-grid\">\n                    <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">Open issues</span>\n                    <span class=\"stat-tile-value\">1,284</span>\n                    <span class=\"stat-tile-note\">32 new this week</span>\n                </div>\n            </div>\n                    <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">Open reviews</span>\n                    <span class=\"stat-tile-value\">216</span>\n                    <span class=\"stat-tile-note\">18 ready to merge</span>\n                </div>\n            </div>\n                    <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">Merged</span>\n                    <span class=\"stat-tile-value\">71</span>\n                    <span class=\"stat-tile-note\">in the last 30 days</span>\n                </div>\n            </div>\n                    <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">Contributors</span>\n                    <span class=\"stat-tile-value\">48</span>\n                    <span class=\"stat-tile-note\">6 for the first time</span>\n                </div>\n            </div>\n            </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"widget-grid-container live-region\" aria-busy=\"true\">\n    <div class=\"widget-grid\">\n        {% for tile in tiles %}\n            <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">{{ tile.label }}</span>\n                    <span class=\"stat-tile-value\">{{ tile.value }}</span>\n                    <span class=\"stat-tile-note\">{{ tile.note }}</span>\n                </div>\n            </div>\n        {% endfor %}\n    </div>\n</div>", "data": "{\n    \"sizes\": [\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"m\",\n            \"title\": \"Medium\",\n            \"text\": \".is-m: two columns.\"\n        },\n        {\n            \"size\": \"l\",\n            \"title\": \"Large\",\n            \"text\": \".is-l: three columns.\"\n        },\n        {\n            \"size\": \"xl\",\n            \"title\": \"Extra large\",\n            \"text\": \".is-xl: four columns.\"\n        },\n        {\n            \"size\": \"m\",\n            \"title\": \"Medium\",\n            \"text\": \".is-m: two columns.\"\n        },\n        {\n            \"size\": \"full\",\n            \"title\": \"Full\",\n            \"text\": \".is-full: all columns, also without a size class.\"\n        }\n    ],\n    \"tiles\": [\n        {\n            \"label\": \"Open issues\",\n            \"value\": \"1,284\",\n            \"note\": \"32 new this week\"\n        },\n        {\n            \"label\": \"Open reviews\",\n            \"value\": \"216\",\n            \"note\": \"18 ready to merge\"\n        },\n        {\n            \"label\": \"Merged\",\n            \"value\": \"71\",\n            \"note\": \"in the last 30 days\"\n        },\n        {\n            \"label\": \"Contributors\",\n            \"value\": \"48\",\n            \"note\": \"6 for the first time\"\n        }\n    ],\n    \"bars\": [\n        35,\n        50,\n        42,\n        8,\n        62,\n        71,\n        55,\n        80,\n        66,\n        25,\n        90,\n        74,\n        58,\n        100,\n        47,\n        69,\n        52,\n        12,\n        85,\n        60\n    ],\n    \"categories\": [\n        {\n            \"name\": \"Backend\",\n            \"count\": 312,\n            \"share\": 100\n        },\n        {\n            \"name\": \"Frontend\",\n            \"count\": 205,\n            \"share\": 66\n        },\n        {\n            \"name\": \"Indexed Search\",\n            \"count\": 118,\n            \"share\": 38\n        },\n        {\n            \"name\": \"DataHandler\",\n            \"count\": 87,\n            \"share\": 28\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="widget-grid-container live-region" aria-busy="true">
    <div class="widget-grid">
                    <div class="widget is-s">
                <div class="stat-tile">
                    <span class="stat-tile-label">Open issues</span>
                    <span class="stat-tile-value">1,284</span>
                    <span class="stat-tile-note">32 new this week</span>
                </div>
            </div>
                    <div class="widget is-s">
                <div class="stat-tile">
                    <span class="stat-tile-label">Open reviews</span>
                    <span class="stat-tile-value">216</span>
                    <span class="stat-tile-note">18 ready to merge</span>
                </div>
            </div>
                    <div class="widget is-s">
                <div class="stat-tile">
                    <span class="stat-tile-label">Merged</span>
                    <span class="stat-tile-value">71</span>
                    <span class="stat-tile-note">in the last 30 days</span>
                </div>
            </div>
                    <div class="widget is-s">
                <div class="stat-tile">
                    <span class="stat-tile-label">Contributors</span>
                    <span class="stat-tile-value">48</span>
                    <span class="stat-tile-note">6 for the first time</span>
                </div>
            </div>
            </div>
</div>


`),
};

export const Dashboard = {
    name: "In context: a dashboard",
    parameters: {"docs": {"description": {"story": "Stat tiles as small widgets, a chart as an extra large one, a bar list as a medium one and a full-width card."}, "source": {"code": "<div class=\"widget-grid-container\">\n    <div class=\"widget-grid\">\n                    <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">Open issues</span>\n                    <span class=\"stat-tile-value\">1,284</span>\n                    <span class=\"stat-tile-note\">32 new this week</span>\n                </div>\n            </div>\n                    <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">Open reviews</span>\n                    <span class=\"stat-tile-value\">216</span>\n                    <span class=\"stat-tile-note\">18 ready to merge</span>\n                </div>\n            </div>\n                    <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">Merged</span>\n                    <span class=\"stat-tile-value\">71</span>\n                    <span class=\"stat-tile-note\">in the last 30 days</span>\n                </div>\n            </div>\n                    <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">Contributors</span>\n                    <span class=\"stat-tile-value\">48</span>\n                    <span class=\"stat-tile-note\">6 for the first time</span>\n                </div>\n            </div>\n                <div class=\"widget is-xl\">\n            <section class=\"info-card\">\n                <h3 class=\"info-card-title\">Activity over time</h3>\n                <div class=\"column-chart-frame\">\n                    <span class=\"column-chart-max\" aria-hidden=\"true\">24</span>\n                    <div class=\"column-chart\">\n                                                    <span class=\"column-chart-bar\" title=\"35%\">\n                                <span class=\"column-chart-stack\" style=\"height: 35%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"50%\">\n                                <span class=\"column-chart-stack\" style=\"height: 50%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"42%\">\n                                <span class=\"column-chart-stack\" style=\"height: 42%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"8%\">\n                                <span class=\"column-chart-stack\" style=\"height: 8%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"62%\">\n                                <span class=\"column-chart-stack\" style=\"height: 62%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"71%\">\n                                <span class=\"column-chart-stack\" style=\"height: 71%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"55%\">\n                                <span class=\"column-chart-stack\" style=\"height: 55%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"80%\">\n                                <span class=\"column-chart-stack\" style=\"height: 80%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"66%\">\n                                <span class=\"column-chart-stack\" style=\"height: 66%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"25%\">\n                                <span class=\"column-chart-stack\" style=\"height: 25%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"90%\">\n                                <span class=\"column-chart-stack\" style=\"height: 90%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"74%\">\n                                <span class=\"column-chart-stack\" style=\"height: 74%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"58%\">\n                                <span class=\"column-chart-stack\" style=\"height: 58%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"100%\">\n                                <span class=\"column-chart-stack\" style=\"height: 100%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"47%\">\n                                <span class=\"column-chart-stack\" style=\"height: 47%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"69%\">\n                                <span class=\"column-chart-stack\" style=\"height: 69%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"52%\">\n                                <span class=\"column-chart-stack\" style=\"height: 52%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"12%\">\n                                <span class=\"column-chart-stack\" style=\"height: 12%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"85%\">\n                                <span class=\"column-chart-stack\" style=\"height: 85%\"><span></span></span>\n                            </span>\n                                                    <span class=\"column-chart-bar\" title=\"60%\">\n                                <span class=\"column-chart-stack\" style=\"height: 60%\"><span></span></span>\n                            </span>\n                                            </div>\n                </div>\n            </section>\n        </div>\n        <div class=\"widget is-m\">\n            <section class=\"info-card\">\n                <h3 class=\"info-card-title\">Issues by category</h3>\n                <ol class=\"bar-rows\">\n                                            <li class=\"bar-row\">\n                            <span class=\"bar-row-name\"><span>Backend</span></span>\n                            <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 100%\"></span></span>\n                            <span class=\"bar-row-count\">312</span>\n                        </li>\n                                            <li class=\"bar-row\">\n                            <span class=\"bar-row-name\"><span>Frontend</span></span>\n                            <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 66%\"></span></span>\n                            <span class=\"bar-row-count\">205</span>\n                        </li>\n                                            <li class=\"bar-row\">\n                            <span class=\"bar-row-name\"><span>Indexed Search</span></span>\n                            <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 38%\"></span></span>\n                            <span class=\"bar-row-count\">118</span>\n                        </li>\n                                            <li class=\"bar-row\">\n                            <span class=\"bar-row-name\"><span>DataHandler</span></span>\n                            <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 28%\"></span></span>\n                            <span class=\"bar-row-count\">87</span>\n                        </li>\n                                    </ol>\n            </section>\n        </div>\n        <div class=\"widget is-full\">\n            <section class=\"info-card\">\n                <h3 class=\"info-card-title\">Full width</h3>\n                <p class=\"info-card-text\">A widget without a size class spans all columns.</p>\n            </section>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"widget-grid-container\">\n    <div class=\"widget-grid\">\n        {% for tile in tiles %}\n            <div class=\"widget is-s\">\n                <div class=\"stat-tile\">\n                    <span class=\"stat-tile-label\">{{ tile.label }}</span>\n                    <span class=\"stat-tile-value\">{{ tile.value }}</span>\n                    <span class=\"stat-tile-note\">{{ tile.note }}</span>\n                </div>\n            </div>\n        {% endfor %}\n        <div class=\"widget is-xl\">\n            <section class=\"info-card\">\n                <h3 class=\"info-card-title\">Activity over time</h3>\n                <div class=\"column-chart-frame\">\n                    <span class=\"column-chart-max\" aria-hidden=\"true\">24</span>\n                    <div class=\"column-chart\">\n                        {% for height in bars %}\n                            <span class=\"column-chart-bar\" title=\"{{ height }}%\">\n                                <span class=\"column-chart-stack\" style=\"height: {{ height }}%\"><span></span></span>\n                            </span>\n                        {% endfor %}\n                    </div>\n                </div>\n            </section>\n        </div>\n        <div class=\"widget is-m\">\n            <section class=\"info-card\">\n                <h3 class=\"info-card-title\">Issues by category</h3>\n                <ol class=\"bar-rows\">\n                    {% for category in categories %}\n                        <li class=\"bar-row\">\n                            <span class=\"bar-row-name\"><span>{{ category.name }}</span></span>\n                            <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: {{ category.share }}%\"></span></span>\n                            <span class=\"bar-row-count\">{{ category.count }}</span>\n                        </li>\n                    {% endfor %}\n                </ol>\n            </section>\n        </div>\n        <div class=\"widget is-full\">\n            <section class=\"info-card\">\n                <h3 class=\"info-card-title\">Full width</h3>\n                <p class=\"info-card-text\">A widget without a size class spans all columns.</p>\n            </section>\n        </div>\n    </div>\n</div>", "data": "{\n    \"sizes\": [\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"s\",\n            \"title\": \"Small\",\n            \"text\": \".is-s: one column.\"\n        },\n        {\n            \"size\": \"m\",\n            \"title\": \"Medium\",\n            \"text\": \".is-m: two columns.\"\n        },\n        {\n            \"size\": \"l\",\n            \"title\": \"Large\",\n            \"text\": \".is-l: three columns.\"\n        },\n        {\n            \"size\": \"xl\",\n            \"title\": \"Extra large\",\n            \"text\": \".is-xl: four columns.\"\n        },\n        {\n            \"size\": \"m\",\n            \"title\": \"Medium\",\n            \"text\": \".is-m: two columns.\"\n        },\n        {\n            \"size\": \"full\",\n            \"title\": \"Full\",\n            \"text\": \".is-full: all columns, also without a size class.\"\n        }\n    ],\n    \"tiles\": [\n        {\n            \"label\": \"Open issues\",\n            \"value\": \"1,284\",\n            \"note\": \"32 new this week\"\n        },\n        {\n            \"label\": \"Open reviews\",\n            \"value\": \"216\",\n            \"note\": \"18 ready to merge\"\n        },\n        {\n            \"label\": \"Merged\",\n            \"value\": \"71\",\n            \"note\": \"in the last 30 days\"\n        },\n        {\n            \"label\": \"Contributors\",\n            \"value\": \"48\",\n            \"note\": \"6 for the first time\"\n        }\n    ],\n    \"bars\": [\n        35,\n        50,\n        42,\n        8,\n        62,\n        71,\n        55,\n        80,\n        66,\n        25,\n        90,\n        74,\n        58,\n        100,\n        47,\n        69,\n        52,\n        12,\n        85,\n        60\n    ],\n    \"categories\": [\n        {\n            \"name\": \"Backend\",\n            \"count\": 312,\n            \"share\": 100\n        },\n        {\n            \"name\": \"Frontend\",\n            \"count\": 205,\n            \"share\": 66\n        },\n        {\n            \"name\": \"Indexed Search\",\n            \"count\": 118,\n            \"share\": 38\n        },\n        {\n            \"name\": \"DataHandler\",\n            \"count\": 87,\n            \"share\": 28\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="widget-grid-container">
    <div class="widget-grid">
                    <div class="widget is-s">
                <div class="stat-tile">
                    <span class="stat-tile-label">Open issues</span>
                    <span class="stat-tile-value">1,284</span>
                    <span class="stat-tile-note">32 new this week</span>
                </div>
            </div>
                    <div class="widget is-s">
                <div class="stat-tile">
                    <span class="stat-tile-label">Open reviews</span>
                    <span class="stat-tile-value">216</span>
                    <span class="stat-tile-note">18 ready to merge</span>
                </div>
            </div>
                    <div class="widget is-s">
                <div class="stat-tile">
                    <span class="stat-tile-label">Merged</span>
                    <span class="stat-tile-value">71</span>
                    <span class="stat-tile-note">in the last 30 days</span>
                </div>
            </div>
                    <div class="widget is-s">
                <div class="stat-tile">
                    <span class="stat-tile-label">Contributors</span>
                    <span class="stat-tile-value">48</span>
                    <span class="stat-tile-note">6 for the first time</span>
                </div>
            </div>
                <div class="widget is-xl">
            <section class="info-card">
                <h3 class="info-card-title">Activity over time</h3>
                <div class="column-chart-frame">
                    <span class="column-chart-max" aria-hidden="true">24</span>
                    <div class="column-chart">
                                                    <span class="column-chart-bar" title="35%">
                                <span class="column-chart-stack" style="height: 35%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="50%">
                                <span class="column-chart-stack" style="height: 50%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="42%">
                                <span class="column-chart-stack" style="height: 42%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="8%">
                                <span class="column-chart-stack" style="height: 8%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="62%">
                                <span class="column-chart-stack" style="height: 62%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="71%">
                                <span class="column-chart-stack" style="height: 71%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="55%">
                                <span class="column-chart-stack" style="height: 55%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="80%">
                                <span class="column-chart-stack" style="height: 80%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="66%">
                                <span class="column-chart-stack" style="height: 66%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="25%">
                                <span class="column-chart-stack" style="height: 25%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="90%">
                                <span class="column-chart-stack" style="height: 90%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="74%">
                                <span class="column-chart-stack" style="height: 74%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="58%">
                                <span class="column-chart-stack" style="height: 58%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="100%">
                                <span class="column-chart-stack" style="height: 100%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="47%">
                                <span class="column-chart-stack" style="height: 47%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="69%">
                                <span class="column-chart-stack" style="height: 69%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="52%">
                                <span class="column-chart-stack" style="height: 52%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="12%">
                                <span class="column-chart-stack" style="height: 12%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="85%">
                                <span class="column-chart-stack" style="height: 85%"><span></span></span>
                            </span>
                                                    <span class="column-chart-bar" title="60%">
                                <span class="column-chart-stack" style="height: 60%"><span></span></span>
                            </span>
                                            </div>
                </div>
            </section>
        </div>
        <div class="widget is-m">
            <section class="info-card">
                <h3 class="info-card-title">Issues by category</h3>
                <ol class="bar-rows">
                                            <li class="bar-row">
                            <span class="bar-row-name"><span>Backend</span></span>
                            <span class="bar-row-track" aria-hidden="true"><span style="width: 100%"></span></span>
                            <span class="bar-row-count">312</span>
                        </li>
                                            <li class="bar-row">
                            <span class="bar-row-name"><span>Frontend</span></span>
                            <span class="bar-row-track" aria-hidden="true"><span style="width: 66%"></span></span>
                            <span class="bar-row-count">205</span>
                        </li>
                                            <li class="bar-row">
                            <span class="bar-row-name"><span>Indexed Search</span></span>
                            <span class="bar-row-track" aria-hidden="true"><span style="width: 38%"></span></span>
                            <span class="bar-row-count">118</span>
                        </li>
                                            <li class="bar-row">
                            <span class="bar-row-name"><span>DataHandler</span></span>
                            <span class="bar-row-track" aria-hidden="true"><span style="width: 28%"></span></span>
                            <span class="bar-row-count">87</span>
                        </li>
                                    </ol>
            </section>
        </div>
        <div class="widget is-full">
            <section class="info-card">
                <h3 class="info-card-title">Full width</h3>
                <p class="info-card-text">A widget without a size class spans all columns.</p>
            </section>
        </div>
    </div>
</div>


`),
};
