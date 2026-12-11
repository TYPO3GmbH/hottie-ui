import { fragment } from '../helpers.js';

export default {
    title: "Feedback/Change size",
    parameters: { docs: { description: { component: "The size of a change as lines added and removed.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`changesize`)." } } },
};

export const Sizes = {
    name: "Lines added and removed",
    parameters: {"docs": {"description": {"story": "`.change-size` with `.is-added` and `.is-removed`: figures of one width so the numbers of a list line up. It only colours the figures and takes the font size of the text around it."}, "source": {"code": "<div class=\"d-flex flex-column gap-2\">\n            <span class=\"change-size\" title=\"Lines changed\">\n            <span class=\"is-added\">+3</span>\n            <span class=\"is-removed\">&minus;1</span>\n        </span>\n            <span class=\"change-size\" title=\"Lines changed\">\n            <span class=\"is-added\">+128</span>\n            <span class=\"is-removed\">&minus;40</span>\n        </span>\n            <span class=\"change-size\" title=\"Lines changed\">\n            <span class=\"is-added\">+26327</span>\n            <span class=\"is-removed\">&minus;696</span>\n        </span>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-2\">\n    {% for change in changes %}\n        <span class=\"change-size\" title=\"Lines changed\">\n            <span class=\"is-added\">+{{ change.added }}</span>\n            <span class=\"is-removed\">&minus;{{ change.removed }}</span>\n        </span>\n    {% endfor %}\n</div>", "data": "{\n    \"changes\": [\n        {\n            \"added\": 3,\n            \"removed\": 1\n        },\n        {\n            \"added\": 128,\n            \"removed\": 40\n        },\n        {\n            \"added\": 26327,\n            \"removed\": 696\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-2">
            <span class="change-size" title="Lines changed">
            <span class="is-added">+3</span>
            <span class="is-removed">−1</span>
        </span>
            <span class="change-size" title="Lines changed">
            <span class="is-added">+128</span>
            <span class="is-removed">−40</span>
        </span>
            <span class="change-size" title="Lines changed">
            <span class="is-added">+26327</span>
            <span class="is-removed">−696</span>
        </span>
    </div>


`),
};
