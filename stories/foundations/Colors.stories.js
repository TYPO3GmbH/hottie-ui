import { fragment } from '../helpers.js';

export default {
    title: "Foundations/Colors",
    parameters: { docs: { description: { component: "The color tokens: every background with the text and the links that go with it.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`color`)." } } },
};

export const Tokens = {
    name: "Color tokens",
    parameters: {"docs": {"description": {"story": "Each combination is three custom properties at `:root`: `--color-<name>` is the background, `--color-<name>-text` the text on it and `--color-<name>-link` a link in that text. Use the three of one name together. A frame takes a combination with `color: '<name>'`, a card with `.card-background-<name>`; both read these tokens. Every token has a swatch, each row is one combination: the background, its text and its links. The one of a background says \"Aa\" in the color of its text and names the contrast of text and links on it, measured in the browser."}, "source": {"code": "<h3 class=\"h5 mb-1\">Brand</h3>\n<p class=\"text-muted\">The orange of the brand and the dark neutral beside it. Orange is the same combination under the name of its color.</p>\n<ul class=\"color-swatches color-swatches-sets\">\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-primary); --color-swatch-text: var(--color-primary-text); --color-swatch-link: var(--color-primary-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-primary</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-primary-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-primary-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-primary-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-primary-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-orange); --color-swatch-text: var(--color-orange-text); --color-swatch-link: var(--color-orange-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-orange</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-orange-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-orange-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-orange-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-orange-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-secondary); --color-swatch-text: var(--color-secondary-text); --color-swatch-link: var(--color-secondary-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-secondary</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-secondary-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-secondary-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-secondary-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-secondary-link</code>\n                    </span>\n                </div>\n                        </li>\n        </ul>\n<h3 class=\"h5 mt-4 mb-1\">Neutrals</h3>\n<p class=\"text-muted\">White and the grays, from the lightest to the darkest.</p>\n<ul class=\"color-swatches color-swatches-sets\">\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-white); --color-swatch-text: var(--color-white-text); --color-swatch-link: var(--color-white-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-white</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-white-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-white-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-white-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-white-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-lighter); --color-swatch-text: var(--color-lighter-text); --color-swatch-link: var(--color-lighter-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-lighter</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-lighter-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-lighter-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-lighter-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-lighter-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-stone); --color-swatch-text: var(--color-stone-text); --color-swatch-link: var(--color-stone-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-stone</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-stone-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-stone-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-stone-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-stone-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-light); --color-swatch-text: var(--color-light-text); --color-swatch-link: var(--color-light-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-light</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-light-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-light-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-light-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-light-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-dark); --color-swatch-text: var(--color-dark-text); --color-swatch-link: var(--color-dark-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-dark</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-dark-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-dark-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-dark-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-dark-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-darker); --color-swatch-text: var(--color-darker-text); --color-swatch-link: var(--color-darker-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-darker</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-darker-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-darker-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-darker-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-darker-link</code>\n                    </span>\n                </div>\n                        </li>\n        </ul>\n<h3 class=\"h5 mt-4 mb-1\">Strong colors</h3>\n<p class=\"text-muted\">The colors of typo3.com as a fill, with white text and white links.</p>\n<ul class=\"color-swatches color-swatches-sets\">\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-blue); --color-swatch-text: var(--color-blue-text); --color-swatch-link: var(--color-blue-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-blue</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-blue-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-blue-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-blue-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-blue-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-red); --color-swatch-text: var(--color-red-text); --color-swatch-link: var(--color-red-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-red</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-red-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-red-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-red-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-red-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-green); --color-swatch-text: var(--color-green-text); --color-swatch-link: var(--color-green-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-green</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-green-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-green-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-green-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-green-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-violet); --color-swatch-text: var(--color-violet-text); --color-swatch-link: var(--color-violet-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-violet</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-violet-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-violet-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-violet-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-violet-link</code>\n                    </span>\n                </div>\n                        </li>\n        </ul>\n<h3 class=\"h5 mt-4 mb-1\">Soft colors</h3>\n<p class=\"text-muted\">The same colors as a tint, with dark text and links in a dark accent of the color.</p>\n<ul class=\"color-swatches color-swatches-sets\">\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-orange-soft); --color-swatch-text: var(--color-orange-soft-text); --color-swatch-link: var(--color-orange-soft-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-orange-soft</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-orange-soft-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-orange-soft-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-orange-soft-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-orange-soft-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-blue-soft); --color-swatch-text: var(--color-blue-soft-text); --color-swatch-link: var(--color-blue-soft-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-blue-soft</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-blue-soft-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-blue-soft-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-blue-soft-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-blue-soft-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-red-soft); --color-swatch-text: var(--color-red-soft-text); --color-swatch-link: var(--color-red-soft-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-red-soft</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-red-soft-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-red-soft-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-red-soft-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-red-soft-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-green-soft); --color-swatch-text: var(--color-green-soft-text); --color-swatch-link: var(--color-green-soft-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-green-soft</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-green-soft-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-green-soft-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-green-soft-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-green-soft-link</code>\n                    </span>\n                </div>\n                        </li>\n                <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-violet-soft); --color-swatch-text: var(--color-violet-soft-text); --color-swatch-link: var(--color-violet-soft-link);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--color-violet-soft</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-violet-soft-text);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-violet-soft-text</code>\n                    </span>\n                </div>\n                                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-violet-soft-link);\" aria-hidden=\"true\"></span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-violet-soft-link</code>\n                    </span>\n                </div>\n                        </li>\n        </ul>", "language": "html"}}, "hottie": {"twig": "{% for group in groups %}\n    <h3 class=\"h5{{ loop.first ? '' : ' mt-4' }} mb-1\">{{ group.title }}</h3>\n    <p class=\"text-muted\">{{ group.description }}</p>\n    <ul class=\"color-swatches color-swatches-sets\">\n        {% for color in group.colors %}\n            <li class=\"color-swatch-set\">\n                <div class=\"color-swatch\">\n                    <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-{{ color }}); --color-swatch-text: var(--color-{{ color }}-text); --color-swatch-link: var(--color-{{ color }}-link);\" aria-hidden=\"true\">Aa</span>\n                    <span class=\"color-swatch-body\">\n                        <code class=\"color-swatch-token\">--color-{{ color }}</code>\n                        <span class=\"color-swatch-contrast\"></span>\n                    </span>\n                </div>\n                {% for part in ['text', 'link'] %}\n                    <div class=\"color-swatch\">\n                        <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-{{ color }}-{{ part }});\" aria-hidden=\"true\"></span>\n                        <span class=\"color-swatch-body\">\n                            <code class=\"color-swatch-token\">--color-{{ color }}-{{ part }}</code>\n                        </span>\n                    </div>\n                {% endfor %}\n            </li>\n        {% endfor %}\n    </ul>\n{% endfor %}", "data": "{\n    \"tones\": [\n        \"neutral\",\n        \"info\",\n        \"teal\",\n        \"success\",\n        \"warning\",\n        \"orange\",\n        \"danger\",\n        \"purple\",\n        \"dark\"\n    ],\n    \"palette\": [\n        {\n            \"title\": \"Roles\",\n            \"description\": \"What a color is for: text from the strongest to the lightest, links, grounds, lines and the color of a state.\",\n            \"tokens\": [\n                \"--text\",\n                \"--text-muted\",\n                \"--text-faint\",\n                \"--link\",\n                \"--link-hover\",\n                \"--surface\",\n                \"--surface-2\",\n                \"--surface-3\",\n                \"--line\",\n                \"--line-strong\",\n                \"--line-overlay\",\n                \"--active\",\n                \"--on-active\",\n                \"--active-hover\",\n                \"--active-strong\",\n                \"--active-line\",\n                \"--active-soft\",\n                \"--active-soft-hover\",\n                \"--checked\"\n            ]\n        },\n        {\n            \"title\": \"Theme colors\",\n            \"description\": \"The colors of buttons, alerts and badges, as Bootstrap sets them.\",\n            \"tokens\": [\n                \"--bs-primary\",\n                \"--bs-secondary\",\n                \"--bs-success\",\n                \"--bs-info\",\n                \"--bs-warning\",\n                \"--bs-danger\",\n                \"--bs-notice\",\n                \"--bs-default\",\n                \"--bs-lighter\",\n                \"--bs-light\",\n                \"--bs-dark\",\n                \"--bs-darker\"\n            ]\n        },\n        {\n            \"title\": \"Grays\",\n            \"description\": \"From white to black in steps of ten percent.\",\n            \"tokens\": [\n                \"--bs-white\",\n                \"--bs-gray-100\",\n                \"--bs-gray-200\",\n                \"--bs-gray-300\",\n                \"--bs-gray-400\",\n                \"--bs-gray-500\",\n                \"--bs-gray-600\",\n                \"--bs-gray-700\",\n                \"--bs-gray-800\",\n                \"--bs-gray-900\",\n                \"--bs-black\"\n            ]\n        },\n        {\n            \"title\": \"Charts\",\n            \"description\": \"The colors of the data of charts: one per series, and three steps of blue for a sequence.\",\n            \"tokens\": [\n                \"--chart-1\",\n                \"--chart-2\",\n                \"--chart-3\",\n                \"--chart-4\",\n                \"--chart-5\",\n                \"--chart-6\",\n                \"--chart-7\",\n                \"--chart-8\",\n                \"--chart-seq-1\",\n                \"--chart-seq-2\",\n                \"--chart-seq-3\"\n            ]\n        }\n    ],\n    \"groups\": [\n        {\n            \"title\": \"Brand\",\n            \"description\": \"The orange of the brand and the dark neutral beside it. Orange is the same combination under the name of its color.\",\n            \"colors\": [\n                \"primary\",\n                \"orange\",\n                \"secondary\"\n            ]\n        },\n        {\n            \"title\": \"Neutrals\",\n            \"description\": \"White and the grays, from the lightest to the darkest.\",\n            \"colors\": [\n                \"white\",\n                \"lighter\",\n                \"stone\",\n                \"light\",\n                \"dark\",\n                \"darker\"\n            ]\n        },\n        {\n            \"title\": \"Strong colors\",\n            \"description\": \"The colors of typo3.com as a fill, with white text and white links.\",\n            \"colors\": [\n                \"blue\",\n                \"red\",\n                \"green\",\n                \"violet\"\n            ]\n        },\n        {\n            \"title\": \"Soft colors\",\n            \"description\": \"The same colors as a tint, with dark text and links in a dark accent of the color.\",\n            \"colors\": [\n                \"orange-soft\",\n                \"blue-soft\",\n                \"red-soft\",\n                \"green-soft\",\n                \"violet-soft\"\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                    <h3 class="h5 mb-1">Brand</h3>
    <p class="text-muted">The orange of the brand and the dark neutral beside it. Orange is the same combination under the name of its color.</p>
    <ul class="color-swatches color-swatches-sets">
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-primary); --color-swatch-text: var(--color-primary-text); --color-swatch-link: var(--color-primary-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-primary</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-primary-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-primary-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-primary-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-primary-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-orange); --color-swatch-text: var(--color-orange-text); --color-swatch-link: var(--color-orange-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-orange</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-orange-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-orange-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-orange-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-orange-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-secondary); --color-swatch-text: var(--color-secondary-text); --color-swatch-link: var(--color-secondary-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-secondary</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-secondary-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-secondary-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-secondary-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-secondary-link</code>
                        </span>
                    </div>
                            </li>
            </ul>
    <h3 class="h5 mt-4 mb-1">Neutrals</h3>
    <p class="text-muted">White and the grays, from the lightest to the darkest.</p>
    <ul class="color-swatches color-swatches-sets">
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-white); --color-swatch-text: var(--color-white-text); --color-swatch-link: var(--color-white-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-white</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-white-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-white-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-white-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-white-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-lighter); --color-swatch-text: var(--color-lighter-text); --color-swatch-link: var(--color-lighter-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-lighter</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-lighter-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-lighter-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-lighter-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-lighter-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-stone); --color-swatch-text: var(--color-stone-text); --color-swatch-link: var(--color-stone-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-stone</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-stone-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-stone-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-stone-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-stone-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-light); --color-swatch-text: var(--color-light-text); --color-swatch-link: var(--color-light-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-light</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-light-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-light-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-light-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-light-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-dark); --color-swatch-text: var(--color-dark-text); --color-swatch-link: var(--color-dark-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-dark</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-dark-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-dark-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-dark-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-dark-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-darker); --color-swatch-text: var(--color-darker-text); --color-swatch-link: var(--color-darker-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-darker</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-darker-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-darker-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-darker-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-darker-link</code>
                        </span>
                    </div>
                            </li>
            </ul>
    <h3 class="h5 mt-4 mb-1">Strong colors</h3>
    <p class="text-muted">The colors of typo3.com as a fill, with white text and white links.</p>
    <ul class="color-swatches color-swatches-sets">
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-blue); --color-swatch-text: var(--color-blue-text); --color-swatch-link: var(--color-blue-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-blue</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-blue-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-blue-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-blue-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-blue-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-red); --color-swatch-text: var(--color-red-text); --color-swatch-link: var(--color-red-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-red</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-red-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-red-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-red-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-red-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-green); --color-swatch-text: var(--color-green-text); --color-swatch-link: var(--color-green-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-green</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-green-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-green-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-green-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-green-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-violet); --color-swatch-text: var(--color-violet-text); --color-swatch-link: var(--color-violet-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-violet</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-violet-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-violet-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-violet-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-violet-link</code>
                        </span>
                    </div>
                            </li>
            </ul>
    <h3 class="h5 mt-4 mb-1">Soft colors</h3>
    <p class="text-muted">The same colors as a tint, with dark text and links in a dark accent of the color.</p>
    <ul class="color-swatches color-swatches-sets">
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-orange-soft); --color-swatch-text: var(--color-orange-soft-text); --color-swatch-link: var(--color-orange-soft-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-orange-soft</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-orange-soft-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-orange-soft-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-orange-soft-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-orange-soft-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-blue-soft); --color-swatch-text: var(--color-blue-soft-text); --color-swatch-link: var(--color-blue-soft-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-blue-soft</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-blue-soft-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-blue-soft-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-blue-soft-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-blue-soft-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-red-soft); --color-swatch-text: var(--color-red-soft-text); --color-swatch-link: var(--color-red-soft-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-red-soft</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-red-soft-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-red-soft-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-red-soft-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-red-soft-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-green-soft); --color-swatch-text: var(--color-green-soft-text); --color-swatch-link: var(--color-green-soft-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-green-soft</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-green-soft-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-green-soft-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-green-soft-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-green-soft-link</code>
                        </span>
                    </div>
                            </li>
                    <li class="color-swatch-set">
                <div class="color-swatch">
                    <span class="color-swatch-sample" style="--color-swatch-background: var(--color-violet-soft); --color-swatch-text: var(--color-violet-soft-text); --color-swatch-link: var(--color-violet-soft-link);" aria-hidden="true">Aa</span>
                    <span class="color-swatch-body">
                        <code class="color-swatch-token">--color-violet-soft</code>
                        <span class="color-swatch-contrast"></span>
                    </span>
                </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-violet-soft-text);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-violet-soft-text</code>
                        </span>
                    </div>
                                    <div class="color-swatch">
                        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-violet-soft-link);" aria-hidden="true"></span>
                        <span class="color-swatch-body">
                            <code class="color-swatch-token">--color-violet-soft-link</code>
                        </span>
                    </div>
                            </li>
            </ul>


`),
};

export const Tones = {
    name: "Tones",
    parameters: {"docs": {"description": {"story": "The tones of the tinted elements, such as a `.status`: `--tone-<name>` is the background, `--tone-<name>-text` the text on it."}, "source": {"code": "<ul class=\"color-swatches color-swatches-sets\">\n            <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-neutral); --color-swatch-text: var(--tone-neutral-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-neutral</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-neutral-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-neutral-text</code>\n                </span>\n            </div>\n        </li>\n            <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-info); --color-swatch-text: var(--tone-info-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-info</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-info-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-info-text</code>\n                </span>\n            </div>\n        </li>\n            <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-teal); --color-swatch-text: var(--tone-teal-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-teal</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-teal-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-teal-text</code>\n                </span>\n            </div>\n        </li>\n            <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-success); --color-swatch-text: var(--tone-success-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-success</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-success-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-success-text</code>\n                </span>\n            </div>\n        </li>\n            <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-warning); --color-swatch-text: var(--tone-warning-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-warning</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-warning-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-warning-text</code>\n                </span>\n            </div>\n        </li>\n            <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-orange); --color-swatch-text: var(--tone-orange-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-orange</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-orange-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-orange-text</code>\n                </span>\n            </div>\n        </li>\n            <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-danger); --color-swatch-text: var(--tone-danger-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-danger</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-danger-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-danger-text</code>\n                </span>\n            </div>\n        </li>\n            <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-purple); --color-swatch-text: var(--tone-purple-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-purple</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-purple-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-purple-text</code>\n                </span>\n            </div>\n        </li>\n            <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-dark); --color-swatch-text: var(--tone-dark-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-dark</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-dark-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-dark-text</code>\n                </span>\n            </div>\n        </li>\n    </ul>", "language": "html"}}, "hottie": {"twig": "<ul class=\"color-swatches color-swatches-sets\">\n    {% for tone in tones %}\n        <li class=\"color-swatch-set\">\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-{{ tone }}); --color-swatch-text: var(--tone-{{ tone }}-text);\" aria-hidden=\"true\">Aa</span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-{{ tone }}</code>\n                    <span class=\"color-swatch-contrast\"></span>\n                </span>\n            </div>\n            <div class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--tone-{{ tone }}-text);\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">--tone-{{ tone }}-text</code>\n                </span>\n            </div>\n        </li>\n    {% endfor %}\n</ul>", "data": "{\n    \"tones\": [\n        \"neutral\",\n        \"info\",\n        \"teal\",\n        \"success\",\n        \"warning\",\n        \"orange\",\n        \"danger\",\n        \"purple\",\n        \"dark\"\n    ],\n    \"palette\": [\n        {\n            \"title\": \"Roles\",\n            \"description\": \"What a color is for: text from the strongest to the lightest, links, grounds, lines and the color of a state.\",\n            \"tokens\": [\n                \"--text\",\n                \"--text-muted\",\n                \"--text-faint\",\n                \"--link\",\n                \"--link-hover\",\n                \"--surface\",\n                \"--surface-2\",\n                \"--surface-3\",\n                \"--line\",\n                \"--line-strong\",\n                \"--line-overlay\",\n                \"--active\",\n                \"--on-active\",\n                \"--active-hover\",\n                \"--active-strong\",\n                \"--active-line\",\n                \"--active-soft\",\n                \"--active-soft-hover\",\n                \"--checked\"\n            ]\n        },\n        {\n            \"title\": \"Theme colors\",\n            \"description\": \"The colors of buttons, alerts and badges, as Bootstrap sets them.\",\n            \"tokens\": [\n                \"--bs-primary\",\n                \"--bs-secondary\",\n                \"--bs-success\",\n                \"--bs-info\",\n                \"--bs-warning\",\n                \"--bs-danger\",\n                \"--bs-notice\",\n                \"--bs-default\",\n                \"--bs-lighter\",\n                \"--bs-light\",\n                \"--bs-dark\",\n                \"--bs-darker\"\n            ]\n        },\n        {\n            \"title\": \"Grays\",\n            \"description\": \"From white to black in steps of ten percent.\",\n            \"tokens\": [\n                \"--bs-white\",\n                \"--bs-gray-100\",\n                \"--bs-gray-200\",\n                \"--bs-gray-300\",\n                \"--bs-gray-400\",\n                \"--bs-gray-500\",\n                \"--bs-gray-600\",\n                \"--bs-gray-700\",\n                \"--bs-gray-800\",\n                \"--bs-gray-900\",\n                \"--bs-black\"\n            ]\n        },\n        {\n            \"title\": \"Charts\",\n            \"description\": \"The colors of the data of charts: one per series, and three steps of blue for a sequence.\",\n            \"tokens\": [\n                \"--chart-1\",\n                \"--chart-2\",\n                \"--chart-3\",\n                \"--chart-4\",\n                \"--chart-5\",\n                \"--chart-6\",\n                \"--chart-7\",\n                \"--chart-8\",\n                \"--chart-seq-1\",\n                \"--chart-seq-2\",\n                \"--chart-seq-3\"\n            ]\n        }\n    ],\n    \"groups\": [\n        {\n            \"title\": \"Brand\",\n            \"description\": \"The orange of the brand and the dark neutral beside it. Orange is the same combination under the name of its color.\",\n            \"colors\": [\n                \"primary\",\n                \"orange\",\n                \"secondary\"\n            ]\n        },\n        {\n            \"title\": \"Neutrals\",\n            \"description\": \"White and the grays, from the lightest to the darkest.\",\n            \"colors\": [\n                \"white\",\n                \"lighter\",\n                \"stone\",\n                \"light\",\n                \"dark\",\n                \"darker\"\n            ]\n        },\n        {\n            \"title\": \"Strong colors\",\n            \"description\": \"The colors of typo3.com as a fill, with white text and white links.\",\n            \"colors\": [\n                \"blue\",\n                \"red\",\n                \"green\",\n                \"violet\"\n            ]\n        },\n        {\n            \"title\": \"Soft colors\",\n            \"description\": \"The same colors as a tint, with dark text and links in a dark accent of the color.\",\n            \"colors\": [\n                \"orange-soft\",\n                \"blue-soft\",\n                \"red-soft\",\n                \"green-soft\",\n                \"violet-soft\"\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ul class="color-swatches color-swatches-sets">
            <li class="color-swatch-set">
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-neutral); --color-swatch-text: var(--tone-neutral-text);" aria-hidden="true">Aa</span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-neutral</code>
                    <span class="color-swatch-contrast"></span>
                </span>
            </div>
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-neutral-text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-neutral-text</code>
                </span>
            </div>
        </li>
            <li class="color-swatch-set">
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-info); --color-swatch-text: var(--tone-info-text);" aria-hidden="true">Aa</span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-info</code>
                    <span class="color-swatch-contrast"></span>
                </span>
            </div>
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-info-text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-info-text</code>
                </span>
            </div>
        </li>
            <li class="color-swatch-set">
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-teal); --color-swatch-text: var(--tone-teal-text);" aria-hidden="true">Aa</span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-teal</code>
                    <span class="color-swatch-contrast"></span>
                </span>
            </div>
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-teal-text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-teal-text</code>
                </span>
            </div>
        </li>
            <li class="color-swatch-set">
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-success); --color-swatch-text: var(--tone-success-text);" aria-hidden="true">Aa</span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-success</code>
                    <span class="color-swatch-contrast"></span>
                </span>
            </div>
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-success-text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-success-text</code>
                </span>
            </div>
        </li>
            <li class="color-swatch-set">
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-warning); --color-swatch-text: var(--tone-warning-text);" aria-hidden="true">Aa</span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-warning</code>
                    <span class="color-swatch-contrast"></span>
                </span>
            </div>
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-warning-text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-warning-text</code>
                </span>
            </div>
        </li>
            <li class="color-swatch-set">
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-orange); --color-swatch-text: var(--tone-orange-text);" aria-hidden="true">Aa</span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-orange</code>
                    <span class="color-swatch-contrast"></span>
                </span>
            </div>
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-orange-text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-orange-text</code>
                </span>
            </div>
        </li>
            <li class="color-swatch-set">
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-danger); --color-swatch-text: var(--tone-danger-text);" aria-hidden="true">Aa</span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-danger</code>
                    <span class="color-swatch-contrast"></span>
                </span>
            </div>
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-danger-text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-danger-text</code>
                </span>
            </div>
        </li>
            <li class="color-swatch-set">
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-purple); --color-swatch-text: var(--tone-purple-text);" aria-hidden="true">Aa</span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-purple</code>
                    <span class="color-swatch-contrast"></span>
                </span>
            </div>
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-purple-text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-purple-text</code>
                </span>
            </div>
        </li>
            <li class="color-swatch-set">
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-dark); --color-swatch-text: var(--tone-dark-text);" aria-hidden="true">Aa</span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-dark</code>
                    <span class="color-swatch-contrast"></span>
                </span>
            </div>
            <div class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--tone-dark-text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--tone-dark-text</code>
                </span>
            </div>
        </li>
    </ul>


`),
};

