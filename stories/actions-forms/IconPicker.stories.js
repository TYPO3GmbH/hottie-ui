import { fragment } from '../helpers.js';

export default {
    title: "Actions & forms/Icon picker",
    parameters: { docs: { description: { component: "Picks one of many icons or symbols in a form, as radio buttons, so it works without JavaScript.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`iconpicker`)." } } },
};

export const Picker = {
    name: "Picker",
    parameters: {"docs": {"description": {"story": "A `fieldset.icon-picker` with a `legend.form-label` and a `.icon-picker-grid` of `label.icon-picker-option`: a radio, the icon and its name, visually hidden. The grid scrolls from 18rem on; the picked option is blue. The `.icon-picker-head` is optional: the `.icon-picker-preview` of the picked icon and an `input.icon-picker-search`. Filtering and the preview are up to a script of the application; without it, hide the search."}, "source": {"code": "<fieldset class=\"icon-picker\">\n    <legend class=\"form-label\">Icon</legend>\n    <div class=\"icon-picker-head\">\n        <span class=\"icon-picker-preview\" aria-live=\"polite\">\n            <span class=\"icon-picker-preview-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-rocket\"></use></svg></span></span></span>\n            <span>actions-rocket</span>\n        </span>\n        <input type=\"search\" class=\"form-control icon-picker-search\" placeholder=\"Search 40 icons, like “rocket” or “brand”\" aria-label=\"Search the icons\">\n    </div>\n    <div class=\"icon-picker-grid\" role=\"radiogroup\" aria-label=\"Icons\">\n                                <label class=\"icon-picker-option\" title=\"accessibility\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-accessibility\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-accessibility\"></use></svg></span></span>\n                <span class=\"visually-hidden\">accessibility</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"alarm\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-alarm\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-alarm\"></use></svg></span></span>\n                <span class=\"visually-hidden\">alarm</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"archive\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-archive\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-archive\"></use></svg></span></span>\n                <span class=\"visually-hidden\">archive</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"bolt\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-bolt\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-bolt\"></use></svg></span></span>\n                <span class=\"visually-hidden\">bolt</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"book\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-book\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span>\n                <span class=\"visually-hidden\">book</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"brand-github\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-brand-github\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github\"></use></svg></span></span>\n                <span class=\"visually-hidden\">brand-github</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"debug\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-debug\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-debug\"></use></svg></span></span>\n                <span class=\"visually-hidden\">debug</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"calendar\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-calendar\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span>\n                <span class=\"visually-hidden\">calendar</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"chart-bar\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-chart-bar\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar\"></use></svg></span></span>\n                <span class=\"visually-hidden\">chart-bar</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"check-circle\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-check-circle\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle\"></use></svg></span></span>\n                <span class=\"visually-hidden\">check-circle</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"clock\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-clock\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clock\"></use></svg></span></span>\n                <span class=\"visually-hidden\">clock</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"cloud\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-cloud\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cloud\"></use></svg></span></span>\n                <span class=\"visually-hidden\">cloud</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"code\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-code\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code\"></use></svg></span></span>\n                <span class=\"visually-hidden\">code</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"code-pull-request\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-code-pull-request\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request\"></use></svg></span></span>\n                <span class=\"visually-hidden\">code-pull-request</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"cog\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-cog\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n                <span class=\"visually-hidden\">cog</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"database\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-database\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-database\"></use></svg></span></span>\n                <span class=\"visually-hidden\">database</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"document\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-document\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-document\"></use></svg></span></span>\n                <span class=\"visually-hidden\">document</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"exclamation-triangle\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-exclamation-triangle\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-triangle\"></use></svg></span></span>\n                <span class=\"visually-hidden\">exclamation-triangle</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"eye\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-eye\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span>\n                <span class=\"visually-hidden\">eye</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"filter\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-filter\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-filter\"></use></svg></span></span>\n                <span class=\"visually-hidden\">filter</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"flag\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-flag\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-flag\"></use></svg></span></span>\n                <span class=\"visually-hidden\">flag</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"folder\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-folder\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                <span class=\"visually-hidden\">folder</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"globe\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-globe\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span>\n                <span class=\"visually-hidden\">globe</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"heart\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-heart\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-heart\"></use></svg></span></span>\n                <span class=\"visually-hidden\">heart</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"history\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-history\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-history\"></use></svg></span></span>\n                <span class=\"visually-hidden\">history</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"image\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-image\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-image\"></use></svg></span></span>\n                <span class=\"visually-hidden\">image</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"key\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-key\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-key\"></use></svg></span></span>\n                <span class=\"visually-hidden\">key</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"translate\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-translate\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-translate\"></use></svg></span></span>\n                <span class=\"visually-hidden\">translate</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"lightbulb\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-lightbulb\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lightbulb\"></use></svg></span></span>\n                <span class=\"visually-hidden\">lightbulb</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"link\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-link\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span>\n                <span class=\"visually-hidden\">link</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"lock\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-lock\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lock\"></use></svg></span></span>\n                <span class=\"visually-hidden\">lock</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"map\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-map\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-map\"></use></svg></span></span>\n                <span class=\"visually-hidden\">map</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"bullhorn\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-bullhorn\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-bullhorn\"></use></svg></span></span>\n                <span class=\"visually-hidden\">bullhorn</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"rocket\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-rocket\" checked>\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-rocket\"></use></svg></span></span>\n                <span class=\"visually-hidden\">rocket</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"search\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-search\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n                <span class=\"visually-hidden\">search</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"shield\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-shield\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-shield\"></use></svg></span></span>\n                <span class=\"visually-hidden\">shield</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"star\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-star\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-star\"></use></svg></span></span>\n                <span class=\"visually-hidden\">star</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"tag\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-tag\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-tag\"></use></svg></span></span>\n                <span class=\"visually-hidden\">tag</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"user\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-user\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-user\"></use></svg></span></span>\n                <span class=\"visually-hidden\">user</span>\n            </label>\n                                <label class=\"icon-picker-option\" title=\"users\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"actions-users\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-users\"></use></svg></span></span>\n                <span class=\"visually-hidden\">users</span>\n            </label>\n            </div>\n</fieldset>", "language": "html"}}, "hottie": {"twig": "<fieldset class=\"icon-picker\">\n    <legend class=\"form-label\">Icon</legend>\n    <div class=\"icon-picker-head\">\n        <span class=\"icon-picker-preview\" aria-live=\"polite\">\n            <span class=\"icon-picker-preview-icon\">{{ icon(current) }}</span>\n            <span>{{ current }}</span>\n        </span>\n        <input type=\"search\" class=\"form-control icon-picker-search\" placeholder=\"Search {{ icons|length }} icons, like “rocket” or “brand”\" aria-label=\"Search the icons\">\n    </div>\n    <div class=\"icon-picker-grid\" role=\"radiogroup\" aria-label=\"Icons\">\n        {% for identifier in icons %}\n            {% set name = identifier|slice(8) %}\n            <label class=\"icon-picker-option\" title=\"{{ name }}\">\n                <input type=\"radio\" name=\"styleguide-icon\" value=\"{{ identifier }}\"{{ identifier == current ? ' checked' }}>\n                {{ icon(identifier) }}\n                <span class=\"visually-hidden\">{{ name }}</span>\n            </label>\n        {% endfor %}\n    </div>\n</fieldset>", "data": "{\n    \"current\": \"actions-rocket\",\n    \"icons\": [\n        \"actions-accessibility\",\n        \"actions-alarm\",\n        \"actions-archive\",\n        \"actions-bolt\",\n        \"actions-book\",\n        \"actions-brand-github\",\n        \"actions-debug\",\n        \"actions-calendar\",\n        \"actions-chart-bar\",\n        \"actions-check-circle\",\n        \"actions-clock\",\n        \"actions-cloud\",\n        \"actions-code\",\n        \"actions-code-pull-request\",\n        \"actions-cog\",\n        \"actions-database\",\n        \"actions-document\",\n        \"actions-exclamation-triangle\",\n        \"actions-eye\",\n        \"actions-filter\",\n        \"actions-flag\",\n        \"actions-folder\",\n        \"actions-globe\",\n        \"actions-heart\",\n        \"actions-history\",\n        \"actions-image\",\n        \"actions-key\",\n        \"actions-translate\",\n        \"actions-lightbulb\",\n        \"actions-link\",\n        \"actions-lock\",\n        \"actions-map\",\n        \"actions-bullhorn\",\n        \"actions-rocket\",\n        \"actions-search\",\n        \"actions-shield\",\n        \"actions-star\",\n        \"actions-tag\",\n        \"actions-user\",\n        \"actions-users\"\n    ]\n}"}},
    render: () => fragment(`
                <fieldset class="icon-picker">
    <legend class="form-label">Icon</legend>
    <div class="icon-picker-head">
        <span class="icon-picker-preview" aria-live="polite">
            <span class="icon-picker-preview-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-rocket"></use></svg></span></span></span>
            <span>actions-rocket</span>
        </span>
        <input type="search" class="form-control icon-picker-search" placeholder="Search 40 icons, like “rocket” or “brand”" aria-label="Search the icons">
    </div>
    <div class="icon-picker-grid" role="radiogroup" aria-label="Icons">
                                <label class="icon-picker-option" title="accessibility">
                <input type="radio" name="styleguide-icon" value="actions-accessibility">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-accessibility"></use></svg></span></span>
                <span class="visually-hidden">accessibility</span>
            </label>
                                <label class="icon-picker-option" title="alarm">
                <input type="radio" name="styleguide-icon" value="actions-alarm">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-alarm"></use></svg></span></span>
                <span class="visually-hidden">alarm</span>
            </label>
                                <label class="icon-picker-option" title="archive">
                <input type="radio" name="styleguide-icon" value="actions-archive">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-archive"></use></svg></span></span>
                <span class="visually-hidden">archive</span>
            </label>
                                <label class="icon-picker-option" title="bolt">
                <input type="radio" name="styleguide-icon" value="actions-bolt">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-bolt"></use></svg></span></span>
                <span class="visually-hidden">bolt</span>
            </label>
                                <label class="icon-picker-option" title="book">
                <input type="radio" name="styleguide-icon" value="actions-book">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span>
                <span class="visually-hidden">book</span>
            </label>
                                <label class="icon-picker-option" title="brand-github">
                <input type="radio" name="styleguide-icon" value="actions-brand-github">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github"></use></svg></span></span>
                <span class="visually-hidden">brand-github</span>
            </label>
                                <label class="icon-picker-option" title="debug">
                <input type="radio" name="styleguide-icon" value="actions-debug">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-debug"></use></svg></span></span>
                <span class="visually-hidden">debug</span>
            </label>
                                <label class="icon-picker-option" title="calendar">
                <input type="radio" name="styleguide-icon" value="actions-calendar">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span>
                <span class="visually-hidden">calendar</span>
            </label>
                                <label class="icon-picker-option" title="chart-bar">
                <input type="radio" name="styleguide-icon" value="actions-chart-bar">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar"></use></svg></span></span>
                <span class="visually-hidden">chart-bar</span>
            </label>
                                <label class="icon-picker-option" title="check-circle">
                <input type="radio" name="styleguide-icon" value="actions-check-circle">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle"></use></svg></span></span>
                <span class="visually-hidden">check-circle</span>
            </label>
                                <label class="icon-picker-option" title="clock">
                <input type="radio" name="styleguide-icon" value="actions-clock">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clock"></use></svg></span></span>
                <span class="visually-hidden">clock</span>
            </label>
                                <label class="icon-picker-option" title="cloud">
                <input type="radio" name="styleguide-icon" value="actions-cloud">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cloud"></use></svg></span></span>
                <span class="visually-hidden">cloud</span>
            </label>
                                <label class="icon-picker-option" title="code">
                <input type="radio" name="styleguide-icon" value="actions-code">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code"></use></svg></span></span>
                <span class="visually-hidden">code</span>
            </label>
                                <label class="icon-picker-option" title="code-pull-request">
                <input type="radio" name="styleguide-icon" value="actions-code-pull-request">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request"></use></svg></span></span>
                <span class="visually-hidden">code-pull-request</span>
            </label>
                                <label class="icon-picker-option" title="cog">
                <input type="radio" name="styleguide-icon" value="actions-cog">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span>
                <span class="visually-hidden">cog</span>
            </label>
                                <label class="icon-picker-option" title="database">
                <input type="radio" name="styleguide-icon" value="actions-database">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-database"></use></svg></span></span>
                <span class="visually-hidden">database</span>
            </label>
                                <label class="icon-picker-option" title="document">
                <input type="radio" name="styleguide-icon" value="actions-document">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-document"></use></svg></span></span>
                <span class="visually-hidden">document</span>
            </label>
                                <label class="icon-picker-option" title="exclamation-triangle">
                <input type="radio" name="styleguide-icon" value="actions-exclamation-triangle">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-triangle"></use></svg></span></span>
                <span class="visually-hidden">exclamation-triangle</span>
            </label>
                                <label class="icon-picker-option" title="eye">
                <input type="radio" name="styleguide-icon" value="actions-eye">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span>
                <span class="visually-hidden">eye</span>
            </label>
                                <label class="icon-picker-option" title="filter">
                <input type="radio" name="styleguide-icon" value="actions-filter">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-filter"></use></svg></span></span>
                <span class="visually-hidden">filter</span>
            </label>
                                <label class="icon-picker-option" title="flag">
                <input type="radio" name="styleguide-icon" value="actions-flag">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-flag"></use></svg></span></span>
                <span class="visually-hidden">flag</span>
            </label>
                                <label class="icon-picker-option" title="folder">
                <input type="radio" name="styleguide-icon" value="actions-folder">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                <span class="visually-hidden">folder</span>
            </label>
                                <label class="icon-picker-option" title="globe">
                <input type="radio" name="styleguide-icon" value="actions-globe">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span>
                <span class="visually-hidden">globe</span>
            </label>
                                <label class="icon-picker-option" title="heart">
                <input type="radio" name="styleguide-icon" value="actions-heart">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-heart"></use></svg></span></span>
                <span class="visually-hidden">heart</span>
            </label>
                                <label class="icon-picker-option" title="history">
                <input type="radio" name="styleguide-icon" value="actions-history">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-history"></use></svg></span></span>
                <span class="visually-hidden">history</span>
            </label>
                                <label class="icon-picker-option" title="image">
                <input type="radio" name="styleguide-icon" value="actions-image">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-image"></use></svg></span></span>
                <span class="visually-hidden">image</span>
            </label>
                                <label class="icon-picker-option" title="key">
                <input type="radio" name="styleguide-icon" value="actions-key">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-key"></use></svg></span></span>
                <span class="visually-hidden">key</span>
            </label>
                                <label class="icon-picker-option" title="translate">
                <input type="radio" name="styleguide-icon" value="actions-translate">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-translate"></use></svg></span></span>
                <span class="visually-hidden">translate</span>
            </label>
                                <label class="icon-picker-option" title="lightbulb">
                <input type="radio" name="styleguide-icon" value="actions-lightbulb">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lightbulb"></use></svg></span></span>
                <span class="visually-hidden">lightbulb</span>
            </label>
                                <label class="icon-picker-option" title="link">
                <input type="radio" name="styleguide-icon" value="actions-link">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span>
                <span class="visually-hidden">link</span>
            </label>
                                <label class="icon-picker-option" title="lock">
                <input type="radio" name="styleguide-icon" value="actions-lock">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lock"></use></svg></span></span>
                <span class="visually-hidden">lock</span>
            </label>
                                <label class="icon-picker-option" title="map">
                <input type="radio" name="styleguide-icon" value="actions-map">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-map"></use></svg></span></span>
                <span class="visually-hidden">map</span>
            </label>
                                <label class="icon-picker-option" title="bullhorn">
                <input type="radio" name="styleguide-icon" value="actions-bullhorn">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-bullhorn"></use></svg></span></span>
                <span class="visually-hidden">bullhorn</span>
            </label>
                                <label class="icon-picker-option" title="rocket">
                <input type="radio" name="styleguide-icon" value="actions-rocket" checked="">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-rocket"></use></svg></span></span>
                <span class="visually-hidden">rocket</span>
            </label>
                                <label class="icon-picker-option" title="search">
                <input type="radio" name="styleguide-icon" value="actions-search">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
                <span class="visually-hidden">search</span>
            </label>
                                <label class="icon-picker-option" title="shield">
                <input type="radio" name="styleguide-icon" value="actions-shield">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-shield"></use></svg></span></span>
                <span class="visually-hidden">shield</span>
            </label>
                                <label class="icon-picker-option" title="star">
                <input type="radio" name="styleguide-icon" value="actions-star">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-star"></use></svg></span></span>
                <span class="visually-hidden">star</span>
            </label>
                                <label class="icon-picker-option" title="tag">
                <input type="radio" name="styleguide-icon" value="actions-tag">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-tag"></use></svg></span></span>
                <span class="visually-hidden">tag</span>
            </label>
                                <label class="icon-picker-option" title="user">
                <input type="radio" name="styleguide-icon" value="actions-user">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-user"></use></svg></span></span>
                <span class="visually-hidden">user</span>
            </label>
                                <label class="icon-picker-option" title="users">
                <input type="radio" name="styleguide-icon" value="actions-users">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-users"></use></svg></span></span>
                <span class="visually-hidden">users</span>
            </label>
            </div>
</fieldset>


`),
};

