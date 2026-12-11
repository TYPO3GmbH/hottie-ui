import { fragment } from '../helpers.js';

export default {
    title: "Cards/Board card",
    parameters: { docs: { description: { component: "A board as a card that leads to it: how far it has got, as a bar and as figures.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`boardcard`)." } } },
};

export const Issues = {
    name: "Board of issues",
    parameters: {"docs": {"description": {"story": "`.board-card-head` holds `.board-card-name` and `.board-card-percent`, `.board-card-note` follows. The `.segment-bar` and the `.board-card-legend` show the states in the same order and in the colors of `.board-state-<state>` (blocked, open, wip, review, done); `.board-card-state` puts the figure with its `.legend-swatch` above the name, `.is-empty` dims a state without any. `.board-cards` puts as many in a row as fit, three at most; the room counts, not the screen."}, "source": {"code": "<div class=\"board-cards\">\n                    <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\">Accessibility</span>\n                <span class=\"board-card-percent\">13%</span>\n            </span>\n            <span class=\"board-card-note\">9 of 67 issues done</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                                    <span class=\"segment board-state-blocked\" style=\"flex-grow: 3\"></span>\n                                    <span class=\"segment board-state-open\" style=\"flex-grow: 33\"></span>\n                                    <span class=\"segment board-state-review\" style=\"flex-grow: 22\"></span>\n                                    <span class=\"segment board-state-done\" style=\"flex-grow: 9\"></span>\n                            </span>\n            <span class=\"board-card-legend\">\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-blocked\"></span>3</strong>\n                        Blocked\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-open\"></span>33</strong>\n                        Open\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-review\"></span>22</strong>\n                        Review\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-done\"></span>9</strong>\n                        Done\n                    </span>\n                            </span>\n        </a>\n                    <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\">EXT:form</span>\n                <span class=\"board-card-percent\">56%</span>\n            </span>\n            <span class=\"board-card-note\">62 of 111 issues done</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                                    <span class=\"segment board-state-blocked\" style=\"flex-grow: 2\"></span>\n                                    <span class=\"segment board-state-open\" style=\"flex-grow: 19\"></span>\n                                    <span class=\"segment board-state-review\" style=\"flex-grow: 28\"></span>\n                                    <span class=\"segment board-state-done\" style=\"flex-grow: 62\"></span>\n                            </span>\n            <span class=\"board-card-legend\">\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-blocked\"></span>2</strong>\n                        Blocked\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-open\"></span>19</strong>\n                        Open\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-review\"></span>28</strong>\n                        Review\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-done\"></span>62</strong>\n                        Done\n                    </span>\n                            </span>\n        </a>\n                    <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\">EXT:form Sprint</span>\n                <span class=\"board-card-percent\">0%</span>\n            </span>\n            <span class=\"board-card-note\">0 of 14 issues done</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                                    <span class=\"segment board-state-open\" style=\"flex-grow: 8\"></span>\n                                    <span class=\"segment board-state-review\" style=\"flex-grow: 6\"></span>\n                            </span>\n            <span class=\"board-card-legend\">\n                                    <span class=\"board-card-state is-empty\">\n                        <strong><span class=\"legend-swatch board-state-blocked\"></span>0</strong>\n                        Blocked\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-open\"></span>8</strong>\n                        Open\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-review\"></span>6</strong>\n                        Review\n                    </span>\n                                    <span class=\"board-card-state is-empty\">\n                        <strong><span class=\"legend-swatch board-state-done\"></span>0</strong>\n                        Done\n                    </span>\n                            </span>\n        </a>\n    </div>", "language": "html"}}, "hottie": {"twig": "{% set states = {blocked: 'Blocked', open: 'Open', review: 'Review', closed: 'Done'} %}\n{% set colors = {blocked: 'blocked', open: 'open', review: 'review', closed: 'done'} %}\n<div class=\"board-cards\">\n    {% for board in issueBoards %}\n        {% set count = board.count %}\n        <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\">{{ board.name }}</span>\n                <span class=\"board-card-percent\">{{ (count.closed * 100 / count.total)|round }}%</span>\n            </span>\n            <span class=\"board-card-note\">{{ count.closed }} of {{ count.total }} issues done</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                {% for state in states|keys|filter(state => count[state] > 0) %}\n                    <span class=\"segment board-state-{{ colors[state] }}\" style=\"flex-grow: {{ count[state] }}\"></span>\n                {% endfor %}\n            </span>\n            <span class=\"board-card-legend\">\n                {% for state, label in states %}\n                    <span class=\"board-card-state{{ count[state] == 0 ? ' is-empty' }}\">\n                        <strong><span class=\"legend-swatch board-state-{{ colors[state] }}\"></span>{{ count[state] }}</strong>\n                        {{ label }}\n                    </span>\n                {% endfor %}\n            </span>\n        </a>\n    {% endfor %}\n</div>", "data": "{\n    \"issueBoards\": [\n        {\n            \"name\": \"Accessibility\",\n            \"count\": {\n                \"blocked\": 3,\n                \"open\": 33,\n                \"review\": 22,\n                \"closed\": 9,\n                \"total\": 67\n            }\n        },\n        {\n            \"name\": \"EXT:form\",\n            \"count\": {\n                \"blocked\": 2,\n                \"open\": 19,\n                \"review\": 28,\n                \"closed\": 62,\n                \"total\": 111\n            }\n        },\n        {\n            \"name\": \"EXT:form Sprint\",\n            \"count\": {\n                \"blocked\": 0,\n                \"open\": 8,\n                \"review\": 6,\n                \"closed\": 0,\n                \"total\": 14\n            }\n        }\n    ],\n    \"reviewBoards\": [\n        {\n            \"name\": \"Bugfixes\",\n            \"changes\": {\n                \"missesBoth\": 90,\n                \"missesCodeReview\": 4,\n                \"missesTesting\": 4,\n                \"hasPlusOne\": 41,\n                \"mergeConflict\": 49,\n                \"blocked\": 36\n            }\n        },\n        {\n            \"name\": \"Tasks\",\n            \"changes\": {\n                \"missesBoth\": 36,\n                \"missesCodeReview\": 1,\n                \"missesTesting\": 1,\n                \"hasPlusOne\": 12,\n                \"mergeConflict\": 37,\n                \"blocked\": 15\n            }\n        },\n        {\n            \"name\": \"Features\",\n            \"changes\": {\n                \"missesBoth\": 24,\n                \"missesCodeReview\": 3,\n                \"missesTesting\": 3,\n                \"hasPlusOne\": 5,\n                \"mergeConflict\": 39,\n                \"blocked\": 20\n            }\n        }\n    ],\n    \"stateBoards\": [\n        {\n            \"name\": \"Next Major\",\n            \"count\": {\n                \"blocked\": 0,\n                \"open\": 0,\n                \"review\": 0,\n                \"closed\": 0,\n                \"total\": 0\n            },\n            \"members\": 0\n        },\n        {\n            \"name\": \"Old query\",\n            \"count\": null,\n            \"members\": 0\n        },\n        {\n            \"name\": \"Security team\",\n            \"count\": {\n                \"blocked\": 1,\n                \"open\": 4,\n                \"review\": 2,\n                \"closed\": 5,\n                \"total\": 12\n            },\n            \"members\": 5\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="board-cards">
                    <a class="board-card" href="#">
            <span class="board-card-head">
                <span class="board-card-name">Accessibility</span>
                <span class="board-card-percent">13%</span>
            </span>
            <span class="board-card-note">9 of 67 issues done</span>
            <span class="segment-bar" aria-hidden="true">
                                    <span class="segment board-state-blocked" style="flex-grow: 3"></span>
                                    <span class="segment board-state-open" style="flex-grow: 33"></span>
                                    <span class="segment board-state-review" style="flex-grow: 22"></span>
                                    <span class="segment board-state-done" style="flex-grow: 9"></span>
                            </span>
            <span class="board-card-legend">
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-blocked"></span>3</strong>
                        Blocked
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-open"></span>33</strong>
                        Open
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-review"></span>22</strong>
                        Review
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-done"></span>9</strong>
                        Done
                    </span>
                            </span>
        </a>
                    <a class="board-card" href="#">
            <span class="board-card-head">
                <span class="board-card-name">EXT:form</span>
                <span class="board-card-percent">56%</span>
            </span>
            <span class="board-card-note">62 of 111 issues done</span>
            <span class="segment-bar" aria-hidden="true">
                                    <span class="segment board-state-blocked" style="flex-grow: 2"></span>
                                    <span class="segment board-state-open" style="flex-grow: 19"></span>
                                    <span class="segment board-state-review" style="flex-grow: 28"></span>
                                    <span class="segment board-state-done" style="flex-grow: 62"></span>
                            </span>
            <span class="board-card-legend">
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-blocked"></span>2</strong>
                        Blocked
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-open"></span>19</strong>
                        Open
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-review"></span>28</strong>
                        Review
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-done"></span>62</strong>
                        Done
                    </span>
                            </span>
        </a>
                    <a class="board-card" href="#">
            <span class="board-card-head">
                <span class="board-card-name">EXT:form Sprint</span>
                <span class="board-card-percent">0%</span>
            </span>
            <span class="board-card-note">0 of 14 issues done</span>
            <span class="segment-bar" aria-hidden="true">
                                    <span class="segment board-state-open" style="flex-grow: 8"></span>
                                    <span class="segment board-state-review" style="flex-grow: 6"></span>
                            </span>
            <span class="board-card-legend">
                                    <span class="board-card-state is-empty">
                        <strong><span class="legend-swatch board-state-blocked"></span>0</strong>
                        Blocked
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-open"></span>8</strong>
                        Open
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-review"></span>6</strong>
                        Review
                    </span>
                                    <span class="board-card-state is-empty">
                        <strong><span class="legend-swatch board-state-done"></span>0</strong>
                        Done
                    </span>
                            </span>
        </a>
    </div>


`),
};

export const Reviews = {
    name: "Board of reviews",
    parameters: {"docs": {"description": {"story": "Counts open changes by what they still need, six states in rows of four. The icon in the name says the figures are changes, not issues. The changes take the colors unchecked, open, wip, done, conflict and blocked."}, "source": {"code": "<div class=\"board-cards\">\n                    <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request\"></use></svg></span></span> Bugfixes</span>\n            </span>\n            <span class=\"board-card-note\">224 open changes</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                                    <span class=\"segment board-state-unchecked\" style=\"flex-grow: 90\"></span>\n                                    <span class=\"segment board-state-open\" style=\"flex-grow: 4\"></span>\n                                    <span class=\"segment board-state-wip\" style=\"flex-grow: 4\"></span>\n                                    <span class=\"segment board-state-done\" style=\"flex-grow: 41\"></span>\n                                    <span class=\"segment board-state-conflict\" style=\"flex-grow: 49\"></span>\n                                    <span class=\"segment board-state-blocked\" style=\"flex-grow: 36\"></span>\n                            </span>\n            <span class=\"board-card-legend\">\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-unchecked\"></span>90</strong>\n                        Unchecked\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-open\"></span>4</strong>\n                        Code review\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-wip\"></span>4</strong>\n                        Testing\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-done\"></span>41</strong>\n                        Has votes\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-conflict\"></span>49</strong>\n                        Conflict\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-blocked\"></span>36</strong>\n                        Blocked\n                    </span>\n                            </span>\n        </a>\n                    <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request\"></use></svg></span></span> Tasks</span>\n            </span>\n            <span class=\"board-card-note\">102 open changes</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                                    <span class=\"segment board-state-unchecked\" style=\"flex-grow: 36\"></span>\n                                    <span class=\"segment board-state-open\" style=\"flex-grow: 1\"></span>\n                                    <span class=\"segment board-state-wip\" style=\"flex-grow: 1\"></span>\n                                    <span class=\"segment board-state-done\" style=\"flex-grow: 12\"></span>\n                                    <span class=\"segment board-state-conflict\" style=\"flex-grow: 37\"></span>\n                                    <span class=\"segment board-state-blocked\" style=\"flex-grow: 15\"></span>\n                            </span>\n            <span class=\"board-card-legend\">\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-unchecked\"></span>36</strong>\n                        Unchecked\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-open\"></span>1</strong>\n                        Code review\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-wip\"></span>1</strong>\n                        Testing\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-done\"></span>12</strong>\n                        Has votes\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-conflict\"></span>37</strong>\n                        Conflict\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-blocked\"></span>15</strong>\n                        Blocked\n                    </span>\n                            </span>\n        </a>\n                    <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request\"></use></svg></span></span> Features</span>\n            </span>\n            <span class=\"board-card-note\">94 open changes</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                                    <span class=\"segment board-state-unchecked\" style=\"flex-grow: 24\"></span>\n                                    <span class=\"segment board-state-open\" style=\"flex-grow: 3\"></span>\n                                    <span class=\"segment board-state-wip\" style=\"flex-grow: 3\"></span>\n                                    <span class=\"segment board-state-done\" style=\"flex-grow: 5\"></span>\n                                    <span class=\"segment board-state-conflict\" style=\"flex-grow: 39\"></span>\n                                    <span class=\"segment board-state-blocked\" style=\"flex-grow: 20\"></span>\n                            </span>\n            <span class=\"board-card-legend\">\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-unchecked\"></span>24</strong>\n                        Unchecked\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-open\"></span>3</strong>\n                        Code review\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-wip\"></span>3</strong>\n                        Testing\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-done\"></span>5</strong>\n                        Has votes\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-conflict\"></span>39</strong>\n                        Conflict\n                    </span>\n                                    <span class=\"board-card-state\">\n                        <strong><span class=\"legend-swatch board-state-blocked\"></span>20</strong>\n                        Blocked\n                    </span>\n                            </span>\n        </a>\n    </div>", "language": "html"}}, "hottie": {"twig": "{% set groups = {\n    missesBoth: {label: 'Unchecked', state: 'unchecked'},\n    missesCodeReview: {label: 'Code review', state: 'open'},\n    missesTesting: {label: 'Testing', state: 'wip'},\n    hasPlusOne: {label: 'Has votes', state: 'done'},\n    mergeConflict: {label: 'Conflict', state: 'conflict'},\n    blocked: {label: 'Blocked', state: 'blocked'},\n} %}\n<div class=\"board-cards\">\n    {% for board in reviewBoards %}\n        {% set total = board.changes|reduce((sum, count) => sum + count, 0) %}\n        <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\">{{ icon('actions-code-pull-request') }} {{ board.name }}</span>\n            </span>\n            <span class=\"board-card-note\">{{ total }} open {{ total == 1 ? 'change' : 'changes' }}</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                {% for key, group in groups|filter((group, key) => (board.changes[key] ?? 0) > 0) %}\n                    <span class=\"segment board-state-{{ group.state }}\" style=\"flex-grow: {{ board.changes[key] }}\"></span>\n                {% endfor %}\n            </span>\n            <span class=\"board-card-legend\">\n                {% for key, group in groups %}\n                    <span class=\"board-card-state{{ (board.changes[key] ?? 0) == 0 ? ' is-empty' }}\">\n                        <strong><span class=\"legend-swatch board-state-{{ group.state }}\"></span>{{ board.changes[key] ?? 0 }}</strong>\n                        {{ group.label }}\n                    </span>\n                {% endfor %}\n            </span>\n        </a>\n    {% endfor %}\n</div>", "data": "{\n    \"issueBoards\": [\n        {\n            \"name\": \"Accessibility\",\n            \"count\": {\n                \"blocked\": 3,\n                \"open\": 33,\n                \"review\": 22,\n                \"closed\": 9,\n                \"total\": 67\n            }\n        },\n        {\n            \"name\": \"EXT:form\",\n            \"count\": {\n                \"blocked\": 2,\n                \"open\": 19,\n                \"review\": 28,\n                \"closed\": 62,\n                \"total\": 111\n            }\n        },\n        {\n            \"name\": \"EXT:form Sprint\",\n            \"count\": {\n                \"blocked\": 0,\n                \"open\": 8,\n                \"review\": 6,\n                \"closed\": 0,\n                \"total\": 14\n            }\n        }\n    ],\n    \"reviewBoards\": [\n        {\n            \"name\": \"Bugfixes\",\n            \"changes\": {\n                \"missesBoth\": 90,\n                \"missesCodeReview\": 4,\n                \"missesTesting\": 4,\n                \"hasPlusOne\": 41,\n                \"mergeConflict\": 49,\n                \"blocked\": 36\n            }\n        },\n        {\n            \"name\": \"Tasks\",\n            \"changes\": {\n                \"missesBoth\": 36,\n                \"missesCodeReview\": 1,\n                \"missesTesting\": 1,\n                \"hasPlusOne\": 12,\n                \"mergeConflict\": 37,\n                \"blocked\": 15\n            }\n        },\n        {\n            \"name\": \"Features\",\n            \"changes\": {\n                \"missesBoth\": 24,\n                \"missesCodeReview\": 3,\n                \"missesTesting\": 3,\n                \"hasPlusOne\": 5,\n                \"mergeConflict\": 39,\n                \"blocked\": 20\n            }\n        }\n    ],\n    \"stateBoards\": [\n        {\n            \"name\": \"Next Major\",\n            \"count\": {\n                \"blocked\": 0,\n                \"open\": 0,\n                \"review\": 0,\n                \"closed\": 0,\n                \"total\": 0\n            },\n            \"members\": 0\n        },\n        {\n            \"name\": \"Old query\",\n            \"count\": null,\n            \"members\": 0\n        },\n        {\n            \"name\": \"Security team\",\n            \"count\": {\n                \"blocked\": 1,\n                \"open\": 4,\n                \"review\": 2,\n                \"closed\": 5,\n                \"total\": 12\n            },\n            \"members\": 5\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="board-cards">
                    <a class="board-card" href="#">
            <span class="board-card-head">
                <span class="board-card-name"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request"></use></svg></span></span> Bugfixes</span>
            </span>
            <span class="board-card-note">224 open changes</span>
            <span class="segment-bar" aria-hidden="true">
                                    <span class="segment board-state-unchecked" style="flex-grow: 90"></span>
                                    <span class="segment board-state-open" style="flex-grow: 4"></span>
                                    <span class="segment board-state-wip" style="flex-grow: 4"></span>
                                    <span class="segment board-state-done" style="flex-grow: 41"></span>
                                    <span class="segment board-state-conflict" style="flex-grow: 49"></span>
                                    <span class="segment board-state-blocked" style="flex-grow: 36"></span>
                            </span>
            <span class="board-card-legend">
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-unchecked"></span>90</strong>
                        Unchecked
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-open"></span>4</strong>
                        Code review
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-wip"></span>4</strong>
                        Testing
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-done"></span>41</strong>
                        Has votes
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-conflict"></span>49</strong>
                        Conflict
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-blocked"></span>36</strong>
                        Blocked
                    </span>
                            </span>
        </a>
                    <a class="board-card" href="#">
            <span class="board-card-head">
                <span class="board-card-name"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request"></use></svg></span></span> Tasks</span>
            </span>
            <span class="board-card-note">102 open changes</span>
            <span class="segment-bar" aria-hidden="true">
                                    <span class="segment board-state-unchecked" style="flex-grow: 36"></span>
                                    <span class="segment board-state-open" style="flex-grow: 1"></span>
                                    <span class="segment board-state-wip" style="flex-grow: 1"></span>
                                    <span class="segment board-state-done" style="flex-grow: 12"></span>
                                    <span class="segment board-state-conflict" style="flex-grow: 37"></span>
                                    <span class="segment board-state-blocked" style="flex-grow: 15"></span>
                            </span>
            <span class="board-card-legend">
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-unchecked"></span>36</strong>
                        Unchecked
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-open"></span>1</strong>
                        Code review
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-wip"></span>1</strong>
                        Testing
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-done"></span>12</strong>
                        Has votes
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-conflict"></span>37</strong>
                        Conflict
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-blocked"></span>15</strong>
                        Blocked
                    </span>
                            </span>
        </a>
                    <a class="board-card" href="#">
            <span class="board-card-head">
                <span class="board-card-name"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request"></use></svg></span></span> Features</span>
            </span>
            <span class="board-card-note">94 open changes</span>
            <span class="segment-bar" aria-hidden="true">
                                    <span class="segment board-state-unchecked" style="flex-grow: 24"></span>
                                    <span class="segment board-state-open" style="flex-grow: 3"></span>
                                    <span class="segment board-state-wip" style="flex-grow: 3"></span>
                                    <span class="segment board-state-done" style="flex-grow: 5"></span>
                                    <span class="segment board-state-conflict" style="flex-grow: 39"></span>
                                    <span class="segment board-state-blocked" style="flex-grow: 20"></span>
                            </span>
            <span class="board-card-legend">
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-unchecked"></span>24</strong>
                        Unchecked
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-open"></span>3</strong>
                        Code review
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-wip"></span>3</strong>
                        Testing
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-done"></span>5</strong>
                        Has votes
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-conflict"></span>39</strong>
                        Conflict
                    </span>
                                    <span class="board-card-state">
                        <strong><span class="legend-swatch board-state-blocked"></span>20</strong>
                        Blocked
                    </span>
                            </span>
        </a>
    </div>


`),
};

export const Links = {
    name: "Figures that are links",
    parameters: {"docs": {"description": {"story": "A card with links of its own is a `div.board-card`. `a.board-card-link` on the name leads to the board over the whole card, an `a.board-card-state` in the legend to a part of it, for example the column of its state on the board. A state without any stays a `span`. Hover a figure, or move the focus with the keyboard: the name and each figure take it in turn."}, "source": {"code": "<div class=\"board-cards\">\n                    <div class=\"board-card\">\n            <span class=\"board-card-head\">\n                <a class=\"board-card-name board-card-link\" href=\"#\">Accessibility</a>\n                <span class=\"board-card-percent\">13%</span>\n            </span>\n            <span class=\"board-card-note\">9 of 67 issues done</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                                    <span class=\"segment board-state-blocked\" style=\"flex-grow: 3\"></span>\n                                    <span class=\"segment board-state-open\" style=\"flex-grow: 33\"></span>\n                                    <span class=\"segment board-state-review\" style=\"flex-grow: 22\"></span>\n                                    <span class=\"segment board-state-done\" style=\"flex-grow: 9\"></span>\n                            </span>\n            <span class=\"board-card-legend\">\n                                                                                <a class=\"board-card-state\" href=\"#\" title=\"Show only “Blocked”\"><strong><span class=\"legend-swatch board-state-blocked\"></span>3</strong> Blocked</a>\n                                                                                                    <a class=\"board-card-state\" href=\"#\" title=\"Show only “Open”\"><strong><span class=\"legend-swatch board-state-open\"></span>33</strong> Open</a>\n                                                                                                    <a class=\"board-card-state\" href=\"#\" title=\"Show only “Review”\"><strong><span class=\"legend-swatch board-state-review\"></span>22</strong> Review</a>\n                                                                                                    <a class=\"board-card-state\" href=\"#\" title=\"Show only “Done”\"><strong><span class=\"legend-swatch board-state-done\"></span>9</strong> Done</a>\n                                                </span>\n        </div>\n                    <div class=\"board-card\">\n            <span class=\"board-card-head\">\n                <a class=\"board-card-name board-card-link\" href=\"#\">EXT:form</a>\n                <span class=\"board-card-percent\">56%</span>\n            </span>\n            <span class=\"board-card-note\">62 of 111 issues done</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                                    <span class=\"segment board-state-blocked\" style=\"flex-grow: 2\"></span>\n                                    <span class=\"segment board-state-open\" style=\"flex-grow: 19\"></span>\n                                    <span class=\"segment board-state-review\" style=\"flex-grow: 28\"></span>\n                                    <span class=\"segment board-state-done\" style=\"flex-grow: 62\"></span>\n                            </span>\n            <span class=\"board-card-legend\">\n                                                                                <a class=\"board-card-state\" href=\"#\" title=\"Show only “Blocked”\"><strong><span class=\"legend-swatch board-state-blocked\"></span>2</strong> Blocked</a>\n                                                                                                    <a class=\"board-card-state\" href=\"#\" title=\"Show only “Open”\"><strong><span class=\"legend-swatch board-state-open\"></span>19</strong> Open</a>\n                                                                                                    <a class=\"board-card-state\" href=\"#\" title=\"Show only “Review”\"><strong><span class=\"legend-swatch board-state-review\"></span>28</strong> Review</a>\n                                                                                                    <a class=\"board-card-state\" href=\"#\" title=\"Show only “Done”\"><strong><span class=\"legend-swatch board-state-done\"></span>62</strong> Done</a>\n                                                </span>\n        </div>\n                    <div class=\"board-card\">\n            <span class=\"board-card-head\">\n                <a class=\"board-card-name board-card-link\" href=\"#\">EXT:form Sprint</a>\n                <span class=\"board-card-percent\">0%</span>\n            </span>\n            <span class=\"board-card-note\">0 of 14 issues done</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                                    <span class=\"segment board-state-open\" style=\"flex-grow: 8\"></span>\n                                    <span class=\"segment board-state-review\" style=\"flex-grow: 6\"></span>\n                            </span>\n            <span class=\"board-card-legend\">\n                                                                                <span class=\"board-card-state is-empty\"><strong><span class=\"legend-swatch board-state-blocked\"></span>0</strong> Blocked</span>\n                                                                                                    <a class=\"board-card-state\" href=\"#\" title=\"Show only “Open”\"><strong><span class=\"legend-swatch board-state-open\"></span>8</strong> Open</a>\n                                                                                                    <a class=\"board-card-state\" href=\"#\" title=\"Show only “Review”\"><strong><span class=\"legend-swatch board-state-review\"></span>6</strong> Review</a>\n                                                                                                    <span class=\"board-card-state is-empty\"><strong><span class=\"legend-swatch board-state-done\"></span>0</strong> Done</span>\n                                                </span>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "{% set states = {blocked: 'Blocked', open: 'Open', review: 'Review', closed: 'Done'} %}\n{% set colors = {blocked: 'blocked', open: 'open', review: 'review', closed: 'done'} %}\n<div class=\"board-cards\">\n    {% for board in issueBoards %}\n        {% set count = board.count %}\n        <div class=\"board-card\">\n            <span class=\"board-card-head\">\n                <a class=\"board-card-name board-card-link\" href=\"#\">{{ board.name }}</a>\n                <span class=\"board-card-percent\">{{ (count.closed * 100 / count.total)|round }}%</span>\n            </span>\n            <span class=\"board-card-note\">{{ count.closed }} of {{ count.total }} issues done</span>\n            <span class=\"segment-bar\" aria-hidden=\"true\">\n                {% for state in states|keys|filter(state => count[state] > 0) %}\n                    <span class=\"segment board-state-{{ colors[state] }}\" style=\"flex-grow: {{ count[state] }}\"></span>\n                {% endfor %}\n            </span>\n            <span class=\"board-card-legend\">\n                {% for state, label in states %}\n                    {% set figure %}<strong><span class=\"legend-swatch board-state-{{ colors[state] }}\"></span>{{ count[state] }}</strong> {{ label }}{% endset %}\n                    {% if count[state] > 0 %}\n                        <a class=\"board-card-state\" href=\"#\" title=\"Show only “{{ label }}”\">{{ figure }}</a>\n                    {% else %}\n                        <span class=\"board-card-state is-empty\">{{ figure }}</span>\n                    {% endif %}\n                {% endfor %}\n            </span>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"issueBoards\": [\n        {\n            \"name\": \"Accessibility\",\n            \"count\": {\n                \"blocked\": 3,\n                \"open\": 33,\n                \"review\": 22,\n                \"closed\": 9,\n                \"total\": 67\n            }\n        },\n        {\n            \"name\": \"EXT:form\",\n            \"count\": {\n                \"blocked\": 2,\n                \"open\": 19,\n                \"review\": 28,\n                \"closed\": 62,\n                \"total\": 111\n            }\n        },\n        {\n            \"name\": \"EXT:form Sprint\",\n            \"count\": {\n                \"blocked\": 0,\n                \"open\": 8,\n                \"review\": 6,\n                \"closed\": 0,\n                \"total\": 14\n            }\n        }\n    ],\n    \"reviewBoards\": [\n        {\n            \"name\": \"Bugfixes\",\n            \"changes\": {\n                \"missesBoth\": 90,\n                \"missesCodeReview\": 4,\n                \"missesTesting\": 4,\n                \"hasPlusOne\": 41,\n                \"mergeConflict\": 49,\n                \"blocked\": 36\n            }\n        },\n        {\n            \"name\": \"Tasks\",\n            \"changes\": {\n                \"missesBoth\": 36,\n                \"missesCodeReview\": 1,\n                \"missesTesting\": 1,\n                \"hasPlusOne\": 12,\n                \"mergeConflict\": 37,\n                \"blocked\": 15\n            }\n        },\n        {\n            \"name\": \"Features\",\n            \"changes\": {\n                \"missesBoth\": 24,\n                \"missesCodeReview\": 3,\n                \"missesTesting\": 3,\n                \"hasPlusOne\": 5,\n                \"mergeConflict\": 39,\n                \"blocked\": 20\n            }\n        }\n    ],\n    \"stateBoards\": [\n        {\n            \"name\": \"Next Major\",\n            \"count\": {\n                \"blocked\": 0,\n                \"open\": 0,\n                \"review\": 0,\n                \"closed\": 0,\n                \"total\": 0\n            },\n            \"members\": 0\n        },\n        {\n            \"name\": \"Old query\",\n            \"count\": null,\n            \"members\": 0\n        },\n        {\n            \"name\": \"Security team\",\n            \"count\": {\n                \"blocked\": 1,\n                \"open\": 4,\n                \"review\": 2,\n                \"closed\": 5,\n                \"total\": 12\n            },\n            \"members\": 5\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="board-cards">
                    <div class="board-card">
            <span class="board-card-head">
                <a class="board-card-name board-card-link" href="#">Accessibility</a>
                <span class="board-card-percent">13%</span>
            </span>
            <span class="board-card-note">9 of 67 issues done</span>
            <span class="segment-bar" aria-hidden="true">
                                    <span class="segment board-state-blocked" style="flex-grow: 3"></span>
                                    <span class="segment board-state-open" style="flex-grow: 33"></span>
                                    <span class="segment board-state-review" style="flex-grow: 22"></span>
                                    <span class="segment board-state-done" style="flex-grow: 9"></span>
                            </span>
            <span class="board-card-legend">
                                                                                <a class="board-card-state" href="#" title="Show only “Blocked”"><strong><span class="legend-swatch board-state-blocked"></span>3</strong> Blocked</a>
                                                                                                    <a class="board-card-state" href="#" title="Show only “Open”"><strong><span class="legend-swatch board-state-open"></span>33</strong> Open</a>
                                                                                                    <a class="board-card-state" href="#" title="Show only “Review”"><strong><span class="legend-swatch board-state-review"></span>22</strong> Review</a>
                                                                                                    <a class="board-card-state" href="#" title="Show only “Done”"><strong><span class="legend-swatch board-state-done"></span>9</strong> Done</a>
                                                </span>
        </div>
                    <div class="board-card">
            <span class="board-card-head">
                <a class="board-card-name board-card-link" href="#">EXT:form</a>
                <span class="board-card-percent">56%</span>
            </span>
            <span class="board-card-note">62 of 111 issues done</span>
            <span class="segment-bar" aria-hidden="true">
                                    <span class="segment board-state-blocked" style="flex-grow: 2"></span>
                                    <span class="segment board-state-open" style="flex-grow: 19"></span>
                                    <span class="segment board-state-review" style="flex-grow: 28"></span>
                                    <span class="segment board-state-done" style="flex-grow: 62"></span>
                            </span>
            <span class="board-card-legend">
                                                                                <a class="board-card-state" href="#" title="Show only “Blocked”"><strong><span class="legend-swatch board-state-blocked"></span>2</strong> Blocked</a>
                                                                                                    <a class="board-card-state" href="#" title="Show only “Open”"><strong><span class="legend-swatch board-state-open"></span>19</strong> Open</a>
                                                                                                    <a class="board-card-state" href="#" title="Show only “Review”"><strong><span class="legend-swatch board-state-review"></span>28</strong> Review</a>
                                                                                                    <a class="board-card-state" href="#" title="Show only “Done”"><strong><span class="legend-swatch board-state-done"></span>62</strong> Done</a>
                                                </span>
        </div>
                    <div class="board-card">
            <span class="board-card-head">
                <a class="board-card-name board-card-link" href="#">EXT:form Sprint</a>
                <span class="board-card-percent">0%</span>
            </span>
            <span class="board-card-note">0 of 14 issues done</span>
            <span class="segment-bar" aria-hidden="true">
                                    <span class="segment board-state-open" style="flex-grow: 8"></span>
                                    <span class="segment board-state-review" style="flex-grow: 6"></span>
                            </span>
            <span class="board-card-legend">
                                                                                <span class="board-card-state is-empty"><strong><span class="legend-swatch board-state-blocked"></span>0</strong> Blocked</span>
                                                                                                    <a class="board-card-state" href="#" title="Show only “Open”"><strong><span class="legend-swatch board-state-open"></span>8</strong> Open</a>
                                                                                                    <a class="board-card-state" href="#" title="Show only “Review”"><strong><span class="legend-swatch board-state-review"></span>6</strong> Review</a>
                                                                                                    <span class="board-card-state is-empty"><strong><span class="legend-swatch board-state-done"></span>0</strong> Done</span>
                                                </span>
        </div>
    </div>


`),
};

export const States = {
    name: "Without figures and restricted",
    parameters: {"docs": {"description": {"story": "Without matching issues or with a query that cannot be read, only the note is left. A `.notice.is-compact` at the end tells that the board is restricted."}, "source": {"code": "<div class=\"board-cards\">\n                    <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\">Next Major</span>\n                            </span>\n                            <span class=\"board-card-note\">No issues match this board.</span>\n                                </a>\n                    <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\">Old query</span>\n                            </span>\n                            <span class=\"board-card-note\">The query of this board cannot be read.</span>\n                                </a>\n                    <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\">Security team</span>\n                                    <span class=\"board-card-percent\">42%</span>\n                            </span>\n                            <span class=\"board-card-note\">5 of 12 issues done</span>\n                <span class=\"segment-bar\" aria-hidden=\"true\">\n                                            <span class=\"segment board-state-blocked\" style=\"flex-grow: 1\"></span>\n                                            <span class=\"segment board-state-open\" style=\"flex-grow: 4\"></span>\n                                            <span class=\"segment board-state-review\" style=\"flex-grow: 2\"></span>\n                                            <span class=\"segment board-state-done\" style=\"flex-grow: 5\"></span>\n                                    </span>\n                <span class=\"board-card-legend\">\n                                            <span class=\"board-card-state\">\n                            <strong><span class=\"legend-swatch board-state-blocked\"></span>1</strong>\n                            Blocked\n                        </span>\n                                            <span class=\"board-card-state\">\n                            <strong><span class=\"legend-swatch board-state-open\"></span>4</strong>\n                            Open\n                        </span>\n                                            <span class=\"board-card-state\">\n                            <strong><span class=\"legend-swatch board-state-review\"></span>2</strong>\n                            Review\n                        </span>\n                                            <span class=\"board-card-state\">\n                            <strong><span class=\"legend-swatch board-state-done\"></span>5</strong>\n                            Done\n                        </span>\n                                    </span>\n                                        <span class=\"notice notice-warning is-compact\">\n                    <span class=\"notice-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lock\"></use></svg></span></span></span>\n                    <span class=\"notice-body\">Restricted &middot; shared with 5 people</span>\n                </span>\n                    </a>\n    </div>", "language": "html"}}, "hottie": {"twig": "{% set states = {blocked: 'Blocked', open: 'Open', review: 'Review', closed: 'Done'} %}\n{% set colors = {blocked: 'blocked', open: 'open', review: 'review', closed: 'done'} %}\n<div class=\"board-cards\">\n    {% for board in stateBoards %}\n        {% set count = board.count %}\n        <a class=\"board-card\" href=\"#\">\n            <span class=\"board-card-head\">\n                <span class=\"board-card-name\">{{ board.name }}</span>\n                {% if count and count.total > 0 %}\n                    <span class=\"board-card-percent\">{{ (count.closed * 100 / count.total)|round }}%</span>\n                {% endif %}\n            </span>\n            {% if count is null %}\n                <span class=\"board-card-note\">The query of this board cannot be read.</span>\n            {% elseif count.total == 0 %}\n                <span class=\"board-card-note\">No issues match this board.</span>\n            {% else %}\n                <span class=\"board-card-note\">{{ count.closed }} of {{ count.total }} issues done</span>\n                <span class=\"segment-bar\" aria-hidden=\"true\">\n                    {% for state in states|keys|filter(state => count[state] > 0) %}\n                        <span class=\"segment board-state-{{ colors[state] }}\" style=\"flex-grow: {{ count[state] }}\"></span>\n                    {% endfor %}\n                </span>\n                <span class=\"board-card-legend\">\n                    {% for state, label in states %}\n                        <span class=\"board-card-state{{ count[state] == 0 ? ' is-empty' }}\">\n                            <strong><span class=\"legend-swatch board-state-{{ colors[state] }}\"></span>{{ count[state] }}</strong>\n                            {{ label }}\n                        </span>\n                    {% endfor %}\n                </span>\n            {% endif %}\n            {% if board.members %}\n                <span class=\"notice notice-warning is-compact\">\n                    <span class=\"notice-icon\" aria-hidden=\"true\">{{ icon('actions-lock') }}</span>\n                    <span class=\"notice-body\">Restricted &middot; shared with {{ board.members }} {{ board.members == 1 ? 'person' : 'people' }}</span>\n                </span>\n            {% endif %}\n        </a>\n    {% endfor %}\n</div>", "data": "{\n    \"issueBoards\": [\n        {\n            \"name\": \"Accessibility\",\n            \"count\": {\n                \"blocked\": 3,\n                \"open\": 33,\n                \"review\": 22,\n                \"closed\": 9,\n                \"total\": 67\n            }\n        },\n        {\n            \"name\": \"EXT:form\",\n            \"count\": {\n                \"blocked\": 2,\n                \"open\": 19,\n                \"review\": 28,\n                \"closed\": 62,\n                \"total\": 111\n            }\n        },\n        {\n            \"name\": \"EXT:form Sprint\",\n            \"count\": {\n                \"blocked\": 0,\n                \"open\": 8,\n                \"review\": 6,\n                \"closed\": 0,\n                \"total\": 14\n            }\n        }\n    ],\n    \"reviewBoards\": [\n        {\n            \"name\": \"Bugfixes\",\n            \"changes\": {\n                \"missesBoth\": 90,\n                \"missesCodeReview\": 4,\n                \"missesTesting\": 4,\n                \"hasPlusOne\": 41,\n                \"mergeConflict\": 49,\n                \"blocked\": 36\n            }\n        },\n        {\n            \"name\": \"Tasks\",\n            \"changes\": {\n                \"missesBoth\": 36,\n                \"missesCodeReview\": 1,\n                \"missesTesting\": 1,\n                \"hasPlusOne\": 12,\n                \"mergeConflict\": 37,\n                \"blocked\": 15\n            }\n        },\n        {\n            \"name\": \"Features\",\n            \"changes\": {\n                \"missesBoth\": 24,\n                \"missesCodeReview\": 3,\n                \"missesTesting\": 3,\n                \"hasPlusOne\": 5,\n                \"mergeConflict\": 39,\n                \"blocked\": 20\n            }\n        }\n    ],\n    \"stateBoards\": [\n        {\n            \"name\": \"Next Major\",\n            \"count\": {\n                \"blocked\": 0,\n                \"open\": 0,\n                \"review\": 0,\n                \"closed\": 0,\n                \"total\": 0\n            },\n            \"members\": 0\n        },\n        {\n            \"name\": \"Old query\",\n            \"count\": null,\n            \"members\": 0\n        },\n        {\n            \"name\": \"Security team\",\n            \"count\": {\n                \"blocked\": 1,\n                \"open\": 4,\n                \"review\": 2,\n                \"closed\": 5,\n                \"total\": 12\n            },\n            \"members\": 5\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="board-cards">
                    <a class="board-card" href="#">
            <span class="board-card-head">
                <span class="board-card-name">Next Major</span>
                            </span>
                            <span class="board-card-note">No issues match this board.</span>
                                </a>
                    <a class="board-card" href="#">
            <span class="board-card-head">
                <span class="board-card-name">Old query</span>
                            </span>
                            <span class="board-card-note">The query of this board cannot be read.</span>
                                </a>
                    <a class="board-card" href="#">
            <span class="board-card-head">
                <span class="board-card-name">Security team</span>
                                    <span class="board-card-percent">42%</span>
                            </span>
                            <span class="board-card-note">5 of 12 issues done</span>
                <span class="segment-bar" aria-hidden="true">
                                            <span class="segment board-state-blocked" style="flex-grow: 1"></span>
                                            <span class="segment board-state-open" style="flex-grow: 4"></span>
                                            <span class="segment board-state-review" style="flex-grow: 2"></span>
                                            <span class="segment board-state-done" style="flex-grow: 5"></span>
                                    </span>
                <span class="board-card-legend">
                                            <span class="board-card-state">
                            <strong><span class="legend-swatch board-state-blocked"></span>1</strong>
                            Blocked
                        </span>
                                            <span class="board-card-state">
                            <strong><span class="legend-swatch board-state-open"></span>4</strong>
                            Open
                        </span>
                                            <span class="board-card-state">
                            <strong><span class="legend-swatch board-state-review"></span>2</strong>
                            Review
                        </span>
                                            <span class="board-card-state">
                            <strong><span class="legend-swatch board-state-done"></span>5</strong>
                            Done
                        </span>
                                    </span>
                                        <span class="notice notice-warning is-compact">
                    <span class="notice-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lock"></use></svg></span></span></span>
                    <span class="notice-body">Restricted · shared with 5 people</span>
                </span>
                    </a>
    </div>


`),
};