export const Palette = {
    name: "Palette",
    parameters: {"docs": {"description": {"story": "The single colors behind the components: first by what a color is for, such as `--text-muted` for quiet text, `--surface-2` for an inset or `--line` for the line of a card, then the theme colors, the grays and the colors of charts. For text on a color take a combination or a tone."}, "source": {"code": "<h3 class=\"h5 mb-1\">Roles</h3>\n<p class=\"text-muted\">What a color is for: text from the strongest to the lightest, links, grounds, lines and the color of a state.</p>\n<ul class=\"color-swatches\">\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--text);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--text</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--text-muted);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--text-muted</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--text-faint);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--text-faint</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--link);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--link</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--link-hover);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--link-hover</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--surface);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--surface</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--surface-2);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--surface-2</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--surface-3);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--surface-3</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--line);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--line</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--line-strong);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--line-strong</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--line-overlay);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--line-overlay</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--active);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--active</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--on-active);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--on-active</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--active-hover);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--active-hover</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--active-strong);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--active-strong</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--active-line);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--active-line</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--active-soft);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--active-soft</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--active-soft-hover);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--active-soft-hover</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--checked);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--checked</code>\n            </span>\n        </li>\n        </ul>\n<h3 class=\"h5 mt-4 mb-1\">Theme colors</h3>\n<p class=\"text-muted\">The colors of buttons, alerts and badges, as Bootstrap sets them.</p>\n<ul class=\"color-swatches\">\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-primary);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-primary</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-secondary);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-secondary</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-success);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-success</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-info);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-info</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-warning);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-warning</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-danger);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-danger</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-notice);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-notice</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-default);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-default</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-lighter);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-lighter</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-light);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-light</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-dark);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-dark</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-darker);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-darker</code>\n            </span>\n        </li>\n        </ul>\n<h3 class=\"h5 mt-4 mb-1\">Grays</h3>\n<p class=\"text-muted\">From white to black in steps of ten percent.</p>\n<ul class=\"color-swatches\">\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-white);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-white</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-gray-100);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-gray-100</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-gray-200);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-gray-200</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-gray-300);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-gray-300</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-gray-400);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-gray-400</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-gray-500);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-gray-500</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-gray-600);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-gray-600</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-gray-700);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-gray-700</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-gray-800);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-gray-800</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-gray-900);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-gray-900</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--bs-black);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--bs-black</code>\n            </span>\n        </li>\n        </ul>\n<h3 class=\"h5 mt-4 mb-1\">Charts</h3>\n<p class=\"text-muted\">The colors of the data of charts: one per series, and three steps of blue for a sequence.</p>\n<ul class=\"color-swatches\">\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-1);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-1</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-2);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-2</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-3);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-3</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-4);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-4</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-5);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-5</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-6);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-6</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-7);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-7</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-8);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-8</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-seq-1);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-seq-1</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-seq-2);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-seq-2</code>\n            </span>\n        </li>\n                <li class=\"color-swatch\">\n            <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-seq-3);\" aria-hidden=\"true\"></span>\n            <span class=\"color-swatch-body\">\n                <code class=\"color-swatch-token\">--chart-seq-3</code>\n            </span>\n        </li>\n        </ul>", "language": "html"}}, "hottie": {"twig": "{% for group in palette %}\n    <h3 class=\"h5{{ loop.first ? '' : ' mt-4' }} mb-1\">{{ group.title }}</h3>\n    <p class=\"text-muted\">{{ group.description }}</p>\n    <ul class=\"color-swatches\">\n        {% for token in group.tokens %}\n            <li class=\"color-swatch\">\n                <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var({{ token }});\" aria-hidden=\"true\"></span>\n                <span class=\"color-swatch-body\">\n                    <code class=\"color-swatch-token\">{{ token }}</code>\n                </span>\n            </li>\n        {% endfor %}\n    </ul>\n{% endfor %}", "data": "{\n    \"tones\": [\n        \"neutral\",\n        \"info\",\n        \"teal\",\n        \"success\",\n        \"warning\",\n        \"orange\",\n        \"danger\",\n        \"purple\",\n        \"dark\"\n    ],\n    \"palette\": [\n        {\n            \"title\": \"Roles\",\n            \"description\": \"What a color is for: text from the strongest to the lightest, links, grounds, lines and the color of a state.\",\n            \"tokens\": [\n                \"--text\",\n                \"--text-muted\",\n                \"--text-faint\",\n                \"--link\",\n                \"--link-hover\",\n                \"--surface\",\n                \"--surface-2\",\n                \"--surface-3\",\n                \"--line\",\n                \"--line-strong\",\n                \"--line-overlay\",\n                \"--active\",\n                \"--on-active\",\n                \"--active-hover\",\n                \"--active-strong\",\n                \"--active-line\",\n                \"--active-soft\",\n                \"--active-soft-hover\",\n                \"--checked\"\n            ]\n        },\n        {\n            \"title\": \"Theme colors\",\n            \"description\": \"The colors of buttons, alerts and badges, as Bootstrap sets them.\",\n            \"tokens\": [\n                \"--bs-primary\",\n                \"--bs-secondary\",\n                \"--bs-success\",\n                \"--bs-info\",\n                \"--bs-warning\",\n                \"--bs-danger\",\n                \"--bs-notice\",\n                \"--bs-default\",\n                \"--bs-lighter\",\n                \"--bs-light\",\n                \"--bs-dark\",\n                \"--bs-darker\"\n            ]\n        },\n        {\n            \"title\": \"Grays\",\n            \"description\": \"From white to black in steps of ten percent.\",\n            \"tokens\": [\n                \"--bs-white\",\n                \"--bs-gray-100\",\n                \"--bs-gray-200\",\n                \"--bs-gray-300\",\n                \"--bs-gray-400\",\n                \"--bs-gray-500\",\n                \"--bs-gray-600\",\n                \"--bs-gray-700\",\n                \"--bs-gray-800\",\n                \"--bs-gray-900\",\n                \"--bs-black\"\n            ]\n        },\n        {\n            \"title\": \"Charts\",\n            \"description\": \"The colors of the data of charts: one per series, and three steps of blue for a sequence.\",\n            \"tokens\": [\n                \"--chart-1\",\n                \"--chart-2\",\n                \"--chart-3\",\n                \"--chart-4\",\n                \"--chart-5\",\n                \"--chart-6\",\n                \"--chart-7\",\n                \"--chart-8\",\n                \"--chart-seq-1\",\n                \"--chart-seq-2\",\n                \"--chart-seq-3\"\n            ]\n        }\n    ],\n    \"groups\": [\n        {\n            \"title\": \"Brand\",\n            \"description\": \"The orange of the brand and the dark neutral beside it. Orange is the same combination under the name of its color.\",\n            \"colors\": [\n                \"primary\",\n                \"orange\",\n                \"secondary\"\n            ]\n        },\n        {\n            \"title\": \"Neutrals\",\n            \"description\": \"White and the grays, from the lightest to the darkest.\",\n            \"colors\": [\n                \"white\",\n                \"lighter\",\n                \"stone\",\n                \"light\",\n                \"dark\",\n                \"darker\"\n            ]\n        },\n        {\n            \"title\": \"Strong colors\",\n            \"description\": \"The colors of typo3.com as a fill, with white text and white links.\",\n            \"colors\": [\n                \"blue\",\n                \"red\",\n                \"green\",\n                \"violet\"\n            ]\n        },\n        {\n            \"title\": \"Soft colors\",\n            \"description\": \"The same colors as a tint, with dark text and links in a dark accent of the color.\",\n            \"colors\": [\n                \"orange-soft\",\n                \"blue-soft\",\n                \"red-soft\",\n                \"green-soft\",\n                \"violet-soft\"\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                    <h3 class="h5 mb-1">Roles</h3>
    <p class="text-muted">What a color is for: text from the strongest to the lightest, links, grounds, lines and the color of a state.</p>
    <ul class="color-swatches">
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--text);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--text</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--text-muted);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--text-muted</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--text-faint);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--text-faint</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--link);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--link</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--link-hover);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--link-hover</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--surface);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--surface</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--surface-2);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--surface-2</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--surface-3);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--surface-3</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--line);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--line</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--line-strong);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--line-strong</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--line-overlay);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--line-overlay</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--active);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--active</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--on-active);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--on-active</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--active-hover);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--active-hover</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--active-strong);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--active-strong</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--active-line);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--active-line</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--active-soft);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--active-soft</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--active-soft-hover);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--active-soft-hover</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--checked);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--checked</code>
                </span>
            </li>
            </ul>
    <h3 class="h5 mt-4 mb-1">Theme colors</h3>
    <p class="text-muted">The colors of buttons, alerts and badges, as Bootstrap sets them.</p>
    <ul class="color-swatches">
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-primary);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-primary</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-secondary);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-secondary</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-success);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-success</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-info);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-info</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-warning);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-warning</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-danger);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-danger</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-notice);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-notice</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-default);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-default</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-lighter);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-lighter</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-light);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-light</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-dark);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-dark</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-darker);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-darker</code>
                </span>
            </li>
            </ul>
    <h3 class="h5 mt-4 mb-1">Grays</h3>
    <p class="text-muted">From white to black in steps of ten percent.</p>
    <ul class="color-swatches">
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-white);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-white</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-gray-100);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-gray-100</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-gray-200);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-gray-200</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-gray-300);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-gray-300</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-gray-400);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-gray-400</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-gray-500);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-gray-500</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-gray-600);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-gray-600</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-gray-700);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-gray-700</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-gray-800);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-gray-800</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-gray-900);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-gray-900</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--bs-black);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--bs-black</code>
                </span>
            </li>
            </ul>
    <h3 class="h5 mt-4 mb-1">Charts</h3>
    <p class="text-muted">The colors of the data of charts: one per series, and three steps of blue for a sequence.</p>
    <ul class="color-swatches">
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-1);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-1</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-2);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-2</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-3);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-3</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-4);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-4</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-5);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-5</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-6);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-6</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-7);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-7</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-8);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-8</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-seq-1);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-seq-1</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-seq-2);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-seq-2</code>
                </span>
            </li>
                    <li class="color-swatch">
                <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-seq-3);" aria-hidden="true"></span>
                <span class="color-swatch-body">
                    <code class="color-swatch-token">--chart-seq-3</code>
                </span>
            </li>
            </ul>


