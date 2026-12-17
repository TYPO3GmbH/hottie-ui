import { fragment } from '../helpers.js';

export default {
    title: "Components/Chip select",
    parameters: { docs: { description: { component: "A field to pick several of many values: the values picked as chips, and an input that suggests the others while typing." } } },
};

export const Field = {
    name: "Values and suggestions",
    parameters: {"docs": {"description": {"story": "A script builds `.chip-select` in place of a `select multiple`, which stays hidden in the form and keeps the values. `ul.chip-select-chips` holds a `.chip-select-chip` per value, tinted in the blue of the states, with a round `.chip-select-remove`. The input `.chip-select-field` has no frame of its own; `ul.chip-select-menu` lists the suggestions below the field, `.chip-select-option.is-active` is the one the arrow keys are on. `hidden` closes the menu. See the next story for the script."}, "source": {"code": "<div class=\"form-group\" style=\"max-width: 24rem; padding-bottom: 11rem\">\n    <label class=\"form-label\" for=\"chip-select-demo-search\">Categories</label>\n    <div class=\"chip-select\">\n        <ul class=\"chip-select-chips\">\n                            <li class=\"chip-select-chip\">Backend<button type=\"button\" class=\"chip-select-remove\" aria-label=\"Remove Backend\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-close\"></use></svg></span></span></button></li>\n                            <li class=\"chip-select-chip\">DataHandler<button type=\"button\" class=\"chip-select-remove\" aria-label=\"Remove DataHandler\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-close\"></use></svg></span></span></button></li>\n                    </ul>\n        <input type=\"search\" id=\"chip-select-demo-search\" class=\"form-control form-control-sm chip-select-field\" value=\"f\" placeholder=\"Search and add …\" autocomplete=\"off\" role=\"combobox\" aria-expanded=\"true\" aria-controls=\"chip-select-demo-menu\">\n        <ul class=\"chip-select-menu\" id=\"chip-select-demo-menu\" role=\"listbox\">\n                            <li class=\"chip-select-option is-active\" role=\"option\" aria-selected=\"true\">Frontend</li>\n                            <li class=\"chip-select-option\" role=\"option\">Fluid</li>\n                            <li class=\"chip-select-option\" role=\"option\">Form Framework</li>\n                            <li class=\"chip-select-option\" role=\"option\">FormEngine</li>\n                    </ul>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"form-group\" style=\"max-width: 24rem; padding-bottom: 11rem\">\n    <label class=\"form-label\" for=\"chip-select-demo-search\">{{ label }}</label>\n    <div class=\"chip-select\">\n        <ul class=\"chip-select-chips\">\n            {% for value in picked %}\n                <li class=\"chip-select-chip\">{{ value }}<button type=\"button\" class=\"chip-select-remove\" aria-label=\"Remove {{ value }}\">{{ icon('actions-close') }}</button></li>\n            {% endfor %}\n        </ul>\n        <input type=\"search\" id=\"chip-select-demo-search\" class=\"form-control form-control-sm chip-select-field\" value=\"{{ term }}\" placeholder=\"Search and add …\" autocomplete=\"off\" role=\"combobox\" aria-expanded=\"true\" aria-controls=\"chip-select-demo-menu\">\n        <ul class=\"chip-select-menu\" id=\"chip-select-demo-menu\" role=\"listbox\">\n            {% for value in suggestions %}\n                <li class=\"chip-select-option{{ loop.first ? ' is-active' }}\" role=\"option\"{{ loop.first ? ' aria-selected=\"true\"' }}>{{ value }}</li>\n            {% endfor %}\n        </ul>\n    </div>\n</div>", "data": "{\n    \"label\": \"Categories\",\n    \"picked\": [\n        \"Backend\",\n        \"DataHandler\"\n    ],\n    \"suggestions\": [\n        \"Frontend\",\n        \"Fluid\",\n        \"Form Framework\",\n        \"FormEngine\"\n    ],\n    \"term\": \"f\"\n}"}},
    render: () => fragment(`
                <div class="form-group" style="max-width: 24rem; padding-bottom: 11rem">
    <label class="form-label" for="chip-select-demo-search">Categories</label>
    <div class="chip-select">
        <ul class="chip-select-chips">
                            <li class="chip-select-chip">Backend<button type="button" class="chip-select-remove" aria-label="Remove Backend"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-close"></use></svg></span></span></button></li>
                            <li class="chip-select-chip">DataHandler<button type="button" class="chip-select-remove" aria-label="Remove DataHandler"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-close"></use></svg></span></span></button></li>
                    </ul>
        <input type="search" id="chip-select-demo-search" class="form-control form-control-sm chip-select-field" value="f" placeholder="Search and add …" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="chip-select-demo-menu">
        <ul class="chip-select-menu" id="chip-select-demo-menu" role="listbox">
                            <li class="chip-select-option is-active" role="option" aria-selected="true">Frontend</li>
                            <li class="chip-select-option" role="option">Fluid</li>
                            <li class="chip-select-option" role="option">Form Framework</li>
                            <li class="chip-select-option" role="option">FormEngine</li>
                    </ul>
    </div>
</div>


`),
};

export const Empty = {
    name: "Without values",
    parameters: {"docs": {"description": {"story": "Empty, the frame is as high as a `.form-control` beside it, and it takes its border and focus ring."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-3 align-items-end\">\n    <div class=\"form-group mb-0\" style=\"flex: 1 1 16rem; max-width: 24rem\">\n        <label class=\"form-label\" for=\"chip-select-demo-empty\">Categories</label>\n        <div class=\"chip-select\">\n            <ul class=\"chip-select-chips\"></ul>\n            <input type=\"search\" id=\"chip-select-demo-empty\" class=\"form-control form-control-sm chip-select-field\" placeholder=\"Search and add …\" autocomplete=\"off\" role=\"combobox\" aria-expanded=\"false\">\n            <ul class=\"chip-select-menu\" role=\"listbox\" hidden></ul>\n        </div>\n    </div>\n    <div class=\"form-group mb-0\" style=\"flex: 1 1 16rem; max-width: 24rem\">\n        <label class=\"form-label\" for=\"chip-select-demo-control\">A field beside it</label>\n        <input type=\"text\" id=\"chip-select-demo-control\" class=\"form-control\" placeholder=\"As high\">\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-3 align-items-end\">\n    <div class=\"form-group mb-0\" style=\"flex: 1 1 16rem; max-width: 24rem\">\n        <label class=\"form-label\" for=\"chip-select-demo-empty\">{{ label }}</label>\n        <div class=\"chip-select\">\n            <ul class=\"chip-select-chips\"></ul>\n            <input type=\"search\" id=\"chip-select-demo-empty\" class=\"form-control form-control-sm chip-select-field\" placeholder=\"Search and add …\" autocomplete=\"off\" role=\"combobox\" aria-expanded=\"false\">\n            <ul class=\"chip-select-menu\" role=\"listbox\" hidden></ul>\n        </div>\n    </div>\n    <div class=\"form-group mb-0\" style=\"flex: 1 1 16rem; max-width: 24rem\">\n        <label class=\"form-label\" for=\"chip-select-demo-control\">A field beside it</label>\n        <input type=\"text\" id=\"chip-select-demo-control\" class=\"form-control\" placeholder=\"As high\">\n    </div>\n</div>", "data": "{\n    \"label\": \"Categories\",\n    \"picked\": [\n        \"Backend\",\n        \"DataHandler\"\n    ],\n    \"suggestions\": [\n        \"Frontend\",\n        \"Fluid\",\n        \"Form Framework\",\n        \"FormEngine\"\n    ],\n    \"term\": \"f\"\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-3 align-items-end">
    <div class="form-group mb-0" style="flex: 1 1 16rem; max-width: 24rem">
        <label class="form-label" for="chip-select-demo-empty">Categories</label>
        <div class="chip-select">
            <ul class="chip-select-chips"></ul>
            <input type="search" id="chip-select-demo-empty" class="form-control form-control-sm chip-select-field" placeholder="Search and add …" autocomplete="off" role="combobox" aria-expanded="false">
            <ul class="chip-select-menu" role="listbox" hidden=""></ul>
        </div>
    </div>
    <div class="form-group mb-0" style="flex: 1 1 16rem; max-width: 24rem">
        <label class="form-label" for="chip-select-demo-control">A field beside it</label>
        <input type="text" id="chip-select-demo-control" class="form-control" placeholder="As high">
    </div>
</div>


`),
};

export const Script = {
    name: "In place of a select",
    parameters: {
        docs: { description: { story: "A `select multiple` with `data-chip-select` is all a page renders: the script puts the chips and the field in its place. The select stays in the form, keeps what is picked and fires `change`. Enter picks, Escape closes, Backspace in the empty field removes the last chip. Without JavaScript the select itself shows." } },
    },
    render: () => fragment(`
<form class="form-group" style="max-width: 24rem; padding-bottom: 13rem">
    <label class="form-label" for="chip-select-script">Categories</label>
    <select multiple class="form-control" size="6" id="chip-select-script" name="categories[]" data-chip-select>
        <option selected>Backend</option>
        <option selected>DataHandler</option>
        <option>Documentation</option>
        <option>Extbase</option>
        <option>Fluid</option>
        <option>Frontend</option>
    </select>
</form>`),
};
