import { fragment } from '../helpers.js';

export default {
    title: "Cards/Certification & membership badges",
    parameters: { docs: { description: { component: "The badge images of the TYPO3 certifications and of the TYPO3 Association memberships that come with the bundle.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`badgeimage`)." } } },
};

export const Certifications = {
    name: "Certifications",
    parameters: {"docs": {"description": {"story": "One SVG per certification type: `asset('bundles/template/images/badges/certifications/<type>.svg', 'template')` with the type in lower case (`tcce`, `tcci`, `tccd`, `tccc`)."}, "source": {"code": "<ul class=\"styleguide-assets\">\n            <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/certifications/tcce.6c5eac49.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">TYPO3 CMS Certified Editor</span>\n            <code class=\"styleguide-asset-file\">certifications/tcce.svg</code>\n        </li>\n            <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/certifications/tcci.e34f4715.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">TYPO3 CMS Certified Integrator</span>\n            <code class=\"styleguide-asset-file\">certifications/tcci.svg</code>\n        </li>\n            <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/certifications/tccd.4000f395.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">TYPO3 CMS Certified Developer</span>\n            <code class=\"styleguide-asset-file\">certifications/tccd.svg</code>\n        </li>\n            <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/certifications/tccc.e7238196.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">TYPO3 CMS Certified Consultant</span>\n            <code class=\"styleguide-asset-file\">certifications/tccc.svg</code>\n        </li>\n    </ul>", "language": "html"}}, "hottie": {"twig": "<ul class=\"styleguide-assets\">\n    {% for type, title in certifications %}\n        <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"{{ asset('bundles/template/images/badges/certifications/' ~ type ~ '.svg', 'template') }}\" alt=\"\">\n            <span class=\"styleguide-asset-name\">{{ title }}</span>\n            <code class=\"styleguide-asset-file\">certifications/{{ type }}.svg</code>\n        </li>\n    {% endfor %}\n</ul>", "data": "{\n    \"certifications\": {\n        \"tcce\": \"TYPO3 CMS Certified Editor\",\n        \"tcci\": \"TYPO3 CMS Certified Integrator\",\n        \"tccd\": \"TYPO3 CMS Certified Developer\",\n        \"tccc\": \"TYPO3 CMS Certified Consultant\"\n    },\n    \"memberships\": {\n        \"regular\": {\n            \"label\": \"Regular\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\",\n                \"community\": \"Community\",\n                \"honorary_member\": \"Honorary member\",\n                \"honorary_president\": \"Honorary president\"\n            }\n        },\n        \"academic\": {\n            \"label\": \"Academic\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        },\n        \"ecommerce\": {\n            \"label\": \"E-commerce\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        },\n        \"industry\": {\n            \"label\": \"Industry\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        },\n        \"ngo\": {\n            \"label\": \"NGO\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        },\n        \"public-sector\": {\n            \"label\": \"Public sector\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        }\n    }\n}"}},
    render: () => fragment(`
                <ul class="styleguide-assets">
            <li class="styleguide-asset">
            <img class="styleguide-asset-image" src="dist/images/badges/certifications/tcce.6c5eac49.svg" alt="">
            <span class="styleguide-asset-name">TYPO3 CMS Certified Editor</span>
            <code class="styleguide-asset-file">certifications/tcce.svg</code>
        </li>
            <li class="styleguide-asset">
            <img class="styleguide-asset-image" src="dist/images/badges/certifications/tcci.e34f4715.svg" alt="">
            <span class="styleguide-asset-name">TYPO3 CMS Certified Integrator</span>
            <code class="styleguide-asset-file">certifications/tcci.svg</code>
        </li>
            <li class="styleguide-asset">
            <img class="styleguide-asset-image" src="dist/images/badges/certifications/tccd.4000f395.svg" alt="">
            <span class="styleguide-asset-name">TYPO3 CMS Certified Developer</span>
            <code class="styleguide-asset-file">certifications/tccd.svg</code>
        </li>
            <li class="styleguide-asset">
            <img class="styleguide-asset-image" src="dist/images/badges/certifications/tccc.e7238196.svg" alt="">
            <span class="styleguide-asset-name">TYPO3 CMS Certified Consultant</span>
            <code class="styleguide-asset-file">certifications/tccc.svg</code>
        </li>
    </ul>


`),
};

