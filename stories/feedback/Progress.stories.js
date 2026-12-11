import { fragment } from '../helpers.js';

export default {
    title: "Feedback/Progress",
    parameters: { docs: { description: { component: "Bootstrap progress bars with themed colors for issue and review progress.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`progress`)." } } },
};

export const Types = {
    name: "Types",
    parameters: {"docs": {"description": {"story": "`.progress-type-<type>` on `.progress-bar`: default, blocked, open, wip and done."}, "source": {"code": "<div class=\"progress mb-2\">\n    <div class=\"progress-bar progress-type-default\" role=\"progressbar\" aria-valuenow=\"75\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: 75%;\">\n        75% default\n    </div>\n</div>\n<div class=\"progress mb-2\">\n    <div class=\"progress-bar progress-type-blocked\" role=\"progressbar\" aria-valuenow=\"75\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: 75%;\">\n        75% blocked\n    </div>\n</div>\n<div class=\"progress mb-2\">\n    <div class=\"progress-bar progress-type-open\" role=\"progressbar\" aria-valuenow=\"75\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: 75%;\">\n        75% open\n    </div>\n</div>\n<div class=\"progress mb-2\">\n    <div class=\"progress-bar progress-type-wip\" role=\"progressbar\" aria-valuenow=\"75\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: 75%;\">\n        75% wip\n    </div>\n</div>\n<div class=\"progress mb-2\">\n    <div class=\"progress-bar progress-type-done\" role=\"progressbar\" aria-valuenow=\"75\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: 75%;\">\n        75% done\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in colors %}\n    <div class=\"progress mb-2\">\n        <div class=\"progress-bar progress-type-{{ color }}\" role=\"progressbar\" aria-valuenow=\"{{ value }}\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: {{ value }}%;\">\n            {{ value }}% {{ color }}\n        </div>\n    </div>\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"default\",\n        \"blocked\",\n        \"open\",\n        \"wip\",\n        \"done\"\n    ],\n    \"value\": 75\n}"}},
    render: () => fragment(`
                    <div class="progress mb-2">
        <div class="progress-bar progress-type-default" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" style="width: 75%;">
            75% default
        </div>
    </div>
    <div class="progress mb-2">
        <div class="progress-bar progress-type-blocked" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" style="width: 75%;">
            75% blocked
        </div>
    </div>
    <div class="progress mb-2">
        <div class="progress-bar progress-type-open" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" style="width: 75%;">
            75% open
        </div>
    </div>
    <div class="progress mb-2">
        <div class="progress-bar progress-type-wip" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" style="width: 75%;">
            75% wip
        </div>
    </div>
    <div class="progress mb-2">
        <div class="progress-bar progress-type-done" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" style="width: 75%;">
            75% done
        </div>
    </div>


`),
};

export const Text = {
    name: "Centered text",
    parameters: {"docs": {"description": {"story": "`.progress-text` overlays a label centered on the whole bar."}, "source": {"code": "<div class=\"progress position-relative\">\n    <div class=\"progress-bar progress-type-wip\" role=\"progressbar\" aria-valuenow=\"75\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: 75%;\"></div>\n    <div class=\"progress-text\">\n        <span class=\"progress-text-inner\">14 of 19 reviews merged</span>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"progress position-relative\">\n    <div class=\"progress-bar progress-type-wip\" role=\"progressbar\" aria-valuenow=\"{{ value }}\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: {{ value }}%;\"></div>\n    <div class=\"progress-text\">\n        <span class=\"progress-text-inner\">14 of 19 reviews merged</span>\n    </div>\n</div>", "data": "{\n    \"colors\": [\n        \"default\",\n        \"blocked\",\n        \"open\",\n        \"wip\",\n        \"done\"\n    ],\n    \"value\": 75\n}"}},
    render: () => fragment(`
                <div class="progress position-relative">
    <div class="progress-bar progress-type-wip" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" style="width: 75%;"></div>
    <div class="progress-text">
        <span class="progress-text-inner">14 of 19 reviews merged</span>
    </div>
</div>


`),
};
