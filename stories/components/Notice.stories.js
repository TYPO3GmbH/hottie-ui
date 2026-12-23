import { fragment } from '../helpers.js';

export default {
    title: "Components/Notice",
    parameters: { docs: { description: { component: "Messages that stay in the page, in the tones danger, warning, info and purple, with a help hint." } } },
};

export const Tones = {
    name: "Tones",
    parameters: {"docs": {"description": {"story": "`.notice` with `.notice-danger`, `-warning`, `-info` or `-purple`, an `.notice-icon` and a `.notice-body`."}, "source": {"code": "<div class=\"notice notice-danger\" role=\"status\">\n    <span class=\"notice-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle\"></use></svg></span></span></span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">The import failed and no data was updated.</p>\n    </div>\n</div>\n<div class=\"notice notice-warning\" role=\"status\">\n    <span class=\"notice-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle\"></use></svg></span></span></span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">The index is older than usual.</p>\n    </div>\n</div>\n<div class=\"notice notice-info\" role=\"status\">\n    <span class=\"notice-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle\"></use></svg></span></span></span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">A new TYPO3 version 14.0 is available for filtering.</p>\n    </div>\n</div>\n<div class=\"notice notice-purple\" role=\"status\">\n    <span class=\"notice-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle\"></use></svg></span></span></span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">All jobs are paused.</p>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for tone, text in {\n    danger: 'The import failed and no data was updated.',\n    warning: 'The index is older than usual.',\n    info: 'A new TYPO3 version 14.0 is available for filtering.',\n    purple: 'All jobs are paused.',\n} %}\n    <div class=\"notice notice-{{ tone }}\" role=\"status\">\n        <span class=\"notice-icon\" aria-hidden=\"true\">{{ icon('actions-exclamation-circle') }}</span>\n        <div class=\"notice-body\">\n            <p class=\"notice-title\">{{ text }}</p>\n        </div>\n    </div>\n{% endfor %}", "data": "{\n    \"overdue\": [\n        {\n            \"job\": \"Import Forge issues\",\n            \"detail\": \"Last start 3 h ago · last success 9 h ago · planned every hour\"\n        },\n        {\n            \"job\": \"Sync Gerrit changes\",\n            \"detail\": \"Last start 40 min ago · last success 5 h ago · planned every 15 min\"\n        },\n        {\n            \"job\": \"Rebuild Indexed Search\",\n            \"detail\": \"Last start 1 d ago · last success 2 d ago · planned daily\"\n        }\n    ],\n    \"members\": 3,\n    \"pausedSince\": \"09:41\",\n    \"pausedBy\": \"Mira Svensson\",\n    \"tinted\": {\n        \"error\": {\n            \"type\": \"ClientResponseException\",\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"400 Bad Request: mapper_parsing_exception\\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\\n  #0 src/Search/Indexer.php(112): Elasticsearch->bulk()\"\n        },\n        \"short\": {\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"Connection refused: the search server did not answer.\"\n        },\n        \"warnings\": {\n            \"title\": \"4 items were skipped because of an error, the run went on\",\n            \"items\": [\n                \"#105432: Forge answered 500 Internal Server Error\",\n                \"#105419: Forge answered 500 Internal Server Error\"\n            ],\n            \"more\": 2\n        }\n    }\n}"}},
    render: () => fragment(`
                    <div class="notice notice-danger" role="status">
        <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle"></use></svg></span></span></span>
        <div class="notice-body">
            <p class="notice-title">The import failed and no data was updated.</p>
        </div>
    </div>
    <div class="notice notice-warning" role="status">
        <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle"></use></svg></span></span></span>
        <div class="notice-body">
            <p class="notice-title">The index is older than usual.</p>
        </div>
    </div>
    <div class="notice notice-info" role="status">
        <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle"></use></svg></span></span></span>
        <div class="notice-body">
            <p class="notice-title">A new TYPO3 version 14.0 is available for filtering.</p>
        </div>
    </div>
    <div class="notice notice-purple" role="status">
        <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle"></use></svg></span></span></span>
        <div class="notice-body">
            <p class="notice-title">All jobs are paused.</p>
        </div>
    </div>


`),
};

export const List = {
    name: "With a list",
    parameters: {"docs": {"description": {"story": "`.notice-list`: the thing on the left, its details beside it."}, "source": {"code": "<section class=\"notice notice-danger\" role=\"alert\">\n    <span class=\"notice-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle\"></use></svg></span></span></span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">\n            3 jobs are overdue\n            <span class=\"text-muted\">The data they import may be out of date.</span>\n        </p>\n        <ul class=\"notice-list\">\n                            <li>\n                    <a href=\"#\">Import Forge issues</a>\n                    <span class=\"text-muted\">Last start 3 h ago · last success 9 h ago · planned every hour</span>\n                </li>\n                            <li>\n                    <a href=\"#\">Sync Gerrit changes</a>\n                    <span class=\"text-muted\">Last start 40 min ago · last success 5 h ago · planned every 15 min</span>\n                </li>\n                            <li>\n                    <a href=\"#\">Rebuild Indexed Search</a>\n                    <span class=\"text-muted\">Last start 1 d ago · last success 2 d ago · planned daily</span>\n                </li>\n                    </ul>\n    </div>\n</section>", "language": "html"}}, "hottie": {"twig": "<section class=\"notice notice-danger\" role=\"alert\">\n    <span class=\"notice-icon\" aria-hidden=\"true\">{{ icon('actions-exclamation-circle') }}</span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">\n            {{ overdue|length }} jobs are overdue\n            <span class=\"text-muted\">The data they import may be out of date.</span>\n        </p>\n        <ul class=\"notice-list\">\n            {% for job in overdue %}\n                <li>\n                    <a href=\"#\">{{ job.job }}</a>\n                    <span class=\"text-muted\">{{ job.detail }}</span>\n                </li>\n            {% endfor %}\n        </ul>\n    </div>\n</section>", "data": "{\n    \"overdue\": [\n        {\n            \"job\": \"Import Forge issues\",\n            \"detail\": \"Last start 3 h ago · last success 9 h ago · planned every hour\"\n        },\n        {\n            \"job\": \"Sync Gerrit changes\",\n            \"detail\": \"Last start 40 min ago · last success 5 h ago · planned every 15 min\"\n        },\n        {\n            \"job\": \"Rebuild Indexed Search\",\n            \"detail\": \"Last start 1 d ago · last success 2 d ago · planned daily\"\n        }\n    ],\n    \"members\": 3,\n    \"pausedSince\": \"09:41\",\n    \"pausedBy\": \"Mira Svensson\",\n    \"tinted\": {\n        \"error\": {\n            \"type\": \"ClientResponseException\",\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"400 Bad Request: mapper_parsing_exception\\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\\n  #0 src/Search/Indexer.php(112): Elasticsearch->bulk()\"\n        },\n        \"short\": {\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"Connection refused: the search server did not answer.\"\n        },\n        \"warnings\": {\n            \"title\": \"4 items were skipped because of an error, the run went on\",\n            \"items\": [\n                \"#105432: Forge answered 500 Internal Server Error\",\n                \"#105419: Forge answered 500 Internal Server Error\"\n            ],\n            \"more\": 2\n        }\n    }\n}"}},
    render: () => fragment(`
                <section class="notice notice-danger" role="alert">
    <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle"></use></svg></span></span></span>
    <div class="notice-body">
        <p class="notice-title">
            3 jobs are overdue
            <span class="text-muted">The data they import may be out of date.</span>
        </p>
        <ul class="notice-list">
                            <li>
                    <a href="#">Import Forge issues</a>
                    <span class="text-muted">Last start 3 h ago · last success 9 h ago · planned every hour</span>
                </li>
                            <li>
                    <a href="#">Sync Gerrit changes</a>
                    <span class="text-muted">Last start 40 min ago · last success 5 h ago · planned every 15 min</span>
                </li>
                            <li>
                    <a href="#">Rebuild Indexed Search</a>
                    <span class="text-muted">Last start 1 d ago · last success 2 d ago · planned daily</span>
                </li>
                    </ul>
    </div>
</section>


`),
};

export const Paragraphs = {
    name: "With several paragraphs",
    parameters: { docs: { description: { story: "Paragraphs, lists and code in the `.notice-body` keep a small distance; the title stays close to its text." } } },
    render: () => fragment(`
<div class="notice notice-info" role="note">
    <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-info-circle"></use></svg></span></span></span>
    <div class="notice-body">
        <p class="notice-title">Before the update</p>
        <p>Extensions may use code that TYPO3 14 no longer has.</p>
        <p>These tools find it:</p>
        <ul>
            <li>the extension scanner in the backend</li>
            <li>Rector, on the command line</li>
        </ul>
    </div>
</div>`),
};

export const Action = {
    name: "With an action",
    parameters: {"docs": {"description": {"story": "`.notice-action` sits at the end."}, "source": {"code": "<section class=\"notice notice-purple\" role=\"status\">\n    <span class=\"notice-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-pause\"></use></svg></span></span></span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">All jobs are paused <span class=\"text-muted\">since 09:41, by Mira Svensson</span></p>\n        <p class=\"text-muted\">No job starts, planned ones wait in the queue.</p>\n    </div>\n    <a class=\"btn btn-primary btn-sm notice-action\" href=\"#\">Resume all</a>\n</section>", "language": "html"}}, "hottie": {"twig": "<section class=\"notice notice-purple\" role=\"status\">\n    <span class=\"notice-icon\" aria-hidden=\"true\">{{ icon('actions-pause') }}</span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">All jobs are paused <span class=\"text-muted\">since {{ pausedSince }}, by {{ pausedBy }}</span></p>\n        <p class=\"text-muted\">No job starts, planned ones wait in the queue.</p>\n    </div>\n    <a class=\"btn btn-primary btn-sm notice-action\" href=\"#\">Resume all</a>\n</section>", "data": "{\n    \"overdue\": [\n        {\n            \"job\": \"Import Forge issues\",\n            \"detail\": \"Last start 3 h ago · last success 9 h ago · planned every hour\"\n        },\n        {\n            \"job\": \"Sync Gerrit changes\",\n            \"detail\": \"Last start 40 min ago · last success 5 h ago · planned every 15 min\"\n        },\n        {\n            \"job\": \"Rebuild Indexed Search\",\n            \"detail\": \"Last start 1 d ago · last success 2 d ago · planned daily\"\n        }\n    ],\n    \"members\": 3,\n    \"pausedSince\": \"09:41\",\n    \"pausedBy\": \"Mira Svensson\",\n    \"tinted\": {\n        \"error\": {\n            \"type\": \"ClientResponseException\",\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"400 Bad Request: mapper_parsing_exception\\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\\n  #0 src/Search/Indexer.php(112): Elasticsearch->bulk()\"\n        },\n        \"short\": {\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"Connection refused: the search server did not answer.\"\n        },\n        \"warnings\": {\n            \"title\": \"4 items were skipped because of an error, the run went on\",\n            \"items\": [\n                \"#105432: Forge answered 500 Internal Server Error\",\n                \"#105419: Forge answered 500 Internal Server Error\"\n            ],\n            \"more\": 2\n        }\n    }\n}"}},
    render: () => fragment(`
                <section class="notice notice-purple" role="status">
    <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-pause"></use></svg></span></span></span>
    <div class="notice-body">
        <p class="notice-title">All jobs are paused <span class="text-muted">since 09:41, by Mira Svensson</span></p>
        <p class="text-muted">No job starts, planned ones wait in the queue.</p>
    </div>
    <a class="btn btn-primary btn-sm notice-action" href="#">Resume all</a>
</section>


`),
};

export const Compact = {
    name: "Compact",
    parameters: {"docs": {"description": {"story": "`.is-compact` is one slim line, for example in a card."}, "source": {"code": "<span class=\"notice notice-warning is-compact mb-3\">\n    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lock\"></use></svg></span></span>\n    <span>Restricted · shared with 3 people</span>\n</span>\n<div class=\"notice notice-warning\">\n    <span class=\"notice-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lock\"></use></svg></span></span></span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">This board is restricted</p>\n        <p>Only the people you picked, the managers and the admins can see it.</p>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<span class=\"notice notice-warning is-compact mb-3\">\n    {{ icon('actions-lock') }}\n    <span>Restricted · shared with {{ members }} people</span>\n</span>\n<div class=\"notice notice-warning\">\n    <span class=\"notice-icon\" aria-hidden=\"true\">{{ icon('actions-lock') }}</span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">This board is restricted</p>\n        <p>Only the people you picked, the managers and the admins can see it.</p>\n    </div>\n</div>", "data": "{\n    \"overdue\": [\n        {\n            \"job\": \"Import Forge issues\",\n            \"detail\": \"Last start 3 h ago · last success 9 h ago · planned every hour\"\n        },\n        {\n            \"job\": \"Sync Gerrit changes\",\n            \"detail\": \"Last start 40 min ago · last success 5 h ago · planned every 15 min\"\n        },\n        {\n            \"job\": \"Rebuild Indexed Search\",\n            \"detail\": \"Last start 1 d ago · last success 2 d ago · planned daily\"\n        }\n    ],\n    \"members\": 3,\n    \"pausedSince\": \"09:41\",\n    \"pausedBy\": \"Mira Svensson\",\n    \"tinted\": {\n        \"error\": {\n            \"type\": \"ClientResponseException\",\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"400 Bad Request: mapper_parsing_exception\\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\\n  #0 src/Search/Indexer.php(112): Elasticsearch->bulk()\"\n        },\n        \"short\": {\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"Connection refused: the search server did not answer.\"\n        },\n        \"warnings\": {\n            \"title\": \"4 items were skipped because of an error, the run went on\",\n            \"items\": [\n                \"#105432: Forge answered 500 Internal Server Error\",\n                \"#105419: Forge answered 500 Internal Server Error\"\n            ],\n            \"more\": 2\n        }\n    }\n}"}},
    render: () => fragment(`
                <span class="notice notice-warning is-compact mb-3">
    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lock"></use></svg></span></span>
    <span>Restricted · shared with 3 people</span>
</span>
<div class="notice notice-warning">
    <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lock"></use></svg></span></span></span>
    <div class="notice-body">
        <p class="notice-title">This board is restricted</p>
        <p>Only the people you picked, the managers and the admins can see it.</p>
    </div>
</div>


`),
};

export const Tinted = {
    name: "Tinted",
    parameters: {"docs": {"description": {"story": "`.is-tinted` is a smaller message tinted in its tone, with a border in the tone color and no shadow, for example how a run ended in the row of a table. The box is as wide as its place, its text keeps a width that reads well. `code.notice-code` names the type of an error, `.notice-detail` holds its text, as `details` its first line with the whole text in a `pre`. A plain `ul` lists items. The default notice stays white."}, "source": {"code": "<div class=\"notice notice-danger is-tinted\">\n    <div class=\"notice-body\">\n        <p class=\"notice-title\"><code class=\"notice-code\">ClientResponseException</code> The run ended with an error.</p>\n        <details class=\"notice-detail\">\n            <summary>400 Bad Request: mapper_parsing_exception</summary>\n            <pre>400 Bad Request: mapper_parsing_exception\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\n  #0 src/Search/Indexer.php(112): Elasticsearch-&gt;bulk()</pre>\n        </details>\n    </div>\n</div>\n<div class=\"notice notice-danger is-tinted\">\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">The run ended with an error.</p>\n        <p class=\"notice-detail\">Connection refused: the search server did not answer.</p>\n    </div>\n</div>\n<div class=\"notice notice-warning is-tinted\">\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">4 items were skipped because of an error, the run went on</p>\n        <ul>\n            <li>#105432: Forge answered 500 Internal Server Error</li><li>#105419: Forge answered 500 Internal Server Error</li>        </ul>\n        <p class=\"text-muted\">and 2 more</p>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"notice notice-danger is-tinted\">\n    <div class=\"notice-body\">\n        <p class=\"notice-title\"><code class=\"notice-code\">{{ tinted.error.type }}</code> {{ tinted.error.title }}</p>\n        <details class=\"notice-detail\">\n            <summary>{{ tinted.error.text|split(\"\\n\")|first }}</summary>\n            <pre>{{ tinted.error.text }}</pre>\n        </details>\n    </div>\n</div>\n<div class=\"notice notice-danger is-tinted\">\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">{{ tinted.short.title }}</p>\n        <p class=\"notice-detail\">{{ tinted.short.text }}</p>\n    </div>\n</div>\n<div class=\"notice notice-warning is-tinted\">\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">{{ tinted.warnings.title }}</p>\n        <ul>\n            {% for warning in tinted.warnings.items %}<li>{{ warning }}</li>{% endfor %}\n        </ul>\n        <p class=\"text-muted\">and {{ tinted.warnings.more }} more</p>\n    </div>\n</div>", "data": "{\n    \"overdue\": [\n        {\n            \"job\": \"Import Forge issues\",\n            \"detail\": \"Last start 3 h ago · last success 9 h ago · planned every hour\"\n        },\n        {\n            \"job\": \"Sync Gerrit changes\",\n            \"detail\": \"Last start 40 min ago · last success 5 h ago · planned every 15 min\"\n        },\n        {\n            \"job\": \"Rebuild Indexed Search\",\n            \"detail\": \"Last start 1 d ago · last success 2 d ago · planned daily\"\n        }\n    ],\n    \"members\": 3,\n    \"pausedSince\": \"09:41\",\n    \"pausedBy\": \"Mira Svensson\",\n    \"tinted\": {\n        \"error\": {\n            \"type\": \"ClientResponseException\",\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"400 Bad Request: mapper_parsing_exception\\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\\n  #0 src/Search/Indexer.php(112): Elasticsearch->bulk()\"\n        },\n        \"short\": {\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"Connection refused: the search server did not answer.\"\n        },\n        \"warnings\": {\n            \"title\": \"4 items were skipped because of an error, the run went on\",\n            \"items\": [\n                \"#105432: Forge answered 500 Internal Server Error\",\n                \"#105419: Forge answered 500 Internal Server Error\"\n            ],\n            \"more\": 2\n        }\n    }\n}"}},
    render: () => fragment(`
                <div class="notice notice-danger is-tinted">
    <div class="notice-body">
        <p class="notice-title"><code class="notice-code">ClientResponseException</code> The run ended with an error.</p>
        <details class="notice-detail">
            <summary>400 Bad Request: mapper_parsing_exception</summary>
            <pre>400 Bad Request: mapper_parsing_exception
  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65
  #0 src/Search/Indexer.php(112): Elasticsearch-&gt;bulk()</pre>
        </details>
    </div>
</div>
<div class="notice notice-danger is-tinted">
    <div class="notice-body">
        <p class="notice-title">The run ended with an error.</p>
        <p class="notice-detail">Connection refused: the search server did not answer.</p>
    </div>
</div>
<div class="notice notice-warning is-tinted">
    <div class="notice-body">
        <p class="notice-title">4 items were skipped because of an error, the run went on</p>
        <ul>
            <li>#105432: Forge answered 500 Internal Server Error</li><li>#105419: Forge answered 500 Internal Server Error</li>        </ul>
        <p class="text-muted">and 2 more</p>
    </div>
</div>


`),
};

export const Hint = {
    name: "Help hint",
    parameters: {"docs": {"description": {"story": "`details.help-hint` folds a longer explanation below a status."}, "source": {"code": "<details class=\"help-hint\">\n    <summary><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-question-circle\"></use></svg></span></span>\n        <span>What does this mean?</span><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down\"></use></svg></span></span></summary>\n    <p class=\"help-hint-text\">The search index is rebuilt every night. Until then new issues like #105432 are not found by Indexed Search. Run the rebuild by hand to fix it sooner.</p>\n</details>", "language": "html"}}, "hottie": {"twig": "<details class=\"help-hint\">\n    <summary>\n        {{- icon('actions-question-circle') }}\n        <span>What does this mean?</span>\n        {{- icon('actions-chevron-down') -}}\n    </summary>\n    <p class=\"help-hint-text\">The search index is rebuilt every night. Until then new issues like #105432 are not found by Indexed Search. Run the rebuild by hand to fix it sooner.</p>\n</details>", "data": "{\n    \"overdue\": [\n        {\n            \"job\": \"Import Forge issues\",\n            \"detail\": \"Last start 3 h ago · last success 9 h ago · planned every hour\"\n        },\n        {\n            \"job\": \"Sync Gerrit changes\",\n            \"detail\": \"Last start 40 min ago · last success 5 h ago · planned every 15 min\"\n        },\n        {\n            \"job\": \"Rebuild Indexed Search\",\n            \"detail\": \"Last start 1 d ago · last success 2 d ago · planned daily\"\n        }\n    ],\n    \"members\": 3,\n    \"pausedSince\": \"09:41\",\n    \"pausedBy\": \"Mira Svensson\",\n    \"tinted\": {\n        \"error\": {\n            \"type\": \"ClientResponseException\",\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"400 Bad Request: mapper_parsing_exception\\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\\n  #0 src/Search/Indexer.php(112): Elasticsearch->bulk()\"\n        },\n        \"short\": {\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"Connection refused: the search server did not answer.\"\n        },\n        \"warnings\": {\n            \"title\": \"4 items were skipped because of an error, the run went on\",\n            \"items\": [\n                \"#105432: Forge answered 500 Internal Server Error\",\n                \"#105419: Forge answered 500 Internal Server Error\"\n            ],\n            \"more\": 2\n        }\n    }\n}"}},
    render: () => fragment(`
                <details class="help-hint">
    <summary><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-question-circle"></use></svg></span></span>
        <span>What does this mean?</span><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down"></use></svg></span></span></summary>
    <p class="help-hint-text">The search index is rebuilt every night. Until then new issues like #105432 are not found by Indexed Search. Run the rebuild by hand to fix it sooner.</p>
</details>


`),
};

export const Context = {
    name: "In context",
    parameters: {"docs": {"description": {"story": "A notice with a list and a help hint."}, "source": {"code": "<div class=\"notice notice-danger\" role=\"alert\">\n    <span class=\"notice-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle\"></use></svg></span></span></span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">\n            3 jobs are overdue\n            <span class=\"text-muted\">The data they import may be out of date.</span>\n        </p>\n        <ul class=\"notice-list\">\n                            <li>\n                    <a href=\"#\">Import Forge issues</a>\n                    <span class=\"text-muted\">Last start 3 h ago · last success 9 h ago · planned every hour</span>\n                </li>\n                            <li>\n                    <a href=\"#\">Sync Gerrit changes</a>\n                    <span class=\"text-muted\">Last start 40 min ago · last success 5 h ago · planned every 15 min</span>\n                </li>\n                            <li>\n                    <a href=\"#\">Rebuild Indexed Search</a>\n                    <span class=\"text-muted\">Last start 1 d ago · last success 2 d ago · planned daily</span>\n                </li>\n                    </ul>\n        <details class=\"help-hint\">\n            <summary><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-question-circle\"></use></svg></span></span>\n                <span>What does this mean?</span><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down\"></use></svg></span></span></summary>\n            <p class=\"help-hint-text\">A job is overdue when it did not succeed in twice its planned interval.</p>\n        </details>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"notice notice-danger\" role=\"alert\">\n    <span class=\"notice-icon\" aria-hidden=\"true\">{{ icon('actions-exclamation-circle') }}</span>\n    <div class=\"notice-body\">\n        <p class=\"notice-title\">\n            {{ overdue|length }} jobs are overdue\n            <span class=\"text-muted\">The data they import may be out of date.</span>\n        </p>\n        <ul class=\"notice-list\">\n            {% for job in overdue %}\n                <li>\n                    <a href=\"#\">{{ job.job }}</a>\n                    <span class=\"text-muted\">{{ job.detail }}</span>\n                </li>\n            {% endfor %}\n        </ul>\n        <details class=\"help-hint\">\n            <summary>\n                {{- icon('actions-question-circle') }}\n                <span>What does this mean?</span>\n                {{- icon('actions-chevron-down') -}}\n            </summary>\n            <p class=\"help-hint-text\">A job is overdue when it did not succeed in twice its planned interval.</p>\n        </details>\n    </div>\n</div>", "data": "{\n    \"overdue\": [\n        {\n            \"job\": \"Import Forge issues\",\n            \"detail\": \"Last start 3 h ago · last success 9 h ago · planned every hour\"\n        },\n        {\n            \"job\": \"Sync Gerrit changes\",\n            \"detail\": \"Last start 40 min ago · last success 5 h ago · planned every 15 min\"\n        },\n        {\n            \"job\": \"Rebuild Indexed Search\",\n            \"detail\": \"Last start 1 d ago · last success 2 d ago · planned daily\"\n        }\n    ],\n    \"members\": 3,\n    \"pausedSince\": \"09:41\",\n    \"pausedBy\": \"Mira Svensson\",\n    \"tinted\": {\n        \"error\": {\n            \"type\": \"ClientResponseException\",\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"400 Bad Request: mapper_parsing_exception\\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\\n  #0 src/Search/Indexer.php(112): Elasticsearch->bulk()\"\n        },\n        \"short\": {\n            \"title\": \"The run ended with an error.\",\n            \"text\": \"Connection refused: the search server did not answer.\"\n        },\n        \"warnings\": {\n            \"title\": \"4 items were skipped because of an error, the run went on\",\n            \"items\": [\n                \"#105432: Forge answered 500 Internal Server Error\",\n                \"#105419: Forge answered 500 Internal Server Error\"\n            ],\n            \"more\": 2\n        }\n    }\n}"}},
    render: () => fragment(`
                <div class="notice notice-danger" role="alert">
    <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-circle"></use></svg></span></span></span>
    <div class="notice-body">
        <p class="notice-title">
            3 jobs are overdue
            <span class="text-muted">The data they import may be out of date.</span>
        </p>
        <ul class="notice-list">
                            <li>
                    <a href="#">Import Forge issues</a>
                    <span class="text-muted">Last start 3 h ago · last success 9 h ago · planned every hour</span>
                </li>
                            <li>
                    <a href="#">Sync Gerrit changes</a>
                    <span class="text-muted">Last start 40 min ago · last success 5 h ago · planned every 15 min</span>
                </li>
                            <li>
                    <a href="#">Rebuild Indexed Search</a>
                    <span class="text-muted">Last start 1 d ago · last success 2 d ago · planned daily</span>
                </li>
                    </ul>
        <details class="help-hint">
            <summary><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-question-circle"></use></svg></span></span>
                <span>What does this mean?</span><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down"></use></svg></span></span></summary>
            <p class="help-hint-text">A job is overdue when it did not succeed in twice its planned interval.</p>
        </details>
    </div>
</div>


`),
};
