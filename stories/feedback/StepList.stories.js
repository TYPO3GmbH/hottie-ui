import { fragment } from '../helpers.js';

export default {
    title: "Feedback/Step list",
    parameters: { docs: { description: { component: "Progress in phases: a segmented bar and a vertical list of steps.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`steplist`)." } } },
};

export const Segments = {
    name: "Progress segments",
    parameters: {"docs": {"description": {"story": "`.progress-segments` with one `.progress-segment` per phase and a `.progress-segment-fill` whose width is the progress. States: `.is-done`, `.is-current`, `.is-stopped`, `.is-skipped`, `.is-upcoming`, `.is-indeterminate` (no total)."}, "source": {"code": "<div class=\"d-flex flex-column gap-3\">\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Import progress\">\n                    <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n                    <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n                    <span class=\"progress-segment is-current\"><span class=\"progress-segment-fill\" style=\"width: 40%\"></span></span>\n                    <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n                    <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n            </div>\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Without a total\">\n        <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n        <span class=\"progress-segment is-current is-indeterminate\"><span class=\"progress-segment-fill\"></span></span>\n        <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\"></span></span>\n    </div>\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Stopped\">\n                    <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n                    <span class=\"progress-segment is-stopped\"><span class=\"progress-segment-fill\" style=\"width: 55%\"></span></span>\n                    <span class=\"progress-segment is-skipped\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n                    <span class=\"progress-segment is-skipped\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n            </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-3\">\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Import progress\">\n        {% for phase in phases %}\n            <span class=\"progress-segment is-{{ phase.state }}\"><span class=\"progress-segment-fill\" style=\"width: {{ phase.fill }}%\"></span></span>\n        {% endfor %}\n    </div>\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Without a total\">\n        <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n        <span class=\"progress-segment is-current is-indeterminate\"><span class=\"progress-segment-fill\"></span></span>\n        <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\"></span></span>\n    </div>\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Stopped\">\n        {% for phase in stopped %}\n            <span class=\"progress-segment is-{{ phase.state }}\"><span class=\"progress-segment-fill\" style=\"width: {{ phase.fill }}%\"></span></span>\n        {% endfor %}\n    </div>\n</div>", "data": "{\n    \"phases\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.2 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"done\",\n            \"meta\": \"4.8 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"current\",\n            \"meta\": \"412 of 1,030\",\n            \"fill\": 40\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Send notifications\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        }\n    ],\n    \"stopped\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.4 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"stopped\",\n            \"meta\": \"HTTP 503\",\n            \"fill\": 55\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        }\n    ],\n    \"total\": {\n        \"endsAt\": \"10:43\",\n        \"usual\": \"3 min\",\n        \"perMinute\": \"743\",\n        \"left\": \"about 1 min left in this step, done around 10:42\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-3">
    <div class="progress-segments" role="progressbar" aria-label="Import progress">
                    <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
                    <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
                    <span class="progress-segment is-current"><span class="progress-segment-fill" style="width: 40%"></span></span>
                    <span class="progress-segment is-upcoming"><span class="progress-segment-fill" style="width: 0%"></span></span>
                    <span class="progress-segment is-upcoming"><span class="progress-segment-fill" style="width: 0%"></span></span>
            </div>
    <div class="progress-segments" role="progressbar" aria-label="Without a total">
        <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
        <span class="progress-segment is-current is-indeterminate"><span class="progress-segment-fill"></span></span>
        <span class="progress-segment is-upcoming"><span class="progress-segment-fill"></span></span>
    </div>
    <div class="progress-segments" role="progressbar" aria-label="Stopped">
                    <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
                    <span class="progress-segment is-stopped"><span class="progress-segment-fill" style="width: 55%"></span></span>
                    <span class="progress-segment is-skipped"><span class="progress-segment-fill" style="width: 0%"></span></span>
                    <span class="progress-segment is-skipped"><span class="progress-segment-fill" style="width: 0%"></span></span>
            </div>
</div>


`),
};

export const Progress = {
    name: "Progress in short",
    parameters: {"docs": {"description": {"story": "`.step-progress` sets a `.step-progress-label` above the segments: the step with an uppercase `.step-progress-caption` on the left, its count on the right."}, "source": {"code": "<div class=\"step-progress\">\n    <div class=\"step-progress-label\">\n        <span><span class=\"step-progress-caption\">Step 3 of 5</span> Match changes to issues</span>\n        <span class=\"text-end\">412 of 1,030 · 40 %</span>\n    </div>\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Steps of the run\" aria-valuetext=\"Step 3 of 5, Match changes to issues\">\n                    <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n                    <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n                    <span class=\"progress-segment is-current\"><span class=\"progress-segment-fill\" style=\"width: 40%\"></span></span>\n                    <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n                    <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n            </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% set current = phases|filter(phase => phase.state == 'current')|first %}\n<div class=\"step-progress\">\n    <div class=\"step-progress-label\">\n        <span><span class=\"step-progress-caption\">Step 3 of {{ phases|length }}</span> {{ current.name }}</span>\n        <span class=\"text-end\">{{ current.meta }} · {{ current.fill }} %</span>\n    </div>\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Steps of the run\" aria-valuetext=\"Step 3 of {{ phases|length }}, {{ current.name }}\">\n        {% for phase in phases %}\n            <span class=\"progress-segment is-{{ phase.state }}\"><span class=\"progress-segment-fill\" style=\"width: {{ phase.fill }}%\"></span></span>\n        {% endfor %}\n    </div>\n</div>", "data": "{\n    \"phases\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.2 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"done\",\n            \"meta\": \"4.8 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"current\",\n            \"meta\": \"412 of 1,030\",\n            \"fill\": 40\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Send notifications\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        }\n    ],\n    \"stopped\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.4 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"stopped\",\n            \"meta\": \"HTTP 503\",\n            \"fill\": 55\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        }\n    ],\n    \"total\": {\n        \"endsAt\": \"10:43\",\n        \"usual\": \"3 min\",\n        \"perMinute\": \"743\",\n        \"left\": \"about 1 min left in this step, done around 10:42\"\n    }\n}"}},
    render: () => fragment(`
                <div class="step-progress">
    <div class="step-progress-label">
        <span><span class="step-progress-caption">Step 3 of 5</span> Match changes to issues</span>
        <span class="text-end">412 of 1,030 · 40 %</span>
    </div>
    <div class="progress-segments" role="progressbar" aria-label="Steps of the run" aria-valuetext="Step 3 of 5, Match changes to issues">
                    <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
                    <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
                    <span class="progress-segment is-current"><span class="progress-segment-fill" style="width: 40%"></span></span>
                    <span class="progress-segment is-upcoming"><span class="progress-segment-fill" style="width: 0%"></span></span>
                    <span class="progress-segment is-upcoming"><span class="progress-segment-fill" style="width: 0%"></span></span>
            </div>
</div>


`),
};

export const Total = {
    name: "Whole run and speed",
    parameters: {"docs": {"description": {"story": "`.step-progress-total` is the line above the segments that says when the whole run ends; `.step-list-eta` the speed of the current step below its name."}, "source": {"code": "<p class=\"step-progress-total\">\n    <span class=\"step-progress-caption\">Whole run</span>\n    <span>expected to end around <strong>10:43</strong></span>\n    <span class=\"text-muted\">usually takes 3 min</span>\n</p>\n<div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Steps of the run\">\n            <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n            <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n            <span class=\"progress-segment is-current\"><span class=\"progress-segment-fill\" style=\"width: 40%\"></span></span>\n            <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n            <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n    </div>\n<ol class=\"step-list\">\n            <li class=\"step-list-item is-done\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Fetch issues from Forge</span>\n                    <span class=\"step-list-meta\">1.2 s</span>\n                </div>\n                            </div>\n        </li>\n            <li class=\"step-list-item is-done\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Load Gerrit changes</span>\n                    <span class=\"step-list-meta\">4.8 s</span>\n                </div>\n                            </div>\n        </li>\n            <li class=\"step-list-item is-current\" aria-current=\"step\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">3</span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Match changes to issues</span>\n                    <span class=\"step-list-meta\">412 of 1,030</span>\n                </div>\n                                    <div class=\"step-list-eta\">\n                        <span>743 per minute</span>\n                        <span>about 1 min left in this step, done around 10:42</span>\n                    </div>\n                            </div>\n        </li>\n            <li class=\"step-list-item is-upcoming\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">4</span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Update Indexed Search</span>\n                    <span class=\"step-list-meta\">waiting</span>\n                </div>\n                            </div>\n        </li>\n            <li class=\"step-list-item is-upcoming\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">5</span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Send notifications</span>\n                    <span class=\"step-list-meta\">waiting</span>\n                </div>\n                            </div>\n        </li>\n    </ol>", "language": "html"}}, "hottie": {"twig": "<p class=\"step-progress-total\">\n    <span class=\"step-progress-caption\">Whole run</span>\n    <span>expected to end around <strong>{{ total.endsAt }}</strong></span>\n    <span class=\"text-muted\">usually takes {{ total.usual }}</span>\n</p>\n<div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Steps of the run\">\n    {% for phase in phases %}\n        <span class=\"progress-segment is-{{ phase.state }}\"><span class=\"progress-segment-fill\" style=\"width: {{ phase.fill }}%\"></span></span>\n    {% endfor %}\n</div>\n<ol class=\"step-list\">\n    {% for phase in phases %}\n        <li class=\"step-list-item is-{{ phase.state }}\"{% if phase.state == 'current' %} aria-current=\"step\"{% endif %}>\n            <span class=\"step-list-marker\" aria-hidden=\"true\">\n                {%- if phase.state == 'done' %}{{ icon('actions-check') }}{% else %}{{ loop.index }}{% endif -%}\n            </span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">{{ phase.name }}</span>\n                    <span class=\"step-list-meta\">{{ phase.meta }}</span>\n                </div>\n                {% if phase.state == 'current' %}\n                    <div class=\"step-list-eta\">\n                        <span>{{ total.perMinute }} per minute</span>\n                        <span>{{ total.left }}</span>\n                    </div>\n                {% endif %}\n            </div>\n        </li>\n    {% endfor %}\n</ol>", "data": "{\n    \"phases\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.2 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"done\",\n            \"meta\": \"4.8 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"current\",\n            \"meta\": \"412 of 1,030\",\n            \"fill\": 40\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Send notifications\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        }\n    ],\n    \"stopped\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.4 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"stopped\",\n            \"meta\": \"HTTP 503\",\n            \"fill\": 55\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        }\n    ],\n    \"total\": {\n        \"endsAt\": \"10:43\",\n        \"usual\": \"3 min\",\n        \"perMinute\": \"743\",\n        \"left\": \"about 1 min left in this step, done around 10:42\"\n    }\n}"}},
    render: () => fragment(`
                <p class="step-progress-total">
    <span class="step-progress-caption">Whole run</span>
    <span>expected to end around <strong>10:43</strong></span>
    <span class="text-muted">usually takes 3 min</span>
</p>
<div class="progress-segments" role="progressbar" aria-label="Steps of the run">
            <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
            <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
            <span class="progress-segment is-current"><span class="progress-segment-fill" style="width: 40%"></span></span>
            <span class="progress-segment is-upcoming"><span class="progress-segment-fill" style="width: 0%"></span></span>
            <span class="progress-segment is-upcoming"><span class="progress-segment-fill" style="width: 0%"></span></span>
    </div>
<ol class="step-list">
            <li class="step-list-item is-done">
            <span class="step-list-marker" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Fetch issues from Forge</span>
                    <span class="step-list-meta">1.2 s</span>
                </div>
                            </div>
        </li>
            <li class="step-list-item is-done">
            <span class="step-list-marker" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Load Gerrit changes</span>
                    <span class="step-list-meta">4.8 s</span>
                </div>
                            </div>
        </li>
            <li class="step-list-item is-current" aria-current="step">
            <span class="step-list-marker" aria-hidden="true">3</span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Match changes to issues</span>
                    <span class="step-list-meta">412 of 1,030</span>
                </div>
                                    <div class="step-list-eta">
                        <span>743 per minute</span>
                        <span>about 1 min left in this step, done around 10:42</span>
                    </div>
                            </div>
        </li>
            <li class="step-list-item is-upcoming">
            <span class="step-list-marker" aria-hidden="true">4</span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Update Indexed Search</span>
                    <span class="step-list-meta">waiting</span>
                </div>
                            </div>
        </li>
            <li class="step-list-item is-upcoming">
            <span class="step-list-marker" aria-hidden="true">5</span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Send notifications</span>
                    <span class="step-list-meta">waiting</span>
                </div>
                            </div>
        </li>
    </ol>


`),
};

export const List = {
    name: "Step list",
    parameters: {"docs": {"description": {"story": "`.step-list` with `.step-list-item`, `.step-list-marker`, `.step-list-body`, `.step-list-head`, `.step-list-name` and `.step-list-meta`."}, "source": {"code": "<ol class=\"step-list\">\n            <li class=\"step-list-item is-done\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Fetch issues from Forge</span>\n                    <span class=\"step-list-meta\">1.2 s</span>\n                </div>\n            </div>\n        </li>\n            <li class=\"step-list-item is-done\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Load Gerrit changes</span>\n                    <span class=\"step-list-meta\">4.8 s</span>\n                </div>\n            </div>\n        </li>\n            <li class=\"step-list-item is-current\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">3</span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Match changes to issues</span>\n                    <span class=\"step-list-meta\">412 of 1,030</span>\n                </div>\n            </div>\n        </li>\n            <li class=\"step-list-item is-upcoming\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">4</span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Update Indexed Search</span>\n                    <span class=\"step-list-meta\">waiting</span>\n                </div>\n            </div>\n        </li>\n            <li class=\"step-list-item is-upcoming\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">5</span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Send notifications</span>\n                    <span class=\"step-list-meta\">waiting</span>\n                </div>\n            </div>\n        </li>\n    </ol>", "language": "html"}}, "hottie": {"twig": "<ol class=\"step-list\">\n    {% for phase in phases %}\n        <li class=\"step-list-item is-{{ phase.state }}\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">\n                {%- if phase.state == 'done' %}{{ icon('actions-check') }}{% else %}{{ loop.index }}{% endif -%}\n            </span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">{{ phase.name }}</span>\n                    <span class=\"step-list-meta\">{{ phase.meta }}</span>\n                </div>\n            </div>\n        </li>\n    {% endfor %}\n</ol>", "data": "{\n    \"phases\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.2 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"done\",\n            \"meta\": \"4.8 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"current\",\n            \"meta\": \"412 of 1,030\",\n            \"fill\": 40\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Send notifications\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        }\n    ],\n    \"stopped\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.4 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"stopped\",\n            \"meta\": \"HTTP 503\",\n            \"fill\": 55\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        }\n    ],\n    \"total\": {\n        \"endsAt\": \"10:43\",\n        \"usual\": \"3 min\",\n        \"perMinute\": \"743\",\n        \"left\": \"about 1 min left in this step, done around 10:42\"\n    }\n}"}},
    render: () => fragment(`
                <ol class="step-list">
            <li class="step-list-item is-done">
            <span class="step-list-marker" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Fetch issues from Forge</span>
                    <span class="step-list-meta">1.2 s</span>
                </div>
            </div>
        </li>
            <li class="step-list-item is-done">
            <span class="step-list-marker" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Load Gerrit changes</span>
                    <span class="step-list-meta">4.8 s</span>
                </div>
            </div>
        </li>
            <li class="step-list-item is-current">
            <span class="step-list-marker" aria-hidden="true">3</span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Match changes to issues</span>
                    <span class="step-list-meta">412 of 1,030</span>
                </div>
            </div>
        </li>
            <li class="step-list-item is-upcoming">
            <span class="step-list-marker" aria-hidden="true">4</span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Update Indexed Search</span>
                    <span class="step-list-meta">waiting</span>
                </div>
            </div>
        </li>
            <li class="step-list-item is-upcoming">
            <span class="step-list-marker" aria-hidden="true">5</span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Send notifications</span>
                    <span class="step-list-meta">waiting</span>
                </div>
            </div>
        </li>
    </ol>


`),
};

export const Stopped = {
    name: "Stopped and skipped",
    parameters: {"docs": {"description": {"story": "`.is-stopped` marks the step that failed, `.is-skipped` the ones that did not run."}, "source": {"code": "<ol class=\"step-list\">\n            <li class=\"step-list-item is-done\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Fetch issues from Forge</span>\n                    <span class=\"step-list-meta\">1.4 s</span>\n                </div>\n            </div>\n        </li>\n            <li class=\"step-list-item is-stopped\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">2</span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Load Gerrit changes</span>\n                    <span class=\"step-list-meta\">HTTP 503</span>\n                </div>\n            </div>\n        </li>\n            <li class=\"step-list-item is-skipped\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">3</span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Match changes to issues</span>\n                    <span class=\"step-list-meta\">skipped</span>\n                </div>\n            </div>\n        </li>\n            <li class=\"step-list-item is-skipped\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">4</span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">Update Indexed Search</span>\n                    <span class=\"step-list-meta\">skipped</span>\n                </div>\n            </div>\n        </li>\n    </ol>", "language": "html"}}, "hottie": {"twig": "<ol class=\"step-list\">\n    {% for phase in stopped %}\n        <li class=\"step-list-item is-{{ phase.state }}\">\n            <span class=\"step-list-marker\" aria-hidden=\"true\">\n                {%- if phase.state == 'done' %}{{ icon('actions-check') }}{% else %}{{ loop.index }}{% endif -%}\n            </span>\n            <div class=\"step-list-body\">\n                <div class=\"step-list-head\">\n                    <span class=\"step-list-name\">{{ phase.name }}</span>\n                    <span class=\"step-list-meta\">{{ phase.meta }}</span>\n                </div>\n            </div>\n        </li>\n    {% endfor %}\n</ol>", "data": "{\n    \"phases\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.2 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"done\",\n            \"meta\": \"4.8 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"current\",\n            \"meta\": \"412 of 1,030\",\n            \"fill\": 40\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Send notifications\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        }\n    ],\n    \"stopped\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.4 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"stopped\",\n            \"meta\": \"HTTP 503\",\n            \"fill\": 55\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        }\n    ],\n    \"total\": {\n        \"endsAt\": \"10:43\",\n        \"usual\": \"3 min\",\n        \"perMinute\": \"743\",\n        \"left\": \"about 1 min left in this step, done around 10:42\"\n    }\n}"}},
    render: () => fragment(`
                <ol class="step-list">
            <li class="step-list-item is-done">
            <span class="step-list-marker" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Fetch issues from Forge</span>
                    <span class="step-list-meta">1.4 s</span>
                </div>
            </div>
        </li>
            <li class="step-list-item is-stopped">
            <span class="step-list-marker" aria-hidden="true">2</span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Load Gerrit changes</span>
                    <span class="step-list-meta">HTTP 503</span>
                </div>
            </div>
        </li>
            <li class="step-list-item is-skipped">
            <span class="step-list-marker" aria-hidden="true">3</span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Match changes to issues</span>
                    <span class="step-list-meta">skipped</span>
                </div>
            </div>
        </li>
            <li class="step-list-item is-skipped">
            <span class="step-list-marker" aria-hidden="true">4</span>
            <div class="step-list-body">
                <div class="step-list-head">
                    <span class="step-list-name">Update Indexed Search</span>
                    <span class="step-list-meta">skipped</span>
                </div>
            </div>
        </li>
    </ol>


`),
};

export const Waiting = {
    name: "Waiting step",
    parameters: {"docs": {"description": {"story": "`.step-list-waiting` tells why a step waits."}, "source": {"code": "<ol class=\"step-list\">\n    <li class=\"step-list-item is-done\">\n        <span class=\"step-list-marker\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n        <div class=\"step-list-body\">\n            <div class=\"step-list-head\">\n                <span class=\"step-list-name\">Fetch issues from Forge</span>\n                <span class=\"step-list-meta\">1.2 s</span>\n            </div>\n        </div>\n    </li>\n    <li class=\"step-list-item is-current\">\n        <span class=\"step-list-marker\" aria-hidden=\"true\">2</span>\n        <div class=\"step-list-body\">\n            <div class=\"step-list-head\">\n                <span class=\"step-list-name\">Load Gerrit changes</span>\n                <span class=\"step-list-meta\">120 of 480</span>\n            </div>\n            <span class=\"step-list-waiting\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-hourglass\"></use></svg></span></span> Waits 40 s for the rate limit</span>\n        </div>\n    </li>\n    <li class=\"step-list-item is-upcoming\">\n        <span class=\"step-list-marker\" aria-hidden=\"true\">3</span>\n        <div class=\"step-list-body\">\n            <div class=\"step-list-head\">\n                <span class=\"step-list-name\">Update Indexed Search</span>\n                <span class=\"step-list-meta\">waiting</span>\n            </div>\n        </div>\n    </li>\n</ol>", "language": "html"}}, "hottie": {"twig": "<ol class=\"step-list\">\n    <li class=\"step-list-item is-done\">\n        <span class=\"step-list-marker\" aria-hidden=\"true\">{{ icon('actions-check') }}</span>\n        <div class=\"step-list-body\">\n            <div class=\"step-list-head\">\n                <span class=\"step-list-name\">Fetch issues from Forge</span>\n                <span class=\"step-list-meta\">1.2 s</span>\n            </div>\n        </div>\n    </li>\n    <li class=\"step-list-item is-current\">\n        <span class=\"step-list-marker\" aria-hidden=\"true\">2</span>\n        <div class=\"step-list-body\">\n            <div class=\"step-list-head\">\n                <span class=\"step-list-name\">Load Gerrit changes</span>\n                <span class=\"step-list-meta\">120 of 480</span>\n            </div>\n            <span class=\"step-list-waiting\">{{ icon('actions-hourglass') }} Waits 40 s for the rate limit</span>\n        </div>\n    </li>\n    <li class=\"step-list-item is-upcoming\">\n        <span class=\"step-list-marker\" aria-hidden=\"true\">3</span>\n        <div class=\"step-list-body\">\n            <div class=\"step-list-head\">\n                <span class=\"step-list-name\">Update Indexed Search</span>\n                <span class=\"step-list-meta\">waiting</span>\n            </div>\n        </div>\n    </li>\n</ol>", "data": "{\n    \"phases\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.2 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"done\",\n            \"meta\": \"4.8 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"current\",\n            \"meta\": \"412 of 1,030\",\n            \"fill\": 40\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Send notifications\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        }\n    ],\n    \"stopped\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.4 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"stopped\",\n            \"meta\": \"HTTP 503\",\n            \"fill\": 55\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        }\n    ],\n    \"total\": {\n        \"endsAt\": \"10:43\",\n        \"usual\": \"3 min\",\n        \"perMinute\": \"743\",\n        \"left\": \"about 1 min left in this step, done around 10:42\"\n    }\n}"}},
    render: () => fragment(`
                <ol class="step-list">
    <li class="step-list-item is-done">
        <span class="step-list-marker" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
        <div class="step-list-body">
            <div class="step-list-head">
                <span class="step-list-name">Fetch issues from Forge</span>
                <span class="step-list-meta">1.2 s</span>
            </div>
        </div>
    </li>
    <li class="step-list-item is-current">
        <span class="step-list-marker" aria-hidden="true">2</span>
        <div class="step-list-body">
            <div class="step-list-head">
                <span class="step-list-name">Load Gerrit changes</span>
                <span class="step-list-meta">120 of 480</span>
            </div>
            <span class="step-list-waiting"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-hourglass"></use></svg></span></span> Waits 40 s for the rate limit</span>
        </div>
    </li>
    <li class="step-list-item is-upcoming">
        <span class="step-list-marker" aria-hidden="true">3</span>
        <div class="step-list-body">
            <div class="step-list-head">
                <span class="step-list-name">Update Indexed Search</span>
                <span class="step-list-meta">waiting</span>
            </div>
        </div>
    </li>
</ol>


`),
};

export const Context = {
    name: "In context",
    parameters: {"docs": {"description": {"story": "A running job with its bar and steps."}, "source": {"code": "<div class=\"info-card\">\n    <div class=\"d-flex justify-content-between mb-2\">\n        <strong>Sync Gerrit changes</strong>\n        <span class=\"status status-info\">Running</span>\n    </div>\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Progress of the run\">\n                    <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n                    <span class=\"progress-segment is-done\"><span class=\"progress-segment-fill\" style=\"width: 100%\"></span></span>\n                    <span class=\"progress-segment is-current\"><span class=\"progress-segment-fill\" style=\"width: 40%\"></span></span>\n                    <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n                    <span class=\"progress-segment is-upcoming\"><span class=\"progress-segment-fill\" style=\"width: 0%\"></span></span>\n            </div>\n    <ol class=\"step-list\">\n                    <li class=\"step-list-item is-done\">\n                <span class=\"step-list-marker\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n                <div class=\"step-list-body\">\n                    <div class=\"step-list-head\">\n                        <span class=\"step-list-name\">Fetch issues from Forge</span>\n                        <span class=\"step-list-meta\">1.2 s</span>\n                    </div>\n                </div>\n            </li>\n                    <li class=\"step-list-item is-done\">\n                <span class=\"step-list-marker\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n                <div class=\"step-list-body\">\n                    <div class=\"step-list-head\">\n                        <span class=\"step-list-name\">Load Gerrit changes</span>\n                        <span class=\"step-list-meta\">4.8 s</span>\n                    </div>\n                </div>\n            </li>\n                    <li class=\"step-list-item is-current\">\n                <span class=\"step-list-marker\" aria-hidden=\"true\">3</span>\n                <div class=\"step-list-body\">\n                    <div class=\"step-list-head\">\n                        <span class=\"step-list-name\">Match changes to issues</span>\n                        <span class=\"step-list-meta\">412 of 1,030</span>\n                    </div>\n                </div>\n            </li>\n                    <li class=\"step-list-item is-upcoming\">\n                <span class=\"step-list-marker\" aria-hidden=\"true\">4</span>\n                <div class=\"step-list-body\">\n                    <div class=\"step-list-head\">\n                        <span class=\"step-list-name\">Update Indexed Search</span>\n                        <span class=\"step-list-meta\">waiting</span>\n                    </div>\n                </div>\n            </li>\n                    <li class=\"step-list-item is-upcoming\">\n                <span class=\"step-list-marker\" aria-hidden=\"true\">5</span>\n                <div class=\"step-list-body\">\n                    <div class=\"step-list-head\">\n                        <span class=\"step-list-name\">Send notifications</span>\n                        <span class=\"step-list-meta\">waiting</span>\n                    </div>\n                </div>\n            </li>\n            </ol>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"info-card\">\n    <div class=\"d-flex justify-content-between mb-2\">\n        <strong>Sync Gerrit changes</strong>\n        <span class=\"status status-info\">Running</span>\n    </div>\n    <div class=\"progress-segments\" role=\"progressbar\" aria-label=\"Progress of the run\">\n        {% for phase in phases %}\n            <span class=\"progress-segment is-{{ phase.state }}\"><span class=\"progress-segment-fill\" style=\"width: {{ phase.fill }}%\"></span></span>\n        {% endfor %}\n    </div>\n    <ol class=\"step-list\">\n        {% for phase in phases %}\n            <li class=\"step-list-item is-{{ phase.state }}\">\n                <span class=\"step-list-marker\" aria-hidden=\"true\">\n                    {%- if phase.state == 'done' %}{{ icon('actions-check') }}{% else %}{{ loop.index }}{% endif -%}\n                </span>\n                <div class=\"step-list-body\">\n                    <div class=\"step-list-head\">\n                        <span class=\"step-list-name\">{{ phase.name }}</span>\n                        <span class=\"step-list-meta\">{{ phase.meta }}</span>\n                    </div>\n                </div>\n            </li>\n        {% endfor %}\n    </ol>\n</div>", "data": "{\n    \"phases\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.2 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"done\",\n            \"meta\": \"4.8 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"current\",\n            \"meta\": \"412 of 1,030\",\n            \"fill\": 40\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Send notifications\",\n            \"state\": \"upcoming\",\n            \"meta\": \"waiting\",\n            \"fill\": 0\n        }\n    ],\n    \"stopped\": [\n        {\n            \"name\": \"Fetch issues from Forge\",\n            \"state\": \"done\",\n            \"meta\": \"1.4 s\",\n            \"fill\": 100\n        },\n        {\n            \"name\": \"Load Gerrit changes\",\n            \"state\": \"stopped\",\n            \"meta\": \"HTTP 503\",\n            \"fill\": 55\n        },\n        {\n            \"name\": \"Match changes to issues\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        },\n        {\n            \"name\": \"Update Indexed Search\",\n            \"state\": \"skipped\",\n            \"meta\": \"skipped\",\n            \"fill\": 0\n        }\n    ],\n    \"total\": {\n        \"endsAt\": \"10:43\",\n        \"usual\": \"3 min\",\n        \"perMinute\": \"743\",\n        \"left\": \"about 1 min left in this step, done around 10:42\"\n    }\n}"}},
    render: () => fragment(`
                <div class="info-card">
    <div class="d-flex justify-content-between mb-2">
        <strong>Sync Gerrit changes</strong>
        <span class="status status-info">Running</span>
    </div>
    <div class="progress-segments" role="progressbar" aria-label="Progress of the run">
                    <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
                    <span class="progress-segment is-done"><span class="progress-segment-fill" style="width: 100%"></span></span>
                    <span class="progress-segment is-current"><span class="progress-segment-fill" style="width: 40%"></span></span>
                    <span class="progress-segment is-upcoming"><span class="progress-segment-fill" style="width: 0%"></span></span>
                    <span class="progress-segment is-upcoming"><span class="progress-segment-fill" style="width: 0%"></span></span>
            </div>
    <ol class="step-list">
                    <li class="step-list-item is-done">
                <span class="step-list-marker" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
                <div class="step-list-body">
                    <div class="step-list-head">
                        <span class="step-list-name">Fetch issues from Forge</span>
                        <span class="step-list-meta">1.2 s</span>
                    </div>
                </div>
            </li>
                    <li class="step-list-item is-done">
                <span class="step-list-marker" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
                <div class="step-list-body">
                    <div class="step-list-head">
                        <span class="step-list-name">Load Gerrit changes</span>
                        <span class="step-list-meta">4.8 s</span>
                    </div>
                </div>
            </li>
                    <li class="step-list-item is-current">
                <span class="step-list-marker" aria-hidden="true">3</span>
                <div class="step-list-body">
                    <div class="step-list-head">
                        <span class="step-list-name">Match changes to issues</span>
                        <span class="step-list-meta">412 of 1,030</span>
                    </div>
                </div>
            </li>
                    <li class="step-list-item is-upcoming">
                <span class="step-list-marker" aria-hidden="true">4</span>
                <div class="step-list-body">
                    <div class="step-list-head">
                        <span class="step-list-name">Update Indexed Search</span>
                        <span class="step-list-meta">waiting</span>
                    </div>
                </div>
            </li>
                    <li class="step-list-item is-upcoming">
                <span class="step-list-marker" aria-hidden="true">5</span>
                <div class="step-list-body">
                    <div class="step-list-head">
                        <span class="step-list-name">Send notifications</span>
                        <span class="step-list-meta">waiting</span>
                    </div>
                </div>
            </li>
            </ol>
</div>


`),
};
