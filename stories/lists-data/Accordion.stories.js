import { fragment } from '../helpers.js';

export default {
    title: "Lists & data/Accordion",
    parameters: { docs: { description: { component: "Collapsible sections that show one answer at a time, for FAQs and long settings pages.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`accordion`)." } } },
};

export const Default = {
    name: "Default",
    parameters: {"docs": {"description": {"story": "`.accordion` with `.accordion-item`, `.accordion-header` and `.accordion-button`. `data-bs-parent` closes the other items."}, "source": {"code": "<div class=\"accordion\" id=\"accordionBasic\">\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionBasic-heading-1\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionBasic-collapse-1\" aria-expanded=\"false\" aria-controls=\"accordionBasic-collapse-1\">\n                    How do I report a bug in the TYPO3 Core?\n                </button>\n            </h2>\n            <div id=\"accordionBasic-collapse-1\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionBasic-heading-1\" data-bs-parent=\"#accordionBasic\">\n                <div class=\"accordion-body\">Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker &quot;Bug&quot;, name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.</div>\n            </div>\n        </div>\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionBasic-heading-2\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionBasic-collapse-2\" aria-expanded=\"false\" aria-controls=\"accordionBasic-collapse-2\">\n                    Which TYPO3 versions receive bugfixes?\n                </button>\n            </h2>\n            <div id=\"accordionBasic-collapse-2\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionBasic-heading-2\" data-bs-parent=\"#accordionBasic\">\n                <div class=\"accordion-body\">Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.</div>\n            </div>\n        </div>\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionBasic-heading-3\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionBasic-collapse-3\" aria-expanded=\"false\" aria-controls=\"accordionBasic-collapse-3\">\n                    How can I get my change reviewed?\n                </button>\n            </h2>\n            <div id=\"accordionBasic-collapse-3\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionBasic-heading-3\" data-bs-parent=\"#accordionBasic\">\n                <div class=\"accordion-body\">Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.</div>\n            </div>\n        </div>\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionBasic-heading-4\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionBasic-collapse-4\" aria-expanded=\"false\" aria-controls=\"accordionBasic-collapse-4\">\n                    What happens to a change that conflicts with the main branch?\n                </button>\n            </h2>\n            <div id=\"accordionBasic-collapse-4\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionBasic-heading-4\" data-bs-parent=\"#accordionBasic\">\n                <div class=\"accordion-body\">Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.</div>\n            </div>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"accordion\" id=\"accordionBasic\">\n    {% for item in items %}\n        <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionBasic-heading-{{ loop.index }}\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionBasic-collapse-{{ loop.index }}\" aria-expanded=\"false\" aria-controls=\"accordionBasic-collapse-{{ loop.index }}\">\n                    {{ item.title }}\n                </button>\n            </h2>\n            <div id=\"accordionBasic-collapse-{{ loop.index }}\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionBasic-heading-{{ loop.index }}\" data-bs-parent=\"#accordionBasic\">\n                <div class=\"accordion-body\">{{ item.content }}</div>\n            </div>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"items\": [\n        {\n            \"title\": \"How do I report a bug in the TYPO3 Core?\",\n            \"content\": \"Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker \\\"Bug\\\", name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.\"\n        },\n        {\n            \"title\": \"Which TYPO3 versions receive bugfixes?\",\n            \"content\": \"Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.\"\n        },\n        {\n            \"title\": \"How can I get my change reviewed?\",\n            \"content\": \"Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.\"\n        },\n        {\n            \"title\": \"What happens to a change that conflicts with the main branch?\",\n            \"content\": \"Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="accordion" id="accordionBasic">
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionBasic-heading-1">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionBasic-collapse-1" aria-expanded="false" aria-controls="accordionBasic-collapse-1">
                    How do I report a bug in the TYPO3 Core?
                </button>
            </h2>
            <div id="accordionBasic-collapse-1" class="accordion-collapse collapse" aria-labelledby="accordionBasic-heading-1" data-bs-parent="#accordionBasic">
                <div class="accordion-body">Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker "Bug", name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.</div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionBasic-heading-2">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionBasic-collapse-2" aria-expanded="false" aria-controls="accordionBasic-collapse-2">
                    Which TYPO3 versions receive bugfixes?
                </button>
            </h2>
            <div id="accordionBasic-collapse-2" class="accordion-collapse collapse" aria-labelledby="accordionBasic-heading-2" data-bs-parent="#accordionBasic">
                <div class="accordion-body">Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.</div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionBasic-heading-3">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionBasic-collapse-3" aria-expanded="false" aria-controls="accordionBasic-collapse-3">
                    How can I get my change reviewed?
                </button>
            </h2>
            <div id="accordionBasic-collapse-3" class="accordion-collapse collapse" aria-labelledby="accordionBasic-heading-3" data-bs-parent="#accordionBasic">
                <div class="accordion-body">Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.</div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionBasic-heading-4">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionBasic-collapse-4" aria-expanded="false" aria-controls="accordionBasic-collapse-4">
                    What happens to a change that conflicts with the main branch?
                </button>
            </h2>
            <div id="accordionBasic-collapse-4" class="accordion-collapse collapse" aria-labelledby="accordionBasic-heading-4" data-bs-parent="#accordionBasic">
                <div class="accordion-body">Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.</div>
            </div>
        </div>
    </div>


`),
};

export const Flush = {
    name: "Flush",
    parameters: {"docs": {"description": {"story": "`.accordion-flush` removes the outer border and the rounded corners."}, "source": {"code": "<div class=\"accordion accordion-flush\" id=\"accordionFlush\">\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionFlush-heading-1\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionFlush-collapse-1\" aria-expanded=\"false\" aria-controls=\"accordionFlush-collapse-1\">\n                    How do I report a bug in the TYPO3 Core?\n                </button>\n            </h2>\n            <div id=\"accordionFlush-collapse-1\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionFlush-heading-1\" data-bs-parent=\"#accordionFlush\">\n                <div class=\"accordion-body\">Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker &quot;Bug&quot;, name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.</div>\n            </div>\n        </div>\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionFlush-heading-2\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionFlush-collapse-2\" aria-expanded=\"false\" aria-controls=\"accordionFlush-collapse-2\">\n                    Which TYPO3 versions receive bugfixes?\n                </button>\n            </h2>\n            <div id=\"accordionFlush-collapse-2\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionFlush-heading-2\" data-bs-parent=\"#accordionFlush\">\n                <div class=\"accordion-body\">Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.</div>\n            </div>\n        </div>\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionFlush-heading-3\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionFlush-collapse-3\" aria-expanded=\"false\" aria-controls=\"accordionFlush-collapse-3\">\n                    How can I get my change reviewed?\n                </button>\n            </h2>\n            <div id=\"accordionFlush-collapse-3\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionFlush-heading-3\" data-bs-parent=\"#accordionFlush\">\n                <div class=\"accordion-body\">Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.</div>\n            </div>\n        </div>\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionFlush-heading-4\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionFlush-collapse-4\" aria-expanded=\"false\" aria-controls=\"accordionFlush-collapse-4\">\n                    What happens to a change that conflicts with the main branch?\n                </button>\n            </h2>\n            <div id=\"accordionFlush-collapse-4\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionFlush-heading-4\" data-bs-parent=\"#accordionFlush\">\n                <div class=\"accordion-body\">Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.</div>\n            </div>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"accordion accordion-flush\" id=\"accordionFlush\">\n    {% for item in items %}\n        <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionFlush-heading-{{ loop.index }}\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionFlush-collapse-{{ loop.index }}\" aria-expanded=\"false\" aria-controls=\"accordionFlush-collapse-{{ loop.index }}\">\n                    {{ item.title }}\n                </button>\n            </h2>\n            <div id=\"accordionFlush-collapse-{{ loop.index }}\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionFlush-heading-{{ loop.index }}\" data-bs-parent=\"#accordionFlush\">\n                <div class=\"accordion-body\">{{ item.content }}</div>\n            </div>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"items\": [\n        {\n            \"title\": \"How do I report a bug in the TYPO3 Core?\",\n            \"content\": \"Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker \\\"Bug\\\", name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.\"\n        },\n        {\n            \"title\": \"Which TYPO3 versions receive bugfixes?\",\n            \"content\": \"Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.\"\n        },\n        {\n            \"title\": \"How can I get my change reviewed?\",\n            \"content\": \"Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.\"\n        },\n        {\n            \"title\": \"What happens to a change that conflicts with the main branch?\",\n            \"content\": \"Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="accordion accordion-flush" id="accordionFlush">
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionFlush-heading-1">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionFlush-collapse-1" aria-expanded="false" aria-controls="accordionFlush-collapse-1">
                    How do I report a bug in the TYPO3 Core?
                </button>
            </h2>
            <div id="accordionFlush-collapse-1" class="accordion-collapse collapse" aria-labelledby="accordionFlush-heading-1" data-bs-parent="#accordionFlush">
                <div class="accordion-body">Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker "Bug", name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.</div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionFlush-heading-2">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionFlush-collapse-2" aria-expanded="false" aria-controls="accordionFlush-collapse-2">
                    Which TYPO3 versions receive bugfixes?
                </button>
            </h2>
            <div id="accordionFlush-collapse-2" class="accordion-collapse collapse" aria-labelledby="accordionFlush-heading-2" data-bs-parent="#accordionFlush">
                <div class="accordion-body">Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.</div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionFlush-heading-3">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionFlush-collapse-3" aria-expanded="false" aria-controls="accordionFlush-collapse-3">
                    How can I get my change reviewed?
                </button>
            </h2>
            <div id="accordionFlush-collapse-3" class="accordion-collapse collapse" aria-labelledby="accordionFlush-heading-3" data-bs-parent="#accordionFlush">
                <div class="accordion-body">Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.</div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionFlush-heading-4">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionFlush-collapse-4" aria-expanded="false" aria-controls="accordionFlush-collapse-4">
                    What happens to a change that conflicts with the main branch?
                </button>
            </h2>
            <div id="accordionFlush-collapse-4" class="accordion-collapse collapse" aria-labelledby="accordionFlush-heading-4" data-bs-parent="#accordionFlush">
                <div class="accordion-body">Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.</div>
            </div>
        </div>
    </div>


`),
};

export const Custom = {
    name: "Custom",
    parameters: {"docs": {"description": {"story": "`.accordion-custom` shows the items as separated rows."}, "source": {"code": "<div class=\"accordion accordion-custom\" id=\"accordionCustom\">\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionCustom-heading-1\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionCustom-collapse-1\" aria-expanded=\"false\" aria-controls=\"accordionCustom-collapse-1\">\n                    How do I report a bug in the TYPO3 Core?\n                </button>\n            </h2>\n            <div id=\"accordionCustom-collapse-1\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCustom-heading-1\" data-bs-parent=\"#accordionCustom\">\n                <div class=\"accordion-body\">Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker &quot;Bug&quot;, name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.</div>\n            </div>\n        </div>\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionCustom-heading-2\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionCustom-collapse-2\" aria-expanded=\"false\" aria-controls=\"accordionCustom-collapse-2\">\n                    Which TYPO3 versions receive bugfixes?\n                </button>\n            </h2>\n            <div id=\"accordionCustom-collapse-2\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCustom-heading-2\" data-bs-parent=\"#accordionCustom\">\n                <div class=\"accordion-body\">Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.</div>\n            </div>\n        </div>\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionCustom-heading-3\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionCustom-collapse-3\" aria-expanded=\"false\" aria-controls=\"accordionCustom-collapse-3\">\n                    How can I get my change reviewed?\n                </button>\n            </h2>\n            <div id=\"accordionCustom-collapse-3\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCustom-heading-3\" data-bs-parent=\"#accordionCustom\">\n                <div class=\"accordion-body\">Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.</div>\n            </div>\n        </div>\n            <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionCustom-heading-4\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionCustom-collapse-4\" aria-expanded=\"false\" aria-controls=\"accordionCustom-collapse-4\">\n                    What happens to a change that conflicts with the main branch?\n                </button>\n            </h2>\n            <div id=\"accordionCustom-collapse-4\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCustom-heading-4\" data-bs-parent=\"#accordionCustom\">\n                <div class=\"accordion-body\">Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.</div>\n            </div>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"accordion accordion-custom\" id=\"accordionCustom\">\n    {% for item in items %}\n        <div class=\"accordion-item\">\n            <h2 class=\"accordion-header\" id=\"accordionCustom-heading-{{ loop.index }}\">\n                <button class=\"accordion-button collapsed\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#accordionCustom-collapse-{{ loop.index }}\" aria-expanded=\"false\" aria-controls=\"accordionCustom-collapse-{{ loop.index }}\">\n                    {{ item.title }}\n                </button>\n            </h2>\n            <div id=\"accordionCustom-collapse-{{ loop.index }}\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCustom-heading-{{ loop.index }}\" data-bs-parent=\"#accordionCustom\">\n                <div class=\"accordion-body\">{{ item.content }}</div>\n            </div>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"items\": [\n        {\n            \"title\": \"How do I report a bug in the TYPO3 Core?\",\n            \"content\": \"Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker \\\"Bug\\\", name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.\"\n        },\n        {\n            \"title\": \"Which TYPO3 versions receive bugfixes?\",\n            \"content\": \"Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.\"\n        },\n        {\n            \"title\": \"How can I get my change reviewed?\",\n            \"content\": \"Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.\"\n        },\n        {\n            \"title\": \"What happens to a change that conflicts with the main branch?\",\n            \"content\": \"Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="accordion accordion-custom" id="accordionCustom">
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionCustom-heading-1">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionCustom-collapse-1" aria-expanded="false" aria-controls="accordionCustom-collapse-1">
                    How do I report a bug in the TYPO3 Core?
                </button>
            </h2>
            <div id="accordionCustom-collapse-1" class="accordion-collapse collapse" aria-labelledby="accordionCustom-heading-1" data-bs-parent="#accordionCustom">
                <div class="accordion-body">Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker "Bug", name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.</div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionCustom-heading-2">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionCustom-collapse-2" aria-expanded="false" aria-controls="accordionCustom-collapse-2">
                    Which TYPO3 versions receive bugfixes?
                </button>
            </h2>
            <div id="accordionCustom-collapse-2" class="accordion-collapse collapse" aria-labelledby="accordionCustom-heading-2" data-bs-parent="#accordionCustom">
                <div class="accordion-body">Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.</div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionCustom-heading-3">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionCustom-collapse-3" aria-expanded="false" aria-controls="accordionCustom-collapse-3">
                    How can I get my change reviewed?
                </button>
            </h2>
            <div id="accordionCustom-collapse-3" class="accordion-collapse collapse" aria-labelledby="accordionCustom-heading-3" data-bs-parent="#accordionCustom">
                <div class="accordion-body">Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.</div>
            </div>
        </div>
            <div class="accordion-item">
            <h2 class="accordion-header" id="accordionCustom-heading-4">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordionCustom-collapse-4" aria-expanded="false" aria-controls="accordionCustom-collapse-4">
                    What happens to a change that conflicts with the main branch?
                </button>
            </h2>
            <div id="accordionCustom-collapse-4" class="accordion-collapse collapse" aria-labelledby="accordionCustom-heading-4" data-bs-parent="#accordionCustom">
                <div class="accordion-body">Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.</div>
            </div>
        </div>
    </div>


`),
};

export const Card = {
    name: "Card",
    parameters: {"docs": {"description": {"story": "`.accordion-item.card` with `.accordion-title-link` and `.accordion-title-link-state` for the open/closed icon."}, "source": {"code": "<div class=\"accordion\" id=\"accordionCard\">\n            <div class=\"accordion-item card\">\n            <div class=\"accordion-header card-header\" id=\"accordionCard-heading-1\">\n                <h4 class=\"accordion-title\">\n                    <a href=\"#accordionCard-collapse-1\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordionCard\" aria-expanded=\"false\" aria-controls=\"accordionCard-collapse-1\">\n                        <span class=\"accordion-title-link-text\">How do I report a bug in the TYPO3 Core?</span>\n                        <span class=\"accordion-title-link-state\"></span>\n                    </a>\n                </h4>\n            </div>\n            <div id=\"accordionCard-collapse-1\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCard-heading-1\">\n                <div class=\"accordion-body card-body\">\n                    <div class=\"accordion-content\">\n                        <div class=\"accordion-content-item accordion-content-text\">\n                            Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker &quot;Bug&quot;, name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n            <div class=\"accordion-item card\">\n            <div class=\"accordion-header card-header\" id=\"accordionCard-heading-2\">\n                <h4 class=\"accordion-title\">\n                    <a href=\"#accordionCard-collapse-2\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordionCard\" aria-expanded=\"false\" aria-controls=\"accordionCard-collapse-2\">\n                        <span class=\"accordion-title-link-text\">Which TYPO3 versions receive bugfixes?</span>\n                        <span class=\"accordion-title-link-state\"></span>\n                    </a>\n                </h4>\n            </div>\n            <div id=\"accordionCard-collapse-2\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCard-heading-2\">\n                <div class=\"accordion-body card-body\">\n                    <div class=\"accordion-content\">\n                        <div class=\"accordion-content-item accordion-content-text\">\n                            Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n            <div class=\"accordion-item card\">\n            <div class=\"accordion-header card-header\" id=\"accordionCard-heading-3\">\n                <h4 class=\"accordion-title\">\n                    <a href=\"#accordionCard-collapse-3\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordionCard\" aria-expanded=\"false\" aria-controls=\"accordionCard-collapse-3\">\n                        <span class=\"accordion-title-link-text\">How can I get my change reviewed?</span>\n                        <span class=\"accordion-title-link-state\"></span>\n                    </a>\n                </h4>\n            </div>\n            <div id=\"accordionCard-collapse-3\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCard-heading-3\">\n                <div class=\"accordion-body card-body\">\n                    <div class=\"accordion-content\">\n                        <div class=\"accordion-content-item accordion-content-text\">\n                            Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n            <div class=\"accordion-item card\">\n            <div class=\"accordion-header card-header\" id=\"accordionCard-heading-4\">\n                <h4 class=\"accordion-title\">\n                    <a href=\"#accordionCard-collapse-4\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordionCard\" aria-expanded=\"false\" aria-controls=\"accordionCard-collapse-4\">\n                        <span class=\"accordion-title-link-text\">What happens to a change that conflicts with the main branch?</span>\n                        <span class=\"accordion-title-link-state\"></span>\n                    </a>\n                </h4>\n            </div>\n            <div id=\"accordionCard-collapse-4\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCard-heading-4\">\n                <div class=\"accordion-body card-body\">\n                    <div class=\"accordion-content\">\n                        <div class=\"accordion-content-item accordion-content-text\">\n                            Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"accordion\" id=\"accordionCard\">\n    {% for item in items %}\n        <div class=\"accordion-item card\">\n            <div class=\"accordion-header card-header\" id=\"accordionCard-heading-{{ loop.index }}\">\n                <h4 class=\"accordion-title\">\n                    <a href=\"#accordionCard-collapse-{{ loop.index }}\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordionCard\" aria-expanded=\"false\" aria-controls=\"accordionCard-collapse-{{ loop.index }}\">\n                        <span class=\"accordion-title-link-text\">{{ item.title }}</span>\n                        <span class=\"accordion-title-link-state\"></span>\n                    </a>\n                </h4>\n            </div>\n            <div id=\"accordionCard-collapse-{{ loop.index }}\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordionCard-heading-{{ loop.index }}\">\n                <div class=\"accordion-body card-body\">\n                    <div class=\"accordion-content\">\n                        <div class=\"accordion-content-item accordion-content-text\">\n                            {{ item.content }}\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"items\": [\n        {\n            \"title\": \"How do I report a bug in the TYPO3 Core?\",\n            \"content\": \"Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker \\\"Bug\\\", name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.\"\n        },\n        {\n            \"title\": \"Which TYPO3 versions receive bugfixes?\",\n            \"content\": \"Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.\"\n        },\n        {\n            \"title\": \"How can I get my change reviewed?\",\n            \"content\": \"Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.\"\n        },\n        {\n            \"title\": \"What happens to a change that conflicts with the main branch?\",\n            \"content\": \"Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.\"\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="accordion" id="accordionCard">
            <div class="accordion-item card">
            <div class="accordion-header card-header" id="accordionCard-heading-1">
                <h4 class="accordion-title">
                    <a href="#accordionCard-collapse-1" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordionCard" aria-expanded="false" aria-controls="accordionCard-collapse-1">
                        <span class="accordion-title-link-text">How do I report a bug in the TYPO3 Core?</span>
                        <span class="accordion-title-link-state"></span>
                    </a>
                </h4>
            </div>
            <div id="accordionCard-collapse-1" class="accordion-collapse collapse" aria-labelledby="accordionCard-heading-1">
                <div class="accordion-body card-body">
                    <div class="accordion-content">
                        <div class="accordion-content-item accordion-content-text">
                            Search the issue tracker on forge.typo3.org first. If nobody has reported the problem yet, create a new issue with the tracker "Bug", name the affected TYPO3 version (for example 13.4) and add steps to reproduce it on a clean installation.
                        </div>
                    </div>
                </div>
            </div>
        </div>
            <div class="accordion-item card">
            <div class="accordion-header card-header" id="accordionCard-heading-2">
                <h4 class="accordion-title">
                    <a href="#accordionCard-collapse-2" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordionCard" aria-expanded="false" aria-controls="accordionCard-collapse-2">
                        <span class="accordion-title-link-text">Which TYPO3 versions receive bugfixes?</span>
                        <span class="accordion-title-link-state"></span>
                    </a>
                </h4>
            </div>
            <div id="accordionCard-collapse-2" class="accordion-collapse collapse" aria-labelledby="accordionCard-heading-2">
                <div class="accordion-body card-body">
                    <div class="accordion-content">
                        <div class="accordion-content-item accordion-content-text">
                            Bugfixes go to the main branch first and are then backported to all versions that are still maintained. Versions 12.4 and 13.4 get bugfix and security releases, 14.0 is the current sprint release.
                        </div>
                    </div>
                </div>
            </div>
        </div>
            <div class="accordion-item card">
            <div class="accordion-header card-header" id="accordionCard-heading-3">
                <h4 class="accordion-title">
                    <a href="#accordionCard-collapse-3" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordionCard" aria-expanded="false" aria-controls="accordionCard-collapse-3">
                        <span class="accordion-title-link-text">How can I get my change reviewed?</span>
                        <span class="accordion-title-link-state"></span>
                    </a>
                </h4>
            </div>
            <div id="accordionCard-collapse-3" class="accordion-collapse collapse" aria-labelledby="accordionCard-heading-3">
                <div class="accordion-body card-body">
                    <div class="accordion-content">
                        <div class="accordion-content-item accordion-content-text">
                            Push your patch to Gerrit at review.typo3.org. Core mergers look at new changes every week, and the Slack channel #typo3-cms-coredev is the place to ask for feedback on a patch that waits for a review.
                        </div>
                    </div>
                </div>
            </div>
        </div>
            <div class="accordion-item card">
            <div class="accordion-header card-header" id="accordionCard-heading-4">
                <h4 class="accordion-title">
                    <a href="#accordionCard-collapse-4" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordionCard" aria-expanded="false" aria-controls="accordionCard-collapse-4">
                        <span class="accordion-title-link-text">What happens to a change that conflicts with the main branch?</span>
                        <span class="accordion-title-link-state"></span>
                    </a>
                </h4>
            </div>
            <div id="accordionCard-collapse-4" class="accordion-collapse collapse" aria-labelledby="accordionCard-heading-4">
                <div class="accordion-body card-body">
                    <div class="accordion-content">
                        <div class="accordion-content-item accordion-content-text">
                            Gerrit marks the change with a merge conflict. Rebase it onto the current main branch, resolve the conflicts and push the new patch set. The votes of earlier patch sets are dropped when the code changed.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>


`),
};
