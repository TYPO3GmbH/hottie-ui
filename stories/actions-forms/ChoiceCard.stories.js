import { fragment } from '../helpers.js';

export default {
    title: "Actions & forms/Choice card",
    parameters: { docs: { description: { component: "Big cards to choose one option, as radio buttons or links.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`choicecard`)." } } },
};

export const Radio = {
    name: "Radio cards",
    parameters: {"docs": {"description": {"story": "`label.choice-card` with a hidden radio, `.choice-card-tile`, `.choice-card-text` and `.choice-card-check`. The checked card is highlighted."}, "source": {"code": "<div class=\"choice-cards\" role=\"radiogroup\" aria-label=\"Access\">\n            <label class=\"choice-card\">\n            <input type=\"radio\" name=\"access\" value=\"everybody\" checked>\n            <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-users\"></use></svg></span></span></span>\n            <span class=\"choice-card-text\">\n                <strong>Everybody</strong>\n                <small>Anyone who opens the board, also without a login.</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n        </label>\n            <label class=\"choice-card\">\n            <input type=\"radio\" name=\"access\" value=\"restricted\">\n            <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lock\"></use></svg></span></span></span>\n            <span class=\"choice-card-text\">\n                <strong>Restricted</strong>\n                <small>Only the people you pick, the managers and the admins.</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n        </label>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"choice-cards\" role=\"radiogroup\" aria-label=\"Access\">\n    {% for choice in choices %}\n        <label class=\"choice-card\">\n            <input type=\"radio\" name=\"access\" value=\"{{ choice.value }}\"{{ loop.first ? ' checked' }}>\n            <span class=\"choice-card-tile\" aria-hidden=\"true\">{{ icon(choice.icon) }}</span>\n            <span class=\"choice-card-text\">\n                <strong>{{ choice.title }}</strong>\n                <small>{{ choice.text }}</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\">{{ icon('actions-check') }}</span>\n        </label>\n    {% endfor %}\n</div>", "data": "{\n    \"choices\": [\n        {\n            \"value\": \"everybody\",\n            \"icon\": \"actions-users\",\n            \"title\": \"Everybody\",\n            \"text\": \"Anyone who opens the board, also without a login.\"\n        },\n        {\n            \"value\": \"restricted\",\n            \"icon\": \"actions-lock\",\n            \"title\": \"Restricted\",\n            \"text\": \"Only the people you pick, the managers and the admins.\"\n        }\n    ],\n    \"types\": [\n        {\n            \"icon\": \"actions-list\",\n            \"title\": \"Sprint board\",\n            \"text\": \"Issues of one sprint in columns.\"\n        },\n        {\n            \"icon\": \"actions-chart-bar\",\n            \"title\": \"Release board\",\n            \"text\": \"Issues grouped by TYPO3 version, 13.4 or 14.0.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="choice-cards" role="radiogroup" aria-label="Access">
            <label class="choice-card">
            <input type="radio" name="access" value="everybody" checked="">
            <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-users"></use></svg></span></span></span>
            <span class="choice-card-text">
                <strong>Everybody</strong>
                <small>Anyone who opens the board, also without a login.</small>
            </span>
            <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
        </label>
            <label class="choice-card">
            <input type="radio" name="access" value="restricted">
            <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lock"></use></svg></span></span></span>
            <span class="choice-card-text">
                <strong>Restricted</strong>
                <small>Only the people you pick, the managers and the admins.</small>
            </span>
            <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
        </label>
    </div>


`),
};

export const Primary = {
    name: "Primary",
    parameters: {"docs": {"description": {"story": "`.choice-cards-primary` marks the chosen card in the primary colour, for the main choice of a page."}, "source": {"code": "<div class=\"choice-cards choice-cards-primary\" role=\"radiogroup\" aria-label=\"Access\">\n            <label class=\"choice-card\">\n            <input type=\"radio\" name=\"access-primary\" value=\"everybody\" checked>\n            <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-users\"></use></svg></span></span></span>\n            <span class=\"choice-card-text\">\n                <strong>Everybody</strong>\n                <small>Anyone who opens the board, also without a login.</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n        </label>\n            <label class=\"choice-card\">\n            <input type=\"radio\" name=\"access-primary\" value=\"restricted\">\n            <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lock\"></use></svg></span></span></span>\n            <span class=\"choice-card-text\">\n                <strong>Restricted</strong>\n                <small>Only the people you pick, the managers and the admins.</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n        </label>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"choice-cards choice-cards-primary\" role=\"radiogroup\" aria-label=\"Access\">\n    {% for choice in choices %}\n        <label class=\"choice-card\">\n            <input type=\"radio\" name=\"access-primary\" value=\"{{ choice.value }}\"{{ loop.first ? ' checked' }}>\n            <span class=\"choice-card-tile\" aria-hidden=\"true\">{{ icon(choice.icon) }}</span>\n            <span class=\"choice-card-text\">\n                <strong>{{ choice.title }}</strong>\n                <small>{{ choice.text }}</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\">{{ icon('actions-check') }}</span>\n        </label>\n    {% endfor %}\n</div>", "data": "{\n    \"choices\": [\n        {\n            \"value\": \"everybody\",\n            \"icon\": \"actions-users\",\n            \"title\": \"Everybody\",\n            \"text\": \"Anyone who opens the board, also without a login.\"\n        },\n        {\n            \"value\": \"restricted\",\n            \"icon\": \"actions-lock\",\n            \"title\": \"Restricted\",\n            \"text\": \"Only the people you pick, the managers and the admins.\"\n        }\n    ],\n    \"types\": [\n        {\n            \"icon\": \"actions-list\",\n            \"title\": \"Sprint board\",\n            \"text\": \"Issues of one sprint in columns.\"\n        },\n        {\n            \"icon\": \"actions-chart-bar\",\n            \"title\": \"Release board\",\n            \"text\": \"Issues grouped by TYPO3 version, 13.4 or 14.0.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="choice-cards choice-cards-primary" role="radiogroup" aria-label="Access">
            <label class="choice-card">
            <input type="radio" name="access-primary" value="everybody" checked="">
            <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-users"></use></svg></span></span></span>
            <span class="choice-card-text">
                <strong>Everybody</strong>
                <small>Anyone who opens the board, also without a login.</small>
            </span>
            <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
        </label>
            <label class="choice-card">
            <input type="radio" name="access-primary" value="restricted">
            <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lock"></use></svg></span></span></span>
            <span class="choice-card-text">
                <strong>Restricted</strong>
                <small>Only the people you pick, the managers and the admins.</small>
            </span>
            <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
        </label>
    </div>


`),
};

export const Links = {
    name: "Link cards",
    parameters: {"docs": {"description": {"story": "`a.choice-card.is-active` marks the current one when the cards are links."}, "source": {"code": "<div class=\"choice-cards\">\n            <a class=\"choice-card is-active\" href=\"#\" aria-current=\"true\">\n            <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-list\"></use></svg></span></span></span>\n            <span class=\"choice-card-text\">\n                <strong>Sprint board</strong>\n                <small>Issues of one sprint in columns.</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n        </a>\n            <a class=\"choice-card\" href=\"#\">\n            <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar\"></use></svg></span></span></span>\n            <span class=\"choice-card-text\">\n                <strong>Release board</strong>\n                <small>Issues grouped by TYPO3 version, 13.4 or 14.0.</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n        </a>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"choice-cards\">\n    {% for type in types %}\n        <a class=\"choice-card{{ loop.first ? ' is-active' }}\" href=\"#\"{{ loop.first ? ' aria-current=\"true\"' }}>\n            <span class=\"choice-card-tile\" aria-hidden=\"true\">{{ icon(type.icon) }}</span>\n            <span class=\"choice-card-text\">\n                <strong>{{ type.title }}</strong>\n                <small>{{ type.text }}</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\">{{ icon('actions-check') }}</span>\n        </a>\n    {% endfor %}\n</div>", "data": "{\n    \"choices\": [\n        {\n            \"value\": \"everybody\",\n            \"icon\": \"actions-users\",\n            \"title\": \"Everybody\",\n            \"text\": \"Anyone who opens the board, also without a login.\"\n        },\n        {\n            \"value\": \"restricted\",\n            \"icon\": \"actions-lock\",\n            \"title\": \"Restricted\",\n            \"text\": \"Only the people you pick, the managers and the admins.\"\n        }\n    ],\n    \"types\": [\n        {\n            \"icon\": \"actions-list\",\n            \"title\": \"Sprint board\",\n            \"text\": \"Issues of one sprint in columns.\"\n        },\n        {\n            \"icon\": \"actions-chart-bar\",\n            \"title\": \"Release board\",\n            \"text\": \"Issues grouped by TYPO3 version, 13.4 or 14.0.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="choice-cards">
            <a class="choice-card is-active" href="#" aria-current="true">
            <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-list"></use></svg></span></span></span>
            <span class="choice-card-text">
                <strong>Sprint board</strong>
                <small>Issues of one sprint in columns.</small>
            </span>
            <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
        </a>
            <a class="choice-card" href="#">
            <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar"></use></svg></span></span></span>
            <span class="choice-card-text">
                <strong>Release board</strong>
                <small>Issues grouped by TYPO3 version, 13.4 or 14.0.</small>
            </span>
            <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
        </a>
    </div>


`),
};

export const Fixed = {
    name: "Fixed",
    parameters: {"docs": {"description": {"story": "`.is-fixed`: a choice that is shown, not made."}, "source": {"code": "<div class=\"choice-cards\">\n            <div class=\"choice-card is-fixed is-active\">\n            <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-list\"></use></svg></span></span></span>\n            <span class=\"choice-card-text\">\n                <strong>Sprint board</strong>\n                <small>Issues of one sprint in columns.</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n        </div>\n            <div class=\"choice-card is-fixed\">\n            <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar\"></use></svg></span></span></span>\n            <span class=\"choice-card-text\">\n                <strong>Release board</strong>\n                <small>Issues grouped by TYPO3 version, 13.4 or 14.0.</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"choice-cards\">\n    {% for type in types %}\n        <div class=\"choice-card is-fixed{{ loop.first ? ' is-active' }}\">\n            <span class=\"choice-card-tile\" aria-hidden=\"true\">{{ icon(type.icon) }}</span>\n            <span class=\"choice-card-text\">\n                <strong>{{ type.title }}</strong>\n                <small>{{ type.text }}</small>\n            </span>\n            <span class=\"choice-card-check\" aria-hidden=\"true\">{{ icon('actions-check') }}</span>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"choices\": [\n        {\n            \"value\": \"everybody\",\n            \"icon\": \"actions-users\",\n            \"title\": \"Everybody\",\n            \"text\": \"Anyone who opens the board, also without a login.\"\n        },\n        {\n            \"value\": \"restricted\",\n            \"icon\": \"actions-lock\",\n            \"title\": \"Restricted\",\n            \"text\": \"Only the people you pick, the managers and the admins.\"\n        }\n    ],\n    \"types\": [\n        {\n            \"icon\": \"actions-list\",\n            \"title\": \"Sprint board\",\n            \"text\": \"Issues of one sprint in columns.\"\n        },\n        {\n            \"icon\": \"actions-chart-bar\",\n            \"title\": \"Release board\",\n            \"text\": \"Issues grouped by TYPO3 version, 13.4 or 14.0.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="choice-cards">
            <div class="choice-card is-fixed is-active">
            <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-list"></use></svg></span></span></span>
            <span class="choice-card-text">
                <strong>Sprint board</strong>
                <small>Issues of one sprint in columns.</small>
            </span>
            <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
        </div>
            <div class="choice-card is-fixed">
            <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar"></use></svg></span></span></span>
            <span class="choice-card-text">
                <strong>Release board</strong>
                <small>Issues grouped by TYPO3 version, 13.4 or 14.0.</small>
            </span>
            <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
        </div>
    </div>


`),
};

export const Disabled = {
    name: "Disabled",
    parameters: {"docs": {"description": {"story": "`.is-disabled`: a choice that cannot be made now, with a dashed border; mark it with `aria-disabled`."}, "source": {"code": "<div class=\"choice-cards\">\n    <label class=\"choice-card\">\n        <input type=\"radio\" name=\"demo-place\" checked>\n        <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-window\"></use></svg></span></span></span>\n        <span class=\"choice-card-text\"><strong>Online</strong><small>Take the exam from home, with a proctor.</small></span>\n        <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n    </label>\n    <div class=\"choice-card is-disabled\" aria-disabled=\"true\">\n        <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span></span>\n        <span class=\"choice-card-text\"><strong>At an event</strong><small>No event is open for booking right now.</small></span>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"choice-cards\">\n    <label class=\"choice-card\">\n        <input type=\"radio\" name=\"demo-place\" checked>\n        <span class=\"choice-card-tile\" aria-hidden=\"true\">{{ icon('actions-window') }}</span>\n        <span class=\"choice-card-text\"><strong>Online</strong><small>Take the exam from home, with a proctor.</small></span>\n        <span class=\"choice-card-check\" aria-hidden=\"true\">{{ icon('actions-check') }}</span>\n    </label>\n    <div class=\"choice-card is-disabled\" aria-disabled=\"true\">\n        <span class=\"choice-card-tile\" aria-hidden=\"true\">{{ icon('actions-calendar') }}</span>\n        <span class=\"choice-card-text\"><strong>At an event</strong><small>No event is open for booking right now.</small></span>\n    </div>\n</div>", "data": "{\n    \"choices\": [\n        {\n            \"value\": \"everybody\",\n            \"icon\": \"actions-users\",\n            \"title\": \"Everybody\",\n            \"text\": \"Anyone who opens the board, also without a login.\"\n        },\n        {\n            \"value\": \"restricted\",\n            \"icon\": \"actions-lock\",\n            \"title\": \"Restricted\",\n            \"text\": \"Only the people you pick, the managers and the admins.\"\n        }\n    ],\n    \"types\": [\n        {\n            \"icon\": \"actions-list\",\n            \"title\": \"Sprint board\",\n            \"text\": \"Issues of one sprint in columns.\"\n        },\n        {\n            \"icon\": \"actions-chart-bar\",\n            \"title\": \"Release board\",\n            \"text\": \"Issues grouped by TYPO3 version, 13.4 or 14.0.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="choice-cards">
    <label class="choice-card">
        <input type="radio" name="demo-place" checked="">
        <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-window"></use></svg></span></span></span>
        <span class="choice-card-text"><strong>Online</strong><small>Take the exam from home, with a proctor.</small></span>
        <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
    </label>
    <div class="choice-card is-disabled" aria-disabled="true">
        <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span></span>
        <span class="choice-card-text"><strong>At an event</strong><small>No event is open for booking right now.</small></span>
    </div>
</div>


`),
};

export const Context = {
    name: "In context",
    parameters: {"docs": {"description": {"story": "The access of a board in a form."}, "source": {"code": "<form class=\"info-card\" action=\"#\">\n    <h3 class=\"section-title\">Access</h3>\n    <p class=\"text-muted\">Who sees this board?</p>\n    <div class=\"choice-cards\" role=\"radiogroup\" aria-label=\"Access\">\n                    <label class=\"choice-card\">\n                <input type=\"radio\" name=\"board-access\" value=\"everybody\">\n                <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-users\"></use></svg></span></span></span>\n                <span class=\"choice-card-text\">\n                    <strong>Everybody</strong>\n                    <small>Anyone who opens the board, also without a login.</small>\n                </span>\n                <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n            </label>\n                    <label class=\"choice-card\">\n                <input type=\"radio\" name=\"board-access\" value=\"restricted\" checked>\n                <span class=\"choice-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lock\"></use></svg></span></span></span>\n                <span class=\"choice-card-text\">\n                    <strong>Restricted</strong>\n                    <small>Only the people you pick, the managers and the admins.</small>\n                </span>\n                <span class=\"choice-card-check\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n            </label>\n            </div>\n    <div class=\"mt-3\">\n        <button type=\"submit\" class=\"btn btn-primary btn-sm\">Save board</button>\n    </div>\n</form>", "language": "html"}}, "hottie": {"twig": "<form class=\"info-card\" action=\"#\">\n    <h3 class=\"section-title\">Access</h3>\n    <p class=\"text-muted\">Who sees this board?</p>\n    <div class=\"choice-cards\" role=\"radiogroup\" aria-label=\"Access\">\n        {% for choice in choices %}\n            <label class=\"choice-card\">\n                <input type=\"radio\" name=\"board-access\" value=\"{{ choice.value }}\"{{ loop.last ? ' checked' }}>\n                <span class=\"choice-card-tile\" aria-hidden=\"true\">{{ icon(choice.icon) }}</span>\n                <span class=\"choice-card-text\">\n                    <strong>{{ choice.title }}</strong>\n                    <small>{{ choice.text }}</small>\n                </span>\n                <span class=\"choice-card-check\" aria-hidden=\"true\">{{ icon('actions-check') }}</span>\n            </label>\n        {% endfor %}\n    </div>\n    <div class=\"mt-3\">\n        <button type=\"submit\" class=\"btn btn-primary btn-sm\">Save board</button>\n    </div>\n</form>", "data": "{\n    \"choices\": [\n        {\n            \"value\": \"everybody\",\n            \"icon\": \"actions-users\",\n            \"title\": \"Everybody\",\n            \"text\": \"Anyone who opens the board, also without a login.\"\n        },\n        {\n            \"value\": \"restricted\",\n            \"icon\": \"actions-lock\",\n            \"title\": \"Restricted\",\n            \"text\": \"Only the people you pick, the managers and the admins.\"\n        }\n    ],\n    \"types\": [\n        {\n            \"icon\": \"actions-list\",\n            \"title\": \"Sprint board\",\n            \"text\": \"Issues of one sprint in columns.\"\n        },\n        {\n            \"icon\": \"actions-chart-bar\",\n            \"title\": \"Release board\",\n            \"text\": \"Issues grouped by TYPO3 version, 13.4 or 14.0.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <form class="info-card" action="#">
    <h3 class="section-title">Access</h3>
    <p class="text-muted">Who sees this board?</p>
    <div class="choice-cards" role="radiogroup" aria-label="Access">
                    <label class="choice-card">
                <input type="radio" name="board-access" value="everybody">
                <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-users"></use></svg></span></span></span>
                <span class="choice-card-text">
                    <strong>Everybody</strong>
                    <small>Anyone who opens the board, also without a login.</small>
                </span>
                <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
            </label>
                    <label class="choice-card">
                <input type="radio" name="board-access" value="restricted" checked="">
                <span class="choice-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lock"></use></svg></span></span></span>
                <span class="choice-card-text">
                    <strong>Restricted</strong>
                    <small>Only the people you pick, the managers and the admins.</small>
                </span>
                <span class="choice-card-check" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
            </label>
            </div>
    <div class="mt-3">
        <button type="submit" class="btn btn-primary btn-sm">Save board</button>
    </div>
</form>


`),
};
