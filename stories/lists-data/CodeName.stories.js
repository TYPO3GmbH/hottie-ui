import { fragment } from '../helpers.js';

export default {
    title: "Lists & data/Code name",
    parameters: { docs: { description: { component: "A name and the code it stands for below it, for example what a job does and its command.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`codename`)." } } },
};

export const Plain = {
    name: "Name and code",
    parameters: {"docs": {"description": {"story": "`.code-name` around `.code-name-label` and `code.code-name-code`, small and muted below it. `.code-name` can also be the class of a table cell."}, "source": {"code": "<div class=\"d-flex flex-column gap-3\">\n            <span class=\"code-name\"><span class=\"code-name-label\">Update Gerrit changes</span><code class=\"code-name-code\">app:import:review</code></span>\n            <span class=\"code-name\"><span class=\"code-name-label\">Lift stored documents and write the activity stream</span><code class=\"code-name-code\">app:import:backfill</code></span>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-3\">\n    {% for job in jobs %}\n        <span class=\"code-name\"><span class=\"code-name-label\">{{ job.label }}</span><code class=\"code-name-code\">{{ job.command }}</code></span>\n    {% endfor %}\n</div>", "data": "{\n    \"jobs\": [\n        {\n            \"label\": \"Update Gerrit changes\",\n            \"command\": \"app:import:review\"\n        },\n        {\n            \"label\": \"Lift stored documents and write the activity stream\",\n            \"command\": \"app:import:backfill\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-3">
            <span class="code-name"><span class="code-name-label">Update Gerrit changes</span><code class="code-name-code">app:import:review</code></span>
            <span class="code-name"><span class="code-name-label">Lift stored documents and write the activity stream</span><code class="code-name-code">app:import:backfill</code></span>
    </div>


`),
};

export const Link = {
    name: "As a link",
    parameters: {"docs": {"description": {"story": "`a.code-name`: on hover the name is underlined."}, "source": {"code": "<div class=\"d-flex flex-column gap-3\">\n            <a class=\"code-name\" href=\"#\"><span class=\"code-name-label\">Update Gerrit changes</span><code class=\"code-name-code\">app:import:review</code></a>\n            <a class=\"code-name\" href=\"#\"><span class=\"code-name-label\">Lift stored documents and write the activity stream</span><code class=\"code-name-code\">app:import:backfill</code></a>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-3\">\n    {% for job in jobs %}\n        <a class=\"code-name\" href=\"#\"><span class=\"code-name-label\">{{ job.label }}</span><code class=\"code-name-code\">{{ job.command }}</code></a>\n    {% endfor %}\n</div>", "data": "{\n    \"jobs\": [\n        {\n            \"label\": \"Update Gerrit changes\",\n            \"command\": \"app:import:review\"\n        },\n        {\n            \"label\": \"Lift stored documents and write the activity stream\",\n            \"command\": \"app:import:backfill\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-3">
            <a class="code-name" href="#"><span class="code-name-label">Update Gerrit changes</span><code class="code-name-code">app:import:review</code></a>
            <a class="code-name" href="#"><span class="code-name-label">Lift stored documents and write the activity stream</span><code class="code-name-code">app:import:backfill</code></a>
    </div>


`),
};
