import { asset, fragment } from '../helpers.js';

export default {
    title: "Components/Accordion",
    parameters: { docs: { description: { component: "Collapsible sections that show one answer at a time, for FAQs and long settings pages." } } },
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

export const ContentAccordion = {
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
    name: "Content page: Accordion",
    render: () => `
<div id="c380" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-1">
            <div class="col-12">
        <div id="c376" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-option-add_orange_line frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h2 class="element-header  text-center">
                <span>Benefits</span>
            </h2>
            <h3 class="element-subheader h4-light text-center">
                <span>What makes TYPO3 ideal for public sector organizations</span>
            </h3>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id="c379" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-option-center-columns-verticaly frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-2">
            <div class="col-md-6">
        <div id="c381" class=" frame frame-default frame-type-accordion frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="accordion accordion-flush" id="accordion-381">
                <div class="accordion-item">
                    <h3 class="accordion-header" id="accordion-heading-381-20">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-381-20" data-bs-parent="#accordion-381" aria-expanded="false" aria-controls="accordion-381-20">
                                <span class="accordion-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M242.9 11.9c8-5.2 18.3-5.2 26.3 0l232 152c8.9 5.8 12.9 16.8 9.8 26.9S498.6 208 488 208l-40 0 0 160 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24L56 416c-13.3 0-24-10.7-24-24s10.7-24 24-24l8 0 0-160-40 0c-10.6 0-20-7-23-17.1s1-21.1 9.8-26.9l232-152zM112 368l64 0 0-160-64 0 0 160zm112 0l64 0 0-160-64 0 0 160zm112 0l64 0 0-160-64 0 0 160zM104.4 160L407.6 160 256 60.7 104.4 160zM24 464l464 0c13.3 0 24 10.7 24 24s-10.7 24-24 24L24 512c-13.3 0-24-10.7-24-24s10.7-24 24-24z"></path></svg>
                                </span>
                            Digital Sovereignty
                        </button>
                    </h3>
                    <div id="accordion-381-20" class="accordion-collapse collapse" aria-labelledby="accordion-heading-381-20" data-bs-parent="#accordion-381">
                        <div class="accordion-body">
                            <div class="accordion-content accordion-content-left">
                                <div class="accordion-content-item accordion-content-text">
                                    <p>As an open source product, <strong>TYPO3</strong> enables public sector clients to maintain control over their digital infrastructure and sensitive data instead of ceding influence to proprietary technologies.</p>
<p>Digital and data privacy are core tenents of the <strong>TYPO3</strong> project and shape the continued evolution of the product.</p>
<p><a href="#" target="_blank" class="link-chevron"><strong>Learn More</strong></a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <h3 class="accordion-header" id="accordion-heading-381-21">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-381-21" data-bs-parent="#accordion-381" aria-expanded="false" aria-controls="accordion-381-21">
                                <span class="accordion-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M520 48L393.3 48C381 19.7 352.8 0 320 0s-61 19.7-73.3 48L120 48c-13.3 0-24 10.7-24 24s10.7 24 24 24l121.6 0c5.8 28.6 26.9 51.7 54.4 60.3l0 307.7-176 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l400 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-176 0 0-307.7c27.5-8.6 48.6-31.7 54.4-60.3L520 96c13.3 0 24-10.7 24-24s-10.7-24-24-24zm-8 147.8L584.4 320 439.6 320 512 195.8zM386 337.1C396.8 382 449.1 416 512 416s115.2-34 126-78.9c2.6-11-1-22.3-6.7-32.1L536.1 141.8c-5-8.6-14.2-13.8-24.1-13.8s-19.1 5.3-24.1 13.8L392.7 305.1c-5.7 9.8-9.3 21.1-6.7 32.1zM54.4 320l72.4-124.2 72.4 124.2-144.9 0zm72.4 96c62.9 0 115.2-34 126-78.9 2.6-11-1-22.3-6.7-32.1L150.9 141.8c-5-8.6-14.2-13.8-24.1-13.8s-19.1 5.3-24.1 13.8L7.6 305.1C1.9 314.8-1.8 326.1 .9 337.1 11.7 382 64 416 126.8 416zM320 48a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg>
                                </span>
                            Streamlined Compliance
                        </button>
                    </h3>
                    <div id="accordion-381-21" class="accordion-collapse collapse" aria-labelledby="accordion-heading-381-21" data-bs-parent="#accordion-381">
                        <div class="accordion-body">
                            <div class="accordion-content accordion-content-left">
                                <div class="accordion-content-item accordion-content-text">
                                    <p>Out-of-the-box compliance capabilities, including both core components along with a number of trusted extensions that can be seamlessly integrated into any project.</p>
<p><strong>TYPO3</strong> operates synchronously with existing third party tools, allowing for comprehensive oversight with regards to compliance.</p>
<p><a href="#" target="_blank" class="link-chevron"><strong>Learn more</strong></a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <h3 class="accordion-header" id="accordion-heading-381-22">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-381-22" data-bs-parent="#accordion-381" aria-expanded="false" aria-controls="accordion-381-22">
                                <span class="accordion-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M259.4 48.7L430.8 128 259.4 207.2c-2.1 1-4.6 1-6.7 0L81.2 128 252.6 48.7c2.1-1 4.6-1 6.7 0zM279.5 5.2c-14.9-6.9-32.1-6.9-47 0L13.9 106.2C5.4 110.1 0 118.6 0 128s5.4 17.9 13.9 21.8l218.6 101c14.9 6.9 32.1 6.9 47 0l218.6-101c8.5-3.9 13.9-12.4 13.9-21.8s-5.4-17.9-13.9-21.8L279.5 5.2zM48.1 218.4L13.9 234.2C5.4 238.1 0 246.6 0 256s5.4 17.9 13.9 21.8l218.6 101c14.9 6.9 32.1 6.9 47 0l218.6-101c8.5-3.9 13.9-12.4 13.9-21.8s-5.4-17.9-13.9-21.8l-34.1-15.8-57.2 26.4 24.1 11.1-171.4 79.2c-2.1 1-4.6 1-6.7 0L81.2 256 105.3 244.9 48.1 218.4zM13.9 362.2C5.4 366.1 0 374.6 0 384s5.4 17.9 13.9 21.8l218.6 101c14.9 6.9 32.1 6.9 47 0l218.6-101c8.5-3.9 13.9-12.4 13.9-21.8s-5.4-17.9-13.9-21.8l-34.1-15.8-57.2 26.4 24.1 11.1-171.4 79.2c-2.1 1-4.6 1-6.7 0l-171.4-79.2 24.1-11.1-57.2-26.4-34.1 15.8z"></path></svg>
                                </span>
                            Built for Scale
                        </button>
                    </h3>
                    <div id="accordion-381-22" class="accordion-collapse collapse" aria-labelledby="accordion-heading-381-22" data-bs-parent="#accordion-381">
                        <div class="accordion-body">
                            <div class="accordion-content accordion-content-left">
                                <div class="accordion-content-item accordion-content-text">
                                    <p>Unparalleled scalability potential, and a track record of success with large-scale organizations.</p>
<p>Capable of supporting projects with over 1 million content items, <strong>TYPO3</strong> is ideally suited for large government bodies with robust data sets and extensive asset archives.</p>
<p><a href="#" class="link-chevron"><strong>Learn more</strong></a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <h3 class="accordion-header" id="accordion-heading-381-23">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-381-23" data-bs-parent="#accordion-381" aria-expanded="false" aria-controls="accordion-381-23">
                                <span class="accordion-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M168 0c13.3 0 24 10.7 24 24l0 56 136 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-16.2 0-16.5 38.4c-18.6 43.5-45.2 82.8-77.9 116 13.9 9.2 28.6 17.4 44 24.4l60.9 27.9 71.8-160.5C398 165.6 406.5 160 416 160s18 5.6 21.9 14.2l136 304c5.4 12.1 0 26.3-12.1 31.7s-26.3 0-31.7-12.1l-29.4-65.8-169.3 0-29.4 65.8c-5.4 12.1-19.6 17.5-31.7 12.1s-17.5-19.6-12.1-31.7l44.6-99.7-61.3-28.1c-21.5-9.9-41.9-21.7-60.9-35.2-17.5 13.6-36.3 25.7-56.2 36.1L67.1 381.3c-11.7 6.2-26.2 1.6-32.4-10.1s-1.6-26.2 10.1-32.4L102 308.8c14-7.3 27.4-15.7 40.1-24.8-27.5-25.6-51.1-55.2-70-88-6.6-11.5-2.7-26.2 8.8-32.8s26.2-2.7 32.8 8.8c17.4 30.3 39.5 57.5 65.4 80.7 30.5-29.8 55.1-65.5 72.2-105.3L259.6 128 24 128c-13.3 0-24-10.7-24-24S10.8 80 24 80l120 0 0-56c0-13.3 10.7-24 24-24zM479.2 384L416 242.8 352.8 384 479.2 384z"></path></svg>
                                </span>
                            Truly Multisite
                        </button>
                    </h3>
                    <div id="accordion-381-23" class="accordion-collapse collapse" aria-labelledby="accordion-heading-381-23" data-bs-parent="#accordion-381">
                        <div class="accordion-body">
                            <div class="accordion-content accordion-content-left">
                                <div class="accordion-content-item accordion-content-text">
                                    <p>Enjoy a CMS that speaks your language with <strong>TYPO3</strong>'s multisite and multilingual capabilities.</p>
<p>Along with effective and accurate multilingual content delivery for visitors, the backend of the CMS is also truly multilingual, with an interface that has been designed to account for cultural context, accessibility, and more.</p>
<p><a href="#" class="link-chevron"><strong>Learn More</strong></a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <h3 class="accordion-header" id="accordion-heading-381-24">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-381-24" data-bs-parent="#accordion-381" aria-expanded="false" aria-controls="accordion-381-24">
                                <span class="accordion-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M232 59.6l0 390.7c-132.8-74.6-167.6-223.1-168-310.6 0-5 3.1-10.2 9-12.8L232 59.6zm48 390.8L280 59.6 439 127c5.9 2.5 9.1 7.8 9 12.8-.4 87.5-35.2 236-168 310.6zM457.8 82.8L269.4 2.9C265.2 1 260.7 0 256 0s-9.2 1-13.4 2.9L54.3 82.8c-22 9.3-38.4 31-38.3 57.2 .5 99.2 41.3 280.7 213.6 363.2 16.7 8 36.1 8 52.8 0 172.4-82.5 213.1-264 213.6-363.2 .1-26.2-16.3-47.9-38.3-57.2z"></path></svg>
                                </span>
                            Unmatched Security
                        </button>
                    </h3>
                    <div id="accordion-381-24" class="accordion-collapse collapse" aria-labelledby="accordion-heading-381-24" data-bs-parent="#accordion-381">
                        <div class="accordion-body">
                            <div class="accordion-content accordion-content-left">
                                <div class="accordion-content-item accordion-content-text">
                                    <p><strong>TYPO3</strong> delivers a robust security setup that ensures sensitive citizen data remains safeguarded.</p>
<p>This privacy by design approach to the CMS core, including extensive access control capabilities that address detection and effectively prevent unauthorized access to sensitive data.</p>
<p><a href="#" class="link-chevron"><strong>Learn more</strong></a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <h3 class="accordion-header" id="accordion-heading-381-25">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-381-25" data-bs-parent="#accordion-381" aria-expanded="false" aria-controls="accordion-381-25">
                                <span class="accordion-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M64 448c0 8.8 7.2 16 16 16l224 0c8.8 0 16-7.2 16-16l0-112-256 0 0 112zm0-160l256 0 0-224c0-8.8-7.2-16-16-16L80 48c-8.8 0-16 7.2-16 16l0 224zM16 64C16 28.7 44.7 0 80 0L304 0c35.3 0 64 28.7 64 64l0 384c0 35.3-28.7 64-64 64L80 512c-35.3 0-64-28.7-64-64L16 64zM152 376l80 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z"></path></svg>
                                </span>
                            Mobile-first Design
                        </button>
                    </h3>
                    <div id="accordion-381-25" class="accordion-collapse collapse" aria-labelledby="accordion-heading-381-25" data-bs-parent="#accordion-381">
                        <div class="accordion-body">
                            <div class="accordion-content accordion-content-left">
                                <div class="accordion-content-item accordion-content-text">
                                    <p>Mobile-friendly websites are essential for allowing public sector institutions to be accessible to citizens.</p>
<p><strong>TYPO3</strong> offers device-neutral website creation functionalities that allow editors to craft an engaging and interactive web experience for visitors regardless of which device they access the site from, and ensures fast content delivery even in areas without a stable wifi connection.</p>
<p><a href="#" target="_blank" class="link-chevron"><strong>Learn more</strong></a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <h3 class="accordion-header" id="accordion-heading-381-26">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-381-26" data-bs-parent="#accordion-381" aria-expanded="false" aria-controls="accordion-381-26">
                                <span class="accordion-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M464 258.2c0 2.7-1 5.2-4.2 8-3.8 3.1-10.1 5.8-17.8 5.8L344 272c-53 0-96 43-96 96 0 6.8 .7 13.4 2.1 19.8 3.3 15.7 10.2 31.1 14.4 40.6l0 0c.7 1.6 1.4 3 1.9 4.3 5 11.5 5.6 15.4 5.6 17.1 0 5.3-1.9 9.5-3.8 11.8-.9 1.1-1.6 1.6-2 1.8-.3 .2-.8 .3-1.6 .4-2.9 .1-5.7 .2-8.6 .2-114.9 0-208-93.1-208-208S141.1 48 256 48 464 141.1 464 256c0 .7 0 1.4 0 2.2zm48 .5c0-.9 0-1.8 0-2.7 0-141.4-114.6-256-256-256S0 114.6 0 256 114.6 512 256 512c3.5 0 7.1-.1 10.6-.2 31.8-1.3 53.4-30.1 53.4-62 0-14.5-6.1-28.3-12.1-42-4.3-9.8-8.7-19.7-10.8-29.9-.7-3.2-1-6.5-1-9.9 0-26.5 21.5-48 48-48l97.9 0c36.5 0 69.7-24.8 70.1-61.3zM160 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-64a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm128-64a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm64 64a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg>
                                </span>
                            Custom Themes
                        </button>
                    </h3>
                    <div id="accordion-381-26" class="accordion-collapse collapse" aria-labelledby="accordion-heading-381-26" data-bs-parent="#accordion-381">
                        <div class="accordion-body">
                            <div class="accordion-content accordion-content-left">
                                <div class="accordion-content-item accordion-content-text">
                                    <p>Design a website that's on-brand with <strong>TYPO3</strong>'s custom theme presets. These extensions are specially made to serve specific industry verticals, including the public sector and allow government institutions to engage their audiences with frontend outputs that adequatly reflect their institution.</p>
<p>Ensure that your organization is represented accurately with <strong>TYPO3</strong>'s customization features.</p>
<p><a href="#" target="_blank" class="link-chevron"><strong>Learn more</strong></a></p>
<p>&nbsp;</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="accordion-item">
                    <h3 class="accordion-header" id="accordion-heading-381-27">
                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-381-27" data-bs-parent="#accordion-381" aria-expanded="false" aria-controls="accordion-381-27">
                                <span class="accordion-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M256 0a64 64 0 1 1 0 128 64 64 0 1 1 0-128zM40 88A56 56 0 1 1 152 88 56 56 0 1 1 40 88zm63.1 152.6c-31.2 4.3-55.1 31.1-55.1 63.4 0 19.9 9 37.6 23.3 49.4 5.5 4.6 8.7 11.3 8.7 18.5L80 456c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-73.6c-19.8-20.2-32-47.9-32-78.4 0-61.9 50.1-112 112-112 5.2 0 10.2 .3 15.2 1-10.5 14.2-18.7 30.3-24.1 47.6zm305.7 0c-5.4-17.3-13.6-33.3-24.1-47.6 5-.7 10.1-1 15.2-1 61.9 0 112 50.1 112 112 0 30.5-12.2 58.2-32 78.4l0 73.6c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-84.1c0-7.2 3.2-13.9 8.7-18.5 14.3-11.8 23.3-29.5 23.3-49.4 0-32.3-24-59.1-55.1-63.4zM472 88a56 56 0 1 1 -112 0 56 56 0 1 1 112 0zM256 224c-35.3 0-64 28.7-64 64l0 16c0 19.9 9 37.6 23.3 49.4 5.5 4.6 8.7 11.3 8.7 18.5l0 84.1c0 4.4 3.6 8 8 8l48 0c4.4 0 8-3.6 8-8l0-84.1c0-7.2 3.2-13.9 8.7-18.5 14.3-11.8 23.3-29.5 23.3-49.4l0-16c0-35.3-28.7-64-64-64zM144 288c0-61.9 50.1-112 112-112s112 50.1 112 112l0 16c0 30.5-12.2 58.2-32 78.4l0 73.6c0 30.9-25.1 56-56 56l-48 0c-30.9 0-56-25.1-56-56l0-73.6c-19.8-20.2-32-47.9-32-78.4l0-16z"></path></svg>
                                </span>
                            Reliable Governance
                        </button>
                    </h3>
                    <div id="accordion-381-27" class="accordion-collapse collapse" aria-labelledby="accordion-heading-381-27" data-bs-parent="#accordion-381">
                        <div class="accordion-body">
                            <div class="accordion-content accordion-content-left">
                                <div class="accordion-content-item accordion-content-text">
                                    <p>Reliable governance is a cornerstone of <strong>TYPO3</strong>. As an open source CMS, transparency and community involvement are guiding principles.</p>
<p>The <strong>TYPO3 Association </strong>oversees the continued evolution of the product, incorporating community voices and adhering to open source principles that ensure both digital and data sovereignty for end users.</p>
<p><a href="#" target="_blank" class="link-chevron" rel="noreferrer"><strong>Learn more</strong></a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
            <div class="col-md-6">
        <div id="c382" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
            <div class="card card-background-stone"><div class="card-body">
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-gallery textmedia-gallery-1">
                <figure class="textmedia-figure">
                    <img src="${asset('images/placeholder.png')}" width="1245" height="1300" loading="lazy" alt="">
                </figure>
        </div>
        </div>
        </div>
</div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
    </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
    </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
`,
};


export const ContentFaq = {
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
    name: "Content page: FAQ",
    render: () => `
<div id="c29318" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-1">
            <div class="col-12">
        <div id="c29319" class=" frame frame-default frame-type-faq_list frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
                        <h2 class="h3 faq-section-title">Frequently Asked Questions</h2>
                        <div class="accordion accordion-flush faq-section" id="accordion-32">
                                <div class="accordion-item">
                                    <h3 class="h4 accordion-header" id="accordion-heading-32-141">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-item-32-141" data-bs-parent="#accordion-32" aria-expanded="false" aria-controls="accordion-item-32-141">
                                            Can I build landing pages in TYPO3 without developers?
                                        </button>
                                    </h3>
                                    <div id="accordion-item-32-141" class="accordion-collapse collapse" aria-labelledby="accordion-heading-32-141" data-bs-parent="#accordion-32">
                                        <div class="accordion-body">
                                                <div class="accordion-content">
                                                    <div class="accordion-content-item accordion-content-text">
                                                        <p>Yes. Editors create landing pages in TYPO3’s page tree with drag-and-drop, reusable content elements such as hero blocks, and automatic URL slugs. Developers set up the brand templates once, so every new page stays on-brand without further development.</p>
                                                    </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h3 class="h4 accordion-header" id="accordion-heading-32-142">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-item-32-142" data-bs-parent="#accordion-32" aria-expanded="false" aria-controls="accordion-item-32-142">
                                            Does TYPO3 support email newsletters?
                                        </button>
                                    </h3>
                                    <div id="accordion-item-32-142" class="accordion-collapse collapse" aria-labelledby="accordion-heading-32-142" data-bs-parent="#accordion-32">
                                        <div class="accordion-body">
                                                <div class="accordion-content">
                                                    <div class="accordion-content-item accordion-content-text">
                                                        <p>TYPO3 core does not include a newsletter tool. Newsletters are added with extensions or connected services, for example Mautic emails, integrations with providers such as Brevo, or newsletter extensions from the TYPO3 community. The choice depends on volume, consent handling and your existing tools.</p>
                                                    </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h3 class="h4 accordion-header" id="accordion-heading-32-143">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-item-32-143" data-bs-parent="#accordion-32" aria-expanded="false" aria-controls="accordion-item-32-143">
                                            Which marketing automation tool works best with TYPO3: Mautic or LUX?
                                        </button>
                                    </h3>
                                    <div id="accordion-item-32-143" class="accordion-collapse collapse" aria-labelledby="accordion-heading-32-143" data-bs-parent="#accordion-32">
                                        <div class="accordion-body">
                                                <div class="accordion-content">
                                                    <div class="accordion-content-item accordion-content-text">
                                                        <p>Both work with TYPO3, with different strengths. Mautic is a standalone open-source platform with broad integrations and suits high-volume, multichannel communication. LUX is a TYPO3 extension aimed at B2B teams, with tracking and personalization inside the TYPO3 backend. LUX also offers a paid enterprise edition.</p>
                                                    </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h3 class="h4 accordion-header" id="accordion-heading-32-144">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-item-32-144" data-bs-parent="#accordion-32" aria-expanded="false" aria-controls="accordion-item-32-144">
                                            Can TYPO3 personalize content or run A/B tests?
                                        </button>
                                    </h3>
                                    <div id="accordion-item-32-144" class="accordion-collapse collapse" aria-labelledby="accordion-heading-32-144" data-bs-parent="#accordion-32">
                                        <div class="accordion-body">
                                                <div class="accordion-content">
                                                    <div class="accordion-content-item accordion-content-text">
                                                        <p>Yes, through extensions and connected tools. Mautic segments let TYPO3 show or hide content by audience. LUX offers personalization, and A/B testing in its enterprise edition. There are also dedicated extensions for A/B testing pages. TYPO3 core itself does not score or segment visitors.</p>
                                                    </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h3 class="h4 accordion-header" id="accordion-heading-32-145">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-item-32-145" data-bs-parent="#accordion-32" aria-expanded="false" aria-controls="accordion-item-32-145">
                                            Can TYPO3 connect to HubSpot, Salesforce or other CRMs?
                                        </button>
                                    </h3>
                                    <div id="accordion-item-32-145" class="accordion-collapse collapse" aria-labelledby="accordion-heading-32-145" data-bs-parent="#accordion-32">
                                        <div class="accordion-body">
                                                <div class="accordion-content">
                                                    <div class="accordion-content-item accordion-content-text">
                                                        <p>Yes, through extensions and connected tools. Mautic segments let TYPO3 show or hide content by audience. LUX offers personalization, and A/B testing in its enterprise edition. There are also dedicated extensions for A/B testing pages. TYPO3 core itself does not score or segment visitors.</p>
                                                    </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h3 class="h4 accordion-header" id="accordion-heading-32-146">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-item-32-146" data-bs-parent="#accordion-32" aria-expanded="false" aria-controls="accordion-item-32-146">
                                            How can I track visitors in TYPO3 without cookies?
                                        </button>
                                    </h3>
                                    <div id="accordion-item-32-146" class="accordion-collapse collapse" aria-labelledby="accordion-heading-32-146" data-bs-parent="#accordion-32">
                                        <div class="accordion-body">
                                                <div class="accordion-content">
                                                    <div class="accordion-content-item accordion-content-text">
                                                        <p>TYPO3 Analytics, a product extension, provides cookieless tracking and behavioural analytics inside your TYPO3 installation. Alternatively, TYPO3 integrates with tools such as Matomo or Google Analytics, and consent can be handled with the consent tools on your site.</p>
                                                    </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h3 class="h4 accordion-header" id="accordion-heading-32-147">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-item-32-147" data-bs-parent="#accordion-32" aria-expanded="false" aria-controls="accordion-item-32-147">
                                            How does lead management work with TYPO3?
                                        </button>
                                    </h3>
                                    <div id="accordion-item-32-147" class="accordion-collapse collapse" aria-labelledby="accordion-heading-32-147" data-bs-parent="#accordion-32">
                                        <div class="accordion-body">
                                                <div class="accordion-content">
                                                    <div class="accordion-content-item accordion-content-text">
                                                        <p>TYPO3 captures leads through forms and page tracking. The actual lead management, such as scoring, segmentation and nurturing, runs in a marketing automation tool connected to TYPO3, for example Mautic or LUX. From there, leads can be passed on to a CRM.</p>
                                                    </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h3 class="h4 accordion-header" id="accordion-heading-32-148">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-item-32-148" data-bs-parent="#accordion-32" aria-expanded="false" aria-controls="accordion-item-32-148">
                                            Does TYPO3 have built-in forms?
                                        </button>
                                    </h3>
                                    <div id="accordion-item-32-148" class="accordion-collapse collapse" aria-labelledby="accordion-heading-32-148" data-bs-parent="#accordion-32">
                                        <div class="accordion-body">
                                                <div class="accordion-content">
                                                    <div class="accordion-content-item accordion-content-text">
                                                        <p>Yes. TYPO3 core includes a form framework, introduced with TYPO3 8.5 and available in every LTS since. Editors build forms with drag-and-drop in the backend, with multi-step forms, validation, spam protection and finishers such as email, redirect or saving to the database. See the <a href="#" target="_blank" class="ProsemirrorEditor-link" rel="noreferrer">TYPO3 Form documentation</a>.</p>
                                                    </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="accordion-item">
                                    <h3 class="h4 accordion-header" id="accordion-heading-32-149">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accordion-item-32-149" data-bs-parent="#accordion-32" aria-expanded="false" aria-controls="accordion-item-32-149">
                                            Can I use double opt-in with TYPO3 forms?
                                        </button>
                                    </h3>
                                    <div id="accordion-item-32-149" class="accordion-collapse collapse" aria-labelledby="accordion-heading-32-149" data-bs-parent="#accordion-32">
                                        <div class="accordion-body">
                                                <div class="accordion-content">
                                                    <div class="accordion-content-item accordion-content-text">
                                                        <p>Yes, with extensions. The TYPO3 form framework handles the form itself, and community extensions such as Form Double Opt-In add the confirmation step for newsletter or lead sign-ups. Marketing automation tools like Mautic also support double opt-in on their side.</p>
                                                    </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                        </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
    </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
`,
};
