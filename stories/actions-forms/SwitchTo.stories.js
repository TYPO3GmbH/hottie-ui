import { fragment } from '../helpers.js';

export default {
    title: "Actions & forms/Switch to",
    parameters: { docs: { description: { component: "Shows from which account to which one a switch goes.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`switchto`)." } } },
};

export const Default = {
    name: "Organization to user",
    parameters: {"docs": {"description": {"story": "`.switchto` holds two `.switchto-user` boxes with avatar, name and type, and a `.switchto-indicator` between them. Below `md` they stack. my.typo3.org asks with it to switch from an organization to the personal account."}, "source": {"code": "<div class=\"card\">\n    <div class=\"card-body text-center py-md-5\">\n        <h3>Access management for personal users</h3>\n        <p style=\"max-width: 500px; margin: 0 auto;\">\n            Since access tokens and keys are personal you will need to switch\n            into user context in order to manage your access tokens/keys.\n        </p>\n        <div class=\"switchto my-4\">\n            <div class=\"switchto-user switchto-user-from\">\n                <div class=\"switchto-user-avatar\"><img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"50\" height=\"50\" alt=\"\"></div>\n                <div class=\"switchto-user-name\">TYPO3 GmbH</div>\n                <div class=\"switchto-user-type\">Organization</div>\n            </div>\n            <div class=\"switchto-indicator\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span>\n            </div>\n            <div class=\"switchto-user switchto-user-to\">\n                <div class=\"switchto-user-avatar\"><img class=\"avatar\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" width=\"50\" height=\"50\" alt=\"\"></div>\n                <div class=\"switchto-user-name\">Jane Doe</div>\n                <div class=\"switchto-user-type\">User</div>\n            </div>\n        </div>\n        <a href=\"#\" class=\"btn btn-secondary\">Switch to User</a>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"card\">\n    <div class=\"card-body text-center py-md-5\">\n        <h3>Access management for personal users</h3>\n        <p style=\"max-width: 500px; margin: 0 auto;\">\n            Since access tokens and keys are personal you will need to switch\n            into user context in order to manage your access tokens/keys.\n        </p>\n        <div class=\"switchto my-4\">\n            <div class=\"switchto-user switchto-user-from\">\n                <div class=\"switchto-user-avatar\"><img class=\"avatar\" src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" width=\"50\" height=\"50\" alt=\"\"></div>\n                <div class=\"switchto-user-name\">{{ from.name }}</div>\n                <div class=\"switchto-user-type\">{{ from.type }}</div>\n            </div>\n            <div class=\"switchto-indicator\">\n                {{ icon('actions-chevron-right') }}\n            </div>\n            <div class=\"switchto-user switchto-user-to\">\n                <div class=\"switchto-user-avatar\"><img class=\"avatar\" src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" width=\"50\" height=\"50\" alt=\"\"></div>\n                <div class=\"switchto-user-name\">{{ to.name }}</div>\n                <div class=\"switchto-user-type\">{{ to.type }}</div>\n            </div>\n        </div>\n        <a href=\"#\" class=\"btn btn-secondary\">Switch to User</a>\n    </div>\n</div>", "data": "{\n    \"from\": {\n        \"name\": \"TYPO3 GmbH\",\n        \"type\": \"Organization\"\n    },\n    \"to\": {\n        \"name\": \"Jane Doe\",\n        \"type\": \"User\"\n    }\n}"}},
    render: () => fragment(`
                <div class="card">
    <div class="card-body text-center py-md-5">
        <h3>Access management for personal users</h3>
        <p style="max-width: 500px; margin: 0 auto;">
            Since access tokens and keys are personal you will need to switch
            into user context in order to manage your access tokens/keys.
        </p>
        <div class="switchto my-4">
            <div class="switchto-user switchto-user-from">
                <div class="switchto-user-avatar"><img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="50" height="50" alt=""></div>
                <div class="switchto-user-name">TYPO3 GmbH</div>
                <div class="switchto-user-type">Organization</div>
            </div>
            <div class="switchto-indicator">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span>
            </div>
            <div class="switchto-user switchto-user-to">
                <div class="switchto-user-avatar"><img class="avatar" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" width="50" height="50" alt=""></div>
                <div class="switchto-user-name">Jane Doe</div>
                <div class="switchto-user-type">User</div>
            </div>
        </div>
        <a href="#" class="btn btn-secondary">Switch to User</a>
    </div>
</div>


`),
};
