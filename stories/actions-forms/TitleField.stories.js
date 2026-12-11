import { fragment } from '../helpers.js';

export default {
    title: "Actions & forms/Title field",
    parameters: { docs: { description: { component: "A title that is edited in place, for example the name of a board in the title of its page.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`titlefield`)." } } },
};

export const Inline = {
    name: "Title with a pen",
    parameters: {"docs": {"description": {"story": "`.title-field` holds the `.title-field-text` and a pen, `button.icon-tool.title-field-edit`. With `.is-editable` the text shows on hover and focus that a click edits it; give it `tabindex=\"0\"` and `role=\"button\"`. `.is-failed` frames it in red, as an invalid field, when the new name was not saved, with the error in its title. The script stays in the application."}, "source": {"code": "<div class=\"d-flex flex-column gap-3\">\n    <h1 class=\"page-intro-title\">\n        <span class=\"title-field\">\n            <span class=\"title-field-text is-editable\" tabindex=\"0\" role=\"button\" title=\"Click to rename the board\">Sprint 2026-48</span>\n            <button type=\"button\" class=\"icon-tool title-field-edit\" title=\"Rename the board\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-open\"></use></svg></span></span><span class=\"visually-hidden\">Rename the board</span></button>\n        </span>\n    </h1>\n        <h1 class=\"page-intro-title\">\n        <span class=\"title-field\">\n            <span class=\"title-field-text is-editable is-failed\" tabindex=\"0\" role=\"button\" title=\"The name was not saved.\">Sprint 2026-48</span>\n            <button type=\"button\" class=\"icon-tool title-field-edit\" title=\"Rename the board\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-open\"></use></svg></span></span><span class=\"visually-hidden\">Rename the board</span></button>\n        </span>\n    </h1>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-3\">\n    <h1 class=\"page-intro-title\">\n        <span class=\"title-field\">\n            <span class=\"title-field-text is-editable\" tabindex=\"0\" role=\"button\" title=\"Click to rename the board\">{{ name }}</span>\n            <button type=\"button\" class=\"icon-tool title-field-edit\" title=\"Rename the board\">{{ icon('actions-open') }}<span class=\"visually-hidden\">Rename the board</span></button>\n        </span>\n    </h1>\n    {# The name was not saved: it stays, underlined in red, the error in its title #}\n    <h1 class=\"page-intro-title\">\n        <span class=\"title-field\">\n            <span class=\"title-field-text is-editable is-failed\" tabindex=\"0\" role=\"button\" title=\"{{ error }}\">{{ name }}</span>\n            <button type=\"button\" class=\"icon-tool title-field-edit\" title=\"Rename the board\">{{ icon('actions-open') }}<span class=\"visually-hidden\">Rename the board</span></button>\n        </span>\n    </h1>\n</div>", "data": "{\n    \"name\": \"Sprint 2026-48\",\n    \"summary\": \"24% done · 12 of 50 issues\",\n    \"placeholder\": \"Name of the board\",\n    \"error\": \"The name was not saved.\"\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-3">
    <h1 class="page-intro-title">
        <span class="title-field">
            <span class="title-field-text is-editable" tabindex="0" role="button" title="Click to rename the board">Sprint 2026-48</span>
            <button type="button" class="icon-tool title-field-edit" title="Rename the board"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-open"></use></svg></span></span><span class="visually-hidden">Rename the board</span></button>
        </span>
    </h1>
        <h1 class="page-intro-title">
        <span class="title-field">
            <span class="title-field-text is-editable is-failed" tabindex="0" role="button" title="The name was not saved.">Sprint 2026-48</span>
            <button type="button" class="icon-tool title-field-edit" title="Rename the board"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-open"></use></svg></span></span><span class="visually-hidden">Rename the board</span></button>
        </span>
    </h1>
</div>


`),
};

export const Input = {
    name: "Editing",
    parameters: {"docs": {"description": {"story": "The script hides the text and the pen and shows a `.title-field-input` in their place: as large as the title, with the border of a field and its blue focus. Empty, it shows its placeholder, for example for a new board."}, "source": {"code": "<div class=\"d-flex flex-column gap-4\">\n        <h1 class=\"page-intro-title\">\n        <span class=\"title-field\">\n            <span class=\"title-field-text\" hidden>Sprint 2026-48</span>\n            <button type=\"button\" class=\"icon-tool title-field-edit\" title=\"Rename the board\" hidden><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-open\"></use></svg></span></span><span class=\"visually-hidden\">Rename the board</span></button>\n            <input type=\"text\" class=\"title-field-input\" value=\"Sprint 2026-48\" aria-label=\"Name of the board\" placeholder=\"Name of the board\" autocomplete=\"off\">\n        </span>\n    </h1>\n    <h1 class=\"page-intro-title\">\n        <span class=\"title-field\">\n            <input type=\"text\" class=\"title-field-input\" value=\"\" aria-label=\"Name of the board\" placeholder=\"Name of the board\" autocomplete=\"off\">\n        </span>\n    </h1>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-4\">\n    {# Open for editing: the text and the pen hide, the field takes their place #}\n    <h1 class=\"page-intro-title\">\n        <span class=\"title-field\">\n            <span class=\"title-field-text\" hidden>{{ name }}</span>\n            <button type=\"button\" class=\"icon-tool title-field-edit\" title=\"Rename the board\" hidden>{{ icon('actions-open') }}<span class=\"visually-hidden\">Rename the board</span></button>\n            <input type=\"text\" class=\"title-field-input\" value=\"{{ name }}\" aria-label=\"{{ placeholder }}\" placeholder=\"{{ placeholder }}\" autocomplete=\"off\">\n        </span>\n    </h1>\n    <h1 class=\"page-intro-title\">\n        <span class=\"title-field\">\n            <input type=\"text\" class=\"title-field-input\" value=\"\" aria-label=\"{{ placeholder }}\" placeholder=\"{{ placeholder }}\" autocomplete=\"off\">\n        </span>\n    </h1>\n</div>", "data": "{\n    \"name\": \"Sprint 2026-48\",\n    \"summary\": \"24% done · 12 of 50 issues\",\n    \"placeholder\": \"Name of the board\",\n    \"error\": \"The name was not saved.\"\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-4">
        <h1 class="page-intro-title">
        <span class="title-field">
            <span class="title-field-text" hidden="">Sprint 2026-48</span>
            <button type="button" class="icon-tool title-field-edit" title="Rename the board" hidden=""><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-open"></use></svg></span></span><span class="visually-hidden">Rename the board</span></button>
            <input type="text" class="title-field-input" value="Sprint 2026-48" aria-label="Name of the board" placeholder="Name of the board" autocomplete="off">
        </span>
    </h1>
    <h1 class="page-intro-title">
        <span class="title-field">
            <input type="text" class="title-field-input" value="" aria-label="Name of the board" placeholder="Name of the board" autocomplete="off">
        </span>
    </h1>
</div>


`),
};
