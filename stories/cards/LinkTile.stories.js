import { fragment } from '../helpers.js';

export default {
    title: "Cards/Link tile",
    parameters: { docs: { description: { component: "Tiles that lead to pages, each with an icon, a title and a line.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`linktile`)." } } },
};

export const Default = {
    name: "Tiles",
    parameters: {"docs": {"description": {"story": "`.link-tiles` is a grid of `a.link-tile`. The tile lifts on hover. A few tiles share the whole row."}, "source": {"code": "<div class=\"link-tiles\">\n                        <a class=\"link-tile\" href=\"#\">\n                <span class=\"link-tile-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span></span>\n                <span class=\"link-tile-body\">\n                    <span class=\"link-tile-title\">Search</span>\n                    <span class=\"link-tile-text\">Find issues and reviews by words or numbers.</span>\n                </span>\n            </a>\n                                <a class=\"link-tile\" href=\"#\">\n                <span class=\"link-tile-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar\"></use></svg></span></span></span>\n                <span class=\"link-tile-body\">\n                    <span class=\"link-tile-title\">Statistics</span>\n                    <span class=\"link-tile-text\">How many issues were opened and closed.</span>\n                </span>\n            </a>\n                                <a class=\"link-tile\" href=\"#\">\n                <span class=\"link-tile-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-users\"></use></svg></span></span></span>\n                <span class=\"link-tile-body\">\n                    <span class=\"link-tile-title\">Contributors</span>\n                    <span class=\"link-tile-text\">Who merged changes for 13.4 this month.</span>\n                </span>\n            </a>\n                        </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"link-tiles\">\n    {% for tile in tiles %}\n        {% if tile.url %}\n            <a class=\"link-tile\" href=\"{{ tile.url }}\">\n                <span class=\"link-tile-icon\" aria-hidden=\"true\">{{ icon(tile.icon) }}</span>\n                <span class=\"link-tile-body\">\n                    <span class=\"link-tile-title\">{{ tile.title }}</span>\n                    <span class=\"link-tile-text\">{{ tile.text }}</span>\n                </span>\n            </a>\n        {% endif %}\n    {% endfor %}\n</div>", "data": "{\n    \"tiles\": [\n        {\n            \"icon\": \"actions-search\",\n            \"title\": \"Search\",\n            \"text\": \"Find issues and reviews by words or numbers.\",\n            \"url\": \"#\"\n        },\n        {\n            \"icon\": \"actions-chart-bar\",\n            \"title\": \"Statistics\",\n            \"text\": \"How many issues were opened and closed.\",\n            \"url\": \"#\"\n        },\n        {\n            \"icon\": \"actions-users\",\n            \"title\": \"Contributors\",\n            \"text\": \"Who merged changes for 13.4 this month.\",\n            \"url\": \"#\"\n        },\n        {\n            \"icon\": \"actions-cog\",\n            \"title\": \"Settings\",\n            \"text\": \"Only for administrators, no link yet.\",\n            \"url\": null\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="link-tiles">
                        <a class="link-tile" href="#">
                <span class="link-tile-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span></span>
                <span class="link-tile-body">
                    <span class="link-tile-title">Search</span>
                    <span class="link-tile-text">Find issues and reviews by words or numbers.</span>
                </span>
            </a>
                                <a class="link-tile" href="#">
                <span class="link-tile-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar"></use></svg></span></span></span>
                <span class="link-tile-body">
                    <span class="link-tile-title">Statistics</span>
                    <span class="link-tile-text">How many issues were opened and closed.</span>
                </span>
            </a>
                                <a class="link-tile" href="#">
                <span class="link-tile-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-users"></use></svg></span></span></span>
                <span class="link-tile-body">
                    <span class="link-tile-title">Contributors</span>
                    <span class="link-tile-text">Who merged changes for 13.4 this month.</span>
                </span>
            </a>
                        </div>


`),
};

export const Static = {
    name: "Tile without a link",
    parameters: {"docs": {"description": {"story": "`div.link-tile` does not move on hover."}, "source": {"code": "<div class=\"link-tiles\">\n            <div class=\"link-tile\">\n            <span class=\"link-tile-icon\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span></span>\n            <span class=\"link-tile-body\">\n                <span class=\"link-tile-title\">Settings</span>\n                <span class=\"link-tile-text\">Only for administrators, no link yet.</span>\n            </span>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"link-tiles\">\n    {% for tile in tiles|filter(tile => not tile.url) %}\n        <div class=\"link-tile\">\n            <span class=\"link-tile-icon\" aria-hidden=\"true\">{{ icon(tile.icon) }}</span>\n            <span class=\"link-tile-body\">\n                <span class=\"link-tile-title\">{{ tile.title }}</span>\n                <span class=\"link-tile-text\">{{ tile.text }}</span>\n            </span>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"tiles\": [\n        {\n            \"icon\": \"actions-search\",\n            \"title\": \"Search\",\n            \"text\": \"Find issues and reviews by words or numbers.\",\n            \"url\": \"#\"\n        },\n        {\n            \"icon\": \"actions-chart-bar\",\n            \"title\": \"Statistics\",\n            \"text\": \"How many issues were opened and closed.\",\n            \"url\": \"#\"\n        },\n        {\n            \"icon\": \"actions-users\",\n            \"title\": \"Contributors\",\n            \"text\": \"Who merged changes for 13.4 this month.\",\n            \"url\": \"#\"\n        },\n        {\n            \"icon\": \"actions-cog\",\n            \"title\": \"Settings\",\n            \"text\": \"Only for administrators, no link yet.\",\n            \"url\": null\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="link-tiles">
            <div class="link-tile">
            <span class="link-tile-icon" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span></span>
            <span class="link-tile-body">
                <span class="link-tile-title">Settings</span>
                <span class="link-tile-text">Only for administrators, no link yet.</span>
            </span>
        </div>
    </div>


`),
};
