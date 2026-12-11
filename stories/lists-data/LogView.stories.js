import { fragment } from '../helpers.js';

export default {
    title: "Lists & data/Log view",
    parameters: { docs: { description: { component: "What a process noted, like a log file: time, level and message in three columns.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`logview`)." } } },
};

export const Log = {
    name: "Log",
    parameters: {"docs": {"description": {"story": "`.log-view` around `ol.log-view-entries`; each `li.log-view-entry.is-<info|notice|warning|error>` holds `time.log-view-time`, `.log-view-level` in the text color of the tone of its level and `.log-view-body` with `.log-view-message`, `.log-view-ref` and `.log-view-step`. `details.log-view-exception` folds a stack trace into a dark `pre`; `.log-view-truncated` notes what the log left out."}, "source": {"code": "<div class=\"log-view\">\n    <ol class=\"log-view-entries\">\n                    <li class=\"log-view-entry is-info\">\n                <time class=\"log-view-time\" datetime=\"2026-11-30T10:40:09\">10:40:09</time>\n                <span class=\"log-view-level\">INFO</span>\n                <div class=\"log-view-body\">\n                    <span class=\"log-view-message\">214 issues were changed since 10:35.</span>\n                                        <span class=\"log-view-step\">Import the issues changed since the last run</span>                                    </div>\n            </li>\n                    <li class=\"log-view-entry is-warning\">\n                <time class=\"log-view-time\" datetime=\"2026-11-30T10:40:12\">10:40:12</time>\n                <span class=\"log-view-level\">WARNING</span>\n                <div class=\"log-view-body\">\n                    <span class=\"log-view-message\">Forge answered 500 Internal Server Error for /issues/105432.json.</span>\n                    <span class=\"log-view-ref\"><a href=\"#\">#105432</a></span>                    <span class=\"log-view-step\">Import the issues changed since the last run</span>                                    </div>\n            </li>\n                    <li class=\"log-view-entry is-notice\">\n                <time class=\"log-view-time\" datetime=\"2026-11-30T10:40:31\">10:40:31</time>\n                <span class=\"log-view-level\">NOTICE</span>\n                <div class=\"log-view-body\">\n                    <span class=\"log-view-message\">Forge allows 1,200 requests in 10 minutes: waited 40 s.</span>\n                                        <span class=\"log-view-step\">Load the users from Forge</span>                                    </div>\n            </li>\n                    <li class=\"log-view-entry is-error\">\n                <time class=\"log-view-time\" datetime=\"2026-11-30T10:40:49\">10:40:49</time>\n                <span class=\"log-view-level\">ERROR</span>\n                <div class=\"log-view-body\">\n                    <span class=\"log-view-message\">The bulk request failed: 400 Bad Request.</span>\n                                        <span class=\"log-view-step\">Lift the stored documents</span>                                            <details class=\"log-view-exception\">\n                            <summary><code>Elastic\\Elasticsearch\\Exception\\ClientResponseException</code> in <code>vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65</code></summary>\n                            <pre>Elastic\\Elasticsearch\\Exception\\ClientResponseException: 400 Bad Request\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\n  #0 src/Search/Indexer.php(112): Elasticsearch-&gt;bulk()\n  #1 src/Command/BackfillCommand.php(88): Indexer-&gt;flush()</pre>\n                        </details>\n                                    </div>\n            </li>\n            </ol>\n    <p class=\"log-view-truncated\">and 12 more warnings, not logged</p>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"log-view\">\n    <ol class=\"log-view-entries\">\n        {% for entry in entries %}\n            <li class=\"log-view-entry is-{{ entry.level }}\">\n                <time class=\"log-view-time\" datetime=\"2026-11-30T{{ entry.at }}\">{{ entry.at }}</time>\n                <span class=\"log-view-level\">{{ entry.level|upper }}</span>\n                <div class=\"log-view-body\">\n                    <span class=\"log-view-message\">{{ entry.message }}</span>\n                    {% if entry.ref is defined %}<span class=\"log-view-ref\"><a href=\"#\">{{ entry.ref }}</a></span>{% endif %}\n                    {% if entry.step is defined %}<span class=\"log-view-step\">{{ entry.step }}</span>{% endif %}\n                    {% if entry.exception is defined %}\n                        <details class=\"log-view-exception\">\n                            <summary><code>{{ entry.exception.class }}</code> in <code>{{ entry.exception.location }}</code></summary>\n                            <pre>{{ entry.exception.trace }}</pre>\n                        </details>\n                    {% endif %}\n                </div>\n            </li>\n        {% endfor %}\n    </ol>\n    <p class=\"log-view-truncated\">and {{ notLogged }} more warnings, not logged</p>\n</div>", "data": "{\n    \"entries\": [\n        {\n            \"at\": \"10:40:09\",\n            \"level\": \"info\",\n            \"message\": \"214 issues were changed since 10:35.\",\n            \"step\": \"Import the issues changed since the last run\"\n        },\n        {\n            \"at\": \"10:40:12\",\n            \"level\": \"warning\",\n            \"message\": \"Forge answered 500 Internal Server Error for /issues/105432.json.\",\n            \"ref\": \"#105432\",\n            \"step\": \"Import the issues changed since the last run\"\n        },\n        {\n            \"at\": \"10:40:31\",\n            \"level\": \"notice\",\n            \"message\": \"Forge allows 1,200 requests in 10 minutes: waited 40 s.\",\n            \"step\": \"Load the users from Forge\"\n        },\n        {\n            \"at\": \"10:40:49\",\n            \"level\": \"error\",\n            \"message\": \"The bulk request failed: 400 Bad Request.\",\n            \"step\": \"Lift the stored documents\",\n            \"exception\": {\n                \"class\": \"Elastic\\\\Elasticsearch\\\\Exception\\\\ClientResponseException\",\n                \"location\": \"vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\",\n                \"trace\": \"Elastic\\\\Elasticsearch\\\\Exception\\\\ClientResponseException: 400 Bad Request\\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\\n  #0 src/Search/Indexer.php(112): Elasticsearch->bulk()\\n  #1 src/Command/BackfillCommand.php(88): Indexer->flush()\"\n            }\n        }\n    ],\n    \"notLogged\": 12\n}"}},
    render: () => fragment(`
                <div class="log-view">
    <ol class="log-view-entries">
                    <li class="log-view-entry is-info">
                <time class="log-view-time" datetime="2026-11-30T10:40:09">10:40:09</time>
                <span class="log-view-level">INFO</span>
                <div class="log-view-body">
                    <span class="log-view-message">214 issues were changed since 10:35.</span>
                                        <span class="log-view-step">Import the issues changed since the last run</span>                                    </div>
            </li>
                    <li class="log-view-entry is-warning">
                <time class="log-view-time" datetime="2026-11-30T10:40:12">10:40:12</time>
                <span class="log-view-level">WARNING</span>
                <div class="log-view-body">
                    <span class="log-view-message">Forge answered 500 Internal Server Error for /issues/105432.json.</span>
                    <span class="log-view-ref"><a href="#">#105432</a></span>                    <span class="log-view-step">Import the issues changed since the last run</span>                                    </div>
            </li>
                    <li class="log-view-entry is-notice">
                <time class="log-view-time" datetime="2026-11-30T10:40:31">10:40:31</time>
                <span class="log-view-level">NOTICE</span>
                <div class="log-view-body">
                    <span class="log-view-message">Forge allows 1,200 requests in 10 minutes: waited 40 s.</span>
                                        <span class="log-view-step">Load the users from Forge</span>                                    </div>
            </li>
                    <li class="log-view-entry is-error">
                <time class="log-view-time" datetime="2026-11-30T10:40:49">10:40:49</time>
                <span class="log-view-level">ERROR</span>
                <div class="log-view-body">
                    <span class="log-view-message">The bulk request failed: 400 Bad Request.</span>
                                        <span class="log-view-step">Lift the stored documents</span>                                            <details class="log-view-exception">
                            <summary><code>Elastic\\Elasticsearch\\Exception\\ClientResponseException</code> in <code>vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65</code></summary>
                            <pre>Elastic\\Elasticsearch\\Exception\\ClientResponseException: 400 Bad Request
  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65
  #0 src/Search/Indexer.php(112): Elasticsearch-&gt;bulk()
  #1 src/Command/BackfillCommand.php(88): Indexer-&gt;flush()</pre>
                        </details>
                                    </div>
            </li>
            </ol>
    <p class="log-view-truncated">and 12 more warnings, not logged</p>
</div>


`),
};

export const More = {
    name: "More entries behind a click",
    parameters: {"docs": {"description": {"story": "The rest in a second `ol.log-view-entries.show-more-rows` and a `details.show-more.is-row` after it, see Show more."}, "source": {"code": "<div class=\"log-view\">\n    <ol class=\"log-view-entries\">\n                    <li class=\"log-view-entry is-info\">\n                <time class=\"log-view-time\">10:40:09</time>\n                <span class=\"log-view-level\">INFO</span>\n                <div class=\"log-view-body\"><span class=\"log-view-message\">214 issues were changed since 10:35.</span></div>\n            </li>\n                    <li class=\"log-view-entry is-warning\">\n                <time class=\"log-view-time\">10:40:12</time>\n                <span class=\"log-view-level\">WARNING</span>\n                <div class=\"log-view-body\"><span class=\"log-view-message\">Forge answered 500 Internal Server Error for /issues/105432.json.</span></div>\n            </li>\n            </ol>\n    <ol class=\"log-view-entries show-more-rows\">\n                    <li class=\"log-view-entry is-notice\">\n                <time class=\"log-view-time\">10:40:31</time>\n                <span class=\"log-view-level\">NOTICE</span>\n                <div class=\"log-view-body\"><span class=\"log-view-message\">Forge allows 1,200 requests in 10 minutes: waited 40 s.</span></div>\n            </li>\n                    <li class=\"log-view-entry is-error\">\n                <time class=\"log-view-time\">10:40:49</time>\n                <span class=\"log-view-level\">ERROR</span>\n                <div class=\"log-view-body\"><span class=\"log-view-message\">The bulk request failed: 400 Bad Request.</span></div>\n            </li>\n            </ol>\n    <details class=\"show-more is-row\">\n        <summary>\n            <span class=\"show-more-closed\">Show 2 more entries</span>\n            <span class=\"show-more-open\">Show less</span>\n            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down\"></use></svg></span></span>\n        </summary>\n    </details>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"log-view\">\n    <ol class=\"log-view-entries\">\n        {% for entry in entries|slice(0, 2) %}\n            <li class=\"log-view-entry is-{{ entry.level }}\">\n                <time class=\"log-view-time\">{{ entry.at }}</time>\n                <span class=\"log-view-level\">{{ entry.level|upper }}</span>\n                <div class=\"log-view-body\"><span class=\"log-view-message\">{{ entry.message }}</span></div>\n            </li>\n        {% endfor %}\n    </ol>\n    <ol class=\"log-view-entries show-more-rows\">\n        {% for entry in entries|slice(2) %}\n            <li class=\"log-view-entry is-{{ entry.level }}\">\n                <time class=\"log-view-time\">{{ entry.at }}</time>\n                <span class=\"log-view-level\">{{ entry.level|upper }}</span>\n                <div class=\"log-view-body\"><span class=\"log-view-message\">{{ entry.message }}</span></div>\n            </li>\n        {% endfor %}\n    </ol>\n    <details class=\"show-more is-row\">\n        <summary>\n            <span class=\"show-more-closed\">Show {{ entries|length - 2 }} more entries</span>\n            <span class=\"show-more-open\">Show less</span>\n            {{ icon('actions-chevron-down') }}\n        </summary>\n    </details>\n</div>", "data": "{\n    \"entries\": [\n        {\n            \"at\": \"10:40:09\",\n            \"level\": \"info\",\n            \"message\": \"214 issues were changed since 10:35.\",\n            \"step\": \"Import the issues changed since the last run\"\n        },\n        {\n            \"at\": \"10:40:12\",\n            \"level\": \"warning\",\n            \"message\": \"Forge answered 500 Internal Server Error for /issues/105432.json.\",\n            \"ref\": \"#105432\",\n            \"step\": \"Import the issues changed since the last run\"\n        },\n        {\n            \"at\": \"10:40:31\",\n            \"level\": \"notice\",\n            \"message\": \"Forge allows 1,200 requests in 10 minutes: waited 40 s.\",\n            \"step\": \"Load the users from Forge\"\n        },\n        {\n            \"at\": \"10:40:49\",\n            \"level\": \"error\",\n            \"message\": \"The bulk request failed: 400 Bad Request.\",\n            \"step\": \"Lift the stored documents\",\n            \"exception\": {\n                \"class\": \"Elastic\\\\Elasticsearch\\\\Exception\\\\ClientResponseException\",\n                \"location\": \"vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\",\n                \"trace\": \"Elastic\\\\Elasticsearch\\\\Exception\\\\ClientResponseException: 400 Bad Request\\n  at vendor/elasticsearch/elasticsearch/src/Response/Elasticsearch.php:65\\n  #0 src/Search/Indexer.php(112): Elasticsearch->bulk()\\n  #1 src/Command/BackfillCommand.php(88): Indexer->flush()\"\n            }\n        }\n    ],\n    \"notLogged\": 12\n}"}},
    render: () => fragment(`
                <div class="log-view">
    <ol class="log-view-entries">
                    <li class="log-view-entry is-info">
                <time class="log-view-time">10:40:09</time>
                <span class="log-view-level">INFO</span>
                <div class="log-view-body"><span class="log-view-message">214 issues were changed since 10:35.</span></div>
            </li>
                    <li class="log-view-entry is-warning">
                <time class="log-view-time">10:40:12</time>
                <span class="log-view-level">WARNING</span>
                <div class="log-view-body"><span class="log-view-message">Forge answered 500 Internal Server Error for /issues/105432.json.</span></div>
            </li>
            </ol>
    <ol class="log-view-entries show-more-rows">
                    <li class="log-view-entry is-notice">
                <time class="log-view-time">10:40:31</time>
                <span class="log-view-level">NOTICE</span>
                <div class="log-view-body"><span class="log-view-message">Forge allows 1,200 requests in 10 minutes: waited 40 s.</span></div>
            </li>
                    <li class="log-view-entry is-error">
                <time class="log-view-time">10:40:49</time>
                <span class="log-view-level">ERROR</span>
                <div class="log-view-body"><span class="log-view-message">The bulk request failed: 400 Bad Request.</span></div>
            </li>
            </ol>
    <details class="show-more is-row">
        <summary>
            <span class="show-more-closed">Show 2 more entries</span>
            <span class="show-more-open">Show less</span>
            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-down"></use></svg></span></span>
        </summary>
    </details>
</div>


`),
};