export const Memberships = {
    name: "Memberships",
    parameters: {"docs": {"description": {"story": "One SVG per membership type and level: `asset('bundles/template/images/badges/memberships/<type>/<level>.svg', 'template')`. Every type has `bronze`, `silver`, `gold` and `platinum`; `regular` also has `community`, `honorary_member` and `honorary_president`."}, "source": {"code": "<h3 class=\"h5\">Regular</h3>\n<ul class=\"styleguide-assets\">\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/regular/bronze.bf5651f0.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Bronze</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>regular/<wbr>bronze.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/regular/silver.7cd6fb6b.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Silver</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>regular/<wbr>silver.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/regular/gold.7e7abe97.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Gold</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>regular/<wbr>gold.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/regular/platinum.2a823ffb.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Platinum</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>regular/<wbr>platinum.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/regular/community.98386aa1.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Community</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>regular/<wbr>community.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/regular/honorary_member.8208ef1a.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Honorary member</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>regular/<wbr>honorary_member.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/regular/honorary_president.54b5cf0f.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Honorary president</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>regular/<wbr>honorary_president.svg</code>\n        </li>\n        </ul>\n<h3 class=\"h5 mt-4\">Academic</h3>\n<ul class=\"styleguide-assets\">\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/academic/bronze.b20415f4.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Bronze</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>academic/<wbr>bronze.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/academic/silver.f1e83b93.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Silver</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>academic/<wbr>silver.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/academic/gold.454649c7.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Gold</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>academic/<wbr>gold.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/academic/platinum.8315b063.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Platinum</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>academic/<wbr>platinum.svg</code>\n        </li>\n        </ul>\n<h3 class=\"h5 mt-4\">E-commerce</h3>\n<ul class=\"styleguide-assets\">\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/ecommerce/bronze.650dfbfe.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Bronze</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>ecommerce/<wbr>bronze.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/ecommerce/silver.9040aab7.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Silver</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>ecommerce/<wbr>silver.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/ecommerce/gold.1d147eeb.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Gold</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>ecommerce/<wbr>gold.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/ecommerce/platinum.b10fa672.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Platinum</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>ecommerce/<wbr>platinum.svg</code>\n        </li>\n        </ul>\n<h3 class=\"h5 mt-4\">Industry</h3>\n<ul class=\"styleguide-assets\">\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/industry/bronze.3aa7bb0e.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Bronze</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>industry/<wbr>bronze.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/industry/silver.3c97c784.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Silver</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>industry/<wbr>silver.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/industry/gold.dfd3c604.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Gold</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>industry/<wbr>gold.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/industry/platinum.27fac3f5.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Platinum</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>industry/<wbr>platinum.svg</code>\n        </li>\n        </ul>\n<h3 class=\"h5 mt-4\">NGO</h3>\n<ul class=\"styleguide-assets\">\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/ngo/bronze.a49c6c53.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Bronze</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>ngo/<wbr>bronze.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/ngo/silver.bdd4d021.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Silver</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>ngo/<wbr>silver.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/ngo/gold.a434487b.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Gold</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>ngo/<wbr>gold.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/ngo/platinum.5a14ffc6.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Platinum</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>ngo/<wbr>platinum.svg</code>\n        </li>\n        </ul>\n<h3 class=\"h5 mt-4\">Public sector</h3>\n<ul class=\"styleguide-assets\">\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/public-sector/bronze.0ebf2ca8.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Bronze</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>public-sector/<wbr>bronze.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/public-sector/silver.3aceb990.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Silver</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>public-sector/<wbr>silver.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/public-sector/gold.e548f356.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Gold</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>public-sector/<wbr>gold.svg</code>\n        </li>\n                <li class=\"styleguide-asset\">\n            <img class=\"styleguide-asset-image\" src=\"dist/images/badges/memberships/public-sector/platinum.c70c2d8e.svg\" alt=\"\">\n            <span class=\"styleguide-asset-name\">Platinum</span>\n            <code class=\"styleguide-asset-file\">memberships/<wbr>public-sector/<wbr>platinum.svg</code>\n        </li>\n        </ul>", "language": "html"}}, "hottie": {"twig": "{% for type, membership in memberships %}\n    <h3 class=\"h5{{ not loop.first ? ' mt-4' }}\">{{ membership.label }}</h3>\n    <ul class=\"styleguide-assets\">\n        {% for level, label in membership.badges %}\n            <li class=\"styleguide-asset\">\n                <img class=\"styleguide-asset-image\" src=\"{{ asset('bundles/template/images/badges/memberships/' ~ type ~ '/' ~ level ~ '.svg', 'template') }}\" alt=\"\">\n                <span class=\"styleguide-asset-name\">{{ label }}</span>\n                <code class=\"styleguide-asset-file\">memberships/<wbr>{{ type }}/<wbr>{{ level }}.svg</code>\n            </li>\n        {% endfor %}\n    </ul>\n{% endfor %}", "data": "{\n    \"certifications\": {\n        \"tcce\": \"TYPO3 CMS Certified Editor\",\n        \"tcci\": \"TYPO3 CMS Certified Integrator\",\n        \"tccd\": \"TYPO3 CMS Certified Developer\",\n        \"tccc\": \"TYPO3 CMS Certified Consultant\"\n    },\n    \"memberships\": {\n        \"regular\": {\n            \"label\": \"Regular\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\",\n                \"community\": \"Community\",\n                \"honorary_member\": \"Honorary member\",\n                \"honorary_president\": \"Honorary president\"\n            }\n        },\n        \"academic\": {\n            \"label\": \"Academic\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        },\n        \"ecommerce\": {\n            \"label\": \"E-commerce\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        },\n        \"industry\": {\n            \"label\": \"Industry\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        },\n        \"ngo\": {\n            \"label\": \"NGO\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        },\n        \"public-sector\": {\n            \"label\": \"Public sector\",\n            \"badges\": {\n                \"bronze\": \"Bronze\",\n                \"silver\": \"Silver\",\n                \"gold\": \"Gold\",\n                \"platinum\": \"Platinum\"\n            }\n        }\n    }\n}"}},
    render: () => fragment(`
                    <h3 class="h5">Regular</h3>
    <ul class="styleguide-assets">
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/regular/bronze.bf5651f0.svg" alt="">
                <span class="styleguide-asset-name">Bronze</span>
                <code class="styleguide-asset-file">memberships/<wbr>regular/<wbr>bronze.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/regular/silver.7cd6fb6b.svg" alt="">
                <span class="styleguide-asset-name">Silver</span>
                <code class="styleguide-asset-file">memberships/<wbr>regular/<wbr>silver.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/regular/gold.7e7abe97.svg" alt="">
                <span class="styleguide-asset-name">Gold</span>
                <code class="styleguide-asset-file">memberships/<wbr>regular/<wbr>gold.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/regular/platinum.2a823ffb.svg" alt="">
                <span class="styleguide-asset-name">Platinum</span>
                <code class="styleguide-asset-file">memberships/<wbr>regular/<wbr>platinum.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/regular/community.98386aa1.svg" alt="">
                <span class="styleguide-asset-name">Community</span>
                <code class="styleguide-asset-file">memberships/<wbr>regular/<wbr>community.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/regular/honorary_member.8208ef1a.svg" alt="">
                <span class="styleguide-asset-name">Honorary member</span>
                <code class="styleguide-asset-file">memberships/<wbr>regular/<wbr>honorary_member.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/regular/honorary_president.54b5cf0f.svg" alt="">
                <span class="styleguide-asset-name">Honorary president</span>
                <code class="styleguide-asset-file">memberships/<wbr>regular/<wbr>honorary_president.svg</code>
            </li>
            </ul>
    <h3 class="h5 mt-4">Academic</h3>
    <ul class="styleguide-assets">
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/academic/bronze.b20415f4.svg" alt="">
                <span class="styleguide-asset-name">Bronze</span>
                <code class="styleguide-asset-file">memberships/<wbr>academic/<wbr>bronze.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/academic/silver.f1e83b93.svg" alt="">
                <span class="styleguide-asset-name">Silver</span>
                <code class="styleguide-asset-file">memberships/<wbr>academic/<wbr>silver.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/academic/gold.454649c7.svg" alt="">
                <span class="styleguide-asset-name">Gold</span>
                <code class="styleguide-asset-file">memberships/<wbr>academic/<wbr>gold.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/academic/platinum.8315b063.svg" alt="">
                <span class="styleguide-asset-name">Platinum</span>
                <code class="styleguide-asset-file">memberships/<wbr>academic/<wbr>platinum.svg</code>
            </li>
            </ul>
    <h3 class="h5 mt-4">E-commerce</h3>
    <ul class="styleguide-assets">
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/ecommerce/bronze.650dfbfe.svg" alt="">
                <span class="styleguide-asset-name">Bronze</span>
                <code class="styleguide-asset-file">memberships/<wbr>ecommerce/<wbr>bronze.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/ecommerce/silver.9040aab7.svg" alt="">
                <span class="styleguide-asset-name">Silver</span>
                <code class="styleguide-asset-file">memberships/<wbr>ecommerce/<wbr>silver.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/ecommerce/gold.1d147eeb.svg" alt="">
                <span class="styleguide-asset-name">Gold</span>
                <code class="styleguide-asset-file">memberships/<wbr>ecommerce/<wbr>gold.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/ecommerce/platinum.b10fa672.svg" alt="">
                <span class="styleguide-asset-name">Platinum</span>
                <code class="styleguide-asset-file">memberships/<wbr>ecommerce/<wbr>platinum.svg</code>
            </li>
            </ul>
    <h3 class="h5 mt-4">Industry</h3>
    <ul class="styleguide-assets">
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/industry/bronze.3aa7bb0e.svg" alt="">
                <span class="styleguide-asset-name">Bronze</span>
                <code class="styleguide-asset-file">memberships/<wbr>industry/<wbr>bronze.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/industry/silver.3c97c784.svg" alt="">
                <span class="styleguide-asset-name">Silver</span>
                <code class="styleguide-asset-file">memberships/<wbr>industry/<wbr>silver.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/industry/gold.dfd3c604.svg" alt="">
                <span class="styleguide-asset-name">Gold</span>
                <code class="styleguide-asset-file">memberships/<wbr>industry/<wbr>gold.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/industry/platinum.27fac3f5.svg" alt="">
                <span class="styleguide-asset-name">Platinum</span>
                <code class="styleguide-asset-file">memberships/<wbr>industry/<wbr>platinum.svg</code>
            </li>
            </ul>
    <h3 class="h5 mt-4">NGO</h3>
    <ul class="styleguide-assets">
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/ngo/bronze.a49c6c53.svg" alt="">
                <span class="styleguide-asset-name">Bronze</span>
                <code class="styleguide-asset-file">memberships/<wbr>ngo/<wbr>bronze.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/ngo/silver.bdd4d021.svg" alt="">
                <span class="styleguide-asset-name">Silver</span>
                <code class="styleguide-asset-file">memberships/<wbr>ngo/<wbr>silver.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/ngo/gold.a434487b.svg" alt="">
                <span class="styleguide-asset-name">Gold</span>
                <code class="styleguide-asset-file">memberships/<wbr>ngo/<wbr>gold.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/ngo/platinum.5a14ffc6.svg" alt="">
                <span class="styleguide-asset-name">Platinum</span>
                <code class="styleguide-asset-file">memberships/<wbr>ngo/<wbr>platinum.svg</code>
            </li>
            </ul>
    <h3 class="h5 mt-4">Public sector</h3>
    <ul class="styleguide-assets">
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/public-sector/bronze.0ebf2ca8.svg" alt="">
                <span class="styleguide-asset-name">Bronze</span>
                <code class="styleguide-asset-file">memberships/<wbr>public-sector/<wbr>bronze.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/public-sector/silver.3aceb990.svg" alt="">
                <span class="styleguide-asset-name">Silver</span>
                <code class="styleguide-asset-file">memberships/<wbr>public-sector/<wbr>silver.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/public-sector/gold.e548f356.svg" alt="">
                <span class="styleguide-asset-name">Gold</span>
                <code class="styleguide-asset-file">memberships/<wbr>public-sector/<wbr>gold.svg</code>
            </li>
                    <li class="styleguide-asset">
                <img class="styleguide-asset-image" src="dist/images/badges/memberships/public-sector/platinum.c70c2d8e.svg" alt="">
                <span class="styleguide-asset-name">Platinum</span>
                <code class="styleguide-asset-file">memberships/<wbr>public-sector/<wbr>platinum.svg</code>
            </li>
            </ul>


`),
};
