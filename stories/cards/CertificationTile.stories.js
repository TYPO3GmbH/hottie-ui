import { fragment } from '../helpers.js';

export default {
    title: "Cards/Certification tile",
    parameters: { docs: { description: { component: "A certification someone earned or can take, with its badge, validity and status.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`certificationtile`)." } } },
};

export const Default = {
    name: "Certifications",
    parameters: {"docs": {"description": {"story": "`.certification-tile` with `.certification-tile-image`, `.certification-tile-title`, `.certification-tile-meta` and a status pill at its foot. The image is grey until the tile has `.is-active`. `.certification-tiles` puts as many in a row as fit, each at least 9rem wide; a few tiles share the whole row, so four fill a wide box, as on the exam dashboard example."}, "source": {"code": "<ul class=\"certification-tiles\">\n            <li>\n            <a class=\"certification-tile is-active\" href=\"#\">\n                <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tcci.e34f4715.svg\" alt=\"\">\n                <span class=\"certification-tile-title\">TYPO3 CMS Certified Integrator</span>\n                <span class=\"certification-tile-meta\">Valid until 12 Mar 2028</span>                <span class=\"status status-success is-plain\">Active</span>\n            </a>\n        </li>\n            <li>\n            <a class=\"certification-tile is-active\" href=\"#\">\n                <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tccd.4000f395.svg\" alt=\"\">\n                <span class=\"certification-tile-title\">TYPO3 CMS Certified Developer</span>\n                <span class=\"certification-tile-meta\">Valid until 4 Sep 2027</span>                <span class=\"status status-success is-plain\">Active</span>\n            </a>\n        </li>\n            <li>\n            <a class=\"certification-tile\" href=\"#\">\n                <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tcce.6c5eac49.svg\" alt=\"\">\n                <span class=\"certification-tile-title\">TYPO3 CMS Certified Editor</span>\n                <span class=\"certification-tile-meta\">Expired on 30 Jun 2025</span>                <span class=\"status status-neutral is-plain\">Expired</span>\n            </a>\n        </li>\n            <li>\n            <a class=\"certification-tile\" href=\"#\">\n                <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tccc.e7238196.svg\" alt=\"\">\n                <span class=\"certification-tile-title\">TYPO3 CMS Certified Consultant</span>\n                                <span class=\"status status-neutral is-plain\">Not taken</span>\n            </a>\n        </li>\n    </ul>", "language": "html"}}, "hottie": {"twig": "<ul class=\"certification-tiles\">\n    {% for certification in certifications %}\n        <li>\n            <a class=\"certification-tile{{ certification.active ? ' is-active' }}\" href=\"#\">\n                <img class=\"certification-tile-image\" src=\"{{ asset('bundles/template/images/badges/certifications/' ~ certification.image ~ '.svg', 'template') }}\" alt=\"\">\n                <span class=\"certification-tile-title\">{{ certification.title }}</span>\n                {% if certification.meta %}<span class=\"certification-tile-meta\">{{ certification.meta }}</span>{% endif %}\n                <span class=\"status status-{{ certification.status.tone }} is-plain\">{{ certification.status.label }}</span>\n            </a>\n        </li>\n    {% endfor %}\n</ul>", "data": "{\n    \"certifications\": [\n        {\n            \"image\": \"tcci\",\n            \"title\": \"TYPO3 CMS Certified Integrator\",\n            \"meta\": \"Valid until 12 Mar 2028\",\n            \"status\": {\n                \"label\": \"Active\",\n                \"tone\": \"success\"\n            },\n            \"active\": true\n        },\n        {\n            \"image\": \"tccd\",\n            \"title\": \"TYPO3 CMS Certified Developer\",\n            \"meta\": \"Valid until 4 Sep 2027\",\n            \"status\": {\n                \"label\": \"Active\",\n                \"tone\": \"success\"\n            },\n            \"active\": true\n        },\n        {\n            \"image\": \"tcce\",\n            \"title\": \"TYPO3 CMS Certified Editor\",\n            \"meta\": \"Expired on 30 Jun 2025\",\n            \"status\": {\n                \"label\": \"Expired\",\n                \"tone\": \"neutral\"\n            },\n            \"active\": false\n        },\n        {\n            \"image\": \"tccc\",\n            \"title\": \"TYPO3 CMS Certified Consultant\",\n            \"meta\": null,\n            \"status\": {\n                \"label\": \"Not taken\",\n                \"tone\": \"neutral\"\n            },\n            \"active\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ul class="certification-tiles">
            <li>
            <a class="certification-tile is-active" href="#">
                <img class="certification-tile-image" src="dist/images/badges/certifications/tcci.e34f4715.svg" alt="">
                <span class="certification-tile-title">TYPO3 CMS Certified Integrator</span>
                <span class="certification-tile-meta">Valid until 12 Mar 2028</span>                <span class="status status-success is-plain">Active</span>
            </a>
        </li>
            <li>
            <a class="certification-tile is-active" href="#">
                <img class="certification-tile-image" src="dist/images/badges/certifications/tccd.4000f395.svg" alt="">
                <span class="certification-tile-title">TYPO3 CMS Certified Developer</span>
                <span class="certification-tile-meta">Valid until 4 Sep 2027</span>                <span class="status status-success is-plain">Active</span>
            </a>
        </li>
            <li>
            <a class="certification-tile" href="#">
                <img class="certification-tile-image" src="dist/images/badges/certifications/tcce.6c5eac49.svg" alt="">
                <span class="certification-tile-title">TYPO3 CMS Certified Editor</span>
                <span class="certification-tile-meta">Expired on 30 Jun 2025</span>                <span class="status status-neutral is-plain">Expired</span>
            </a>
        </li>
            <li>
            <a class="certification-tile" href="#">
                <img class="certification-tile-image" src="dist/images/badges/certifications/tccc.e7238196.svg" alt="">
                <span class="certification-tile-title">TYPO3 CMS Certified Consultant</span>
                                <span class="status status-neutral is-plain">Not taken</span>
            </a>
        </li>
    </ul>


`),
};

export const Single = {
    name: "One tile",
    parameters: {"docs": {"description": {"story": "A tile grows to at most `--certification-tile-max` (20rem, set it on `.certification-tiles`) and stands in the middle of its share of the row, so one or two tiles, such as a mock exam to start, keep their size."}, "source": {"code": "<ul class=\"certification-tiles\">\n            <li>\n            <a class=\"certification-tile is-active\" href=\"#\">\n                <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tcci.e34f4715.svg\" alt=\"\">\n                <span class=\"certification-tile-title\">TYPO3 CMS Certified Integrator</span>\n                <span class=\"certification-tile-meta\">Valid until 12 Mar 2028</span>                <span class=\"status status-success is-plain\">Active</span>\n            </a>\n        </li>\n    </ul>", "language": "html"}}, "hottie": {"twig": "<ul class=\"certification-tiles\">\n    {% for certification in certifications|slice(0, 1) %}\n        <li>\n            <a class=\"certification-tile{{ certification.active ? ' is-active' }}\" href=\"#\">\n                <img class=\"certification-tile-image\" src=\"{{ asset('bundles/template/images/badges/certifications/' ~ certification.image ~ '.svg', 'template') }}\" alt=\"\">\n                <span class=\"certification-tile-title\">{{ certification.title }}</span>\n                {% if certification.meta %}<span class=\"certification-tile-meta\">{{ certification.meta }}</span>{% endif %}\n                <span class=\"status status-{{ certification.status.tone }} is-plain\">{{ certification.status.label }}</span>\n            </a>\n        </li>\n    {% endfor %}\n</ul>", "data": "{\n    \"certifications\": [\n        {\n            \"image\": \"tcci\",\n            \"title\": \"TYPO3 CMS Certified Integrator\",\n            \"meta\": \"Valid until 12 Mar 2028\",\n            \"status\": {\n                \"label\": \"Active\",\n                \"tone\": \"success\"\n            },\n            \"active\": true\n        },\n        {\n            \"image\": \"tccd\",\n            \"title\": \"TYPO3 CMS Certified Developer\",\n            \"meta\": \"Valid until 4 Sep 2027\",\n            \"status\": {\n                \"label\": \"Active\",\n                \"tone\": \"success\"\n            },\n            \"active\": true\n        },\n        {\n            \"image\": \"tcce\",\n            \"title\": \"TYPO3 CMS Certified Editor\",\n            \"meta\": \"Expired on 30 Jun 2025\",\n            \"status\": {\n                \"label\": \"Expired\",\n                \"tone\": \"neutral\"\n            },\n            \"active\": false\n        },\n        {\n            \"image\": \"tccc\",\n            \"title\": \"TYPO3 CMS Certified Consultant\",\n            \"meta\": null,\n            \"status\": {\n                \"label\": \"Not taken\",\n                \"tone\": \"neutral\"\n            },\n            \"active\": false\n        }\n    ]\n}"}},
    render: () => fragment(`
                <ul class="certification-tiles">
            <li>
            <a class="certification-tile is-active" href="#">
                <img class="certification-tile-image" src="dist/images/badges/certifications/tcci.e34f4715.svg" alt="">
                <span class="certification-tile-title">TYPO3 CMS Certified Integrator</span>
                <span class="certification-tile-meta">Valid until 12 Mar 2028</span>                <span class="status status-success is-plain">Active</span>
            </a>
        </li>
    </ul>


`),
};