export const Empty = {
    name: "No match",
    parameters: {"docs": {"description": {"story": "When a search hides every option, a muted `.icon-picker-empty` below the grid says so."}, "source": {"code": "<fieldset class=\"icon-picker\">\n    <legend class=\"form-label\">Icon</legend>\n    <div class=\"icon-picker-head\">\n        <input type=\"search\" class=\"form-control icon-picker-search\" value=\"spaceship\" aria-label=\"Search the icons\">\n    </div>\n    <div class=\"icon-picker-grid\" role=\"radiogroup\" aria-label=\"Icons\">\n                    <label class=\"icon-picker-option\" title=\"accessibility\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-accessibility\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-accessibility\"></use></svg></span></span>\n                <span class=\"visually-hidden\">accessibility</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"alarm\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-alarm\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-alarm\"></use></svg></span></span>\n                <span class=\"visually-hidden\">alarm</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"archive\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-archive\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-archive\"></use></svg></span></span>\n                <span class=\"visually-hidden\">archive</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"bolt\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-bolt\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-bolt\"></use></svg></span></span>\n                <span class=\"visually-hidden\">bolt</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"book\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-book\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span>\n                <span class=\"visually-hidden\">book</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"brand-github\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-brand-github\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github\"></use></svg></span></span>\n                <span class=\"visually-hidden\">brand-github</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"debug\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-debug\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-debug\"></use></svg></span></span>\n                <span class=\"visually-hidden\">debug</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"calendar\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-calendar\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span>\n                <span class=\"visually-hidden\">calendar</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"chart-bar\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-chart-bar\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar\"></use></svg></span></span>\n                <span class=\"visually-hidden\">chart-bar</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"check-circle\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-check-circle\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle\"></use></svg></span></span>\n                <span class=\"visually-hidden\">check-circle</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"clock\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-clock\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clock\"></use></svg></span></span>\n                <span class=\"visually-hidden\">clock</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"cloud\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-cloud\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cloud\"></use></svg></span></span>\n                <span class=\"visually-hidden\">cloud</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"code\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-code\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code\"></use></svg></span></span>\n                <span class=\"visually-hidden\">code</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"code-pull-request\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-code-pull-request\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request\"></use></svg></span></span>\n                <span class=\"visually-hidden\">code-pull-request</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"cog\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-cog\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n                <span class=\"visually-hidden\">cog</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"database\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-database\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-database\"></use></svg></span></span>\n                <span class=\"visually-hidden\">database</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"document\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-document\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-document\"></use></svg></span></span>\n                <span class=\"visually-hidden\">document</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"exclamation-triangle\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-exclamation-triangle\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-triangle\"></use></svg></span></span>\n                <span class=\"visually-hidden\">exclamation-triangle</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"eye\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-eye\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span>\n                <span class=\"visually-hidden\">eye</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"filter\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-filter\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-filter\"></use></svg></span></span>\n                <span class=\"visually-hidden\">filter</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"flag\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-flag\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-flag\"></use></svg></span></span>\n                <span class=\"visually-hidden\">flag</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"folder\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-folder\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-folder\"></use></svg></span></span>\n                <span class=\"visually-hidden\">folder</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"globe\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-globe\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span>\n                <span class=\"visually-hidden\">globe</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"heart\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-heart\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-heart\"></use></svg></span></span>\n                <span class=\"visually-hidden\">heart</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"history\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-history\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-history\"></use></svg></span></span>\n                <span class=\"visually-hidden\">history</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"image\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-image\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-image\"></use></svg></span></span>\n                <span class=\"visually-hidden\">image</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"key\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-key\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-key\"></use></svg></span></span>\n                <span class=\"visually-hidden\">key</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"translate\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-translate\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-translate\"></use></svg></span></span>\n                <span class=\"visually-hidden\">translate</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"lightbulb\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-lightbulb\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lightbulb\"></use></svg></span></span>\n                <span class=\"visually-hidden\">lightbulb</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"link\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-link\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span>\n                <span class=\"visually-hidden\">link</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"lock\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-lock\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-lock\"></use></svg></span></span>\n                <span class=\"visually-hidden\">lock</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"map\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-map\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-map\"></use></svg></span></span>\n                <span class=\"visually-hidden\">map</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"bullhorn\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-bullhorn\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-bullhorn\"></use></svg></span></span>\n                <span class=\"visually-hidden\">bullhorn</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"rocket\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-rocket\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-rocket\"></use></svg></span></span>\n                <span class=\"visually-hidden\">rocket</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"search\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-search\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n                <span class=\"visually-hidden\">search</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"shield\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-shield\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-shield\"></use></svg></span></span>\n                <span class=\"visually-hidden\">shield</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"star\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-star\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-star\"></use></svg></span></span>\n                <span class=\"visually-hidden\">star</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"tag\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-tag\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-tag\"></use></svg></span></span>\n                <span class=\"visually-hidden\">tag</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"user\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-user\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-user\"></use></svg></span></span>\n                <span class=\"visually-hidden\">user</span>\n            </label>\n                    <label class=\"icon-picker-option\" title=\"users\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"actions-users\">\n                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-users\"></use></svg></span></span>\n                <span class=\"visually-hidden\">users</span>\n            </label>\n            </div>\n    <p class=\"icon-picker-empty\">No icon matches.</p>\n</fieldset>", "language": "html"}}, "hottie": {"twig": "<fieldset class=\"icon-picker\">\n    <legend class=\"form-label\">Icon</legend>\n    <div class=\"icon-picker-head\">\n        <input type=\"search\" class=\"form-control icon-picker-search\" value=\"spaceship\" aria-label=\"Search the icons\">\n    </div>\n    <div class=\"icon-picker-grid\" role=\"radiogroup\" aria-label=\"Icons\">\n        {% for identifier in icons %}\n            <label class=\"icon-picker-option\" title=\"{{ identifier|slice(8) }}\" hidden>\n                <input type=\"radio\" name=\"styleguide-icon-empty\" value=\"{{ identifier }}\">\n                {{ icon(identifier) }}\n                <span class=\"visually-hidden\">{{ identifier|slice(8) }}</span>\n            </label>\n        {% endfor %}\n    </div>\n    <p class=\"icon-picker-empty\">No icon matches.</p>\n</fieldset>", "data": "{\n    \"current\": \"actions-rocket\",\n    \"icons\": [\n        \"actions-accessibility\",\n        \"actions-alarm\",\n        \"actions-archive\",\n        \"actions-bolt\",\n        \"actions-book\",\n        \"actions-brand-github\",\n        \"actions-debug\",\n        \"actions-calendar\",\n        \"actions-chart-bar\",\n        \"actions-check-circle\",\n        \"actions-clock\",\n        \"actions-cloud\",\n        \"actions-code\",\n        \"actions-code-pull-request\",\n        \"actions-cog\",\n        \"actions-database\",\n        \"actions-document\",\n        \"actions-exclamation-triangle\",\n        \"actions-eye\",\n        \"actions-filter\",\n        \"actions-flag\",\n        \"actions-folder\",\n        \"actions-globe\",\n        \"actions-heart\",\n        \"actions-history\",\n        \"actions-image\",\n        \"actions-key\",\n        \"actions-translate\",\n        \"actions-lightbulb\",\n        \"actions-link\",\n        \"actions-lock\",\n        \"actions-map\",\n        \"actions-bullhorn\",\n        \"actions-rocket\",\n        \"actions-search\",\n        \"actions-shield\",\n        \"actions-star\",\n        \"actions-tag\",\n        \"actions-user\",\n        \"actions-users\"\n    ]\n}"}},
    render: () => fragment(`
                <fieldset class="icon-picker">
    <legend class="form-label">Icon</legend>
    <div class="icon-picker-head">
        <input type="search" class="form-control icon-picker-search" value="spaceship" aria-label="Search the icons">
    </div>
    <div class="icon-picker-grid" role="radiogroup" aria-label="Icons">
                    <label class="icon-picker-option" title="accessibility" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-accessibility">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-accessibility"></use></svg></span></span>
                <span class="visually-hidden">accessibility</span>
            </label>
                    <label class="icon-picker-option" title="alarm" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-alarm">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-alarm"></use></svg></span></span>
                <span class="visually-hidden">alarm</span>
            </label>
                    <label class="icon-picker-option" title="archive" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-archive">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-archive"></use></svg></span></span>
                <span class="visually-hidden">archive</span>
            </label>
                    <label class="icon-picker-option" title="bolt" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-bolt">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-bolt"></use></svg></span></span>
                <span class="visually-hidden">bolt</span>
            </label>
                    <label class="icon-picker-option" title="book" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-book">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span>
                <span class="visually-hidden">book</span>
            </label>
                    <label class="icon-picker-option" title="brand-github" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-brand-github">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github"></use></svg></span></span>
                <span class="visually-hidden">brand-github</span>
            </label>
                    <label class="icon-picker-option" title="debug" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-debug">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-debug"></use></svg></span></span>
                <span class="visually-hidden">debug</span>
            </label>
                    <label class="icon-picker-option" title="calendar" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-calendar">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span>
                <span class="visually-hidden">calendar</span>
            </label>
                    <label class="icon-picker-option" title="chart-bar" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-chart-bar">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-chart-bar"></use></svg></span></span>
                <span class="visually-hidden">chart-bar</span>
            </label>
                    <label class="icon-picker-option" title="check-circle" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-check-circle">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle"></use></svg></span></span>
                <span class="visually-hidden">check-circle</span>
            </label>
                    <label class="icon-picker-option" title="clock" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-clock">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clock"></use></svg></span></span>
                <span class="visually-hidden">clock</span>
            </label>
                    <label class="icon-picker-option" title="cloud" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-cloud">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cloud"></use></svg></span></span>
                <span class="visually-hidden">cloud</span>
            </label>
                    <label class="icon-picker-option" title="code" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-code">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code"></use></svg></span></span>
                <span class="visually-hidden">code</span>
            </label>
                    <label class="icon-picker-option" title="code-pull-request" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-code-pull-request">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-code-pull-request"></use></svg></span></span>
                <span class="visually-hidden">code-pull-request</span>
            </label>
                    <label class="icon-picker-option" title="cog" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-cog">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span>
                <span class="visually-hidden">cog</span>
            </label>
                    <label class="icon-picker-option" title="database" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-database">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-database"></use></svg></span></span>
                <span class="visually-hidden">database</span>
            </label>
                    <label class="icon-picker-option" title="document" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-document">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-document"></use></svg></span></span>
                <span class="visually-hidden">document</span>
            </label>
                    <label class="icon-picker-option" title="exclamation-triangle" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-exclamation-triangle">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-triangle"></use></svg></span></span>
                <span class="visually-hidden">exclamation-triangle</span>
            </label>
                    <label class="icon-picker-option" title="eye" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-eye">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span>
                <span class="visually-hidden">eye</span>
            </label>
                    <label class="icon-picker-option" title="filter" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-filter">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-filter"></use></svg></span></span>
                <span class="visually-hidden">filter</span>
            </label>
                    <label class="icon-picker-option" title="flag" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-flag">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-flag"></use></svg></span></span>
                <span class="visually-hidden">flag</span>
            </label>
                    <label class="icon-picker-option" title="folder" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-folder">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-folder"></use></svg></span></span>
                <span class="visually-hidden">folder</span>
            </label>
                    <label class="icon-picker-option" title="globe" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-globe">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span>
                <span class="visually-hidden">globe</span>
            </label>
                    <label class="icon-picker-option" title="heart" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-heart">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-heart"></use></svg></span></span>
                <span class="visually-hidden">heart</span>
            </label>
                    <label class="icon-picker-option" title="history" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-history">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-history"></use></svg></span></span>
                <span class="visually-hidden">history</span>
            </label>
                    <label class="icon-picker-option" title="image" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-image">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-image"></use></svg></span></span>
                <span class="visually-hidden">image</span>
            </label>
                    <label class="icon-picker-option" title="key" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-key">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-key"></use></svg></span></span>
                <span class="visually-hidden">key</span>
            </label>
                    <label class="icon-picker-option" title="translate" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-translate">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-translate"></use></svg></span></span>
                <span class="visually-hidden">translate</span>
            </label>
                    <label class="icon-picker-option" title="lightbulb" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-lightbulb">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lightbulb"></use></svg></span></span>
                <span class="visually-hidden">lightbulb</span>
            </label>
                    <label class="icon-picker-option" title="link" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-link">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span>
                <span class="visually-hidden">link</span>
            </label>
                    <label class="icon-picker-option" title="lock" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-lock">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-lock"></use></svg></span></span>
                <span class="visually-hidden">lock</span>
            </label>
                    <label class="icon-picker-option" title="map" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-map">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-map"></use></svg></span></span>
                <span class="visually-hidden">map</span>
            </label>
                    <label class="icon-picker-option" title="bullhorn" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-bullhorn">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-bullhorn"></use></svg></span></span>
                <span class="visually-hidden">bullhorn</span>
            </label>
                    <label class="icon-picker-option" title="rocket" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-rocket">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-rocket"></use></svg></span></span>
                <span class="visually-hidden">rocket</span>
            </label>
                    <label class="icon-picker-option" title="search" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-search">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
                <span class="visually-hidden">search</span>
            </label>
                    <label class="icon-picker-option" title="shield" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-shield">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-shield"></use></svg></span></span>
                <span class="visually-hidden">shield</span>
            </label>
                    <label class="icon-picker-option" title="star" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-star">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-star"></use></svg></span></span>
                <span class="visually-hidden">star</span>
            </label>
                    <label class="icon-picker-option" title="tag" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-tag">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-tag"></use></svg></span></span>
                <span class="visually-hidden">tag</span>
            </label>
                    <label class="icon-picker-option" title="user" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-user">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-user"></use></svg></span></span>
                <span class="visually-hidden">user</span>
            </label>
                    <label class="icon-picker-option" title="users" hidden="">
                <input type="radio" name="styleguide-icon-empty" value="actions-users">
                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-users"></use></svg></span></span>
                <span class="visually-hidden">users</span>
            </label>
            </div>
    <p class="icon-picker-empty">No icon matches.</p>
</fieldset>


`),
};
