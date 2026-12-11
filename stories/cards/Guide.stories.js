import { fragment } from '../helpers.js';

export default {
    title: "Cards/Guide",
    parameters: { docs: { description: { component: "A numbered step-by-step path with alternating dashed connectors.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`guide`)." } } },
};

export const Default = {
    name: "Guide",
    parameters: {"docs": {"description": {"story": "`.guide-item` with `data-number` shows the step number; odd and even items alternate sides. Each item holds up to two `.guide-item-content` blocks."}, "source": {"code": "<div class=\"guide\">\n            <div class=\"guide-item\" data-number=\"1\">\n            <div class=\"guide-item-inner\">\n                <div class=\"guide-item-content\">\n                    <h2>Create a forge account</h2>\n                    <p>Register at forge.typo3.org with your TYPO3.org account. You need it to report issues and to follow the progress of your changes.</p>\n                </div>\n                <div class=\"guide-item-content\">\n                    <p>Add your SSH public key in the account settings, so that you can push changes to Gerrit later.</p>\n                </div>\n            </div>\n        </div>\n            <div class=\"guide-item\" data-number=\"2\">\n            <div class=\"guide-item-inner\">\n                <div class=\"guide-item-content\">\n                    <h2>Clone the TYPO3 Core</h2>\n                    <p>Clone the repository from review.typo3.org and install the Git hooks. The commit-msg hook adds the Change-Id that Gerrit needs.</p>\n                </div>\n                <div class=\"guide-item-content\">\n                    <p>Use the main branch for new features and the 13.4 branch for bugfixes that should reach the current LTS.</p>\n                </div>\n            </div>\n        </div>\n            <div class=\"guide-item\" data-number=\"3\">\n            <div class=\"guide-item-inner\">\n                <div class=\"guide-item-content\">\n                    <h2>Pick an issue</h2>\n                    <p>Search the issue tracker for tasks labeled &quot;Easy&quot;, for example #105432 in the Backend category.</p>\n                </div>\n                <div class=\"guide-item-content\">\n                    <p>Leave a short comment on the issue, so that others know you are working on it.</p>\n                </div>\n            </div>\n        </div>\n            <div class=\"guide-item\" data-number=\"4\">\n            <div class=\"guide-item-inner\">\n                <div class=\"guide-item-content\">\n                    <h2>Write the patch</h2>\n                    <p>Keep the change small and focused. Add a unit or functional test that fails without your fix.</p>\n                </div>\n                <div class=\"guide-item-content\">\n                    <p>Follow the commit message rules: a prefix like [BUGFIX], an imperative summary and a Resolves line.</p>\n                </div>\n            </div>\n        </div>\n            <div class=\"guide-item\" data-number=\"5\">\n            <div class=\"guide-item-inner\">\n                <div class=\"guide-item-content\">\n                    <h2>Push to Gerrit</h2>\n                    <p>Push your commit to refs/for/main. Gerrit starts the CI pipeline and shows the result on your change.</p>\n                </div>\n                <div class=\"guide-item-content\">\n                    <p>Reviewers like Jane Doe or Lukas Berger will comment on it. Respond with a new patch set.</p>\n                </div>\n            </div>\n        </div>\n            <div class=\"guide-item\" data-number=\"6\">\n            <div class=\"guide-item-inner\">\n                <div class=\"guide-item-content\">\n                    <h2>Get it merged</h2>\n                    <p>After two positive votes and a green pipeline a core merger merges your change.</p>\n                </div>\n                <div class=\"guide-item-content\">\n                    <p>Your name appears in the release notes of the next TYPO3 version.</p>\n                </div>\n            </div>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"guide\">\n    {% for step in steps %}\n        <div class=\"guide-item\" data-number=\"{{ step.number }}\">\n            <div class=\"guide-item-inner\">\n                <div class=\"guide-item-content\">\n                    <h2>{{ step.title }}</h2>\n                    <p>{{ step.texts[0] }}</p>\n                </div>\n                <div class=\"guide-item-content\">\n                    <p>{{ step.texts[1] }}</p>\n                </div>\n            </div>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"steps\": [\n        {\n            \"number\": 1,\n            \"title\": \"Create a forge account\",\n            \"texts\": [\n                \"Register at forge.typo3.org with your TYPO3.org account. You need it to report issues and to follow the progress of your changes.\",\n                \"Add your SSH public key in the account settings, so that you can push changes to Gerrit later.\"\n            ]\n        },\n        {\n            \"number\": 2,\n            \"title\": \"Clone the TYPO3 Core\",\n            \"texts\": [\n                \"Clone the repository from review.typo3.org and install the Git hooks. The commit-msg hook adds the Change-Id that Gerrit needs.\",\n                \"Use the main branch for new features and the 13.4 branch for bugfixes that should reach the current LTS.\"\n            ]\n        },\n        {\n            \"number\": 3,\n            \"title\": \"Pick an issue\",\n            \"texts\": [\n                \"Search the issue tracker for tasks labeled \\\"Easy\\\", for example #105432 in the Backend category.\",\n                \"Leave a short comment on the issue, so that others know you are working on it.\"\n            ]\n        },\n        {\n            \"number\": 4,\n            \"title\": \"Write the patch\",\n            \"texts\": [\n                \"Keep the change small and focused. Add a unit or functional test that fails without your fix.\",\n                \"Follow the commit message rules: a prefix like [BUGFIX], an imperative summary and a Resolves line.\"\n            ]\n        },\n        {\n            \"number\": 5,\n            \"title\": \"Push to Gerrit\",\n            \"texts\": [\n                \"Push your commit to refs/for/main. Gerrit starts the CI pipeline and shows the result on your change.\",\n                \"Reviewers like Jane Doe or Lukas Berger will comment on it. Respond with a new patch set.\"\n            ]\n        },\n        {\n            \"number\": 6,\n            \"title\": \"Get it merged\",\n            \"texts\": [\n                \"After two positive votes and a green pipeline a core merger merges your change.\",\n                \"Your name appears in the release notes of the next TYPO3 version.\"\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="guide">
            <div class="guide-item" data-number="1">
            <div class="guide-item-inner">
                <div class="guide-item-content">
                    <h2>Create a forge account</h2>
                    <p>Register at forge.typo3.org with your TYPO3.org account. You need it to report issues and to follow the progress of your changes.</p>
                </div>
                <div class="guide-item-content">
                    <p>Add your SSH public key in the account settings, so that you can push changes to Gerrit later.</p>
                </div>
            </div>
        </div>
            <div class="guide-item" data-number="2">
            <div class="guide-item-inner">
                <div class="guide-item-content">
                    <h2>Clone the TYPO3 Core</h2>
                    <p>Clone the repository from review.typo3.org and install the Git hooks. The commit-msg hook adds the Change-Id that Gerrit needs.</p>
                </div>
                <div class="guide-item-content">
                    <p>Use the main branch for new features and the 13.4 branch for bugfixes that should reach the current LTS.</p>
                </div>
            </div>
        </div>
            <div class="guide-item" data-number="3">
            <div class="guide-item-inner">
                <div class="guide-item-content">
                    <h2>Pick an issue</h2>
                    <p>Search the issue tracker for tasks labeled "Easy", for example #105432 in the Backend category.</p>
                </div>
                <div class="guide-item-content">
                    <p>Leave a short comment on the issue, so that others know you are working on it.</p>
                </div>
            </div>
        </div>
            <div class="guide-item" data-number="4">
            <div class="guide-item-inner">
                <div class="guide-item-content">
                    <h2>Write the patch</h2>
                    <p>Keep the change small and focused. Add a unit or functional test that fails without your fix.</p>
                </div>
                <div class="guide-item-content">
                    <p>Follow the commit message rules: a prefix like [BUGFIX], an imperative summary and a Resolves line.</p>
                </div>
            </div>
        </div>
            <div class="guide-item" data-number="5">
            <div class="guide-item-inner">
                <div class="guide-item-content">
                    <h2>Push to Gerrit</h2>
                    <p>Push your commit to refs/for/main. Gerrit starts the CI pipeline and shows the result on your change.</p>
                </div>
                <div class="guide-item-content">
                    <p>Reviewers like Jane Doe or Lukas Berger will comment on it. Respond with a new patch set.</p>
                </div>
            </div>
        </div>
            <div class="guide-item" data-number="6">
            <div class="guide-item-inner">
                <div class="guide-item-content">
                    <h2>Get it merged</h2>
                    <p>After two positive votes and a green pipeline a core merger merges your change.</p>
                </div>
                <div class="guide-item-content">
                    <p>Your name appears in the release notes of the next TYPO3 version.</p>
                </div>
            </div>
        </div>
    </div>


`),
};
