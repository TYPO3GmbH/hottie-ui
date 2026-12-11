import { fragment } from '../helpers.js';

export default {
    title: "Cards/Account summary",
    parameters: { docs: { description: { component: "Who is signed in, at the start of a dashboard: a large avatar, the name and a line below it.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`accountsummary`)." } } },
};

export const Default = {
    name: "With a badge",
    parameters: {"docs": {"description": {"story": "`.account-summary` with `.account-summary-avatar` (an image and an optional badge or status pill on its lower edge) and `.account-summary-body` with `.account-summary-name` and `.account-summary-meta`."}, "source": {"code": "<div class=\"d-flex flex-column gap-4\">\n    <div class=\"account-summary\">\n        <div class=\"account-summary-avatar\">\n            <img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" alt=\"\" width=\"80\" height=\"80\">\n            <span class=\"badge bg-primary\">Partner</span>\n        </div>\n        <div class=\"account-summary-body\">\n            <p class=\"account-summary-name\">Jane Doe</p>\n            <p class=\"account-summary-meta\">jane.doe · Member since 2019</p>\n        </div>\n    </div>\n    <div class=\"account-summary\">\n        <div class=\"account-summary-avatar\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" alt=\"\" width=\"80\" height=\"80\"></div>\n        <div class=\"account-summary-body\">\n            <p class=\"account-summary-name\">Example Webagentur GmbH</p>\n            <p class=\"account-summary-meta\">Organization · 12 members</p>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-flex flex-column gap-4\">\n    <div class=\"account-summary\">\n        <div class=\"account-summary-avatar\">\n            <img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" alt=\"\" width=\"80\" height=\"80\">\n            <span class=\"badge bg-primary\">{{ account.badge }}</span>\n        </div>\n        <div class=\"account-summary-body\">\n            <p class=\"account-summary-name\">{{ account.name }}</p>\n            <p class=\"account-summary-meta\">{{ account.meta }}</p>\n        </div>\n    </div>\n    <div class=\"account-summary\">\n        <div class=\"account-summary-avatar\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" alt=\"\" width=\"80\" height=\"80\"></div>\n        <div class=\"account-summary-body\">\n            <p class=\"account-summary-name\">{{ organization.name }}</p>\n            <p class=\"account-summary-meta\">{{ organization.meta }}</p>\n        </div>\n    </div>\n</div>", "data": "{\n    \"account\": {\n        \"name\": \"Jane Doe\",\n        \"meta\": \"jane.doe · Member since 2019\",\n        \"badge\": \"Partner\"\n    },\n    \"organization\": {\n        \"name\": \"Example Webagentur GmbH\",\n        \"meta\": \"Organization · 12 members\"\n    }\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-column gap-4">
    <div class="account-summary">
        <div class="account-summary-avatar">
            <img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" alt="" width="80" height="80">
            <span class="badge bg-primary">Partner</span>
        </div>
        <div class="account-summary-body">
            <p class="account-summary-name">Jane Doe</p>
            <p class="account-summary-meta">jane.doe · Member since 2019</p>
        </div>
    </div>
    <div class="account-summary">
        <div class="account-summary-avatar"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" alt="" width="80" height="80"></div>
        <div class="account-summary-body">
            <p class="account-summary-name">Example Webagentur GmbH</p>
            <p class="account-summary-meta">Organization · 12 members</p>
        </div>
    </div>
</div>


`),
};
