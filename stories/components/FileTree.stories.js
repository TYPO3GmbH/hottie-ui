import { fragment } from '../helpers.js';

export default {
    title: "Components/File tree",
    parameters: { docs: { description: { component: "Folders and files, each with its icon and an optional note." } } },
};

export const Default = {
    name: "Files of an extension",
    parameters: {"docs": {"description": {"story": "A `.file-tree` holds a `.file-tree-list`; each entry is a `.file-tree-row` with its icon, a `.file-tree-name` and an optional `.file-tree-note`. A folder with content takes a `button.file-tree-toggle`, whose `aria-expanded` opens and closes the list below."}, "source": {"code": "<div class=\"file-tree\">\n    <ul class=\"file-tree-list\">\n        <li>\n            <div class=\"file-tree-row\">\n                <button type=\"button\" class=\"file-tree-toggle\" aria-expanded=\"true\" aria-label=\"Content of my_extension\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                <span class=\"file-tree-name\">my_extension</span>\n            </div>\n            <ul class=\"file-tree-list\">\n                <li>\n                    <div class=\"file-tree-row\">\n                        <button type=\"button\" class=\"file-tree-toggle\" aria-expanded=\"true\" aria-label=\"Content of Classes\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                        <span class=\"file-tree-name\">Classes</span>\n                        <span class=\"file-tree-note\">PHP classes</span>\n                    </div>\n                    <ul class=\"file-tree-list\">\n                        <li>\n                            <div class=\"file-tree-row\">\n                                <button type=\"button\" class=\"file-tree-toggle\" aria-expanded=\"true\" aria-label=\"Content of Controller\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                                <span class=\"file-tree-name\">Controller</span>\n                            </div>\n                            <ul class=\"file-tree-list\">\n                                <li>\n                                    <div class=\"file-tree-row\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-file\"></use></svg></span></span>\n                                        <span class=\"file-tree-name\">BlogController.php</span>\n                                    </div>\n                                </li>\n                            </ul>\n                        </li>\n                        <li>\n                            <div class=\"file-tree-row\">\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                                <span class=\"file-tree-name\">Domain</span>\n                            </div>\n                        </li>\n                    </ul>\n                </li>\n                <li>\n                    <div class=\"file-tree-row\">\n                        <button type=\"button\" class=\"file-tree-toggle\" aria-expanded=\"true\" aria-label=\"Content of Configuration\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                        <span class=\"file-tree-name\">Configuration</span>\n                    </div>\n                    <ul class=\"file-tree-list\">\n                        <li>\n                            <div class=\"file-tree-row\">\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-file\"></use></svg></span></span>\n                                <span class=\"file-tree-name\">Services.yaml</span>\n                                <span class=\"file-tree-note\">Dependency injection</span>\n                            </div>\n                        </li>\n                    </ul>\n                </li>\n                <li>\n                    <div class=\"file-tree-row\">\n                        <button type=\"button\" class=\"file-tree-toggle\" aria-expanded=\"false\" aria-label=\"Content of Resources\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end\"></use></svg></span></span></button>\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                        <span class=\"file-tree-name\">Resources</span>\n                        <span class=\"file-tree-note\">Templates and assets</span>\n                    </div>\n                    <ul class=\"file-tree-list\">\n                        <li>\n                            <div class=\"file-tree-row\">\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                                <span class=\"file-tree-name\">Private</span>\n                            </div>\n                        </li>\n                        <li>\n                            <div class=\"file-tree-row\">\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                                <span class=\"file-tree-name\">Public</span>\n                            </div>\n                        </li>\n                    </ul>\n                </li>\n                <li>\n                    <div class=\"file-tree-row\">\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-file\"></use></svg></span></span>\n                        <span class=\"file-tree-name\">composer.json</span>\n                        <span class=\"file-tree-note\"><a href=\"#\">Required</a></span>\n                    </div>\n                </li>\n                <li>\n                    <div class=\"file-tree-row\">\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-file\"></use></svg></span></span>\n                        <span class=\"file-tree-name\">ext_emconf.php</span>\n                    </div>\n                </li>\n            </ul>\n        </li>\n    </ul>\n</div>", "language": "html"}}},
    render: () => fragment(`
<div class="file-tree">
    <ul class="file-tree-list">
        <li>
            <div class="file-tree-row">
                <button type="button" class="file-tree-toggle" aria-expanded="true" aria-label="Content of my_extension"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                <span class="file-tree-name">my_extension</span>
            </div>
            <ul class="file-tree-list">
                <li>
                    <div class="file-tree-row">
                        <button type="button" class="file-tree-toggle" aria-expanded="true" aria-label="Content of Classes"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                        <span class="file-tree-name">Classes</span>
                        <span class="file-tree-note">PHP classes</span>
                    </div>
                    <ul class="file-tree-list">
                        <li>
                            <div class="file-tree-row">
                                <button type="button" class="file-tree-toggle" aria-expanded="true" aria-label="Content of Controller"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                                <span class="file-tree-name">Controller</span>
                            </div>
                            <ul class="file-tree-list">
                                <li>
                                    <div class="file-tree-row">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-file"></use></svg></span></span>
                                        <span class="file-tree-name">BlogController.php</span>
                                    </div>
                                </li>
                            </ul>
                        </li>
                        <li>
                            <div class="file-tree-row">
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                                <span class="file-tree-name">Domain</span>
                            </div>
                        </li>
                    </ul>
                </li>
                <li>
                    <div class="file-tree-row">
                        <button type="button" class="file-tree-toggle" aria-expanded="true" aria-label="Content of Configuration"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                        <span class="file-tree-name">Configuration</span>
                    </div>
                    <ul class="file-tree-list">
                        <li>
                            <div class="file-tree-row">
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-file"></use></svg></span></span>
                                <span class="file-tree-name">Services.yaml</span>
                                <span class="file-tree-note">Dependency injection</span>
                            </div>
                        </li>
                    </ul>
                </li>
                <li>
                    <div class="file-tree-row">
                        <button type="button" class="file-tree-toggle" aria-expanded="false" aria-label="Content of Resources"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chevron-end"></use></svg></span></span></button>
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                        <span class="file-tree-name">Resources</span>
                        <span class="file-tree-note">Templates and assets</span>
                    </div>
                    <ul class="file-tree-list">
                        <li>
                            <div class="file-tree-row">
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                                <span class="file-tree-name">Private</span>
                            </div>
                        </li>
                        <li>
                            <div class="file-tree-row">
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                                <span class="file-tree-name">Public</span>
                            </div>
                        </li>
                    </ul>
                </li>
                <li>
                    <div class="file-tree-row">
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-file"></use></svg></span></span>
                        <span class="file-tree-name">composer.json</span>
                        <span class="file-tree-note"><a href="#">Required</a></span>
                    </div>
                </li>
                <li>
                    <div class="file-tree-row">
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-file"></use></svg></span></span>
                        <span class="file-tree-name">ext_emconf.php</span>
                    </div>
                </li>
            </ul>
        </li>
    </ul>
</div>
`),
};
