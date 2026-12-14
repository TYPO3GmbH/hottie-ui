import { asset, fragment } from '../helpers.js';

export default {
    title: "Components/Frame",
    parameters: { docs: { description: { component: "The building block of every content page: a colored, full-width section with a configurable container." } } },
};

export const Basic = {
    name: "Basic frames",
    parameters: {"docs": {"description": {"story": "`color` sets the background. The frame colors are `primary`, `secondary`, `white`, `lighter`, `light`, `dark` and `darker`, and the colors of Hottie below."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame primary</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame secondary</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame white</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame lighter</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame light</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame dark</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame darker</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame orange</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame orange-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame blue</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame blue-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame red</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame red-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame green</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame green-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame violet</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame violet-soft</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Frame stone</h2>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in colors %}\n    {% frame with { color: color } %}\n        <h2>Frame {{ color }}</h2>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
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
    name: "Backgrounds of Hottie",
    parameters: {"docs": {"description": {"story": "The colors of Hottie: `orange`, `blue`, `red`, `green` and `violet`, each also as `<color>-soft`, and `white` and `stone`; the dark neutral is `secondary`. Each sets the colors of its text and links. On the colored ones a `.btn-primary` and a default button take colors that go with the background. A `.card-background-<color>` gives a card the same."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                White\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Secondary\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Orange\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Orange Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Blue\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Blue Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Red\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Red Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Green\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Green Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Violet\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Violet Soft\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Stone\n                                                            </h3>\n                        </header>\n                                                <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in backgroundColors %}\n    {% frame with { color: color, title: color|replace({'-': ' '})|title, titleSize: 3 } %}\n        <p>Each background brings the colors of its text, its <a href=\"#\">links</a> and its buttons.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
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
    parameters: {"docs": {"description": {"story": "`gradient: true` shows the gradient of the background instead of its plain color (`.frame-gradient`), for every frame color: from the color a step towards the color of its text. `white` runs into stone, as the gradient of Hottie. `--frame-background-gradient-amount` is the share of the text color: 6% by default, a color can set its own (red and green take 4%, so their text keeps 4.5:1). Without a color the frame runs from transparent into stone."}, "source": {"code": "<div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Default\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Primary\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-secondary frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Secondary\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                White\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Lighter\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Light\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Dark\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Darker\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Orange\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-orange-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Orange Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Blue\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-blue-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Blue Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Red\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-red-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Red Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Green\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-green-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Green Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Violet\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-violet-soft frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Violet Soft\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-stone frame-gradient frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Stone\n                                                            </h3>\n                        </header>\n                                                <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n\n                </div>\n            </div>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in gradientColors %}\n    {% frame with { color: color, gradient: true, title: color|replace({'-': ' '})|title, titleSize: 3 } %}\n        <p>The frame shows the gradient of its background, with its <a href=\"#\">links</a> and buttons as on the plain color.</p>\n        <p class=\"d-flex flex-wrap gap-2\">\n            <a class=\"btn btn-primary\" href=\"#\">Discover more</a>\n            <a class=\"btn btn-default\" href=\"#\">Another Button</a>\n        </p>\n    {% endframe %}\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"backgroundColors\": [\n        \"white\",\n        \"secondary\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"gradientColors\": [\n        \"default\",\n        \"primary\",\n        \"secondary\",\n        \"white\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\",\n        \"orange\",\n        \"orange-soft\",\n        \"blue\",\n        \"blue-soft\",\n        \"red\",\n        \"red-soft\",\n        \"green\",\n        \"green-soft\",\n        \"violet\",\n        \"violet-soft\",\n        \"stone\"\n    ],\n    \"layouts\": [\n        \"default\",\n        \"embedded\"\n    ],\n    \"sizes\": [\n        \"small\",\n        \"default\",\n        \"large\"\n    ],\n    \"heights\": [\n        \"auto\",\n        \"small\",\n        \"medium\",\n        \"max\"\n    ],\n    \"innerWidths\": [\n        \"default\",\n        \"full\",\n        \"large\",\n        \"medium\",\n        \"small\"\n    ]\n}"}},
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

export const ContentColumnsWithCards = {
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
    name: "Content page: Columns with cards",
    render: () => `
<div id="c28144" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-stone frame-space-before-none frame-space-after-none frame-option-shadow frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-1">
            <div class="col-12">
        <div id="c28140" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h2 class="element-header  text-center">
                <span>Official TYPO3 Products</span>
            </h2>
            <h3 class="element-subheader h3-light text-center">
                <span>Built by the Makers of TYPO3.</span>
            </h3>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id="c28319" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
            <div class="card card-background-darker"><div class="card-body">
        <div class="content-main">
    <div class="row g-4 columns columns-1">
            <div class="col-12">
        <div id="c28323" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-option-center-columns-verticaly frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-2">
            <div class="col-md-6">
        <div id="c28327" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-gallery textmedia-gallery-1">
                <figure class="textmedia-figure">
                    <img alt="TYPO3 Suite infographic" src="${asset('images/placeholder.png')}" width="532" height="299" loading="lazy">
                </figure>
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
        <div id="c28379" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-1">
            <div class="col-12">
        <div id="c28335" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h3 class="element-header  ">
                <span>TYPO3 Suite</span>
            </h3>
        </div>
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-text">
            <p>Get early access to selected TYPO3 features and extensions – ahead of the regular release cycle and with clear manufacturer responsibility, while TYPO3 CMS stays free and open source.</p>
<p>TYPO3 Suite is available exclusively through official TYPO3 Solution and Technology Partners. <a href="#">Become a Partner</a></p>
        </div>
        </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id="c28331" class=" frame frame-default frame-type-buttons frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="
            buttons-group buttons-horizontal
        ">
                            <a href="#" title="Discover TYPO3 Suite" class="btn btn-primary">
                                    <span class="btn-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M511.9 19.3c-1.9-9.5-9.3-16.9-18.8-18.8-45-9-114-14.7-180.7 19.7-40 20.7-77.3 54.8-107.7 107.8l-81.1 0c-16.9 0-32.5 8.8-41.2 23.3L29.5 239.5C16.7 260.9 32.1 288 56.9 288l103.5 0c35.3 0 64 28.7 64 64l0 103.5c0 24.9 27.1 40.2 48.5 27.4L361.1 430c14.5-8.7 23.3-24.3 23.3-41.2l0-81.1c53.1-30.4 87.2-67.7 107.8-107.7 34.4-66.7 28.7-135.7 19.7-180.7zM336.4 331.1l0 57.8-64 38.4 0-74.5c23.3-6.4 44.6-13.6 64-21.6zm-74-25.4c-11.2-24.6-31-44.5-55.7-55.7 30.6-109.9 79.9-162.5 127.7-187.2 45.9-23.7 94.6-23.8 133.2-18.1 5.8 38.6 5.6 87.3-18.1 133.2-24.7 47.8-77.3 97.1-187.2 127.7zM159.7 240l-74.5 0 38.4-64 57.8 0c-8 19.4-15.2 40.7-21.6 64zm248.7-96a40 40 0 1 0 -80 0 40 40 0 1 0 80 0zM152.8 473.6c31.5-31.5 31.5-82.5 0-114s-82.5-31.5-114 0c-31.3 31.3-37.5 92-38.3 126.4-.4 14.6 11.2 26.2 25.9 25.9 34.5-.8 95.1-7 126.4-38.3zm-40.6-32c-10.1 10.1-28.5 13-41.3 13.7-8 .5-14.3-5.9-13.9-13.9 .7-12.8 3.7-31.2 13.7-41.3 11.4-11.4 30-11.4 41.4 0s11.4 30 0 41.4z"></path></svg>
                                    </span>
                                        <span class="btn-text">Discover TYPO3 Suite</span>
                            </a>
                            <a href="#" title="Find a Partner for Suite Access" class="btn btn-default">
                                    <span class="btn-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M598.1 75.4c10.7-7.8 13.1-22.8 5.3-33.5s-22.8-13.1-33.5-5.3l-74.5 54.2-9.9-6.6C465.8 71 442.6 64 418.9 64l-59.2 0-.4 0-143.6 0c-26.7 0-52.5 8.9-73.4 25.1L70.1 36.6c-10.7-7.8-25.7-5.4-33.5 5.3s-5.4 25.7 5.3 33.5l88 64c9.6 6.9 22.7 5.9 31.1-2.4l3.9-3.9c13.5-13.5 31.8-21.1 50.9-21.1l46.3 0-91.7 91.7c-15.6 15.6-15.6 40.9 0 56.6l.8 .8C218 308 294 308 340.9 261.1l27.1-27.1 97.8 97.8c15.6 15.6 15.6 40.9 0 56.6l-9.8 9.8-31-31c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l28 28c-17.5 10.4-37.2 16.7-57.6 18.5L313 399c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l15 15-3.8 0c-36.1 0-70.7-14.3-96.2-39.8L65 279c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9L160.2 442.1c34.5 34.5 81.3 53.9 130.1 53.9l51.8 0 1 1 1-1 5.7 0c48.8 0 95.6-19.4 130.1-53.9l19.9-19.9c1.2-1.2 2.3-2.3 3.4-3.5 .7-.5 1.3-1.1 1.9-1.7L609 313c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-53.8 53.8c-4.2-12.8-11.3-24.9-21.5-35.1L385 183c-9.4-9.4-24.6-9.4-33.9 0l-44.1 44.1c-26.5 26.5-68.5 28-96.7 4.6l98.7-98.7c13.4-13.4 31.6-21 50.6-21.1l8.5 0 .2 0 50.8 0c14.2 0 28.1 4.2 39.9 12.1L482.7 140c8.4 5.6 19.3 5.3 27.4-.6l88-64z"></path></svg>
                                    </span>
                                        <span class="btn-text">Find a Partner for Suite Access</span>
                            </a>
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
            </div>
        </div>
            </div>
    </div>
        </div>
</div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id="c28128" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
            <div class="card card-background-white"><div class="card-body">
        <div class="content-main">
    <div class="row g-4 columns columns-1">
            <div class="col-12">
        <div id="c28157" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-66_33">
            <div class="col-md-8">
        <div id="c28120" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h3 class="element-header  ">
                <span>TYPO3 Analytics</span>
            </h3>
        </div>
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-text">
            <p>Cookieless, privacy-first website analytics directly in your TYPO3 backend. <strong>TYPO3 Analytics</strong> brings performance statistics, visitor behavior, conversion optimization and visitor feedback together in one place – hosted in Germany.</p>
        </div>
        </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id="c28176" class=" frame frame-default frame-type-buttons frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="
            buttons-group buttons-horizontal
        ">
                            <a href="#" title="Discover TYPO3 Analytics" class="btn btn-default">
                                    <span class="btn-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M48 56c0-13.3-10.7-24-24-24S0 42.7 0 56L0 400c0 44.2 35.8 80 80 80l408 0c13.3 0 24-10.7 24-24s-10.7-24-24-24L80 432c-17.7 0-32-14.3-32-32L48 56zM473 169c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-119 119-79-79c-9.4-9.4-24.6-9.4-33.9 0L103 279c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l87-87 79 79c9.4 9.4 24.6 9.4 33.9 0L473 169z"></path></svg>
                                    </span>
                                        <span class="btn-text">Discover TYPO3 Analytics</span>
                            </a>
        </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
            <div class="col-md-4 columns-narrow">
        <div id="c28159" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-option-shadow frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-gallery textmedia-gallery-1">
                <figure class="textmedia-figure">
                    <img alt="TYPO3 Analytics" src="${asset('images/placeholder.png')}" width="449" height="253" loading="lazy">
                </figure>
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
`,
};


export const ContentLogoGallery = {
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
    name: "Content page: Logo gallery",
    render: () => `
<div id="c15480" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-darker frame-space-before-none frame-space-after-none frame-option-same-height frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h2 class="element-header  text-center">
                <span>Innovative companies build with TYPO3</span>
            </h2>
        </div>
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-gallery textmedia-gallery-6">
                <figure class="textmedia-figure">
                    <img src="${asset('images/placeholder.png')}" width="440" height="328" loading="lazy" alt="">
                </figure>
                <figure class="textmedia-figure">
                    <img src="${asset('images/placeholder.png')}" width="144" height="60" loading="lazy" alt="">
                </figure>
                <figure class="textmedia-figure">
                    <img src="${asset('images/placeholder.png')}" width="440" height="74" loading="lazy" alt="">
                </figure>
                <figure class="textmedia-figure">
                    <img src="${asset('images/placeholder.png')}" width="404" height="120" loading="lazy" alt="">
                </figure>
                <figure class="textmedia-figure">
                    <img src="${asset('images/placeholder.png')}" width="440" height="440" loading="lazy" alt="">
                </figure>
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