`),
};

export const Swatch = {
    name: "Swatch",
    parameters: {"docs": {"description": {"story": "`.color-swatch` in a `.color-swatches` list shows one token: `.color-swatch-sample` is a small square with rounded corners in its color (`--color-swatch-background`), beside it the `.color-swatch-body` with the `.color-swatch-token` and, if wanted, a `.color-swatch-contrast`. The square of a background says \"Aa\" in the color of the text on it (`--color-swatch-text`). In a `.color-swatches-sets` list each row is a `.color-swatch-set` of the tokens that belong together: side by side where they fit, else below each other."}, "source": {"code": "<ul class=\"color-swatches\">\n    <li class=\"color-swatch\">\n        <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-blue); --color-swatch-text: var(--color-blue-text);\" aria-hidden=\"true\">Aa</span>\n        <span class=\"color-swatch-body\">\n            <code class=\"color-swatch-token\">--color-blue</code>\n        </span>\n    </li>\n    <li class=\"color-swatch\">\n        <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-1);\" aria-hidden=\"true\"></span>\n        <span class=\"color-swatch-body\">\n            <code class=\"color-swatch-token\">--chart-1</code>\n        </span>\n    </li>\n</ul>", "language": "html"}}, "hottie": {"twig": "<ul class=\"color-swatches\">\n    <li class=\"color-swatch\">\n        <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--color-blue); --color-swatch-text: var(--color-blue-text);\" aria-hidden=\"true\">Aa</span>\n        <span class=\"color-swatch-body\">\n            <code class=\"color-swatch-token\">--color-blue</code>\n        </span>\n    </li>\n    <li class=\"color-swatch\">\n        <span class=\"color-swatch-sample\" style=\"--color-swatch-background: var(--chart-1);\" aria-hidden=\"true\"></span>\n        <span class=\"color-swatch-body\">\n            <code class=\"color-swatch-token\">--chart-1</code>\n        </span>\n    </li>\n</ul>", "data": "{\n    \"tones\": [\n        \"neutral\",\n        \"info\",\n        \"teal\",\n        \"success\",\n        \"warning\",\n        \"orange\",\n        \"danger\",\n        \"purple\",\n        \"dark\"\n    ],\n    \"palette\": [\n        {\n            \"title\": \"Roles\",\n            \"description\": \"What a color is for: text from the strongest to the lightest, links, grounds, lines and the color of a state.\",\n            \"tokens\": [\n                \"--text\",\n                \"--text-muted\",\n                \"--text-faint\",\n                \"--link\",\n                \"--link-hover\",\n                \"--surface\",\n                \"--surface-2\",\n                \"--surface-3\",\n                \"--line\",\n                \"--line-strong\",\n                \"--line-overlay\",\n                \"--active\",\n                \"--on-active\",\n                \"--active-hover\",\n                \"--active-strong\",\n                \"--active-line\",\n                \"--active-soft\",\n                \"--active-soft-hover\",\n                \"--checked\"\n            ]\n        },\n        {\n            \"title\": \"Theme colors\",\n            \"description\": \"The colors of buttons, alerts and badges, as Bootstrap sets them.\",\n            \"tokens\": [\n                \"--bs-primary\",\n                \"--bs-secondary\",\n                \"--bs-success\",\n                \"--bs-info\",\n                \"--bs-warning\",\n                \"--bs-danger\",\n                \"--bs-notice\",\n                \"--bs-default\",\n                \"--bs-lighter\",\n                \"--bs-light\",\n                \"--bs-dark\",\n                \"--bs-darker\"\n            ]\n        },\n        {\n            \"title\": \"Grays\",\n            \"description\": \"From white to black in steps of ten percent.\",\n            \"tokens\": [\n                \"--bs-white\",\n                \"--bs-gray-100\",\n                \"--bs-gray-200\",\n                \"--bs-gray-300\",\n                \"--bs-gray-400\",\n                \"--bs-gray-500\",\n                \"--bs-gray-600\",\n                \"--bs-gray-700\",\n                \"--bs-gray-800\",\n                \"--bs-gray-900\",\n                \"--bs-black\"\n            ]\n        },\n        {\n            \"title\": \"Charts\",\n            \"description\": \"The colors of the data of charts: one per series, and three steps of blue for a sequence.\",\n            \"tokens\": [\n                \"--chart-1\",\n                \"--chart-2\",\n                \"--chart-3\",\n                \"--chart-4\",\n                \"--chart-5\",\n                \"--chart-6\",\n                \"--chart-7\",\n                \"--chart-8\",\n                \"--chart-seq-1\",\n                \"--chart-seq-2\",\n                \"--chart-seq-3\"\n            ]\n        }\n    ],\n    \"groups\": [\n        {\n            \"title\": \"Brand\",\n            \"description\": \"The orange of the brand and the dark neutral beside it. Orange is the same combination under the name of its color.\",\n            \"colors\": [\n                \"primary\",\n                \"orange\",\n                \"secondary\"\n            ]\n        },\n        {\n            \"title\": \"Neutrals\",\n            \"description\": \"White and the grays, from the lightest to the darkest.\",\n            \"colors\": [\n                \"white\",\n                \"lighter\",\n                \"stone\",\n                \"light\",\n                \"dark\",\n                \"darker\"\n            ]\n        },\n        {\n            \"title\": \"Strong colors\",\n            \"description\": \"The colors of typo3.com as a fill, with white text and white links.\",\n            \"colors\": [\n                \"blue\",\n                \"red\",\n                \"green\",\n                \"violet\"\n            ]\n        },\n        {\n            \"title\": \"Soft colors\",\n            \"description\": \"The same colors as a tint, with dark text and links in a dark accent of the color.\",\n            \"colors\": [\n                \"orange-soft\",\n                \"blue-soft\",\n                \"red-soft\",\n                \"green-soft\",\n                \"violet-soft\"\n            ]\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ul class="color-swatches">
    <li class="color-swatch">
        <span class="color-swatch-sample" style="--color-swatch-background: var(--color-blue); --color-swatch-text: var(--color-blue-text);" aria-hidden="true">Aa</span>
        <span class="color-swatch-body">
            <code class="color-swatch-token">--color-blue</code>
        </span>
    </li>
    <li class="color-swatch">
        <span class="color-swatch-sample" style="--color-swatch-background: var(--chart-1);" aria-hidden="true"></span>
        <span class="color-swatch-body">
            <code class="color-swatch-token">--chart-1</code>
        </span>
    </li>
</ul>


`),
};
