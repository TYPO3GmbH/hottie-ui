import { fragment } from '../helpers.js';

export default {
    title: "Lists & data/Change list",
    parameters: { docs: { description: { component: "The changes of a release, one per line, with their type and the hash of the commit.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`changelist`)." } } },
};

export const Default = {
    name: "Changes of a release",
    parameters: {"docs": {"description": {"story": "`.change-list` of `.change-list-item`: a tag label for the type, `.change-list-subject` and `code.change-list-hash`."}, "source": {"code": "<ul class=\"change-list\">\n            <li class=\"change-list-item\">\n            <span class=\"tag-label tag-label-feature\">Feature</span>\n            <span class=\"change-list-subject\">Allow site sets to declare the content area of a page</span>\n            <code class=\"change-list-hash\">a1b2c3d</code>\n        </li>\n            <li class=\"change-list-item\">\n            <span class=\"tag-label tag-label-bugfix\">Bugfix</span>\n            <span class=\"change-list-subject\">Keep the sorting of file lists after an upload</span>\n            <code class=\"change-list-hash\">e4f5a6b</code>\n        </li>\n            <li class=\"change-list-item\">\n            <span class=\"tag-label tag-label-bugfix\">Bugfix</span>\n            <span class=\"change-list-subject\">Escape the title of a content element in the page module preview</span>\n            <code class=\"change-list-hash\">7c8d9e0</code>\n        </li>\n            <li class=\"change-list-item\">\n            <span class=\"tag-label tag-label-task\">Task</span>\n            <span class=\"change-list-subject\">Raise the minimum version of doctrine/dbal</span>\n            <code class=\"change-list-hash\">f1a2b3c</code>\n        </li>\n            <li class=\"change-list-item\">\n            <span class=\"tag-label tag-label-task\">Release</span>\n            <span class=\"change-list-subject\">Release of TYPO3 13.4.22</span>\n            <code class=\"change-list-hash\">d4e5f6a</code>\n        </li>\n    </ul>", "language": "html"}}, "hottie": {"twig": "<ul class=\"change-list\">\n    {% for change in changes %}\n        <li class=\"change-list-item\">\n            <span class=\"tag-label tag-label-{{ change.type }}\">{{ change.label }}</span>\n            <span class=\"change-list-subject\">{{ change.subject }}</span>\n            <code class=\"change-list-hash\">{{ change.hash }}</code>\n        </li>\n    {% endfor %}\n</ul>", "data": "{\n    \"changes\": [\n        {\n            \"type\": \"feature\",\n            \"label\": \"Feature\",\n            \"subject\": \"Allow site sets to declare the content area of a page\",\n            \"hash\": \"a1b2c3d\"\n        },\n        {\n            \"type\": \"bugfix\",\n            \"label\": \"Bugfix\",\n            \"subject\": \"Keep the sorting of file lists after an upload\",\n            \"hash\": \"e4f5a6b\"\n        },\n        {\n            \"type\": \"bugfix\",\n            \"label\": \"Bugfix\",\n            \"subject\": \"Escape the title of a content element in the page module preview\",\n            \"hash\": \"7c8d9e0\"\n        },\n        {\n            \"type\": \"task\",\n            \"label\": \"Task\",\n            \"subject\": \"Raise the minimum version of doctrine/dbal\",\n            \"hash\": \"f1a2b3c\"\n        },\n        {\n            \"type\": \"task\",\n            \"label\": \"Release\",\n            \"subject\": \"Release of TYPO3 13.4.22\",\n            \"hash\": \"d4e5f6a\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ul class="change-list">
            <li class="change-list-item">
            <span class="tag-label tag-label-feature">Feature</span>
            <span class="change-list-subject">Allow site sets to declare the content area of a page</span>
            <code class="change-list-hash">a1b2c3d</code>
        </li>
            <li class="change-list-item">
            <span class="tag-label tag-label-bugfix">Bugfix</span>
            <span class="change-list-subject">Keep the sorting of file lists after an upload</span>
            <code class="change-list-hash">e4f5a6b</code>
        </li>
            <li class="change-list-item">
            <span class="tag-label tag-label-bugfix">Bugfix</span>
            <span class="change-list-subject">Escape the title of a content element in the page module preview</span>
            <code class="change-list-hash">7c8d9e0</code>
        </li>
            <li class="change-list-item">
            <span class="tag-label tag-label-task">Task</span>
            <span class="change-list-subject">Raise the minimum version of doctrine/dbal</span>
            <code class="change-list-hash">f1a2b3c</code>
        </li>
            <li class="change-list-item">
            <span class="tag-label tag-label-task">Release</span>
            <span class="change-list-subject">Release of TYPO3 13.4.22</span>
            <code class="change-list-hash">d4e5f6a</code>
        </li>
    </ul>


`),
};
