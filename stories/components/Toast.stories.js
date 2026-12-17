import { fragment } from '../helpers.js';

export default {
    title: "Components/Toast",
    parameters: { docs: { description: { component: "Short messages that stack in a corner of the window and go away." } } },
};

export const Stack = {
    name: "Toast stack",
    parameters: {"docs": {"description": {"story": "`.toast-stack` holds `.toast-note` (`-info`, `-success`, `-danger`) with a `.toast-note-close` button. In an app the stack is fixed in the bottom right corner; `.is-inline` keeps it in the flow, as here."}, "source": {"code": "<div class=\"toast-stack is-inline\" role=\"status\">\n            <div class=\"toast-note toast-note-info\">\n            <span>Search index is rebuilding in the background.</span>\n            <button type=\"button\" class=\"toast-note-close\" aria-label=\"Close\"></button>\n        </div>\n            <div class=\"toast-note toast-note-success\">\n            <span>Issue #105432 was saved.</span>\n            <button type=\"button\" class=\"toast-note-close\" aria-label=\"Close\"></button>\n        </div>\n            <div class=\"toast-note toast-note-danger\">\n            <span>The patch for #104981 could not be pushed to Gerrit.</span>\n            <button type=\"button\" class=\"toast-note-close\" aria-label=\"Close\"></button>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"toast-stack is-inline\" role=\"status\">\n    {% for note in notes %}\n        <div class=\"toast-note toast-note-{{ note.tone }}\">\n            <span>{{ note.text }}</span>\n            <button type=\"button\" class=\"toast-note-close\" aria-label=\"Close\"></button>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"notes\": [\n        {\n            \"tone\": \"info\",\n            \"text\": \"Search index is rebuilding in the background.\"\n        },\n        {\n            \"tone\": \"success\",\n            \"text\": \"Issue #105432 was saved.\"\n        },\n        {\n            \"tone\": \"danger\",\n            \"text\": \"The patch for #104981 could not be pushed to Gerrit.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="toast-stack is-inline" role="status">
            <div class="toast-note toast-note-info">
            <span>Search index is rebuilding in the background.</span>
            <button type="button" class="toast-note-close" aria-label="Close"></button>
        </div>
            <div class="toast-note toast-note-success">
            <span>Issue #105432 was saved.</span>
            <button type="button" class="toast-note-close" aria-label="Close"></button>
        </div>
            <div class="toast-note toast-note-danger">
            <span>The patch for #104981 could not be pushed to Gerrit.</span>
            <button type="button" class="toast-note-close" aria-label="Close"></button>
        </div>
    </div>


`),
};

export const Leaving = {
    name: "Leaving",
    parameters: {"docs": {"description": {"story": "`.is-leaving` fades a note out before it is removed."}, "source": {"code": "<div class=\"toast-stack is-inline\">\n    <div class=\"toast-note toast-note-success is-leaving\">\n        <span>Issue #105432 was saved.</span>\n        <button type=\"button\" class=\"toast-note-close\" aria-label=\"Close\"></button>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"toast-stack is-inline\">\n    <div class=\"toast-note toast-note-success is-leaving\">\n        <span>Issue #105432 was saved.</span>\n        <button type=\"button\" class=\"toast-note-close\" aria-label=\"Close\"></button>\n    </div>\n</div>", "data": "{\n    \"notes\": [\n        {\n            \"tone\": \"info\",\n            \"text\": \"Search index is rebuilding in the background.\"\n        },\n        {\n            \"tone\": \"success\",\n            \"text\": \"Issue #105432 was saved.\"\n        },\n        {\n            \"tone\": \"danger\",\n            \"text\": \"The patch for #104981 could not be pushed to Gerrit.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="toast-stack is-inline">
    <div class="toast-note toast-note-success is-leaving">
        <span>Issue #105432 was saved.</span>
        <button type="button" class="toast-note-close" aria-label="Close"></button>
    </div>
</div>


`),
};

export const Context = {
    name: "In context",
    parameters: {"docs": {"description": {"story": "A note confirms an action."}, "source": {"code": "<div class=\"info-card\">\n    <div class=\"info-card-title\">Issue #105432: Backend module does not load</div>\n    <p class=\"info-card-text\">Change the category, then save. A note confirms the result in the corner of the window.</p>\n    <button type=\"button\" class=\"btn btn-primary btn-sm\">Save issue</button>\n</div>\n<div class=\"toast-stack is-inline mt-3\" role=\"status\">\n    <div class=\"toast-note toast-note-success\">\n        <span>Issue #105432 was saved.</span>\n        <button type=\"button\" class=\"toast-note-close\" aria-label=\"Close\"></button>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"info-card\">\n    <div class=\"info-card-title\">Issue #105432: Backend module does not load</div>\n    <p class=\"info-card-text\">Change the category, then save. A note confirms the result in the corner of the window.</p>\n    <button type=\"button\" class=\"btn btn-primary btn-sm\">Save issue</button>\n</div>\n<div class=\"toast-stack is-inline mt-3\" role=\"status\">\n    <div class=\"toast-note toast-note-success\">\n        <span>Issue #105432 was saved.</span>\n        <button type=\"button\" class=\"toast-note-close\" aria-label=\"Close\"></button>\n    </div>\n</div>", "data": "{\n    \"notes\": [\n        {\n            \"tone\": \"info\",\n            \"text\": \"Search index is rebuilding in the background.\"\n        },\n        {\n            \"tone\": \"success\",\n            \"text\": \"Issue #105432 was saved.\"\n        },\n        {\n            \"tone\": \"danger\",\n            \"text\": \"The patch for #104981 could not be pushed to Gerrit.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="info-card">
    <div class="info-card-title">Issue #105432: Backend module does not load</div>
    <p class="info-card-text">Change the category, then save. A note confirms the result in the corner of the window.</p>
    <button type="button" class="btn btn-primary btn-sm">Save issue</button>
</div>
<div class="toast-stack is-inline mt-3" role="status">
    <div class="toast-note toast-note-success">
        <span>Issue #105432 was saved.</span>
        <button type="button" class="toast-note-close" aria-label="Close"></button>
    </div>
</div>


`),
};

export const Copy = {
    name: "Copy a value",
    parameters: {
        docs: { description: { story: "`data-copy` copies its value, `data-copy-target` the value or the text of another element, and on a link the address of the link. A toast says that it worked. For the code of a code box use `data-copy-code`." } },
    },
    render: () => fragment(`
<div class="d-flex gap-2">
    <button type="button" class="btn btn-default" data-copy="composer require t3g/hottie-ui">Copy the command</button>
    <button type="button" class="btn btn-default" data-copy data-copy-target="#copy-token">Copy the token</button>
    <a class="btn btn-default" href="/offer/12" data-copy>Copy the link</a>
    <input class="form-control w-auto" id="copy-token" value="abc-123" aria-label="Token" readonly>
</div>`),
};
