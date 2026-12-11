import { fragment } from '../helpers.js';

export default {
    title: "Cards/Pricing",
    parameters: { docs: { description: { component: "Pricing cards present a product with its fees and a call to action.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`pricing`)." } } },
};

export const Single = {
    name: "Single products",
    parameters: {"docs": {"description": {"story": "`.pricing` with an image; `.pricing-grid-item-active` highlights the current product and `.pricing-select-current` replaces the button."}, "source": {"code": "<div class=\"pricing-grid\">\n            <div class=\"pricing-grid-item\">\n            <div class=\"pricing\">\n                <img class=\"pricing-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"\">\n                <div class=\"pricing-header\">\n                    <div class=\"pricing-header-title\">TYPO3 Extension Pro</div>\n                    <div class=\"pricing-header-subtitle\">For agencies</div>\n                </div>\n                <div class=\"pricing-content\">\n                    <p>Priority support, early access to security fixes and a private extension repository for all your customer projects.</p>\n                </div>\n                <div class=\"pricing-items\">\n                                            <div class=\"pricing-item pricing-item-secondary\">\n                            <span class=\"pricing-item-price\" data-currency=\"€\">100</span>\n                            <span class=\"pricing-item-addition\">setup fee</span>\n                        </div>\n                                        <div class=\"pricing-item pricing-item-main\">\n                        <span class=\"pricing-item-price\" data-currency=\"€\">125</span>\n                        <span class=\"pricing-item-addition\">per year</span>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                                            <a class=\"pricing-select-button\" href=\"#\">Get Started</a>\n                                    </div>\n            </div>\n        </div>\n            <div class=\"pricing-grid-item pricing-grid-item-active\">\n            <div class=\"pricing\">\n                <img class=\"pricing-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"\">\n                <div class=\"pricing-header\">\n                    <div class=\"pricing-header-title\">TYPO3 Extension Basic</div>\n                    <div class=\"pricing-header-subtitle\">Current plan</div>\n                </div>\n                <div class=\"pricing-content\">\n                    <p>Community support and access to all public extension updates.</p>\n                </div>\n                <div class=\"pricing-items\">\n                                        <div class=\"pricing-item pricing-item-main\">\n                        <span class=\"pricing-item-price\" data-currency=\"€\">49</span>\n                        <span class=\"pricing-item-addition\">per year</span>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                                            <span class=\"pricing-select-current\">Current</span>\n                                    </div>\n            </div>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"pricing-grid\">\n    {% for product in products|slice(0, 2) %}\n        <div class=\"pricing-grid-item{{ product.active ? ' pricing-grid-item-active' }}\">\n            <div class=\"pricing\">\n                <img class=\"pricing-image\" src=\"{{ asset('bundles/template/images/placeholder.png', 'template') }}\" alt=\"\">\n                <div class=\"pricing-header\">\n                    <div class=\"pricing-header-title\">{{ product.title }}</div>\n                    <div class=\"pricing-header-subtitle\">{{ product.subtitle }}</div>\n                </div>\n                <div class=\"pricing-content\">\n                    <p>{{ product.text }}</p>\n                </div>\n                <div class=\"pricing-items\">\n                    {% if product.setup %}\n                        <div class=\"pricing-item pricing-item-secondary\">\n                            <span class=\"pricing-item-price\" data-currency=\"€\">{{ product.setup }}</span>\n                            <span class=\"pricing-item-addition\">setup fee</span>\n                        </div>\n                    {% endif %}\n                    <div class=\"pricing-item pricing-item-main\">\n                        <span class=\"pricing-item-price\" data-currency=\"€\">{{ product.price }}</span>\n                        <span class=\"pricing-item-addition\">{{ product.interval }}</span>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                    {% if product.active %}\n                        <span class=\"pricing-select-current\">Current</span>\n                    {% else %}\n                        <a class=\"pricing-select-button\" href=\"#\">Get Started</a>\n                    {% endif %}\n                </div>\n            </div>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"products\": [\n        {\n            \"title\": \"TYPO3 Extension Pro\",\n            \"subtitle\": \"For agencies\",\n            \"text\": \"Priority support, early access to security fixes and a private extension repository for all your customer projects.\",\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"active\": false\n        },\n        {\n            \"title\": \"TYPO3 Extension Basic\",\n            \"subtitle\": \"Current plan\",\n            \"text\": \"Community support and access to all public extension updates.\",\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"active\": true\n        },\n        {\n            \"title\": \"TYPO3 Extension Enterprise\",\n            \"subtitle\": \"For large projects\",\n            \"text\": \"Dedicated contact person, SLA based support and long-term maintenance for TYPO3 12.4 and 13.4.\",\n            \"setup\": 250,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"active\": false\n        }\n    ],\n    \"memberships\": [\n        {\n            \"name\": \"TYPO3 Association Community Membership\",\n            \"type\": \"regular\",\n            \"level\": \"community\",\n            \"subtitle\": \"The No-Frills Membership\",\n            \"description\": \"Membership should not be limited by the personal economic situation or exchange rates. It should be the member’s engagement for the CMS that counts.\",\n            \"setup\": \"€10.00\",\n            \"price\": \"€10.00\",\n            \"interval\": \"year\",\n            \"subscribed\": true\n        },\n        {\n            \"name\": \"TYPO3 Association Bronze Membership\",\n            \"type\": \"regular\",\n            \"level\": \"bronze\",\n            \"subtitle\": \"For Freelancers\",\n            \"description\": \"The Bronze membership is the option for freelancers offering TYPO3 services to customers or individuals using TYPO3 regularly.\",\n            \"setup\": \"€100.00\",\n            \"price\": \"€137.50\",\n            \"interval\": \"year\",\n            \"subscribed\": false\n        }\n    ],\n    \"options\": [\n        {\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"label\": \"Pro\",\n            \"current\": false,\n            \"muted\": false,\n            \"checked\": true\n        },\n        {\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"label\": \"Basic\",\n            \"current\": true,\n            \"muted\": false,\n            \"checked\": false\n        },\n        {\n            \"setup\": null,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"label\": \"Enterprise (not available)\",\n            \"current\": false,\n            \"muted\": true,\n            \"checked\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="pricing-grid">
            <div class="pricing-grid-item">
            <div class="pricing">
                <img class="pricing-image" src="dist/images/placeholder.11a52bcc.png" alt="">
                <div class="pricing-header">
                    <div class="pricing-header-title">TYPO3 Extension Pro</div>
                    <div class="pricing-header-subtitle">For agencies</div>
                </div>
                <div class="pricing-content">
                    <p>Priority support, early access to security fixes and a private extension repository for all your customer projects.</p>
                </div>
                <div class="pricing-items">
                                            <div class="pricing-item pricing-item-secondary">
                            <span class="pricing-item-price" data-currency="€">100</span>
                            <span class="pricing-item-addition">setup fee</span>
                        </div>
                                        <div class="pricing-item pricing-item-main">
                        <span class="pricing-item-price" data-currency="€">125</span>
                        <span class="pricing-item-addition">per year</span>
                    </div>
                </div>
                <div class="pricing-select">
                                            <a class="pricing-select-button" href="#">Get Started</a>
                                    </div>
            </div>
        </div>
            <div class="pricing-grid-item pricing-grid-item-active">
            <div class="pricing">
                <img class="pricing-image" src="dist/images/placeholder.11a52bcc.png" alt="">
                <div class="pricing-header">
                    <div class="pricing-header-title">TYPO3 Extension Basic</div>
                    <div class="pricing-header-subtitle">Current plan</div>
                </div>
                <div class="pricing-content">
                    <p>Community support and access to all public extension updates.</p>
                </div>
                <div class="pricing-items">
                                        <div class="pricing-item pricing-item-main">
                        <span class="pricing-item-price" data-currency="€">49</span>
                        <span class="pricing-item-addition">per year</span>
                    </div>
                </div>
                <div class="pricing-select">
                                            <span class="pricing-select-current">Current</span>
                                    </div>
            </div>
        </div>
    </div>


`),
};

export const Grid = {
    name: "Grid",
    parameters: {"docs": {"description": {"story": "`.pricing-grid` lines up several `.pricing-grid-item` cards; `.pricing-item-secondary` is for one-off fees, `.pricing-item-main` for the recurring price."}, "source": {"code": "<div class=\"pricing-grid\">\n            <div class=\"pricing-grid-item\">\n            <div class=\"pricing\">\n                <div class=\"pricing-header\">\n                    <div class=\"pricing-header-title\">TYPO3 Extension Pro</div>\n                    <div class=\"pricing-header-subtitle\">For agencies</div>\n                </div>\n                <div class=\"pricing-content\">\n                    <p>Priority support, early access to security fixes and a private extension repository for all your customer projects.</p>\n                </div>\n                <div class=\"pricing-items\">\n                                            <div class=\"pricing-item pricing-item-secondary\">\n                            <span class=\"pricing-item-price\" data-currency=\"€\">100</span>\n                            <span class=\"pricing-item-addition\">setup fee</span>\n                        </div>\n                                        <div class=\"pricing-item pricing-item-main\">\n                        <span class=\"pricing-item-price\" data-currency=\"€\">125</span>\n                        <span class=\"pricing-item-addition\">per year</span>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                                            <a class=\"pricing-select-button\" href=\"#\">Get Started</a>\n                                    </div>\n            </div>\n        </div>\n            <div class=\"pricing-grid-item pricing-grid-item-active\">\n            <div class=\"pricing\">\n                <div class=\"pricing-header\">\n                    <div class=\"pricing-header-title\">TYPO3 Extension Basic</div>\n                    <div class=\"pricing-header-subtitle\">Current plan</div>\n                </div>\n                <div class=\"pricing-content\">\n                    <p>Community support and access to all public extension updates.</p>\n                </div>\n                <div class=\"pricing-items\">\n                                        <div class=\"pricing-item pricing-item-main\">\n                        <span class=\"pricing-item-price\" data-currency=\"€\">49</span>\n                        <span class=\"pricing-item-addition\">per year</span>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                                            <span class=\"pricing-select-current\">Current</span>\n                                    </div>\n            </div>\n        </div>\n            <div class=\"pricing-grid-item\">\n            <div class=\"pricing\">\n                <div class=\"pricing-header\">\n                    <div class=\"pricing-header-title\">TYPO3 Extension Enterprise</div>\n                    <div class=\"pricing-header-subtitle\">For large projects</div>\n                </div>\n                <div class=\"pricing-content\">\n                    <p>Dedicated contact person, SLA based support and long-term maintenance for TYPO3 12.4 and 13.4.</p>\n                </div>\n                <div class=\"pricing-items\">\n                                            <div class=\"pricing-item pricing-item-secondary\">\n                            <span class=\"pricing-item-price\" data-currency=\"€\">250</span>\n                            <span class=\"pricing-item-addition\">setup fee</span>\n                        </div>\n                                        <div class=\"pricing-item pricing-item-main\">\n                        <span class=\"pricing-item-price\" data-currency=\"€\">480</span>\n                        <span class=\"pricing-item-addition\">per year</span>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                                            <a class=\"pricing-select-button\" href=\"#\">Get Started</a>\n                                    </div>\n            </div>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"pricing-grid\">\n    {% for product in products %}\n        <div class=\"pricing-grid-item{{ product.active ? ' pricing-grid-item-active' }}\">\n            <div class=\"pricing\">\n                <div class=\"pricing-header\">\n                    <div class=\"pricing-header-title\">{{ product.title }}</div>\n                    <div class=\"pricing-header-subtitle\">{{ product.subtitle }}</div>\n                </div>\n                <div class=\"pricing-content\">\n                    <p>{{ product.text }}</p>\n                </div>\n                <div class=\"pricing-items\">\n                    {% if product.setup %}\n                        <div class=\"pricing-item pricing-item-secondary\">\n                            <span class=\"pricing-item-price\" data-currency=\"€\">{{ product.setup }}</span>\n                            <span class=\"pricing-item-addition\">setup fee</span>\n                        </div>\n                    {% endif %}\n                    <div class=\"pricing-item pricing-item-main\">\n                        <span class=\"pricing-item-price\" data-currency=\"€\">{{ product.price }}</span>\n                        <span class=\"pricing-item-addition\">{{ product.interval }}</span>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                    {% if product.active %}\n                        <span class=\"pricing-select-current\">Current</span>\n                    {% else %}\n                        <a class=\"pricing-select-button\" href=\"#\">Get Started</a>\n                    {% endif %}\n                </div>\n            </div>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"products\": [\n        {\n            \"title\": \"TYPO3 Extension Pro\",\n            \"subtitle\": \"For agencies\",\n            \"text\": \"Priority support, early access to security fixes and a private extension repository for all your customer projects.\",\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"active\": false\n        },\n        {\n            \"title\": \"TYPO3 Extension Basic\",\n            \"subtitle\": \"Current plan\",\n            \"text\": \"Community support and access to all public extension updates.\",\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"active\": true\n        },\n        {\n            \"title\": \"TYPO3 Extension Enterprise\",\n            \"subtitle\": \"For large projects\",\n            \"text\": \"Dedicated contact person, SLA based support and long-term maintenance for TYPO3 12.4 and 13.4.\",\n            \"setup\": 250,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"active\": false\n        }\n    ],\n    \"memberships\": [\n        {\n            \"name\": \"TYPO3 Association Community Membership\",\n            \"type\": \"regular\",\n            \"level\": \"community\",\n            \"subtitle\": \"The No-Frills Membership\",\n            \"description\": \"Membership should not be limited by the personal economic situation or exchange rates. It should be the member’s engagement for the CMS that counts.\",\n            \"setup\": \"€10.00\",\n            \"price\": \"€10.00\",\n            \"interval\": \"year\",\n            \"subscribed\": true\n        },\n        {\n            \"name\": \"TYPO3 Association Bronze Membership\",\n            \"type\": \"regular\",\n            \"level\": \"bronze\",\n            \"subtitle\": \"For Freelancers\",\n            \"description\": \"The Bronze membership is the option for freelancers offering TYPO3 services to customers or individuals using TYPO3 regularly.\",\n            \"setup\": \"€100.00\",\n            \"price\": \"€137.50\",\n            \"interval\": \"year\",\n            \"subscribed\": false\n        }\n    ],\n    \"options\": [\n        {\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"label\": \"Pro\",\n            \"current\": false,\n            \"muted\": false,\n            \"checked\": true\n        },\n        {\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"label\": \"Basic\",\n            \"current\": true,\n            \"muted\": false,\n            \"checked\": false\n        },\n        {\n            \"setup\": null,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"label\": \"Enterprise (not available)\",\n            \"current\": false,\n            \"muted\": true,\n            \"checked\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="pricing-grid">
            <div class="pricing-grid-item">
            <div class="pricing">
                <div class="pricing-header">
                    <div class="pricing-header-title">TYPO3 Extension Pro</div>
                    <div class="pricing-header-subtitle">For agencies</div>
                </div>
                <div class="pricing-content">
                    <p>Priority support, early access to security fixes and a private extension repository for all your customer projects.</p>
                </div>
                <div class="pricing-items">
                                            <div class="pricing-item pricing-item-secondary">
                            <span class="pricing-item-price" data-currency="€">100</span>
                            <span class="pricing-item-addition">setup fee</span>
                        </div>
                                        <div class="pricing-item pricing-item-main">
                        <span class="pricing-item-price" data-currency="€">125</span>
                        <span class="pricing-item-addition">per year</span>
                    </div>
                </div>
                <div class="pricing-select">
                                            <a class="pricing-select-button" href="#">Get Started</a>
                                    </div>
            </div>
        </div>
            <div class="pricing-grid-item pricing-grid-item-active">
            <div class="pricing">
                <div class="pricing-header">
                    <div class="pricing-header-title">TYPO3 Extension Basic</div>
                    <div class="pricing-header-subtitle">Current plan</div>
                </div>
                <div class="pricing-content">
                    <p>Community support and access to all public extension updates.</p>
                </div>
                <div class="pricing-items">
                                        <div class="pricing-item pricing-item-main">
                        <span class="pricing-item-price" data-currency="€">49</span>
                        <span class="pricing-item-addition">per year</span>
                    </div>
                </div>
                <div class="pricing-select">
                                            <span class="pricing-select-current">Current</span>
                                    </div>
            </div>
        </div>
            <div class="pricing-grid-item">
            <div class="pricing">
                <div class="pricing-header">
                    <div class="pricing-header-title">TYPO3 Extension Enterprise</div>
                    <div class="pricing-header-subtitle">For large projects</div>
                </div>
                <div class="pricing-content">
                    <p>Dedicated contact person, SLA based support and long-term maintenance for TYPO3 12.4 and 13.4.</p>
                </div>
                <div class="pricing-items">
                                            <div class="pricing-item pricing-item-secondary">
                            <span class="pricing-item-price" data-currency="€">250</span>
                            <span class="pricing-item-addition">setup fee</span>
                        </div>
                                        <div class="pricing-item pricing-item-main">
                        <span class="pricing-item-price" data-currency="€">480</span>
                        <span class="pricing-item-addition">per year</span>
                    </div>
                </div>
                <div class="pricing-select">
                                            <a class="pricing-select-button" href="#">Get Started</a>
                                    </div>
            </div>
        </div>
    </div>


`),
};

export const Membership = {
    name: "Manage a membership",
    parameters: {"docs": {"description": {"story": "The membership cards of my.typo3.org: the badge as `.pricing-image`, the prices as `.pricing-option`. The current membership is `.pricing-grid-item-active`, its prices are `.pricing-option-muted` with `.pricing-option-current` below them; the other cards offer a change."}, "source": {"code": "<div class=\"pricing-grid mt-0\">\n            <div class=\"pricing-grid-item pricing-grid-item-active\">\n            <form class=\"pricing membership-form\" action=\"#\">\n                <img class=\"pricing-image\"\n                     src=\"dist/images/badges/memberships/regular/community.98386aa1.svg\"\n                     alt=\"TYPO3 Association Community Membership\">\n                <div class=\"pricing-header\">\n                    <h4 class=\"pricing-header-title visually-hidden\">\n                        <span class=\"pricing-title-text\">TYPO3 Association Community Membership</span>\n                    </h4>\n                    <h5 class=\"pricing-header-subtitle\">\n                        <span class=\"pricing-subtitle-text\">The No-Frills Membership</span>\n                    </h5>\n                </div>\n                <div class=\"pricing-content\">\n                    <p class=\"pricing-description-text\">Membership should not be limited by the personal economic situation or exchange rates. It should be the member’s engagement for the CMS that counts.</p>\n                </div>\n                                <div class=\"pricing-items\">\n                    <div class=\"pricing-product-wrapper\" data-pricing-type=\"standard\">\n                        <div class=\"pricing-option-wrapper\">\n                            <div class=\"pricing-option\" data-price-interval=\"year\">\n                                <div class=\"pricing-option-details\">\n                                    <div class=\"pricing-option-setup pricing-option-muted\">\n                                        <span class=\"pricing-option-amount\">€10.00</span>\n                                        <span class=\"pricing-option-label\">setup fee</span>\n                                    </div>\n                                    <div class=\"pricing-option-main pricing-option-muted\">\n                                        <div class=\"pricing-option-price\">\n                                            <span class=\"pricing-option-amount\">€10.00</span>\n                                            <span class=\"pricing-option-interval\">per year</span>\n                                        </div>\n                                                                                    <span class=\"pricing-option-current\">Current Membership</span>\n                                                                            </div>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                                                                                    <div class=\"pricing-legal-info text-center\">\n                        <small class=\"text-muted lh-1\">\n                            <a class=\"text-black\" href=\"#\">\n                                Terms and Conditions\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open\"></use></svg></span></span>\n                            </a>\n                        </small>\n                    </div>\n                </div>\n            </form>\n        </div>\n            <div class=\"pricing-grid-item\">\n            <form class=\"pricing membership-form\" action=\"#\">\n                <img class=\"pricing-image\"\n                     src=\"dist/images/badges/memberships/regular/bronze.bf5651f0.svg\"\n                     alt=\"TYPO3 Association Bronze Membership\">\n                <div class=\"pricing-header\">\n                    <h4 class=\"pricing-header-title visually-hidden\">\n                        <span class=\"pricing-title-text\">TYPO3 Association Bronze Membership</span>\n                    </h4>\n                    <h5 class=\"pricing-header-subtitle\">\n                        <span class=\"pricing-subtitle-text\">For Freelancers</span>\n                    </h5>\n                </div>\n                <div class=\"pricing-content\">\n                    <p class=\"pricing-description-text\">The Bronze membership is the option for freelancers offering TYPO3 services to customers or individuals using TYPO3 regularly.</p>\n                </div>\n                                <div class=\"pricing-items\">\n                    <div class=\"pricing-product-wrapper\" data-pricing-type=\"standard\">\n                        <div class=\"pricing-option-wrapper\">\n                            <div class=\"pricing-option\" data-price-interval=\"year\">\n                                <div class=\"pricing-option-details\">\n                                    <div class=\"pricing-option-setup\">\n                                        <span class=\"pricing-option-amount\">€100.00</span>\n                                        <span class=\"pricing-option-label\">setup fee</span>\n                                    </div>\n                                    <div class=\"pricing-option-main\">\n                                        <div class=\"pricing-option-price\">\n                                            <span class=\"pricing-option-amount\">€137.50</span>\n                                            <span class=\"pricing-option-interval\">per year</span>\n                                        </div>\n                                                                            </div>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                                                                        <button type=\"button\" class=\"pricing-select-button\">Change subscription</button>\n                                                                <div class=\"pricing-legal-info text-center\">\n                        <small class=\"text-muted lh-1\">\n                            <a class=\"text-black\" href=\"#\">\n                                Terms and Conditions\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open\"></use></svg></span></span>\n                            </a>\n                        </small>\n                    </div>\n                </div>\n            </form>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"pricing-grid mt-0\">\n    {% for membership in memberships %}\n        <div class=\"pricing-grid-item{{ hasMembership and membership.subscribed ? ' pricing-grid-item-active' }}\">\n            <form class=\"pricing membership-form\" action=\"#\">\n                <img class=\"pricing-image\"\n                     src=\"{{ asset('bundles/template/images/badges/memberships/' ~ membership.type ~ '/' ~ membership.level ~ '.svg', 'template') }}\"\n                     alt=\"{{ membership.name }}\">\n                <div class=\"pricing-header\">\n                    <h4 class=\"pricing-header-title visually-hidden\">\n                        <span class=\"pricing-title-text\">{{ membership.name }}</span>\n                    </h4>\n                    <h5 class=\"pricing-header-subtitle\">\n                        <span class=\"pricing-subtitle-text\">{{ membership.subtitle }}</span>\n                    </h5>\n                </div>\n                <div class=\"pricing-content\">\n                    <p class=\"pricing-description-text\">{{ membership.description }}</p>\n                </div>\n                {% set isSubscribed = hasMembership and membership.subscribed %}\n                <div class=\"pricing-items\">\n                    <div class=\"pricing-product-wrapper\" data-pricing-type=\"standard\">\n                        <div class=\"pricing-option-wrapper\">\n                            <div class=\"pricing-option\" data-price-interval=\"{{ membership.interval }}\">\n                                <div class=\"pricing-option-details\">\n                                    <div class=\"pricing-option-setup{{ isSubscribed ? ' pricing-option-muted' }}\">\n                                        <span class=\"pricing-option-amount\">{{ membership.setup }}</span>\n                                        <span class=\"pricing-option-label\">setup fee</span>\n                                    </div>\n                                    <div class=\"pricing-option-main{{ isSubscribed ? ' pricing-option-muted' }}\">\n                                        <div class=\"pricing-option-price\">\n                                            <span class=\"pricing-option-amount\">{{ membership.price }}</span>\n                                            <span class=\"pricing-option-interval\">per {{ membership.interval }}</span>\n                                        </div>\n                                        {% if isSubscribed %}\n                                            <span class=\"pricing-option-current\">Current Membership</span>\n                                        {% endif %}\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                    {% if hasMembership %}\n                        {% if not membership.subscribed %}\n                            <button type=\"button\" class=\"pricing-select-button\">Change subscription</button>\n                        {% endif %}\n                    {% else %}\n                        <button type=\"button\" class=\"pricing-select-button\">Subscribe now</button>\n                    {% endif %}\n                    <div class=\"pricing-legal-info text-center\">\n                        <small class=\"text-muted lh-1\">\n                            <a class=\"text-black\" href=\"#\">\n                                Terms and Conditions\n                                {{ icon('actions-window-open') }}\n                            </a>\n                        </small>\n                    </div>\n                </div>\n            </form>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"products\": [\n        {\n            \"title\": \"TYPO3 Extension Pro\",\n            \"subtitle\": \"For agencies\",\n            \"text\": \"Priority support, early access to security fixes and a private extension repository for all your customer projects.\",\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"active\": false\n        },\n        {\n            \"title\": \"TYPO3 Extension Basic\",\n            \"subtitle\": \"Current plan\",\n            \"text\": \"Community support and access to all public extension updates.\",\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"active\": true\n        },\n        {\n            \"title\": \"TYPO3 Extension Enterprise\",\n            \"subtitle\": \"For large projects\",\n            \"text\": \"Dedicated contact person, SLA based support and long-term maintenance for TYPO3 12.4 and 13.4.\",\n            \"setup\": 250,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"active\": false\n        }\n    ],\n    \"memberships\": [\n        {\n            \"name\": \"TYPO3 Association Community Membership\",\n            \"type\": \"regular\",\n            \"level\": \"community\",\n            \"subtitle\": \"The No-Frills Membership\",\n            \"description\": \"Membership should not be limited by the personal economic situation or exchange rates. It should be the member’s engagement for the CMS that counts.\",\n            \"setup\": \"€10.00\",\n            \"price\": \"€10.00\",\n            \"interval\": \"year\",\n            \"subscribed\": true\n        },\n        {\n            \"name\": \"TYPO3 Association Bronze Membership\",\n            \"type\": \"regular\",\n            \"level\": \"bronze\",\n            \"subtitle\": \"For Freelancers\",\n            \"description\": \"The Bronze membership is the option for freelancers offering TYPO3 services to customers or individuals using TYPO3 regularly.\",\n            \"setup\": \"€100.00\",\n            \"price\": \"€137.50\",\n            \"interval\": \"year\",\n            \"subscribed\": false\n        }\n    ],\n    \"options\": [\n        {\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"label\": \"Pro\",\n            \"current\": false,\n            \"muted\": false,\n            \"checked\": true\n        },\n        {\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"label\": \"Basic\",\n            \"current\": true,\n            \"muted\": false,\n            \"checked\": false\n        },\n        {\n            \"setup\": null,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"label\": \"Enterprise (not available)\",\n            \"current\": false,\n            \"muted\": true,\n            \"checked\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="pricing-grid mt-0">
            <div class="pricing-grid-item pricing-grid-item-active">
            <form class="pricing membership-form" action="#">
                <img class="pricing-image" src="dist/images/badges/memberships/regular/community.98386aa1.svg" alt="TYPO3 Association Community Membership">
                <div class="pricing-header">
                    <h4 class="pricing-header-title visually-hidden">
                        <span class="pricing-title-text">TYPO3 Association Community Membership</span>
                    </h4>
                    <h5 class="pricing-header-subtitle">
                        <span class="pricing-subtitle-text">The No-Frills Membership</span>
                    </h5>
                </div>
                <div class="pricing-content">
                    <p class="pricing-description-text">Membership should not be limited by the personal economic situation or exchange rates. It should be the member’s engagement for the CMS that counts.</p>
                </div>
                                <div class="pricing-items">
                    <div class="pricing-product-wrapper" data-pricing-type="standard">
                        <div class="pricing-option-wrapper">
                            <div class="pricing-option" data-price-interval="year">
                                <div class="pricing-option-details">
                                    <div class="pricing-option-setup pricing-option-muted">
                                        <span class="pricing-option-amount">€10.00</span>
                                        <span class="pricing-option-label">setup fee</span>
                                    </div>
                                    <div class="pricing-option-main pricing-option-muted">
                                        <div class="pricing-option-price">
                                            <span class="pricing-option-amount">€10.00</span>
                                            <span class="pricing-option-interval">per year</span>
                                        </div>
                                                                                    <span class="pricing-option-current">Current Membership</span>
                                                                            </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="pricing-select">
                                                                                    <div class="pricing-legal-info text-center">
                        <small class="text-muted lh-1">
                            <a class="text-black" href="#">
                                Terms and Conditions
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open"></use></svg></span></span>
                            </a>
                        </small>
                    </div>
                </div>
            </form>
        </div>
            <div class="pricing-grid-item">
            <form class="pricing membership-form" action="#">
                <img class="pricing-image" src="dist/images/badges/memberships/regular/bronze.bf5651f0.svg" alt="TYPO3 Association Bronze Membership">
                <div class="pricing-header">
                    <h4 class="pricing-header-title visually-hidden">
                        <span class="pricing-title-text">TYPO3 Association Bronze Membership</span>
                    </h4>
                    <h5 class="pricing-header-subtitle">
                        <span class="pricing-subtitle-text">For Freelancers</span>
                    </h5>
                </div>
                <div class="pricing-content">
                    <p class="pricing-description-text">The Bronze membership is the option for freelancers offering TYPO3 services to customers or individuals using TYPO3 regularly.</p>
                </div>
                                <div class="pricing-items">
                    <div class="pricing-product-wrapper" data-pricing-type="standard">
                        <div class="pricing-option-wrapper">
                            <div class="pricing-option" data-price-interval="year">
                                <div class="pricing-option-details">
                                    <div class="pricing-option-setup">
                                        <span class="pricing-option-amount">€100.00</span>
                                        <span class="pricing-option-label">setup fee</span>
                                    </div>
                                    <div class="pricing-option-main">
                                        <div class="pricing-option-price">
                                            <span class="pricing-option-amount">€137.50</span>
                                            <span class="pricing-option-interval">per year</span>
                                        </div>
                                                                            </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="pricing-select">
                                                                        <button type="button" class="pricing-select-button">Change subscription</button>
                                                                <div class="pricing-legal-info text-center">
                        <small class="text-muted lh-1">
                            <a class="text-black" href="#">
                                Terms and Conditions
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open"></use></svg></span></span>
                            </a>
                        </small>
                    </div>
                </div>
            </form>
        </div>
    </div>


`),
};

export const MembershipJoin = {
    name: "Join",
    parameters: {"docs": {"description": {"story": "The same cards without a membership: each offers to subscribe."}, "source": {"code": "<div class=\"pricing-grid mt-0\">\n            <div class=\"pricing-grid-item\">\n            <form class=\"pricing membership-form\" action=\"#\">\n                <img class=\"pricing-image\"\n                     src=\"dist/images/badges/memberships/regular/community.98386aa1.svg\"\n                     alt=\"TYPO3 Association Community Membership\">\n                <div class=\"pricing-header\">\n                    <h4 class=\"pricing-header-title visually-hidden\">\n                        <span class=\"pricing-title-text\">TYPO3 Association Community Membership</span>\n                    </h4>\n                    <h5 class=\"pricing-header-subtitle\">\n                        <span class=\"pricing-subtitle-text\">The No-Frills Membership</span>\n                    </h5>\n                </div>\n                <div class=\"pricing-content\">\n                    <p class=\"pricing-description-text\">Membership should not be limited by the personal economic situation or exchange rates. It should be the member’s engagement for the CMS that counts.</p>\n                </div>\n                                <div class=\"pricing-items\">\n                    <div class=\"pricing-product-wrapper\" data-pricing-type=\"standard\">\n                        <div class=\"pricing-option-wrapper\">\n                            <div class=\"pricing-option\" data-price-interval=\"year\">\n                                <div class=\"pricing-option-details\">\n                                    <div class=\"pricing-option-setup\">\n                                        <span class=\"pricing-option-amount\">€10.00</span>\n                                        <span class=\"pricing-option-label\">setup fee</span>\n                                    </div>\n                                    <div class=\"pricing-option-main\">\n                                        <div class=\"pricing-option-price\">\n                                            <span class=\"pricing-option-amount\">€10.00</span>\n                                            <span class=\"pricing-option-interval\">per year</span>\n                                        </div>\n                                                                            </div>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                                            <button type=\"button\" class=\"pricing-select-button\">Subscribe now</button>\n                                        <div class=\"pricing-legal-info text-center\">\n                        <small class=\"text-muted lh-1\">\n                            <a class=\"text-black\" href=\"#\">\n                                Terms and Conditions\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open\"></use></svg></span></span>\n                            </a>\n                        </small>\n                    </div>\n                </div>\n            </form>\n        </div>\n            <div class=\"pricing-grid-item\">\n            <form class=\"pricing membership-form\" action=\"#\">\n                <img class=\"pricing-image\"\n                     src=\"dist/images/badges/memberships/regular/bronze.bf5651f0.svg\"\n                     alt=\"TYPO3 Association Bronze Membership\">\n                <div class=\"pricing-header\">\n                    <h4 class=\"pricing-header-title visually-hidden\">\n                        <span class=\"pricing-title-text\">TYPO3 Association Bronze Membership</span>\n                    </h4>\n                    <h5 class=\"pricing-header-subtitle\">\n                        <span class=\"pricing-subtitle-text\">For Freelancers</span>\n                    </h5>\n                </div>\n                <div class=\"pricing-content\">\n                    <p class=\"pricing-description-text\">The Bronze membership is the option for freelancers offering TYPO3 services to customers or individuals using TYPO3 regularly.</p>\n                </div>\n                                <div class=\"pricing-items\">\n                    <div class=\"pricing-product-wrapper\" data-pricing-type=\"standard\">\n                        <div class=\"pricing-option-wrapper\">\n                            <div class=\"pricing-option\" data-price-interval=\"year\">\n                                <div class=\"pricing-option-details\">\n                                    <div class=\"pricing-option-setup\">\n                                        <span class=\"pricing-option-amount\">€100.00</span>\n                                        <span class=\"pricing-option-label\">setup fee</span>\n                                    </div>\n                                    <div class=\"pricing-option-main\">\n                                        <div class=\"pricing-option-price\">\n                                            <span class=\"pricing-option-amount\">€137.50</span>\n                                            <span class=\"pricing-option-interval\">per year</span>\n                                        </div>\n                                                                            </div>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                                            <button type=\"button\" class=\"pricing-select-button\">Subscribe now</button>\n                                        <div class=\"pricing-legal-info text-center\">\n                        <small class=\"text-muted lh-1\">\n                            <a class=\"text-black\" href=\"#\">\n                                Terms and Conditions\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open\"></use></svg></span></span>\n                            </a>\n                        </small>\n                    </div>\n                </div>\n            </form>\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"pricing-grid mt-0\">\n    {% for membership in memberships %}\n        <div class=\"pricing-grid-item{{ hasMembership and membership.subscribed ? ' pricing-grid-item-active' }}\">\n            <form class=\"pricing membership-form\" action=\"#\">\n                <img class=\"pricing-image\"\n                     src=\"{{ asset('bundles/template/images/badges/memberships/' ~ membership.type ~ '/' ~ membership.level ~ '.svg', 'template') }}\"\n                     alt=\"{{ membership.name }}\">\n                <div class=\"pricing-header\">\n                    <h4 class=\"pricing-header-title visually-hidden\">\n                        <span class=\"pricing-title-text\">{{ membership.name }}</span>\n                    </h4>\n                    <h5 class=\"pricing-header-subtitle\">\n                        <span class=\"pricing-subtitle-text\">{{ membership.subtitle }}</span>\n                    </h5>\n                </div>\n                <div class=\"pricing-content\">\n                    <p class=\"pricing-description-text\">{{ membership.description }}</p>\n                </div>\n                {% set isSubscribed = hasMembership and membership.subscribed %}\n                <div class=\"pricing-items\">\n                    <div class=\"pricing-product-wrapper\" data-pricing-type=\"standard\">\n                        <div class=\"pricing-option-wrapper\">\n                            <div class=\"pricing-option\" data-price-interval=\"{{ membership.interval }}\">\n                                <div class=\"pricing-option-details\">\n                                    <div class=\"pricing-option-setup{{ isSubscribed ? ' pricing-option-muted' }}\">\n                                        <span class=\"pricing-option-amount\">{{ membership.setup }}</span>\n                                        <span class=\"pricing-option-label\">setup fee</span>\n                                    </div>\n                                    <div class=\"pricing-option-main{{ isSubscribed ? ' pricing-option-muted' }}\">\n                                        <div class=\"pricing-option-price\">\n                                            <span class=\"pricing-option-amount\">{{ membership.price }}</span>\n                                            <span class=\"pricing-option-interval\">per {{ membership.interval }}</span>\n                                        </div>\n                                        {% if isSubscribed %}\n                                            <span class=\"pricing-option-current\">Current Membership</span>\n                                        {% endif %}\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"pricing-select\">\n                    {% if hasMembership %}\n                        {% if not membership.subscribed %}\n                            <button type=\"button\" class=\"pricing-select-button\">Change subscription</button>\n                        {% endif %}\n                    {% else %}\n                        <button type=\"button\" class=\"pricing-select-button\">Subscribe now</button>\n                    {% endif %}\n                    <div class=\"pricing-legal-info text-center\">\n                        <small class=\"text-muted lh-1\">\n                            <a class=\"text-black\" href=\"#\">\n                                Terms and Conditions\n                                {{ icon('actions-window-open') }}\n                            </a>\n                        </small>\n                    </div>\n                </div>\n            </form>\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"products\": [\n        {\n            \"title\": \"TYPO3 Extension Pro\",\n            \"subtitle\": \"For agencies\",\n            \"text\": \"Priority support, early access to security fixes and a private extension repository for all your customer projects.\",\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"active\": false\n        },\n        {\n            \"title\": \"TYPO3 Extension Basic\",\n            \"subtitle\": \"Current plan\",\n            \"text\": \"Community support and access to all public extension updates.\",\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"active\": true\n        },\n        {\n            \"title\": \"TYPO3 Extension Enterprise\",\n            \"subtitle\": \"For large projects\",\n            \"text\": \"Dedicated contact person, SLA based support and long-term maintenance for TYPO3 12.4 and 13.4.\",\n            \"setup\": 250,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"active\": false\n        }\n    ],\n    \"memberships\": [\n        {\n            \"name\": \"TYPO3 Association Community Membership\",\n            \"type\": \"regular\",\n            \"level\": \"community\",\n            \"subtitle\": \"The No-Frills Membership\",\n            \"description\": \"Membership should not be limited by the personal economic situation or exchange rates. It should be the member’s engagement for the CMS that counts.\",\n            \"setup\": \"€10.00\",\n            \"price\": \"€10.00\",\n            \"interval\": \"year\",\n            \"subscribed\": true\n        },\n        {\n            \"name\": \"TYPO3 Association Bronze Membership\",\n            \"type\": \"regular\",\n            \"level\": \"bronze\",\n            \"subtitle\": \"For Freelancers\",\n            \"description\": \"The Bronze membership is the option for freelancers offering TYPO3 services to customers or individuals using TYPO3 regularly.\",\n            \"setup\": \"€100.00\",\n            \"price\": \"€137.50\",\n            \"interval\": \"year\",\n            \"subscribed\": false\n        }\n    ],\n    \"options\": [\n        {\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"label\": \"Pro\",\n            \"current\": false,\n            \"muted\": false,\n            \"checked\": true\n        },\n        {\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"label\": \"Basic\",\n            \"current\": true,\n            \"muted\": false,\n            \"checked\": false\n        },\n        {\n            \"setup\": null,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"label\": \"Enterprise (not available)\",\n            \"current\": false,\n            \"muted\": true,\n            \"checked\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="pricing-grid mt-0">
            <div class="pricing-grid-item">
            <form class="pricing membership-form" action="#">
                <img class="pricing-image" src="dist/images/badges/memberships/regular/community.98386aa1.svg" alt="TYPO3 Association Community Membership">
                <div class="pricing-header">
                    <h4 class="pricing-header-title visually-hidden">
                        <span class="pricing-title-text">TYPO3 Association Community Membership</span>
                    </h4>
                    <h5 class="pricing-header-subtitle">
                        <span class="pricing-subtitle-text">The No-Frills Membership</span>
                    </h5>
                </div>
                <div class="pricing-content">
                    <p class="pricing-description-text">Membership should not be limited by the personal economic situation or exchange rates. It should be the member’s engagement for the CMS that counts.</p>
                </div>
                                <div class="pricing-items">
                    <div class="pricing-product-wrapper" data-pricing-type="standard">
                        <div class="pricing-option-wrapper">
                            <div class="pricing-option" data-price-interval="year">
                                <div class="pricing-option-details">
                                    <div class="pricing-option-setup">
                                        <span class="pricing-option-amount">€10.00</span>
                                        <span class="pricing-option-label">setup fee</span>
                                    </div>
                                    <div class="pricing-option-main">
                                        <div class="pricing-option-price">
                                            <span class="pricing-option-amount">€10.00</span>
                                            <span class="pricing-option-interval">per year</span>
                                        </div>
                                                                            </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="pricing-select">
                                            <button type="button" class="pricing-select-button">Subscribe now</button>
                                        <div class="pricing-legal-info text-center">
                        <small class="text-muted lh-1">
                            <a class="text-black" href="#">
                                Terms and Conditions
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open"></use></svg></span></span>
                            </a>
                        </small>
                    </div>
                </div>
            </form>
        </div>
            <div class="pricing-grid-item">
            <form class="pricing membership-form" action="#">
                <img class="pricing-image" src="dist/images/badges/memberships/regular/bronze.bf5651f0.svg" alt="TYPO3 Association Bronze Membership">
                <div class="pricing-header">
                    <h4 class="pricing-header-title visually-hidden">
                        <span class="pricing-title-text">TYPO3 Association Bronze Membership</span>
                    </h4>
                    <h5 class="pricing-header-subtitle">
                        <span class="pricing-subtitle-text">For Freelancers</span>
                    </h5>
                </div>
                <div class="pricing-content">
                    <p class="pricing-description-text">The Bronze membership is the option for freelancers offering TYPO3 services to customers or individuals using TYPO3 regularly.</p>
                </div>
                                <div class="pricing-items">
                    <div class="pricing-product-wrapper" data-pricing-type="standard">
                        <div class="pricing-option-wrapper">
                            <div class="pricing-option" data-price-interval="year">
                                <div class="pricing-option-details">
                                    <div class="pricing-option-setup">
                                        <span class="pricing-option-amount">€100.00</span>
                                        <span class="pricing-option-label">setup fee</span>
                                    </div>
                                    <div class="pricing-option-main">
                                        <div class="pricing-option-price">
                                            <span class="pricing-option-amount">€137.50</span>
                                            <span class="pricing-option-interval">per year</span>
                                        </div>
                                                                            </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="pricing-select">
                                            <button type="button" class="pricing-select-button">Subscribe now</button>
                                        <div class="pricing-legal-info text-center">
                        <small class="text-muted lh-1">
                            <a class="text-black" href="#">
                                Terms and Conditions
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-window-open"></use></svg></span></span>
                            </a>
                        </small>
                    </div>
                </div>
            </form>
        </div>
    </div>


`),
};

export const Options = {
    name: "Options",
    parameters: {"docs": {"description": {"story": "`.pricing-option` is a selectable plan row; `.pricing-option-muted` dims unavailable options."}, "source": {"code": "<div class=\"d-grid gap-3\">\n            <label class=\"pricing-option\">\n            <span class=\"pricing-option-details\">\n                <span class=\"pricing-option-main\">\n                    <span class=\"pricing-option-label\">Pro</span>\n                    <span class=\"pricing-option-price\">\n                        <span class=\"pricing-option-amount\">€125</span>\n                        <span class=\"pricing-option-interval\">per year</span>\n                    </span>\n                </span>\n                                    <span class=\"pricing-option-setup\">\n                        <span class=\"pricing-option-amount\">€100</span>\n                        <span class=\"pricing-option-label\">setup fee</span>\n                    </span>\n                                            </span>\n            <input class=\"pricing-option-selector\" type=\"radio\" name=\"plan\" value=\"pro\" checked>\n            <span class=\"pricing-option-radio\"></span>\n        </label>\n            <label class=\"pricing-option\">\n            <span class=\"pricing-option-details\">\n                <span class=\"pricing-option-main\">\n                    <span class=\"pricing-option-label\">Basic</span>\n                    <span class=\"pricing-option-price\">\n                        <span class=\"pricing-option-amount\">€49</span>\n                        <span class=\"pricing-option-interval\">per year</span>\n                    </span>\n                </span>\n                                                    <span class=\"pricing-option-current\">Current</span>\n                            </span>\n            <input class=\"pricing-option-selector\" type=\"radio\" name=\"plan\" value=\"basic\">\n            <span class=\"pricing-option-radio\"></span>\n        </label>\n            <label class=\"pricing-option pricing-option-muted\">\n            <span class=\"pricing-option-details\">\n                <span class=\"pricing-option-main\">\n                    <span class=\"pricing-option-label\">Enterprise (not available)</span>\n                    <span class=\"pricing-option-price\">\n                        <span class=\"pricing-option-amount\">€480</span>\n                        <span class=\"pricing-option-interval\">per year</span>\n                    </span>\n                </span>\n                                            </span>\n            <input class=\"pricing-option-selector\" type=\"radio\" name=\"plan\" value=\"enterprise (not available)\">\n            <span class=\"pricing-option-radio\"></span>\n        </label>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"d-grid gap-3\">\n    {% for option in options %}\n        <label class=\"pricing-option{{ option.muted ? ' pricing-option-muted' }}\">\n            <span class=\"pricing-option-details\">\n                <span class=\"pricing-option-main\">\n                    <span class=\"pricing-option-label\">{{ option.label }}</span>\n                    <span class=\"pricing-option-price\">\n                        <span class=\"pricing-option-amount\">€{{ option.price }}</span>\n                        <span class=\"pricing-option-interval\">{{ option.interval }}</span>\n                    </span>\n                </span>\n                {% if option.setup %}\n                    <span class=\"pricing-option-setup\">\n                        <span class=\"pricing-option-amount\">€{{ option.setup }}</span>\n                        <span class=\"pricing-option-label\">setup fee</span>\n                    </span>\n                {% endif %}\n                {% if option.current %}\n                    <span class=\"pricing-option-current\">Current</span>\n                {% endif %}\n            </span>\n            <input class=\"pricing-option-selector\" type=\"radio\" name=\"plan\" value=\"{{ option.label|lower }}\"{{ option.checked ? ' checked' }}>\n            <span class=\"pricing-option-radio\"></span>\n        </label>\n    {% endfor %}\n</div>", "data": "{\n    \"products\": [\n        {\n            \"title\": \"TYPO3 Extension Pro\",\n            \"subtitle\": \"For agencies\",\n            \"text\": \"Priority support, early access to security fixes and a private extension repository for all your customer projects.\",\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"active\": false\n        },\n        {\n            \"title\": \"TYPO3 Extension Basic\",\n            \"subtitle\": \"Current plan\",\n            \"text\": \"Community support and access to all public extension updates.\",\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"active\": true\n        },\n        {\n            \"title\": \"TYPO3 Extension Enterprise\",\n            \"subtitle\": \"For large projects\",\n            \"text\": \"Dedicated contact person, SLA based support and long-term maintenance for TYPO3 12.4 and 13.4.\",\n            \"setup\": 250,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"active\": false\n        }\n    ],\n    \"memberships\": [\n        {\n            \"name\": \"TYPO3 Association Community Membership\",\n            \"type\": \"regular\",\n            \"level\": \"community\",\n            \"subtitle\": \"The No-Frills Membership\",\n            \"description\": \"Membership should not be limited by the personal economic situation or exchange rates. It should be the member’s engagement for the CMS that counts.\",\n            \"setup\": \"€10.00\",\n            \"price\": \"€10.00\",\n            \"interval\": \"year\",\n            \"subscribed\": true\n        },\n        {\n            \"name\": \"TYPO3 Association Bronze Membership\",\n            \"type\": \"regular\",\n            \"level\": \"bronze\",\n            \"subtitle\": \"For Freelancers\",\n            \"description\": \"The Bronze membership is the option for freelancers offering TYPO3 services to customers or individuals using TYPO3 regularly.\",\n            \"setup\": \"€100.00\",\n            \"price\": \"€137.50\",\n            \"interval\": \"year\",\n            \"subscribed\": false\n        }\n    ],\n    \"options\": [\n        {\n            \"setup\": 100,\n            \"price\": 125,\n            \"interval\": \"per year\",\n            \"label\": \"Pro\",\n            \"current\": false,\n            \"muted\": false,\n            \"checked\": true\n        },\n        {\n            \"setup\": null,\n            \"price\": 49,\n            \"interval\": \"per year\",\n            \"label\": \"Basic\",\n            \"current\": true,\n            \"muted\": false,\n            \"checked\": false\n        },\n        {\n            \"setup\": null,\n            \"price\": 480,\n            \"interval\": \"per year\",\n            \"label\": \"Enterprise (not available)\",\n            \"current\": false,\n            \"muted\": true,\n            \"checked\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="d-grid gap-3">
            <label class="pricing-option">
            <span class="pricing-option-details">
                <span class="pricing-option-main">
                    <span class="pricing-option-label">Pro</span>
                    <span class="pricing-option-price">
                        <span class="pricing-option-amount">€125</span>
                        <span class="pricing-option-interval">per year</span>
                    </span>
                </span>
                                    <span class="pricing-option-setup">
                        <span class="pricing-option-amount">€100</span>
                        <span class="pricing-option-label">setup fee</span>
                    </span>
                                            </span>
            <input class="pricing-option-selector" type="radio" name="plan" value="pro" checked="">
            <span class="pricing-option-radio"></span>
        </label>
            <label class="pricing-option">
            <span class="pricing-option-details">
                <span class="pricing-option-main">
                    <span class="pricing-option-label">Basic</span>
                    <span class="pricing-option-price">
                        <span class="pricing-option-amount">€49</span>
                        <span class="pricing-option-interval">per year</span>
                    </span>
                </span>
                                                    <span class="pricing-option-current">Current</span>
                            </span>
            <input class="pricing-option-selector" type="radio" name="plan" value="basic">
            <span class="pricing-option-radio"></span>
        </label>
            <label class="pricing-option pricing-option-muted">
            <span class="pricing-option-details">
                <span class="pricing-option-main">
                    <span class="pricing-option-label">Enterprise (not available)</span>
                    <span class="pricing-option-price">
                        <span class="pricing-option-amount">€480</span>
                        <span class="pricing-option-interval">per year</span>
                    </span>
                </span>
                                            </span>
            <input class="pricing-option-selector" type="radio" name="plan" value="enterprise (not available)">
            <span class="pricing-option-radio"></span>
        </label>
    </div>


`),
};
