import { fragment } from '../helpers.js';

export default {
    title: "Feedback/Empty state",
    parameters: { docs: { description: { component: "What a list or card shows when there is nothing.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`emptystate`)." } } },
};

export const Default = {
    name: "With icon, hint and button",
    parameters: {"docs": {"description": {"story": "`.empty-state` is a dashed box with `.empty-state-title`, `.empty-state-hint` and optionally a button."}, "source": {"code": "<div class=\"empty-state\">\n    <span class=\"icon icon-size-large icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-inbox\"></use></svg></span></span>\n    <p class=\"empty-state-title\">No issues found</p>\n    <p class=\"empty-state-hint\">Nothing matches the filters for <strong>Jane Doe</strong>.</p>\n    <a class=\"btn btn-default btn-sm\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-plus\"></use></svg></span></span> Add an interest</a>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"empty-state\">\n    {{ icon('actions-inbox', 'large') }}\n    <p class=\"empty-state-title\">{{ empty.title }}</p>\n    <p class=\"empty-state-hint\">Nothing matches the filters for <strong>{{ empty.user }}</strong>.</p>\n    <a class=\"btn btn-default btn-sm\" href=\"#\">{{ icon('actions-plus') }} {{ empty.button }}</a>\n</div>", "data": "{\n    \"empty\": {\n        \"title\": \"No issues found\",\n        \"user\": \"Jane Doe\",\n        \"button\": \"Add an interest\"\n    },\n    \"plain\": \"All done\",\n    \"inline\": {\n        \"title\": \"No reviews yet\",\n        \"hint\": \"Changes for Indexed Search show up here as soon as someone pushes one.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="empty-state">
    <span class="icon icon-size-large icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-inbox"></use></svg></span></span>
    <p class="empty-state-title">No issues found</p>
    <p class="empty-state-hint">Nothing matches the filters for <strong>Jane Doe</strong>.</p>
    <a class="btn btn-default btn-sm" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-plus"></use></svg></span></span> Add an interest</a>
</div>


`),
};

export const Minimal = {
    name: "Title and hint",
    parameters: {"docs": {"description": {"story": ""}, "source": {"code": "<div class=\"empty-state\">\n    <p class=\"empty-state-title\">No reviews yet</p>\n    <p class=\"empty-state-hint\">Changes for Indexed Search show up here as soon as someone pushes one.</p>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"empty-state\">\n    <p class=\"empty-state-title\">{{ inline.title }}</p>\n    <p class=\"empty-state-hint\">{{ inline.hint }}</p>\n</div>", "data": "{\n    \"empty\": {\n        \"title\": \"No issues found\",\n        \"user\": \"Jane Doe\",\n        \"button\": \"Add an interest\"\n    },\n    \"plain\": \"All done\",\n    \"inline\": {\n        \"title\": \"No reviews yet\",\n        \"hint\": \"Changes for Indexed Search show up here as soon as someone pushes one.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="empty-state">
    <p class="empty-state-title">No reviews yet</p>
    <p class="empty-state-hint">Changes for Indexed Search show up here as soon as someone pushes one.</p>
</div>


`),
};

export const Plain = {
    name: "Plain",
    parameters: {"docs": {"description": {"story": "`.empty-state-plain` has no frame, for use inside a card."}, "source": {"code": "<div class=\"empty-state empty-state-plain\">\n    <p><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span> All done</p>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"empty-state empty-state-plain\">\n    <p>{{ icon('actions-check') }} {{ plain }}</p>\n</div>", "data": "{\n    \"empty\": {\n        \"title\": \"No issues found\",\n        \"user\": \"Jane Doe\",\n        \"button\": \"Add an interest\"\n    },\n    \"plain\": \"All done\",\n    \"inline\": {\n        \"title\": \"No reviews yet\",\n        \"hint\": \"Changes for Indexed Search show up here as soon as someone pushes one.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="empty-state empty-state-plain">
    <p><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span> All done</p>
</div>


`),
};

export const InCard = {
    name: "In context",
    parameters: {"docs": {"description": {"story": ""}, "source": {"code": "<div class=\"card\">\n    <div class=\"card-body\">\n        <h3 class=\"h5\">Open reviews</h3>\n        <div class=\"empty-state\">\n            <span class=\"icon icon-size-large icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-inbox\"></use></svg></span></span>\n            <p class=\"empty-state-title\">No reviews yet</p>\n            <p class=\"empty-state-hint\">Changes for Indexed Search show up here as soon as someone pushes one.</p>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"card\">\n    <div class=\"card-body\">\n        <h3 class=\"h5\">Open reviews</h3>\n        <div class=\"empty-state\">\n            {{ icon('actions-inbox', 'large') }}\n            <p class=\"empty-state-title\">{{ inline.title }}</p>\n            <p class=\"empty-state-hint\">{{ inline.hint }}</p>\n        </div>\n    </div>\n</div>", "data": "{\n    \"empty\": {\n        \"title\": \"No issues found\",\n        \"user\": \"Jane Doe\",\n        \"button\": \"Add an interest\"\n    },\n    \"plain\": \"All done\",\n    \"inline\": {\n        \"title\": \"No reviews yet\",\n        \"hint\": \"Changes for Indexed Search show up here as soon as someone pushes one.\"\n    }\n}"}},
    render: () => fragment(`
                <div class="card">
    <div class="card-body">
        <h3 class="h5">Open reviews</h3>
        <div class="empty-state">
            <span class="icon icon-size-large icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-inbox"></use></svg></span></span>
            <p class="empty-state-title">No reviews yet</p>
            <p class="empty-state-hint">Changes for Indexed Search show up here as soon as someone pushes one.</p>
        </div>
    </div>
</div>


`),
};
