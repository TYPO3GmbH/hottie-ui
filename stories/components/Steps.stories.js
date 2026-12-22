import { fragment } from '../helpers.js';

export default {
    title: "Components/Steps",
    parameters: { docs: { description: { component: "The steps of a wizard, numbered cards for a process and the steps of a guide." } } },
};

export const Steps = {
    name: "Steps",
    parameters: {"docs": {"description": {"story": "`.step` with `.is-done` and `.is-current`; the others are upcoming."}, "source": {"code": "<ol class=\"steps\">\n            <li class=\"step is-done\">\n            <span class=\"step-number\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>Describe\n        </li>\n            <li class=\"step is-current\" aria-current=\"step\">\n            <span class=\"step-number\">2</span>Check for duplicates\n        </li>\n            <li class=\"step\">\n            <span class=\"step-number\">3</span>Send\n        </li>\n    </ol>", "language": "html"}}, "hottie": {"twig": "<ol class=\"steps\">\n    {% for step in steps %}\n        <li class=\"step{{ step.state ? ' is-' ~ step.state }}\"{% if step.state == 'current' %} aria-current=\"step\"{% endif %}>\n            <span class=\"step-number\">{% if step.state == 'done' %}{{ icon('actions-check') }}{% else %}{{ loop.index }}{% endif %}</span>{{ step.label }}\n        </li>\n    {% endfor %}\n</ol>", "data": "{\n    \"steps\": [\n        {\n            \"label\": \"Describe\",\n            \"state\": \"done\"\n        },\n        {\n            \"label\": \"Check for duplicates\",\n            \"state\": \"current\"\n        },\n        {\n            \"label\": \"Send\",\n            \"state\": null\n        }\n    ],\n    \"cards\": [\n        {\n            \"icon\": \"actions-book\",\n            \"title\": \"Read the guides\",\n            \"text\": \"Learn how the TYPO3 core is developed before you start.\",\n            \"link\": \"To the guides\"\n        },\n        {\n            \"icon\": \"actions-search\",\n            \"title\": \"Pick an issue\",\n            \"text\": \"Start with an issue marked as a good first issue.\",\n            \"link\": \"Find an issue\"\n        },\n        {\n            \"icon\": \"actions-code\",\n            \"title\": \"Push a change\",\n            \"text\": \"Send your patch to Gerrit and add the issue number.\",\n            \"link\": \"Set up Gerrit\"\n        },\n        {\n            \"icon\": \"actions-check\",\n            \"title\": \"Get it merged\",\n            \"text\": \"Reviewers test and vote until the change is merged.\",\n            \"link\": \"How reviews work\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ol class="steps">
            <li class="step is-done">
            <span class="step-number"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>Describe
        </li>
            <li class="step is-current" aria-current="step">
            <span class="step-number">2</span>Check for duplicates
        </li>
            <li class="step">
            <span class="step-number">3</span>Send
        </li>
    </ol>


`),
};

export const Cards = {
    name: "Step cards",
    parameters: {"docs": {"description": {"story": "`.step-cards` is a list of info cards with numbered tiles, four in a row."}, "source": {"code": "<ol class=\"step-cards\">\n            <li class=\"info-card\">\n            <span class=\"info-card-tile is-number\" aria-hidden=\"true\">1</span>\n            <h3 class=\"info-card-title\">Read the guides</h3>\n            <p class=\"info-card-text\">Learn how the TYPO3 core is developed before you start.</p>\n            <a class=\"info-card-link\" href=\"#\">To the guides <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right\"></use></svg></span></span></a>\n        </li>\n            <li class=\"info-card\">\n            <span class=\"info-card-tile is-number\" aria-hidden=\"true\">2</span>\n            <h3 class=\"info-card-title\">Pick an issue</h3>\n            <p class=\"info-card-text\">Start with an issue marked as a good first issue.</p>\n            <a class=\"info-card-link\" href=\"#\">Find an issue <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right\"></use></svg></span></span></a>\n        </li>\n            <li class=\"info-card\">\n            <span class=\"info-card-tile is-number\" aria-hidden=\"true\">3</span>\n            <h3 class=\"info-card-title\">Push a change</h3>\n            <p class=\"info-card-text\">Send your patch to Gerrit and add the issue number.</p>\n            <a class=\"info-card-link\" href=\"#\">Set up Gerrit <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right\"></use></svg></span></span></a>\n        </li>\n            <li class=\"info-card\">\n            <span class=\"info-card-tile is-number\" aria-hidden=\"true\">4</span>\n            <h3 class=\"info-card-title\">Get it merged</h3>\n            <p class=\"info-card-text\">Reviewers test and vote until the change is merged.</p>\n            <a class=\"info-card-link\" href=\"#\">How reviews work <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right\"></use></svg></span></span></a>\n        </li>\n    </ol>", "language": "html"}}, "hottie": {"twig": "<ol class=\"step-cards\">\n    {% for card in cards %}\n        <li class=\"info-card\">\n            <span class=\"info-card-tile is-number\" aria-hidden=\"true\">{{ loop.index }}</span>\n            <h3 class=\"info-card-title\">{{ card.title }}</h3>\n            <p class=\"info-card-text\">{{ card.text }}</p>\n            <a class=\"info-card-link\" href=\"#\">{{ card.link }} {{ icon('actions-arrow-right') }}</a>\n        </li>\n    {% endfor %}\n</ol>", "data": "{\n    \"steps\": [\n        {\n            \"label\": \"Describe\",\n            \"state\": \"done\"\n        },\n        {\n            \"label\": \"Check for duplicates\",\n            \"state\": \"current\"\n        },\n        {\n            \"label\": \"Send\",\n            \"state\": null\n        }\n    ],\n    \"cards\": [\n        {\n            \"icon\": \"actions-book\",\n            \"title\": \"Read the guides\",\n            \"text\": \"Learn how the TYPO3 core is developed before you start.\",\n            \"link\": \"To the guides\"\n        },\n        {\n            \"icon\": \"actions-search\",\n            \"title\": \"Pick an issue\",\n            \"text\": \"Start with an issue marked as a good first issue.\",\n            \"link\": \"Find an issue\"\n        },\n        {\n            \"icon\": \"actions-code\",\n            \"title\": \"Push a change\",\n            \"text\": \"Send your patch to Gerrit and add the issue number.\",\n            \"link\": \"Set up Gerrit\"\n        },\n        {\n            \"icon\": \"actions-check\",\n            \"title\": \"Get it merged\",\n            \"text\": \"Reviewers test and vote until the change is merged.\",\n            \"link\": \"How reviews work\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ol class="step-cards">
            <li class="info-card">
            <span class="info-card-tile is-number" aria-hidden="true">1</span>
            <h3 class="info-card-title">Read the guides</h3>
            <p class="info-card-text">Learn how the TYPO3 core is developed before you start.</p>
            <a class="info-card-link" href="#">To the guides <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right"></use></svg></span></span></a>
        </li>
            <li class="info-card">
            <span class="info-card-tile is-number" aria-hidden="true">2</span>
            <h3 class="info-card-title">Pick an issue</h3>
            <p class="info-card-text">Start with an issue marked as a good first issue.</p>
            <a class="info-card-link" href="#">Find an issue <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right"></use></svg></span></span></a>
        </li>
            <li class="info-card">
            <span class="info-card-tile is-number" aria-hidden="true">3</span>
            <h3 class="info-card-title">Push a change</h3>
            <p class="info-card-text">Send your patch to Gerrit and add the issue number.</p>
            <a class="info-card-link" href="#">Set up Gerrit <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right"></use></svg></span></span></a>
        </li>
            <li class="info-card">
            <span class="info-card-tile is-number" aria-hidden="true">4</span>
            <h3 class="info-card-title">Get it merged</h3>
            <p class="info-card-text">Reviewers test and vote until the change is merged.</p>
            <a class="info-card-link" href="#">How reviews work <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right"></use></svg></span></span></a>
        </li>
    </ol>


`),
};

export const CardsIcons = {
    name: "Step cards with icons",
    parameters: {"docs": {"description": {"story": "The tiles can show icons instead of numbers."}, "source": {"code": "<ol class=\"step-cards\">\n            <li class=\"info-card\">\n            <span class=\"info-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span></span>\n            <h3 class=\"info-card-title\">Read the guides</h3>\n            <p class=\"info-card-text\">Learn how the TYPO3 core is developed before you start.</p>\n        </li>\n            <li class=\"info-card\">\n            <span class=\"info-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span></span>\n            <h3 class=\"info-card-title\">Pick an issue</h3>\n            <p class=\"info-card-text\">Start with an issue marked as a good first issue.</p>\n        </li>\n            <li class=\"info-card\">\n            <span class=\"info-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code\"></use></svg></span></span></span>\n            <h3 class=\"info-card-title\">Push a change</h3>\n            <p class=\"info-card-text\">Send your patch to Gerrit and add the issue number.</p>\n        </li>\n            <li class=\"info-card\">\n            <span class=\"info-card-tile\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n            <h3 class=\"info-card-title\">Get it merged</h3>\n            <p class=\"info-card-text\">Reviewers test and vote until the change is merged.</p>\n        </li>\n    </ol>", "language": "html"}}, "hottie": {"twig": "<ol class=\"step-cards\">\n    {% for card in cards %}\n        <li class=\"info-card\">\n            <span class=\"info-card-tile\" aria-hidden=\"true\">{{ icon(card.icon) }}</span>\n            <h3 class=\"info-card-title\">{{ card.title }}</h3>\n            <p class=\"info-card-text\">{{ card.text }}</p>\n        </li>\n    {% endfor %}\n</ol>", "data": "{\n    \"steps\": [\n        {\n            \"label\": \"Describe\",\n            \"state\": \"done\"\n        },\n        {\n            \"label\": \"Check for duplicates\",\n            \"state\": \"current\"\n        },\n        {\n            \"label\": \"Send\",\n            \"state\": null\n        }\n    ],\n    \"cards\": [\n        {\n            \"icon\": \"actions-book\",\n            \"title\": \"Read the guides\",\n            \"text\": \"Learn how the TYPO3 core is developed before you start.\",\n            \"link\": \"To the guides\"\n        },\n        {\n            \"icon\": \"actions-search\",\n            \"title\": \"Pick an issue\",\n            \"text\": \"Start with an issue marked as a good first issue.\",\n            \"link\": \"Find an issue\"\n        },\n        {\n            \"icon\": \"actions-code\",\n            \"title\": \"Push a change\",\n            \"text\": \"Send your patch to Gerrit and add the issue number.\",\n            \"link\": \"Set up Gerrit\"\n        },\n        {\n            \"icon\": \"actions-check\",\n            \"title\": \"Get it merged\",\n            \"text\": \"Reviewers test and vote until the change is merged.\",\n            \"link\": \"How reviews work\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ol class="step-cards">
            <li class="info-card">
            <span class="info-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span></span>
            <h3 class="info-card-title">Read the guides</h3>
            <p class="info-card-text">Learn how the TYPO3 core is developed before you start.</p>
        </li>
            <li class="info-card">
            <span class="info-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span></span>
            <h3 class="info-card-title">Pick an issue</h3>
            <p class="info-card-text">Start with an issue marked as a good first issue.</p>
        </li>
            <li class="info-card">
            <span class="info-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code"></use></svg></span></span></span>
            <h3 class="info-card-title">Push a change</h3>
            <p class="info-card-text">Send your patch to Gerrit and add the issue number.</p>
        </li>
            <li class="info-card">
            <span class="info-card-tile" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
            <h3 class="info-card-title">Get it merged</h3>
            <p class="info-card-text">Reviewers test and vote until the change is merged.</p>
        </li>
    </ol>


`),
};

export const GuideSteps = {
    name: "Guide steps",
    parameters: { docs: { description: { story: "`ol.guide-steps` for the steps of a guide, joined by a line. A step takes text, lists, code and images; its first paragraph is the title when more follows. `start` and `value` of the list count." } } },
    render: () => `
<ol class="guide-steps">
    <li>
        <p>Create an event class</p>
        <p>It is a plain PHP object with getters for the properties that never change and setters for the others.</p>
    </li>
    <li>
        <p>Dispatch the event</p>
        <p>Call the event dispatcher where others may step in:</p>
        <ul>
            <li>before the data is saved</li>
            <li>after the data is saved</li>
        </ul>
    </li>
    <li>
        <p>Describe it in the manual</p>
        <p>Say what the event is for and what it can change.</p>
    </li>
</ol>
<p>The list goes on after a paragraph:</p>
<ol class="guide-steps" start="4">
    <li>Clear the caches.</li>
    <li>Open the page and check the result.</li>
</ol>`,
};
