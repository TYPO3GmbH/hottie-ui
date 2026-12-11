import { fragment } from '../helpers.js';

export default {
    title: "Foundations/Frame",
    parameters: { docs: { description: { component: "The building block of every content page: a colored, full-width section with a configurable container.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`frame`)." } } },
};

export const Basic = {
    name: "Basic frames",
    parameters: {"docs": {"description": {"story": "`color` sets the background. The frame colors are `primary`, `secondary`, `white`, `lighter`, `light`, `dark` and `darker`, and the colors of typo3.com below."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame primary</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame secondary</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame white</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame lighter</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame light</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame dark</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame darker</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame orange</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame orange-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame blue</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame blue-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame red</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame red-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame green</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame green-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame violet</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame violet-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame stone</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in colors %}\n    {% frame with { color: color } %}\n        <h2>Frame {{ color }}</h2>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
    render: () => fragment(`
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame primary</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame secondary</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame white</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame lighter</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame light</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame dark</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame darker</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame orange</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame orange-soft</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame blue</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame blue-soft</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame red</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame red-soft</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame green</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame green-soft</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame violet</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame violet-soft</h2>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Frame stone</h2>

                </div>
            </div>
        </div>
    </div>
</div>


`),
};

export const Background = {
    name: "Backgrounds of typo3.com",
    parameters: {"docs": {"description": {"story": "The colors of typo3.com: `orange`, `blue`, `red`, `green` and `violet`, each also as `<color>-soft`, and `white` and `stone`; the dark neutral is `secondary`. Each sets the colors of its text and links. On the colored ones a `.btn-primary` and a default button take colors that go with the background. A `.card-background-<color>` gives a card the same."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                White\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Secondary\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Orange\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Orange Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Blue\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Blue Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Red\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Red Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Green\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Green Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Violet\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Violet Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Stone\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in backgroundColors %}\n    {% frame with { color: color, title: color|replace({'-': ' '})|title, titleSize: 3 } %}\n        <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
    render: () => fragment(`
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                White
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Secondary
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Orange
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Orange Soft
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Blue
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Blue Soft
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Red
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Red Soft
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Green
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Green Soft
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Violet
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Violet Soft
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Stone
                                                            </h3>
                        </header>
                                                <p>Each background brings the colors of its text, its <a href="#">links</a> and its buttons.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>


`),
};

export const Gradient = {
    name: "Gradient",
    parameters: {"docs": {"description": {"story": "`gradient: true` shows the gradient of the background instead of its plain color (`.frame-gradient`), for every frame color: from the color a step towards the color of its text. `white` runs into stone, as the gradient of typo3.com. `--frame-background-gradient-amount` is the share of the text color: 6% by default, a color can set its own (red and green take 4%, so their text keeps 4.5:1). Without a color the frame runs from transparent into stone."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Default\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Primary\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Secondary\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                White\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Lighter\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Light\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Dark\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Darker\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Orange\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Orange Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Blue\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Blue Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Red\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Red Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Green\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Green Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Violet\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Violet Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Stone\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in gradientColors %}\n    {% frame with { color: color, gradient: true, title: color|replace({'-': ' '})|title, titleSize: 3 } %}\n        <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
    render: () => fragment(`
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Default
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Primary
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Secondary
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                White
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Lighter
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Light
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Dark
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Darker
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Orange
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Orange Soft
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Blue
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Blue Soft
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Red
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Red Soft
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Green
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Green Soft
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Violet
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Violet Soft
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h3>
                                Stone
                                                            </h3>
                        </header>
                                                <p>The frame shows the gradient of its background, with its <a href="#">links</a> and buttons as on the plain color.</p>
        <p class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="#">Discover more</a>
            <a class="btn btn-default" href="#">Another Button</a>
        </p>

                </div>
            </div>
        </div>
    </div>
</div>


`),
};

export const Linked = {
    name: "Linked frames",
    parameters: {"docs": {"description": {"story": "With `id` and `title` the frame renders a heading with a permalink."}, "source": {"code": "<div id=\"frame-primary\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Primary\n                                <a class=\"frame-header-permalink\" href=\"#frame-primary\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-secondary\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Secondary\n                                <a class=\"frame-header-permalink\" href=\"#frame-secondary\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-white\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                White\n                                <a class=\"frame-header-permalink\" href=\"#frame-white\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-lighter\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Lighter\n                                <a class=\"frame-header-permalink\" href=\"#frame-lighter\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-light\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Light\n                                <a class=\"frame-header-permalink\" href=\"#frame-light\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-dark\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Dark\n                                <a class=\"frame-header-permalink\" href=\"#frame-dark\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-darker\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Darker\n                                <a class=\"frame-header-permalink\" href=\"#frame-darker\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-orange\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Orange\n                                <a class=\"frame-header-permalink\" href=\"#frame-orange\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-orange-soft\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Orange-soft\n                                <a class=\"frame-header-permalink\" href=\"#frame-orange-soft\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-blue\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Blue\n                                <a class=\"frame-header-permalink\" href=\"#frame-blue\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-blue-soft\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Blue-soft\n                                <a class=\"frame-header-permalink\" href=\"#frame-blue-soft\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-red\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Red\n                                <a class=\"frame-header-permalink\" href=\"#frame-red\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-red-soft\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Red-soft\n                                <a class=\"frame-header-permalink\" href=\"#frame-red-soft\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-green\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Green\n                                <a class=\"frame-header-permalink\" href=\"#frame-green\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-green-soft\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Green-soft\n                                <a class=\"frame-header-permalink\" href=\"#frame-green-soft\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-violet\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Violet\n                                <a class=\"frame-header-permalink\" href=\"#frame-violet\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-violet-soft\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Violet-soft\n                                <a class=\"frame-header-permalink\" href=\"#frame-violet-soft\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div id=\"frame-stone\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Stone\n                                <a class=\"frame-header-permalink\" href=\"#frame-stone\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in colors %}\n    {% frame with { color: color, id: 'frame-' ~ color, title: color|capitalize } %}\n        <p>The title is a permalink, because the frame has an <code>id</code>.</p>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
    render: () => fragment(`
                    <div id="frame-primary" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Primary
                                <a class="frame-header-permalink" href="#frame-primary" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-secondary" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Secondary
                                <a class="frame-header-permalink" href="#frame-secondary" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-white" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                White
                                <a class="frame-header-permalink" href="#frame-white" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-lighter" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Lighter
                                <a class="frame-header-permalink" href="#frame-lighter" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-light" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Light
                                <a class="frame-header-permalink" href="#frame-light" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-dark" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Dark
                                <a class="frame-header-permalink" href="#frame-dark" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-darker" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Darker
                                <a class="frame-header-permalink" href="#frame-darker" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-orange" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Orange
                                <a class="frame-header-permalink" href="#frame-orange" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-orange-soft" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Orange-soft
                                <a class="frame-header-permalink" href="#frame-orange-soft" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-blue" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Blue
                                <a class="frame-header-permalink" href="#frame-blue" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-blue-soft" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Blue-soft
                                <a class="frame-header-permalink" href="#frame-blue-soft" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-red" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Red
                                <a class="frame-header-permalink" href="#frame-red" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-red-soft" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Red-soft
                                <a class="frame-header-permalink" href="#frame-red-soft" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-green" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Green
                                <a class="frame-header-permalink" href="#frame-green" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-green-soft" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Green-soft
                                <a class="frame-header-permalink" href="#frame-green-soft" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-violet" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Violet
                                <a class="frame-header-permalink" href="#frame-violet" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-violet-soft" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Violet-soft
                                <a class="frame-header-permalink" href="#frame-violet-soft" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div id="frame-stone" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Stone
                                <a class="frame-header-permalink" href="#frame-stone" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>The title is a permalink, because the frame has an <code>id</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>


`),
};

export const Size = {
    name: "Size",
    parameters: {"docs": {"description": {"story": "`size` sets the room above and below the content: `small`, `default` or `large`. What the frame holds decides: `small` for a band with the title of a page alone (a `.page-intro`), `large` for a band with a whole `.hero`, `default` for the sections of a page."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Size small\n                                                            </h2>\n                        </header>\n                                                <p>TYPO3 13.4 LTS is supported until October 2027.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Size default\n                                                            </h2>\n                        </header>\n                                                <p>TYPO3 13.4 LTS is supported until October 2027.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-large frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Size large\n                                                            </h2>\n                        </header>\n                                                <p>TYPO3 13.4 LTS is supported until October 2027.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for size in sizes %}\n    {% frame with { color: 'lighter', size: size, title: 'Size ' ~ size } %}\n        <p>TYPO3 13.4 LTS is supported until October 2027.</p>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
    render: () => fragment(`
                    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Size small
                                                            </h2>
                        </header>
                                                <p>TYPO3 13.4 LTS is supported until October 2027.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Size default
                                                            </h2>
                        </header>
                                                <p>TYPO3 13.4 LTS is supported until October 2027.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-large frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Size large
                                                            </h2>
                        </header>
                                                <p>TYPO3 13.4 LTS is supported until October 2027.</p>

                </div>
            </div>
        </div>
    </div>
</div>


`),
};

export const Height = {
    name: "Height",
    parameters: {"docs": {"description": {"story": "`height` is `auto`, `small`, `medium` or `max` and sets the minimum height."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Height auto\n                                                            </h2>\n                        </header>\n                                                <p>Upgrade your TYPO3 projects step by step.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-small frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Height small\n                                                            </h2>\n                        </header>\n                                                <p>Upgrade your TYPO3 projects step by step.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-medium frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Height medium\n                                                            </h2>\n                        </header>\n                                                <p>Upgrade your TYPO3 projects step by step.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-max frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Height max\n                                                            </h2>\n                        </header>\n                                                <p>Upgrade your TYPO3 projects step by step.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for height in heights %}\n    {% frame with { color: 'light', height: height, title: 'Height ' ~ height } %}\n        <p>Upgrade your TYPO3 projects step by step.</p>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
    render: () => fragment(`
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Height auto
                                                            </h2>
                        </header>
                                                <p>Upgrade your TYPO3 projects step by step.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-small frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Height small
                                                            </h2>
                        </header>
                                                <p>Upgrade your TYPO3 projects step by step.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-medium frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Height medium
                                                            </h2>
                        </header>
                                                <p>Upgrade your TYPO3 projects step by step.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-max frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Height max
                                                            </h2>
                        </header>
                                                <p>Upgrade your TYPO3 projects step by step.</p>

                </div>
            </div>
        </div>
    </div>
</div>


`),
};

export const InnerWidth = {
    name: "Inner width",
    parameters: {"docs": {"description": {"story": "`innerWidth` limits the container: `default`, `full`, `large`, `medium` or `small`."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Inner width default\n                                                            </h2>\n                        </header>\n                                                <p>Content of the community news in a default container.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-full\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-full\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Inner width full\n                                                            </h2>\n                        </header>\n                                                <p>Content of the community news in a full container.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-large\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-large\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Inner width large\n                                                            </h2>\n                        </header>\n                                                <p>Content of the community news in a large container.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-medium\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-medium\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Inner width medium\n                                                            </h2>\n                        </header>\n                                                <p>Content of the community news in a medium container.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-small\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-small\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Inner width small\n                                                            </h2>\n                        </header>\n                                                <p>Content of the community news in a small container.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for width in innerWidths %}\n    {% frame with { color: 'lighter', innerWidth: width, title: 'Inner width ' ~ width } %}\n        <p>Content of the community news in a {{ width }} container.</p>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
    render: () => fragment(`
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Inner width default
                                                            </h2>
                        </header>
                                                <p>Content of the community news in a default container.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-full">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-full">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Inner width full
                                                            </h2>
                        </header>
                                                <p>Content of the community news in a full container.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-large">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-large">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Inner width large
                                                            </h2>
                        </header>
                                                <p>Content of the community news in a large container.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-medium">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-medium">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Inner width medium
                                                            </h2>
                        </header>
                                                <p>Content of the community news in a medium container.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-small">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-small">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Inner width small
                                                            </h2>
                        </header>
                                                <p>Content of the community news in a small container.</p>

                </div>
            </div>
        </div>
    </div>
</div>


`),
};

export const Layout = {
    name: "Layout",
    parameters: {"docs": {"description": {"story": "`layout` is `default` or `embedded`."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Layout default\n                                                            </h2>\n                        </header>\n                                                <p>The frame uses the layout <code>default</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-embedded frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Layout embedded\n                                                            </h2>\n                        </header>\n                                                <p>The frame uses the layout <code>embedded</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for layout in layouts %}\n    {% frame with { color: 'lighter', layout: layout, title: 'Layout ' ~ layout } %}\n        <p>The frame uses the layout <code>{{ layout }}</code>.</p>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
    render: () => fragment(`
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Layout default
                                                            </h2>
                        </header>
                                                <p>The frame uses the layout <code>default</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-embedded frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Layout embedded
                                                            </h2>
                        </header>
                                                <p>The frame uses the layout <code>embedded</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>


`),
};

export const Options = {
    name: "More options",
    parameters: {"docs": {"description": {"story": "`center`, `rulerBefore`, `rulerAfter`, `indent` (`left`, `right` or true) and `titleSize` (1 to 6)."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-ruler-before frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Centered with rulers\n                                                            </h2>\n                        </header>\n                                            <p>Join the TYPO3 community.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-indent-left frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Indented left\n                                                            </h2>\n                        </header>\n                                            <p>The content is indented from the left.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-indent-right frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Indented right\n                                                            </h2>\n                        </header>\n                                            <p>The content is indented from the right.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h4>\n                                Small title\n                                                            </h4>\n                        </header>\n                                            <p>The heading level is set with <code>titleSize</code>.</p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% frame with { color: 'primary', title: 'Centered with rulers', center: true, rulerBefore: true, rulerAfter: true } %}\n    <p>Join the TYPO3 community.</p>\n{% endframe %}\n{% frame with { color: 'lighter', title: 'Indented left', indent: 'left' } %}\n    <p>The content is indented from the left.</p>\n{% endframe %}\n{% frame with { color: 'lighter', title: 'Indented right', indent: 'right' } %}\n    <p>The content is indented from the right.</p>\n{% endframe %}\n{% frame with { color: 'dark', title: 'Small title', titleSize: 4 } %}\n    <p>The heading level is set with <code>titleSize</code>.</p>\n{% endframe %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
    render: () => fragment(`
                <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-ruler-before frame-ruler-after frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                            <header class="frame-header">
                            <h2>
                                Centered with rulers
                                                            </h2>
                        </header>
                                            <p>Join the TYPO3 community.</p>

                </div>
            </div>
        </div>
    </div>
</div>
<div class="frame frame-layout-default frame-size-default frame-height-auto frame-indent-left frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Indented left
                                                            </h2>
                        </header>
                                            <p>The content is indented from the left.</p>

                </div>
            </div>
        </div>
    </div>
</div>
<div class="frame frame-layout-default frame-size-default frame-height-auto frame-indent-right frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Indented right
                                                            </h2>
                        </header>
                                            <p>The content is indented from the right.</p>

                </div>
            </div>
        </div>
    </div>
</div>
<div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h4>
                                Small title
                                                            </h4>
                        </header>
                                            <p>The heading level is set with <code>titleSize</code>.</p>

                </div>
            </div>
        </div>
    </div>
</div>


`),
};
