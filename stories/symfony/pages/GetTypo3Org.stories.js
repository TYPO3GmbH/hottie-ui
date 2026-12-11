import { fragment } from '../../helpers.js';

export default {
    title: "Symfony apps/Pages/get.typo3.org",
    parameters: {
        layout: 'fullscreen',
        docs: { description: { component: "Whole pages of get.typo3.org as the application builds them from the components, with made-up data." }, story: { inline: false, iframeHeight: 900 } },
    },
};

export const StartPage = {
    name: "Start page",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">get.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Start page</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Version download</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release notes</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package form</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-small frame-background-dark frame-has-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                            <div class=\"frame-backgroundimage-container\">\n                    <div class=\"frame-backgroundimage frame-backgroundimage-fade\" style=\"background-image: url('dist/images/placeholder.11a52bcc.png');\"></div>\n                </div>\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                                <h1>Build Blazingly&nbsp;Fast, Flexible&nbsp;Websites</h1>\n        <p class=\"lead\">\n            <a href=\"#download\" class=\"btn btn-lg btn-primary\">Download TYPO3</a>\n            <a href=\"#try-online\" class=\"btn btn-lg btn-light\">Try TYPO3</a>\n        </p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"download\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Current Versions\n                                <a class=\"frame-header-permalink\" href=\"#download\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h3>\n                        </header>\n                                            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n                            <div class=\"card-group-element-item\">\n                    <div class=\"card card-inverse\">\n                        <div class=\"card-header\">\n                            <h4 class=\"card-title\">\n                                TYPO3 14 LTS\n                                <span class=\"ms-2 badge rounded-pill bg-success fs-6\">stable*</span>\n                            </h4>\n                        </div>\n                        <div class=\"card-body\">\n                            <p class=\"fs-6 fst-italic pb-1\">* recommended for new projects</p>\n                            <p>This is the stable version with long-term support (LTS). We provide free maintenance bug fixes until December 2027 and security updates until June 2029.</p>\n                                                        <ul class=\"list-check\">\n                                <li>Fully Modernized Backend UI</li><li>QR Codes &amp; Short Links</li><li>Easier Page Creation and Content Workflows</li><li>Default Theme: Camino</li><li>Guided Translation Workflow</li>                            </ul>\n                                                    </div>\n                        <div class=\"card-footer\">\n                            <h5>System requirements</h5>\n                            <ul class=\"list-info\">\n                                <li>PHP 8.2, 8.3, 8.4, 8.5</li><li>MariaDB 10.4.3+ / MySQL 8.0.17+ / PostgreSQL 10.0+ / SQLite 3.8.3+</li><li>Modern browsers</li>                            </ul>\n                            <a href=\"#\">Detailed list of requirements</a>\n                                                            <hr>\n                                <h5>End of support</h5>\n                                <ul class=\"list-unstyled\">\n                                    <li>Free: <strong>2029-06-30</strong></li>\n                                    <li>ELTS: <strong>2032-06-30</strong></li>\n                                </ul>\n                                                        <hr>\n                            <h5>Current version</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Version: <strong>14.3.12</strong></li>\n                                <li>Released: <strong>2026-11-17</strong></li>\n                            </ul>\n                            <a href=\"#\" class=\"btn btn-primary\">Get version 14</a>\n                        </div>\n                    </div>\n                </div>\n                            <div class=\"card-group-element-item\">\n                    <div class=\"card\">\n                        <div class=\"card-header\">\n                            <h4 class=\"card-title\">\n                                TYPO3 13 LTS\n                                <span class=\"ms-2 badge rounded-pill bg-danger fs-6\">old stable*</span>\n                            </h4>\n                        </div>\n                        <div class=\"card-body\">\n                            <p class=\"fs-6 fst-italic pb-1\">* use for existing projects</p>\n                            <p>This is the old stable version with long-term support (LTS). We provide free security updates until December 2027.</p>\n                                                        <ul class=\"list-check\">\n                                <li>Frontend rendering presets</li><li>Improved search, redirects and workspaces</li><li>Simplified external system integration</li><li>Top-modern image rendering</li>                            </ul>\n                                                    </div>\n                        <div class=\"card-footer\">\n                            <h5>System requirements</h5>\n                            <ul class=\"list-info\">\n                                <li>PHP 8.2, 8.3, 8.4, 8.5</li><li>MariaDB 10.4.3+ / MySQL 8.0.17+ / PostgreSQL 10.0+ / SQLite 3.8.3+</li><li>Modern browsers</li>                            </ul>\n                            <a href=\"#\">Detailed list of requirements</a>\n                                                            <hr>\n                                <h5>End of support</h5>\n                                <ul class=\"list-unstyled\">\n                                    <li>Free: <strong>2027-12-31</strong></li>\n                                    <li>ELTS: <strong>2030-12-31</strong></li>\n                                </ul>\n                                                        <hr>\n                            <h5>Current version</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Version: <strong>13.4.40</strong></li>\n                                <li>Released: <strong>2026-11-17</strong></li>\n                            </ul>\n                            <a href=\"#\" class=\"btn btn-light\">Get version 13</a>\n                        </div>\n                    </div>\n                </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"download-elts\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Past Versions with Extended Long&nbsp;Term&nbsp;Support\n                                <a class=\"frame-header-permalink\" href=\"#download-elts\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h3>\n                        </header>\n                                                <p>With TYPO3 CMS, you made the right choice. Now benefit from a total of 7 years of support per version.</p>\n        <p>3 years of free support by the TYPO3 core team and the community.<br>4 further years of vendor support with ELTS by TYPO3 GmbH. <span class=\"text-danger\">*</span></p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card-group-element card-group-element-align-left card-group-element-columns-4\">\n            <div class=\"card-group-element-item\">\n                                <a href=\"#\"><img src=\"dist/images/placeholder.11a52bcc.png\" class=\"img-fluid\" width=\"200\" style=\"display: block; margin: 0 auto; aspect-ratio: 7 / 9; object-fit: cover;\" alt=\"ELTS\"></a>\n            </div>\n                            <div class=\"card-group-element-item\">\n                    <div class=\"card\">\n                        <div class=\"card-body\">\n                            <h4 class=\"card-title\">TYPO3 12 ELTS</h4>\n                        </div>\n                        <div class=\"card-footer\">\n                            <h5>Supported Until</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Free: <strong>2026-04-30</strong></li>\n                                <li>ELTS: <strong>2030-04-30 <span class=\"text-warning\">*</span></strong></li>\n                            </ul>\n                            <hr>\n                            <h5>Current Version</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Version: <strong>12.4.52 ELTS</strong></li>\n                                <li>Release Date: <strong>2026-11-17</strong></li>\n                            </ul>\n                            <div class=\"elts-version-actions d-flex gap-2 flex-wrap\">\n                                <a href=\"#\" class=\"btn btn-primary\">Buy ELTS 12</a>\n                                <a href=\"#\" class=\"btn btn-light\">See ELTS 12</a>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                            <div class=\"card-group-element-item\">\n                    <div class=\"card\">\n                        <div class=\"card-body\">\n                            <h4 class=\"card-title\">TYPO3 11 ELTS</h4>\n                        </div>\n                        <div class=\"card-footer\">\n                            <h5>Supported Until</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Free: <strong>2024-10-31</strong></li>\n                                <li>ELTS: <strong>2028-10-31 <span class=\"text-warning\">*</span></strong></li>\n                            </ul>\n                            <hr>\n                            <h5>Current Version</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Version: <strong>11.5.57 ELTS</strong></li>\n                                <li>Release Date: <strong>2026-11-17</strong></li>\n                            </ul>\n                            <div class=\"elts-version-actions d-flex gap-2 flex-wrap\">\n                                <a href=\"#\" class=\"btn btn-primary\">Buy ELTS 11</a>\n                                <a href=\"#\" class=\"btn btn-light\">See ELTS 11</a>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                            <div class=\"card-group-element-item\">\n                    <div class=\"card\">\n                        <div class=\"card-body\">\n                            <h4 class=\"card-title\">TYPO3 10 ELTS</h4>\n                        </div>\n                        <div class=\"card-footer\">\n                            <h5>Supported Until</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Free: <strong>2023-04-30</strong></li>\n                                <li>ELTS: <strong>2027-04-30 <span class=\"text-warning\">*</span></strong></li>\n                            </ul>\n                            <hr>\n                            <h5>Current Version</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Version: <strong>10.4.63 ELTS</strong></li>\n                                <li>Release Date: <strong>2026-11-17</strong></li>\n                            </ul>\n                            <div class=\"elts-version-actions d-flex gap-2 flex-wrap\">\n                                <a href=\"#\" class=\"btn btn-primary\">Buy ELTS 10</a>\n                                <a href=\"#\" class=\"btn btn-light\">See ELTS 10</a>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                                <p><strong><span class=\"text-warning\">*</span> Extended Long Term Support prolongs security and compliance support for your expired LTS version,\n            and keeps you legally compliant and up-to-date. ELTS support runs for up to 4 years per version (4th year reserved for TYPO3 Partners), starting seamlessly on the day\n            official community support for a given LTS version ends.</strong></p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"try-online\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                            <header class=\"frame-header\">\n                            <h3>\n                                Try it online\n                                <a class=\"frame-header-permalink\" href=\"#try-online\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h3>\n                        </header>\n                                                <p>\n            Want to explore TYPO3 right away without installing anything? In the online demo, you can try out a full\n            TYPO3 installation, access the backend, and even make changes and see the result.\n            All changes will be reset after 30 minutes.\n        </p>\n        <p><a href=\"#\" class=\"btn btn-primary btn-lg\">Go to the TYPO3 online Demo</a></p>\n        <p>\n            Or, install a complete Apache / MySQL / PHP environment with a TYPO3 package remotely as a SaaS/cloud-based\n            infrastructure to get started quickly.\n        </p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-light frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card-group-element card-group-element-align-center card-group-element-columns-3\">\n                            <div class=\"card-group-element-item\">\n                    <div class=\"card\">\n                                                <div class=\"card-img-top\">\n                            <img src=\"dist/images/placeholder.11a52bcc.png\" alt=\"AWS\" style=\"aspect-ratio: 2 / 1; object-fit: cover;\">\n                        </div>\n                        <div class=\"card-body\">\n                            <p>Ready-to-use machine images with TYPO3 pre-installed and pre-configured. A \"root\" login via SSH and an administrator account to the TYPO3 backend allow unrestricted access to the server and TYPO3. All current TYPO3 LTS-releases are available.</p>                                                    </div>\n                        <div class=\"card-footer\">\n                            <a href=\"#\" class=\"btn btn-primary\"><span class=\"btn-text\">Go to AWS Marketplace</span></a>\n                        </div>\n                    </div>\n                </div>\n                            <div class=\"card-group-element-item\">\n                    <div class=\"card\">\n                                                <div class=\"card-img-top\">\n                            <img src=\"dist/images/placeholder.11a52bcc.png\" alt=\"GitLab\" style=\"aspect-ratio: 2 / 1; object-fit: cover;\">\n                        </div>\n                        <div class=\"card-body\">\n                            <p>Start a TYPO3 project using the official GitLab template. It includes a preconfigured TYPO3 setup with GitLab CI/CD for easy deployment and development.</p>                                                            <p>To use the template, open <a href=\"#\">Create from Template</a> on GitLab.com or path <code>/projects/new#create_from_template</code> on self-hosted GitLab installations. Then search for TYPO3.</p>\n                                <p><a href=\"#\" class=\"small\">Learn more about this template</a></p>\n                                                    </div>\n                        <div class=\"card-footer\">\n                            <a href=\"#\" class=\"btn btn-primary\"><span class=\"btn-text\">View the GitLab Template</span></a>\n                        </div>\n                    </div>\n                </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n            <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    \n            <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The start page of get.typo3.org: the current TYPO3 versions as cards, the\n # versions with extended support and ways to try TYPO3 online. All data comes\n # from the provider \"example/get-start\". The page of get.typo3.org is white\n # (theme.background), so the frames without a color of their own are white\n # here. The placeholder image stands where an image of the application is\n # missing: the key visual, the ELTS logo and the AWS and GitLab images.\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Download TYPO3{% endblock %}\n\n{# From public/assets/Css/additions.css of the application: in a narrow card the two buttons take the whole width #}\n{% block stylesheets %}\n    {{ parent() }}\n    <style>\n        .elts-version-actions { container-type: inline-size; }\n        .elts-version-actions .btn { min-width: max-content; }\n        @container (max-width: 19rem) { .elts-version-actions .btn { width: 100%; } }\n    </style>\n{% endblock %}\n\n{% block body %}\n    {% frame with { color: 'dark', height: 'small', center: true, backgroundImage: asset('bundles/template/images/placeholder.png', 'template') } %}\n        <h1>Build Blazingly&nbsp;Fast, Flexible&nbsp;Websites</h1>\n        <p class=\"lead\">\n            <a href=\"#download\" class=\"btn btn-lg btn-primary\">Download TYPO3</a>\n            <a href=\"#try-online\" class=\"btn btn-lg btn-light\">Try TYPO3</a>\n        </p>\n    {% endframe %}\n\n    {% frame with { id: 'download', color: 'white', center: true, title: 'Current Versions', titleSize: 3 } %}\n    {% endframe %}\n    {% frame with { color: 'white' } %}\n        <div class=\"card-group-element card-group-element-align-left card-group-element-columns-{{ versions|length }}\">\n            {% for version in versions %}\n                <div class=\"card-group-element-item\">\n                    <div class=\"card{{ loop.first ? ' card-inverse' }}\">\n                        <div class=\"card-header\">\n                            <h4 class=\"card-title\">\n                                {{ version.title }}\n                                <span class=\"ms-2 badge rounded-pill bg-{{ version.badgeTone }} fs-6\">{{ version.badge }}*</span>\n                            </h4>\n                        </div>\n                        <div class=\"card-body\">\n                            <p class=\"fs-6 fst-italic pb-1\">* {{ version.hint }}</p>\n                            <p>{{ version.text }}</p>\n                            {% if version.roadmapText is defined %}<p>{{ version.roadmapText }} <a href=\"#\">roadmap</a>.</p>{% endif %}\n                            <ul class=\"list-check\">\n                                {% for feature in version.features %}<li>{{ feature }}</li>{% endfor %}\n                            </ul>\n                            {% if version.alert is defined %}\n                                <div class=\"alert alert-danger\">\n                                    <h2 class=\"h5 alert-heading\">{{ version.alert.title }}</h2>\n                                    <p class=\"mb-0\">{{ version.alert.text }}</p>\n                                </div>\n                            {% endif %}\n                        </div>\n                        <div class=\"card-footer\">\n                            <h5>System requirements</h5>\n                            <ul class=\"list-info\">\n                                {% for requirement in version.requirements %}<li>{{ requirement }}</li>{% endfor %}\n                            </ul>\n                            <a href=\"#\">Detailed list of requirements</a>\n                            {% if version.freeUntil is defined %}\n                                <hr>\n                                <h5>End of support</h5>\n                                <ul class=\"list-unstyled\">\n                                    <li>Free: <strong>{{ version.freeUntil }}</strong></li>\n                                    <li>ELTS: <strong>{{ version.eltsUntil }}</strong></li>\n                                </ul>\n                            {% endif %}\n                            <hr>\n                            <h5>Current version</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Version: <strong>{{ version.latest }}</strong></li>\n                                <li>Released: <strong>{{ version.released }}</strong></li>\n                            </ul>\n                            <a href=\"#\" class=\"btn btn-{{ version.primary ? 'primary' : 'light' }}\">Get version {{ version.major }}</a>\n                        </div>\n                    </div>\n                </div>\n            {% endfor %}\n        </div>\n    {% endframe %}\n\n    {% frame with { id: 'download-elts', color: 'white', rulerBefore: true, center: true, title: 'Past Versions with Extended Long&nbsp;Term&nbsp;Support', titleSize: 3 } %}\n        <p>With TYPO3 CMS, you made the right choice. Now benefit from a total of 7 years of support per version.</p>\n        <p>3 years of free support by the TYPO3 core team and the community.<br>4 further years of vendor support with ELTS by TYPO3 GmbH. <span class=\"text-danger\">*</span></p>\n    {% endframe %}\n    {% frame with { color: 'white' } %}\n        <div class=\"card-group-element card-group-element-align-left card-group-element-columns-{{ eltsVersions|length + 1 }}\">\n            <div class=\"card-group-element-item\">\n                {# Missing: the ELTS logo of the application (assets/Images/elts.svg), in its proportions #}\n                <a href=\"#\"><img src=\"{{ asset('bundles/template/images/placeholder.png', 'template') }}\" class=\"img-fluid\" width=\"200\" style=\"display: block; margin: 0 auto; aspect-ratio: 7 / 9; object-fit: cover;\" alt=\"ELTS\"></a>\n            </div>\n            {% for version in eltsVersions %}\n                <div class=\"card-group-element-item\">\n                    <div class=\"card\">\n                        <div class=\"card-body\">\n                            <h4 class=\"card-title\">{{ version.title }}</h4>\n                        </div>\n                        <div class=\"card-footer\">\n                            <h5>Supported Until</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Free: <strong>{{ version.freeUntil }}</strong></li>\n                                <li>ELTS: <strong>{{ version.eltsUntil }} <span class=\"text-warning\">*</span></strong></li>\n                            </ul>\n                            <hr>\n                            <h5>Current Version</h5>\n                            <ul class=\"list-unstyled\">\n                                <li>Version: <strong>{{ version.latest }}</strong></li>\n                                <li>Release Date: <strong>{{ version.released }}</strong></li>\n                            </ul>\n                            <div class=\"elts-version-actions d-flex gap-2 flex-wrap\">\n                                <a href=\"#\" class=\"btn btn-primary\">Buy ELTS {{ version.major }}</a>\n                                <a href=\"#\" class=\"btn btn-light\">See ELTS {{ version.major }}</a>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            {% endfor %}\n        </div>\n    {% endframe %}\n    {% frame with { color: 'white', indent: true, center: true } %}\n        <p><strong><span class=\"text-warning\">*</span> Extended Long Term Support prolongs security and compliance support for your expired LTS version,\n            and keeps you legally compliant and up-to-date. ELTS support runs for up to 4 years per version (4th year reserved for TYPO3 Partners), starting seamlessly on the day\n            official community support for a given LTS version ends.</strong></p>\n    {% endframe %}\n\n    {% frame with { id: 'try-online', color: 'lighter', indent: true, center: true, title: 'Try it online', titleSize: 3 } %}\n        <p>\n            Want to explore TYPO3 right away without installing anything? In the online demo, you can try out a full\n            TYPO3 installation, access the backend, and even make changes and see the result.\n            All changes will be reset after 30 minutes.\n        </p>\n        <p><a href=\"#\" class=\"btn btn-primary btn-lg\">Go to the TYPO3 online Demo</a></p>\n        <p>\n            Or, install a complete Apache / MySQL / PHP environment with a TYPO3 package remotely as a SaaS/cloud-based\n            infrastructure to get started quickly.\n        </p>\n    {% endframe %}\n    {% frame with { color: 'light' } %}\n        <div class=\"card-group-element card-group-element-align-center card-group-element-columns-3\">\n            {% for option in tryOptions %}\n                <div class=\"card-group-element-item\">\n                    <div class=\"card\">\n                        {# Missing: the image of the application (assets/Images/try/aws.png, gitlab.png), in its proportions #}\n                        <div class=\"card-img-top\">\n                            <img src=\"{{ asset('bundles/template/images/placeholder.png', 'template') }}\" alt=\"{{ option.image }}\" style=\"aspect-ratio: 2 / 1; object-fit: cover;\">\n                        </div>\n                        <div class=\"card-body\">\n                            {% for paragraph in option.paragraphs %}<p>{{ paragraph }}</p>{% endfor %}\n                            {% if option.gitlab is defined %}\n                                <p>To use the template, open <a href=\"#\">Create from Template</a> on GitLab.com or path <code>/projects/new#create_from_template</code> on self-hosted GitLab installations. Then search for TYPO3.</p>\n                                <p><a href=\"#\" class=\"small\">{{ option.learnMore }}</a></p>\n                            {% endif %}\n                        </div>\n                        <div class=\"card-footer\">\n                            <a href=\"#\" class=\"btn btn-primary\"><span class=\"btn-text\">{{ option.action }}</span></a>\n                        </div>\n                    </div>\n                </div>\n            {% endfor %}\n        </div>\n    {% endframe %}\n{% endblock %}\n\n{# get.typo3.org renders this in the footer of the page, see its templates/layout.html.twig #}\n{% block footer %}\n    {% frame with { color: 'primary' } %}\n        <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    {% endframe %}\n    {{ parent() }}\n{% endblock %}", "data": "{\n    \"versions\": [\n        {\n            \"title\": \"TYPO3 14 LTS\",\n            \"major\": 14,\n            \"badge\": \"stable\",\n            \"badgeTone\": \"success\",\n            \"hint\": \"recommended for new projects\",\n            \"text\": \"This is the stable version with long-term support (LTS). We provide free maintenance bug fixes until December 2027 and security updates until June 2029.\",\n            \"features\": [\n                \"Fully Modernized Backend UI\",\n                \"QR Codes & Short Links\",\n                \"Easier Page Creation and Content Workflows\",\n                \"Default Theme: Camino\",\n                \"Guided Translation Workflow\"\n            ],\n            \"requirements\": [\n                \"PHP 8.2, 8.3, 8.4, 8.5\",\n                \"MariaDB 10.4.3+ / MySQL 8.0.17+ / PostgreSQL 10.0+ / SQLite 3.8.3+\",\n                \"Modern browsers\"\n            ],\n            \"freeUntil\": \"2029-06-30\",\n            \"eltsUntil\": \"2032-06-30\",\n            \"latest\": \"14.3.12\",\n            \"released\": \"2026-11-17\",\n            \"primary\": true\n        },\n        {\n            \"title\": \"TYPO3 13 LTS\",\n            \"major\": 13,\n            \"badge\": \"old stable\",\n            \"badgeTone\": \"danger\",\n            \"hint\": \"use for existing projects\",\n            \"text\": \"This is the old stable version with long-term support (LTS). We provide free security updates until December 2027.\",\n            \"features\": [\n                \"Frontend rendering presets\",\n                \"Improved search, redirects and workspaces\",\n                \"Simplified external system integration\",\n                \"Top-modern image rendering\"\n            ],\n            \"requirements\": [\n                \"PHP 8.2, 8.3, 8.4, 8.5\",\n                \"MariaDB 10.4.3+ / MySQL 8.0.17+ / PostgreSQL 10.0+ / SQLite 3.8.3+\",\n                \"Modern browsers\"\n            ],\n            \"freeUntil\": \"2027-12-31\",\n            \"eltsUntil\": \"2030-12-31\",\n            \"latest\": \"13.4.40\",\n            \"released\": \"2026-11-17\",\n            \"primary\": false\n        }\n    ],\n    \"eltsVersions\": [\n        {\n            \"title\": \"TYPO3 12 ELTS\",\n            \"major\": \"12\",\n            \"freeUntil\": \"2026-04-30\",\n            \"eltsUntil\": \"2030-04-30\",\n            \"latest\": \"12.4.52 ELTS\",\n            \"released\": \"2026-11-17\"\n        },\n        {\n            \"title\": \"TYPO3 11 ELTS\",\n            \"major\": \"11\",\n            \"freeUntil\": \"2024-10-31\",\n            \"eltsUntil\": \"2028-10-31\",\n            \"latest\": \"11.5.57 ELTS\",\n            \"released\": \"2026-11-17\"\n        },\n        {\n            \"title\": \"TYPO3 10 ELTS\",\n            \"major\": \"10\",\n            \"freeUntil\": \"2023-04-30\",\n            \"eltsUntil\": \"2027-04-30\",\n            \"latest\": \"10.4.63 ELTS\",\n            \"released\": \"2026-11-17\"\n        }\n    ],\n    \"tryOptions\": [\n        {\n            \"image\": \"AWS\",\n            \"paragraphs\": [\n                \"Ready-to-use machine images with TYPO3 pre-installed and pre-configured. A \\\"root\\\" login via SSH and an administrator account to the TYPO3 backend allow unrestricted access to the server and TYPO3. All current TYPO3 LTS-releases are available.\"\n            ],\n            \"action\": \"Go to AWS Marketplace\"\n        },\n        {\n            \"image\": \"GitLab\",\n            \"paragraphs\": [\n                \"Start a TYPO3 project using the official GitLab template. It includes a preconfigured TYPO3 setup with GitLab CI/CD for easy deployment and development.\"\n            ],\n            \"gitlab\": true,\n            \"learnMore\": \"Learn more about this template\",\n            \"action\": \"View the GitLab Template\"\n        }\n    ]\n}"}},
    render: () => fragment(`
<div class="page-wrapper page-background-lighter">
        <header class="page-header">
            <typo3-universe>
                <!-- Fallback to consume the defined space on loading and no component support -->
                <div style="display: block; height: 44px; background-color: #313131;"></div>
            </typo3-universe>
            <nav class="navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg" role="banner">
                <div class="container">
                    <a class="navbar-brand" href="#">
                        <span class="navbar-brand-text">
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">get.typo3.org</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Start page</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Version download</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release notes</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package form</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                            </ul>
    
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                            <li class="nav-item nav-item-search">
                                                                                                                <a href="#" class="nav-link js-search-dialog-toggle" title="Search" aria-controls="search-dialog" aria-expanded="false">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
            
                    <span class="nav-item-label">Search</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                                            <li class="nav-item dropdown dropdown-hover">
                                                                                                                                                <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
            
            
                    <span class="nav-item-label">Jane Doe</span>
    
            
                </a>

                                                                                                                                                                                                        <div class="dropdown-menu">
                                                                                                                                                                                                                                                                                                                        <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span>
            
                    <span class="nav-item-label">Settings</span>
    
            
                </a>

                            
            
                                                                                                                                                                                                                        <div class="dropdown-divider"></div>
            
                            
            
                                                                                                                                                                                                                                                                                <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-logout"></use></svg></span></span>
            
                    <span class="nav-item-label">Sign out</span>
    
            
                </a>

                            
            
                    
        </div>
    
                    </li>
            
                    
        </ul>
    
                    </div>
                                        <template class="navbar-more-template">
                        <li class="nav-item dropdown navbar-more">
                            <button type="button" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                                <span aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal"></use></svg></span></span></span>
                                <span class="nav-item-label">More</span>
                            </button>
                            <div class="dropdown-menu"></div>
                        </li>
                    </template>
                </div>
            </nav>
            
                                     
    
                    </header>

        <div class="page-main">
                                                    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                                                                                                <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Home">Home</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">Examples</li>
                                    </ol>
    </nav>

                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                                                        
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-small frame-background-dark frame-has-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                            <div class="frame-backgroundimage-container">
                    <div class="frame-backgroundimage frame-backgroundimage-fade" style="background-image: url('dist/images/placeholder.11a52bcc.png');"></div>
                </div>
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                                <h1>Build Blazingly&nbsp;Fast, Flexible&nbsp;Websites</h1>
        <p class="lead">
            <a href="#download" class="btn btn-lg btn-primary">Download TYPO3</a>
            <a href="#try-online" class="btn btn-lg btn-light">Try TYPO3</a>
        </p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="download" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                            <header class="frame-header">
                            <h3>
                                Current Versions
                                <a class="frame-header-permalink" href="#download" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h3>
                        </header>
                                            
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
                                                <div class="card-group-element card-group-element-align-left card-group-element-columns-2">
                            <div class="card-group-element-item">
                    <div class="card card-inverse">
                        <div class="card-header">
                            <h4 class="card-title">
                                TYPO3 14 LTS
                                <span class="ms-2 badge rounded-pill bg-success fs-6">stable*</span>
                            </h4>
                        </div>
                        <div class="card-body">
                            <p class="fs-6 fst-italic pb-1">* recommended for new projects</p>
                            <p>This is the stable version with long-term support (LTS). We provide free maintenance bug fixes until December 2027 and security updates until June 2029.</p>
                                                        <ul class="list-check">
                                <li>Fully Modernized Backend UI</li><li>QR Codes &amp; Short Links</li><li>Easier Page Creation and Content Workflows</li><li>Default Theme: Camino</li><li>Guided Translation Workflow</li>                            </ul>
                                                    </div>
                        <div class="card-footer">
                            <h5>System requirements</h5>
                            <ul class="list-info">
                                <li>PHP 8.2, 8.3, 8.4, 8.5</li><li>MariaDB 10.4.3+ / MySQL 8.0.17+ / PostgreSQL 10.0+ / SQLite 3.8.3+</li><li>Modern browsers</li>                            </ul>
                            <a href="#">Detailed list of requirements</a>
                                                            <hr>
                                <h5>End of support</h5>
                                <ul class="list-unstyled">
                                    <li>Free: <strong>2029-06-30</strong></li>
                                    <li>ELTS: <strong>2032-06-30</strong></li>
                                </ul>
                                                        <hr>
                            <h5>Current version</h5>
                            <ul class="list-unstyled">
                                <li>Version: <strong>14.3.12</strong></li>
                                <li>Released: <strong>2026-11-17</strong></li>
                            </ul>
                            <a href="#" class="btn btn-primary">Get version 14</a>
                        </div>
                    </div>
                </div>
                            <div class="card-group-element-item">
                    <div class="card">
                        <div class="card-header">
                            <h4 class="card-title">
                                TYPO3 13 LTS
                                <span class="ms-2 badge rounded-pill bg-danger fs-6">old stable*</span>
                            </h4>
                        </div>
                        <div class="card-body">
                            <p class="fs-6 fst-italic pb-1">* use for existing projects</p>
                            <p>This is the old stable version with long-term support (LTS). We provide free security updates until December 2027.</p>
                                                        <ul class="list-check">
                                <li>Frontend rendering presets</li><li>Improved search, redirects and workspaces</li><li>Simplified external system integration</li><li>Top-modern image rendering</li>                            </ul>
                                                    </div>
                        <div class="card-footer">
                            <h5>System requirements</h5>
                            <ul class="list-info">
                                <li>PHP 8.2, 8.3, 8.4, 8.5</li><li>MariaDB 10.4.3+ / MySQL 8.0.17+ / PostgreSQL 10.0+ / SQLite 3.8.3+</li><li>Modern browsers</li>                            </ul>
                            <a href="#">Detailed list of requirements</a>
                                                            <hr>
                                <h5>End of support</h5>
                                <ul class="list-unstyled">
                                    <li>Free: <strong>2027-12-31</strong></li>
                                    <li>ELTS: <strong>2030-12-31</strong></li>
                                </ul>
                                                        <hr>
                            <h5>Current version</h5>
                            <ul class="list-unstyled">
                                <li>Version: <strong>13.4.40</strong></li>
                                <li>Released: <strong>2026-11-17</strong></li>
                            </ul>
                            <a href="#" class="btn btn-light">Get version 13</a>
                        </div>
                    </div>
                </div>
                    </div>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="download-elts" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                            <header class="frame-header">
                            <h3>
                                Past Versions with Extended Long&nbsp;Term&nbsp;Support
                                <a class="frame-header-permalink" href="#download-elts" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h3>
                        </header>
                                                <p>With TYPO3 CMS, you made the right choice. Now benefit from a total of 7 years of support per version.</p>
        <p>3 years of free support by the TYPO3 core team and the community.<br>4 further years of vendor support with ELTS by TYPO3 GmbH. <span class="text-danger">*</span></p>
    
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
                                                <div class="card-group-element card-group-element-align-left card-group-element-columns-4">
            <div class="card-group-element-item">
                                <a href="#"><img src="dist/images/placeholder.11a52bcc.png" class="img-fluid" width="200" style="display: block; margin: 0 auto; aspect-ratio: 7 / 9; object-fit: cover;" alt="ELTS"></a>
            </div>
                            <div class="card-group-element-item">
                    <div class="card">
                        <div class="card-body">
                            <h4 class="card-title">TYPO3 12 ELTS</h4>
                        </div>
                        <div class="card-footer">
                            <h5>Supported Until</h5>
                            <ul class="list-unstyled">
                                <li>Free: <strong>2026-04-30</strong></li>
                                <li>ELTS: <strong>2030-04-30 <span class="text-warning">*</span></strong></li>
                            </ul>
                            <hr>
                            <h5>Current Version</h5>
                            <ul class="list-unstyled">
                                <li>Version: <strong>12.4.52 ELTS</strong></li>
                                <li>Release Date: <strong>2026-11-17</strong></li>
                            </ul>
                            <div class="elts-version-actions d-flex gap-2 flex-wrap">
                                <a href="#" class="btn btn-primary">Buy ELTS 12</a>
                                <a href="#" class="btn btn-light">See ELTS 12</a>
                            </div>
                        </div>
                    </div>
                </div>
                            <div class="card-group-element-item">
                    <div class="card">
                        <div class="card-body">
                            <h4 class="card-title">TYPO3 11 ELTS</h4>
                        </div>
                        <div class="card-footer">
                            <h5>Supported Until</h5>
                            <ul class="list-unstyled">
                                <li>Free: <strong>2024-10-31</strong></li>
                                <li>ELTS: <strong>2028-10-31 <span class="text-warning">*</span></strong></li>
                            </ul>
                            <hr>
                            <h5>Current Version</h5>
                            <ul class="list-unstyled">
                                <li>Version: <strong>11.5.57 ELTS</strong></li>
                                <li>Release Date: <strong>2026-11-17</strong></li>
                            </ul>
                            <div class="elts-version-actions d-flex gap-2 flex-wrap">
                                <a href="#" class="btn btn-primary">Buy ELTS 11</a>
                                <a href="#" class="btn btn-light">See ELTS 11</a>
                            </div>
                        </div>
                    </div>
                </div>
                            <div class="card-group-element-item">
                    <div class="card">
                        <div class="card-body">
                            <h4 class="card-title">TYPO3 10 ELTS</h4>
                        </div>
                        <div class="card-footer">
                            <h5>Supported Until</h5>
                            <ul class="list-unstyled">
                                <li>Free: <strong>2023-04-30</strong></li>
                                <li>ELTS: <strong>2027-04-30 <span class="text-warning">*</span></strong></li>
                            </ul>
                            <hr>
                            <h5>Current Version</h5>
                            <ul class="list-unstyled">
                                <li>Version: <strong>10.4.63 ELTS</strong></li>
                                <li>Release Date: <strong>2026-11-17</strong></li>
                            </ul>
                            <div class="elts-version-actions d-flex gap-2 flex-wrap">
                                <a href="#" class="btn btn-primary">Buy ELTS 10</a>
                                <a href="#" class="btn btn-light">See ELTS 10</a>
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
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-white frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                                <p><strong><span class="text-warning">*</span> Extended Long Term Support prolongs security and compliance support for your expired LTS version,
            and keeps you legally compliant and up-to-date. ELTS support runs for up to 4 years per version (4th year reserved for TYPO3 Partners), starting seamlessly on the day
            official community support for a given LTS version ends.</strong></p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="try-online" class="frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                            <header class="frame-header">
                            <h3>
                                Try it online
                                <a class="frame-header-permalink" href="#try-online" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h3>
                        </header>
                                                <p>
            Want to explore TYPO3 right away without installing anything? In the online demo, you can try out a full
            TYPO3 installation, access the backend, and even make changes and see the result.
            All changes will be reset after 30 minutes.
        </p>
        <p><a href="#" class="btn btn-primary btn-lg">Go to the TYPO3 online Demo</a></p>
        <p>
            Or, install a complete Apache / MySQL / PHP environment with a TYPO3 package remotely as a SaaS/cloud-based
            infrastructure to get started quickly.
        </p>
    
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
                                                <div class="card-group-element card-group-element-align-center card-group-element-columns-3">
                            <div class="card-group-element-item">
                    <div class="card">
                                                <div class="card-img-top">
                            <img src="dist/images/placeholder.11a52bcc.png" alt="AWS" style="aspect-ratio: 2 / 1; object-fit: cover;">
                        </div>
                        <div class="card-body">
                            <p>Ready-to-use machine images with TYPO3 pre-installed and pre-configured. A "root" login via SSH and an administrator account to the TYPO3 backend allow unrestricted access to the server and TYPO3. All current TYPO3 LTS-releases are available.</p>                                                    </div>
                        <div class="card-footer">
                            <a href="#" class="btn btn-primary"><span class="btn-text">Go to AWS Marketplace</span></a>
                        </div>
                    </div>
                </div>
                            <div class="card-group-element-item">
                    <div class="card">
                                                <div class="card-img-top">
                            <img src="dist/images/placeholder.11a52bcc.png" alt="GitLab" style="aspect-ratio: 2 / 1; object-fit: cover;">
                        </div>
                        <div class="card-body">
                            <p>Start a TYPO3 project using the official GitLab template. It includes a preconfigured TYPO3 setup with GitLab CI/CD for easy deployment and development.</p>                                                            <p>To use the template, open <a href="#">Create from Template</a> on GitLab.com or path <code>/projects/new#create_from_template</code> on self-hosted GitLab installations. Then search for TYPO3.</p>
                                <p><a href="#" class="small">Learn more about this template</a></p>
                                                    </div>
                        <div class="card-footer">
                            <a href="#" class="btn btn-primary"><span class="btn-text">View the GitLab Template</span></a>
                        </div>
                    </div>
                </div>
                    </div>
    
                </div>
            </div>
        </div>
    </div>
</div>
</main>
                    </div>

        <footer class="page-footer">
                <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card-group-element card-group-element-align-left card-group-element-columns-2">
            <div class="card-group-element-item">
                <p class="lead">Questions about the TYPO3 CMS?</p>
                <a class="btn btn-dark" href="#">Ask the community at TYPO3 Talk</a>
                <a class="btn btn-dark" href="#">Ask at Stack Overflow</a>
            </div>
            <div class="card-group-element-item">
                <p class="lead">Want to contribute to this website or report feedback?</p>
                <a class="btn btn-dark" href="#">Go to our GitHub repository</a>
            </div>
        </div>
    
                </div>
            </div>
        </div>
    </div>
</div>
            <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                
        
    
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
                                                        <ul class="page-footer-social">
                    <li>
                        <a class="page-footer-social-link" href="https://www.facebook.com/typo3" title="Follow us on Facebook">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.instagram.com/typo3_official" title="Follow us on Instagram">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.linkedin.com/company/typo3-gmbh" title="Follow us on LinkedIn">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://youtube.com/typo3" title="Follow us on YouTube">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://bsky.app/profile/typo3.com" title="Follow us on BlueSky">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://typo3.social/@typo3" title="Follow us on Mastodon">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon"></use></svg></span></span>
                        </a>
                    </li>
                </ul>
                <div class="page-footer-meta">
                    <div class="page-footer-copyright">
                        <span>© 2026 <a href="https://typo3.com" target="_blank">TYPO3 GmbH</a>.</span>
                    </div>
                    <div class="page-footer-menu">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                    <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/privacy-policy" class="nav-link">
            
            
                    <span class="nav-item-label">Privacy Policy</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/legal-notice" class="nav-link">
            
            
                    <span class="nav-item-label">Legal Notice</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://support.typo3.com" class="nav-link">
            
            
                    <span class="nav-item-label">Feedback</span>
    
            
                </a>

                            
                    </li>
            
                    
        </ul>
    
                    </div>
                </div>
            
                </div>
            </div>
        </div>
    </div>
</div>
        </footer>
    </div>
`),
};

export const VersionDownload = {
    name: "Version download",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">get.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Start page</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Version download</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release notes</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package form</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">    \n    <div class=\"frame frame-layout-default frame-size-default frame-height-small frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                                <h1>TYPO3 9 (9.5.10)</h1>\n        <p class=\"lead\">Aut commodi quos quas enim accusantium.[SUBTITLE]</p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <form action=\"#\">\n            <div class=\"row\">\n                <div class=\"col-sm-auto\">\n                    <div class=\"input-group\">\n                        <span class=\"input-group-text\">TYPO3 9</span>\n                        <select class=\"form-control form-select\" aria-label=\"Choose a different version\">\n                            <option>Choose a different version</option>\n                                                            <option value=\"10\">TYPO3 10</option>\n                                                            <option value=\"9\">TYPO3 9</option>\n                                                            <option value=\"8\">TYPO3 8</option>\n                                                            <option value=\"6.2\">TYPO3 6.2</option>\n                                                    </select>\n                    </div>\n                </div>\n                <div class=\"col-sm-auto mt-2 mt-sm-0\">\n                    <a href=\"#\" class=\"btn btn-primary\">All v9 Releases</a>\n                </div>\n            </div>\n        </form>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"get\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h1>\n                                Get TYPO3 9.5.10\n                                <a class=\"frame-header-permalink\" href=\"#get\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h1>\n                        </header>\n                                            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"release-information\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Release Information\n                                <a class=\"frame-header-permalink\" href=\"#release-information\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>Architecto molestias ipsum error id beatae sequi praesentium. Magnam tempora doloremque illum quia. Qui cumque quidem sapiente voluptas debitis nobis a.[DESCRIPTION]</p>\n        <ul class=\"list-link\">\n            <li><a href=\"#\">Release Notes</a></li>\n            <li><a href=\"#\">Download README (incl. signatures)</a></li>\n        </ul>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"version-download\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Download\n                                <a class=\"frame-header-permalink\" href=\"#version-download\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <div class=\"accordion\" id=\"accordion-download\">\n                            <div class=\"accordion-item card\">\n        <div class=\"accordion-header card-header\" id=\"accordion-heading-ddev\">\n            <h4 class=\"accordion-title\">\n                <a href=\"#accordion-ddev\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordion-download\" aria-expanded=\"false\" aria-controls=\"accordion-ddev\">\n                    <span class=\"accordion-title-link-text\">Set up a new project via DDEV and Composer<br><small>Highly recommended local development environment</small></span>\n                    <span class=\"accordion-title-link-state\"></span>\n                </a>\n            </h4>\n        </div>\n        <div id=\"accordion-ddev\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordion-heading-ddev\" data-bs-parent=\"#accordion-download\">\n            <div class=\"accordion-body card-body\">\n                <div class=\"accordion-content\">\n                    <div class=\"accordion-content-item accordion-content-text\">\n                                        <p><a href=\"#\">DDEV</a> simplifies integrating the power and consistency of containerization into your workflows. Set up environments in minutes; switch contexts and projects quickly and easily; speed your time to deployment. DDEV handles the complexity. You get on with the valuable part of your job.</p>\n                <p><b>Before proceeding, make sure your DDEV installation is up-to-date.</b></p>\n                <p>In a new project folder using your favorite shell, run these lines:</p>\n                <pre><code>ddev config --project-type='typo3' --docroot='public' --php-version='7.4' --webserver-type='apache-fpm' --web-environment='TYPO3_CONTEXT=Development'\nddev composer create-project --no-install \"typo3/cms-base-distribution:^9.5\"\nddev composer install\nddev typo3 install:setup\nddev launch /typo3/</code></pre>\n                <div class=\"alert alert-warning\" role=\"alert\">\n                    <p class=\"font-weight-bold\">Important note for Git Bash users on Windows using the default terminal MSYS2, don't forget to prepend winpty to interactive commands:</p>\n                    <pre><code>winpty ddev typo3 install:setup</code></pre>\n                </div>\n                <p>If you are experienced with Composer you can create your own composer.json and select the needed packages of TYPO3 via the <a href=\"#\">Composer Helper</a>. Instead of the <code>ddev composer create</code> command above, run the command created with the Composer Helper prepended with <code>ddev</code>. E.g.:</p>\n                <pre><code>ddev config --project-type='typo3' --docroot='public' --php-version='7.4' --webserver-type='apache-fpm' --web-environment='TYPO3_CONTEXT=Development'\nddev composer require \"typo3/cms-core:^9.5\" \"typo3/minimal:^9.5\" ...\nddev typo3 install:setup (if the TYPO3 Console is installed)\nddev launch /typo3/</code></pre>\n            \n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n                            <div class=\"accordion-item card\">\n        <div class=\"accordion-header card-header\" id=\"accordion-heading-composer\">\n            <h4 class=\"accordion-title\">\n                <a href=\"#accordion-composer\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordion-download\" aria-expanded=\"false\" aria-controls=\"accordion-composer\">\n                    <span class=\"accordion-title-link-text\">Set up a new project via Composer<br><small>Using the command line</small></span>\n                    <span class=\"accordion-title-link-state\"></span>\n                </a>\n            </h4>\n        </div>\n        <div id=\"accordion-composer\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordion-heading-composer\" data-bs-parent=\"#accordion-download\">\n            <div class=\"accordion-body card-body\">\n                <div class=\"accordion-content\">\n                    <div class=\"accordion-content-item accordion-content-text\">\n                                        <pre><code>composer create-project \"typo3/cms-base-distribution:^9.5\" my-new-project</code></pre>\n                <p>If you are experienced with Composer you can create your own composer.json and select the needed packages of TYPO3 via the <a href=\"#\">Composer Helper</a>.</p>\n            \n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n                            <div class=\"accordion-item card\">\n        <div class=\"accordion-header card-header\" id=\"accordion-heading-curl\">\n            <h4 class=\"accordion-title\">\n                <a href=\"#accordion-curl\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordion-download\" aria-expanded=\"false\" aria-controls=\"accordion-curl\">\n                    <span class=\"accordion-title-link-text\">Download via wget/curl<br><small>Useful directly on your server</small></span>\n                    <span class=\"accordion-title-link-state\"></span>\n                </a>\n            </h4>\n        </div>\n        <div id=\"accordion-curl\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordion-heading-curl\" data-bs-parent=\"#accordion-download\">\n            <div class=\"accordion-body card-body\">\n                <div class=\"accordion-content\">\n                    <div class=\"accordion-content-item accordion-content-text\">\n                                        <strong>Using wget</strong>\n                <pre>wget --content-disposition https://get.typo3.org.ddev.site/9.5.10</pre>\n                <strong>Using cURL (e.g., when wget fails with SSL error)</strong>\n                <pre>curl -L -o typo3_src.tgz https://get.typo3.org.ddev.site/9.5.10</pre>\n                <p>In case you are encountering SSL warnings (host name mismatch), please make sure that you are using a client that supports Server Name Indication (SNI). This especially affects old versions of wget (before version 1.14).</p>\n            \n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n                            <div class=\"accordion-item card\">\n        <div class=\"accordion-header card-header\" id=\"accordion-heading-git\">\n            <h4 class=\"accordion-title\">\n                <a href=\"#accordion-git\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordion-download\" aria-expanded=\"false\" aria-controls=\"accordion-git\">\n                    <span class=\"accordion-title-link-text\">Download from Source (GIT)<br><small>For developing on TYPO3 Core (e.g. bugfixes)</small></span>\n                    <span class=\"accordion-title-link-state\"></span>\n                </a>\n            </h4>\n        </div>\n        <div id=\"accordion-git\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordion-heading-git\" data-bs-parent=\"#accordion-download\">\n            <div class=\"accordion-body card-body\">\n                <div class=\"accordion-content\">\n                    <div class=\"accordion-content-item accordion-content-text\">\n                                        <pre>git clone https://github.com/typo3/typo3</pre>\n                <p>See also: <a href=\"#\">TYPO3 contribution quick start: Get ready to contribute to TYPO3 in under 30 minutes!</a></p>\n            \n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n                            <div class=\"accordion-item card\">\n        <div class=\"accordion-header card-header\" id=\"accordion-heading-zip\">\n            <h4 class=\"accordion-title\">\n                <a href=\"#accordion-zip\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordion-download\" aria-expanded=\"false\" aria-controls=\"accordion-zip\">\n                    <span class=\"accordion-title-link-text\">Package Download (tar.gz, zip, signatures)<br><small>The <em>classic</em> way</small></span>\n                    <span class=\"accordion-title-link-state\"></span>\n                </a>\n            </h4>\n        </div>\n        <div id=\"accordion-zip\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordion-heading-zip\" data-bs-parent=\"#accordion-download\">\n            <div class=\"accordion-body card-body\">\n                <div class=\"accordion-content\">\n                    <div class=\"accordion-content-item accordion-content-text\">\n                                        <ul class=\"list-link\">\n                    <li><a href=\"#\">get.typo3.org.ddev.site/9.5.10/tar.gz</a></li><li><a href=\"#\">get.typo3.org.ddev.site/9.5.10/zip</a></li><li><a href=\"#\">get.typo3.org.ddev.site/9.5.10/tar.gz.sig - GPG signature</a></li><li><a href=\"#\">get.typo3.org.ddev.site/9.5.10/zip.sig - GPG signature</a></li>                </ul>\n            \n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"system-requirements\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                System Requirements\n                                <a class=\"frame-header-permalink\" href=\"#system-requirements\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>For more information and installation instructions read the <a href=\"#\">Installation guide</a>.</p>\n        <div class=\"card\">\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                                                    <tr>\n                                <th scope=\"row\">Operating System</th>\n                                <td>Linux, Microsoft Windows or macOS (this also includes hosting on all common cloud environments)</td>\n                            </tr>\n                                                    <tr>\n                                <th scope=\"row\">Webserver</th>\n                                <td>Apache httpd, Nginx, Microsoft IIS, Caddy Server</td>\n                            </tr>\n                                                    <tr>\n                                <th scope=\"row\">Supported Browsers</th>\n                                <td>Chrome (latest)</td>\n                            </tr>\n                                                    <tr>\n                                <th scope=\"row\">Database</th>\n                                <td>MariaDB &gt;= 10.0.0 &lt;= 10.2.26<br>Microsoft SQL Server<br>MySQL &gt;= 5.5 &lt;= 5.7<br>PostgreSQL<br>SQLite</td>\n                            </tr>\n                                                    <tr>\n                                <th scope=\"row\">Hardware</th>\n                                <td>RAM &gt;= 256 MB</td>\n                            </tr>\n                                                    <tr>\n                                <th scope=\"row\">PHP</th>\n                                <td>PHP &gt;= 7.2 &lt;= 7.4</td>\n                            </tr>\n                                            </tbody>\n                </table>\n            </div>\n        </div>\n        <p>TYPO3 has been tested to work on the platforms listed above. Further setups are conceivable. <a href=\"#\">Let us know</a> which components we should add to the list.</p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"package-checksums\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Checksums of TYPO3 9.5.10\n                                <a class=\"frame-header-permalink\" href=\"#package-checksums\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                            <h3>SHA256</h3>\n            <pre>8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a typo3_src-9.5.10.tar.gz\n8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a typo3_src-9.5.10.zip</pre>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"package-signatures\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Package Signatures\n                                <a class=\"frame-header-permalink\" href=\"#package-signatures\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>\n            TYPO3 Release Packages (the downloadable tarballs and zip files) as well as Git tags are signed using PGP\n            signatures during the automated release process. Besides that, MD5 and SHA2-256 hashes are being generated for\n            these files. Find more details on verifying signatures and hashes in the <a href=\"#\">infrastructure guide</a>.\n        </p>\n        <p><a href=\"#\">Download GPG signed release README.md file</a></p>\n        <p>Example of verifying integrity of tar.gz package of current release:</p>\n        <pre>wget --content-disposition https://get.typo3.org.ddev.site/9.5.10/tar.gz\nwget --content-disposition https://get.typo3.org.ddev.site/9.5.10/tar.gz.sig\ngpg --verify typo3_src-9.5.10.tar.gz.sig typo3_src-9.5.10.tar.gz</pre>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The download page of one TYPO3 release on get.typo3.org: release\n # information, ways to download, requirements, checksums and signatures. All\n # data comes from the provider \"example/get-version\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Download TYPO3 {{ current.release }}{% endblock %}\n\n{% macro step(id, title, subtitle, content, open = false) %}\n    <div class=\"accordion-item card\">\n        <div class=\"accordion-header card-header\" id=\"accordion-heading-{{ id }}\">\n            <h4 class=\"accordion-title\">\n                <a href=\"#accordion-{{ id }}\" class=\"accordion-title-link{{ open ? '' : ' collapsed' }}\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordion-download\" aria-expanded=\"{{ open ? 'true' : 'false' }}\" aria-controls=\"accordion-{{ id }}\">\n                    <span class=\"accordion-title-link-text\">{{ title }}<br><small>{{ subtitle|raw }}</small></span>\n                    <span class=\"accordion-title-link-state\"></span>\n                </a>\n            </h4>\n        </div>\n        <div id=\"accordion-{{ id }}\" class=\"accordion-collapse collapse{{ open ? ' show' : '' }}\" aria-labelledby=\"accordion-heading-{{ id }}\" data-bs-parent=\"#accordion-download\">\n            <div class=\"accordion-body card-body\">\n                <div class=\"accordion-content\">\n                    <div class=\"accordion-content-item accordion-content-text\">\n                        {{ content }}\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n{% endmacro %}\n\n{% block body %}\n    {% import _self as ui %}\n\n    {% frame with { color: 'dark', height: 'small', center: true } %}\n        <h1>{{ current.title }} ({{ current.release }})</h1>\n        <p class=\"lead\">{{ current.subtitle }}</p>\n    {% endframe %}\n\n    {% frame with { color: 'lighter', size: 'small' } %}\n        <form action=\"#\">\n            <div class=\"row\">\n                <div class=\"col-sm-auto\">\n                    <div class=\"input-group\">\n                        <span class=\"input-group-text\">{{ current.title }}</span>\n                        <select class=\"form-control form-select\" aria-label=\"Choose a different version\">\n                            <option>Choose a different version</option>\n                            {% for version in activeVersions %}\n                                <option value=\"{{ version.version }}\">{{ version.title }}</option>\n                            {% endfor %}\n                        </select>\n                    </div>\n                </div>\n                <div class=\"col-sm-auto mt-2 mt-sm-0\">\n                    <a href=\"#\" class=\"btn btn-primary\">All v{{ current.major }} Releases</a>\n                </div>\n            </div>\n        </form>\n    {% endframe %}\n\n    {% frame with { id: 'get', title: 'Get TYPO3 ' ~ current.release, titleSize: 1 } %}\n    {% endframe %}\n\n    {% frame with { id: 'release-information', title: 'Release Information' } %}\n        <p>{{ current.description }}</p>\n        <ul class=\"list-link\">\n            <li><a href=\"#\">Release Notes</a></li>\n            <li><a href=\"#\">Download README (incl. signatures)</a></li>\n        </ul>\n    {% endframe %}\n\n    {% frame with { id: 'version-download', title: 'Download' } %}\n        <div class=\"accordion\" id=\"accordion-download\">\n            {% set body_ddev %}\n                <p><a href=\"#\">DDEV</a> simplifies integrating the power and consistency of containerization into your workflows. Set up environments in minutes; switch contexts and projects quickly and easily; speed your time to deployment. DDEV handles the complexity. You get on with the valuable part of your job.</p>\n                <p><b>Before proceeding, make sure your DDEV installation is up-to-date.</b></p>\n                <p>In a new project folder using your favorite shell, run these lines:</p>\n                <pre><code>{{ current.ddevConfig }}\nddev composer create-project --no-install \"typo3/cms-base-distribution:{{ current.constraint }}\"\nddev composer install\nddev typo3 install:setup\nddev launch /typo3/</code></pre>\n                <div class=\"alert alert-warning\" role=\"alert\">\n                    <p class=\"font-weight-bold\">Important note for Git Bash users on Windows using the default terminal MSYS2, don't forget to prepend winpty to interactive commands:</p>\n                    <pre><code>winpty ddev typo3 install:setup</code></pre>\n                </div>\n                <p>If you are experienced with Composer you can create your own composer.json and select the needed packages of TYPO3 via the <a href=\"#\">Composer Helper</a>. Instead of the <code>ddev composer create</code> command above, run the command created with the Composer Helper prepended with <code>ddev</code>. E.g.:</p>\n                <pre><code>{{ current.ddevConfig }}\nddev composer require \"typo3/cms-core:{{ current.constraint }}\" \"typo3/minimal:{{ current.constraint }}\" ...\nddev typo3 install:setup (if the TYPO3 Console is installed)\nddev launch /typo3/</code></pre>\n            {% endset %}\n            {{ ui.step('ddev', 'Set up a new project via DDEV and Composer', 'Highly recommended local development environment', body_ddev) }}\n            {% set body_composer %}\n                <pre><code>composer create-project \"typo3/cms-base-distribution:{{ current.constraint }}\" my-new-project</code></pre>\n                <p>If you are experienced with Composer you can create your own composer.json and select the needed packages of TYPO3 via the <a href=\"#\">Composer Helper</a>.</p>\n            {% endset %}\n            {{ ui.step('composer', 'Set up a new project via Composer', 'Using the command line', body_composer) }}\n            {% set body_curl %}\n                <strong>Using wget</strong>\n                <pre>wget --content-disposition {{ current.baseUrl }}/{{ current.release }}</pre>\n                <strong>Using cURL (e.g., when wget fails with SSL error)</strong>\n                <pre>curl -L -o typo3_src.tgz {{ current.baseUrl }}/{{ current.release }}</pre>\n                <p>In case you are encountering SSL warnings (host name mismatch), please make sure that you are using a client that supports Server Name Indication (SNI). This especially affects old versions of wget (before version 1.14).</p>\n            {% endset %}\n            {{ ui.step('curl', 'Download via wget/curl', 'Useful directly on your server', body_curl) }}\n            {% set body_git %}\n                <pre>git clone https://github.com/typo3/typo3</pre>\n                <p>See also: <a href=\"#\">TYPO3 contribution quick start: Get ready to contribute to TYPO3 in under 30 minutes!</a></p>\n            {% endset %}\n            {{ ui.step('git', 'Download from Source (GIT)', 'For developing on TYPO3 Core (e.g. bugfixes)', body_git) }}\n            {% set body_zip %}\n                <ul class=\"list-link\">\n                    {% for link in current.packages %}<li><a href=\"#\">{{ link }}</a></li>{% endfor %}\n                </ul>\n            {% endset %}\n            {{ ui.step('zip', 'Package Download (tar.gz, zip, signatures)', 'The <em>classic</em> way', body_zip) }}\n        </div>\n    {% endframe %}\n\n    {% frame with { id: 'system-requirements', color: 'lighter', title: 'System Requirements' } %}\n        <p>For more information and installation instructions read the <a href=\"#\">Installation guide</a>.</p>\n        <div class=\"card\">\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                        {% for label, value in requirements %}\n                            <tr>\n                                <th scope=\"row\">{{ label }}</th>\n                                <td>{{ value|map(line => line|e)|join('<br>')|raw }}</td>\n                            </tr>\n                        {% endfor %}\n                    </tbody>\n                </table>\n            </div>\n        </div>\n        <p>TYPO3 has been tested to work on the platforms listed above. Further setups are conceivable. <a href=\"#\">Let us know</a> which components we should add to the list.</p>\n    {% endframe %}\n\n    {% frame with { id: 'package-checksums', title: 'Checksums of TYPO3 ' ~ current.release } %}\n        {% for algorithm, sums in checksums %}\n            <h3>{{ algorithm }}</h3>\n            <pre>{{ sums.tar }} typo3_src-{{ current.release }}.tar.gz\n{{ sums.zip }} typo3_src-{{ current.release }}.zip</pre>\n        {% endfor %}\n    {% endframe %}\n\n    {% frame with { id: 'package-signatures', title: 'Package Signatures' } %}\n        <p>\n            TYPO3 Release Packages (the downloadable tarballs and zip files) as well as Git tags are signed using PGP\n            signatures during the automated release process. Besides that, MD5 and SHA2-256 hashes are being generated for\n            these files. Find more details on verifying signatures and hashes in the <a href=\"#\">infrastructure guide</a>.\n        </p>\n        <p><a href=\"#\">Download GPG signed release README.md file</a></p>\n        <p>Example of verifying integrity of tar.gz package of current release:</p>\n        <pre>wget --content-disposition {{ current.baseUrl }}/{{ current.release }}/tar.gz\nwget --content-disposition {{ current.baseUrl }}/{{ current.release }}/tar.gz.sig\ngpg --verify typo3_src-{{ current.release }}.tar.gz.sig typo3_src-{{ current.release }}.tar.gz</pre>\n    {% endframe %}\n\n    {% frame with { color: 'primary' } %}\n        <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"current\": {\n        \"major\": 9,\n        \"constraint\": \"^9.5\",\n        \"release\": \"9.5.10\",\n        \"title\": \"TYPO3 9\",\n        \"subtitle\": \"Aut commodi quos quas enim accusantium.[SUBTITLE]\",\n        \"description\": \"Architecto molestias ipsum error id beatae sequi praesentium. Magnam tempora doloremque illum quia. Qui cumque quidem sapiente voluptas debitis nobis a.[DESCRIPTION]\",\n        \"baseUrl\": \"https://get.typo3.org.ddev.site\",\n        \"packages\": [\n            \"get.typo3.org.ddev.site/9.5.10/tar.gz\",\n            \"get.typo3.org.ddev.site/9.5.10/zip\",\n            \"get.typo3.org.ddev.site/9.5.10/tar.gz.sig - GPG signature\",\n            \"get.typo3.org.ddev.site/9.5.10/zip.sig - GPG signature\"\n        ],\n        \"ddevConfig\": \"ddev config --project-type='typo3' --docroot='public' --php-version='7.4' --webserver-type='apache-fpm' --web-environment='TYPO3_CONTEXT=Development'\"\n    },\n    \"activeVersions\": [\n        {\n            \"version\": 10,\n            \"title\": \"TYPO3 10\"\n        },\n        {\n            \"version\": 9,\n            \"title\": \"TYPO3 9\"\n        },\n        {\n            \"version\": 8,\n            \"title\": \"TYPO3 8\"\n        },\n        {\n            \"version\": \"6.2\",\n            \"title\": \"TYPO3 6.2\"\n        }\n    ],\n    \"requirements\": {\n        \"Operating System\": [\n            \"Linux, Microsoft Windows or macOS (this also includes hosting on all common cloud environments)\"\n        ],\n        \"Webserver\": [\n            \"Apache httpd, Nginx, Microsoft IIS, Caddy Server\"\n        ],\n        \"Supported Browsers\": [\n            \"Chrome (latest)\"\n        ],\n        \"Database\": [\n            \"MariaDB >= 10.0.0 <= 10.2.26\",\n            \"Microsoft SQL Server\",\n            \"MySQL >= 5.5 <= 5.7\",\n            \"PostgreSQL\",\n            \"SQLite\"\n        ],\n        \"Hardware\": [\n            \"RAM >= 256 MB\"\n        ],\n        \"PHP\": [\n            \"PHP >= 7.2 <= 7.4\"\n        ]\n    },\n    \"checksums\": {\n        \"SHA256\": {\n            \"tar\": \"8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a\",\n            \"zip\": \"8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a\"\n        }\n    }\n}"}},
    render: () => fragment(`
<div class="page-wrapper page-background-lighter">
        <header class="page-header">
            <typo3-universe>
                <!-- Fallback to consume the defined space on loading and no component support -->
                <div style="display: block; height: 44px; background-color: #313131;"></div>
            </typo3-universe>
            <nav class="navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg" role="banner">
                <div class="container">
                    <a class="navbar-brand" href="#">
                        <span class="navbar-brand-text">
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">get.typo3.org</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Start page</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Version download</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release notes</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package form</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                            </ul>
    
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                            <li class="nav-item nav-item-search">
                                                                                                                <a href="#" class="nav-link js-search-dialog-toggle" title="Search" aria-controls="search-dialog" aria-expanded="false">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
            
                    <span class="nav-item-label">Search</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                                            <li class="nav-item dropdown dropdown-hover">
                                                                                                                                                <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
            
            
                    <span class="nav-item-label">Jane Doe</span>
    
            
                </a>

                                                                                                                                                                                                        <div class="dropdown-menu">
                                                                                                                                                                                                                                                                                                                        <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span>
            
                    <span class="nav-item-label">Settings</span>
    
            
                </a>

                            
            
                                                                                                                                                                                                                        <div class="dropdown-divider"></div>
            
                            
            
                                                                                                                                                                                                                                                                                <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-logout"></use></svg></span></span>
            
                    <span class="nav-item-label">Sign out</span>
    
            
                </a>

                            
            
                    
        </div>
    
                    </li>
            
                    
        </ul>
    
                    </div>
                                        <template class="navbar-more-template">
                        <li class="nav-item dropdown navbar-more">
                            <button type="button" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                                <span aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal"></use></svg></span></span></span>
                                <span class="nav-item-label">More</span>
                            </button>
                            <div class="dropdown-menu"></div>
                        </li>
                    </template>
                </div>
            </nav>
            
                                     
    
                    </header>

        <div class="page-main">
                                                    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                                                                                                <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Home">Home</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">Examples</li>
                                    </ol>
    </nav>

                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                                                        
            
                        <main class="page-main-content">    
    <div class="frame frame-layout-default frame-size-default frame-height-small frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                                <h1>TYPO3 9 (9.5.10)</h1>
        <p class="lead">Aut commodi quos quas enim accusantium.[SUBTITLE]</p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <form action="#">
            <div class="row">
                <div class="col-sm-auto">
                    <div class="input-group">
                        <span class="input-group-text">TYPO3 9</span>
                        <select class="form-control form-select" aria-label="Choose a different version">
                            <option>Choose a different version</option>
                                                            <option value="10">TYPO3 10</option>
                                                            <option value="9">TYPO3 9</option>
                                                            <option value="8">TYPO3 8</option>
                                                            <option value="6.2">TYPO3 6.2</option>
                                                    </select>
                    </div>
                </div>
                <div class="col-sm-auto mt-2 mt-sm-0">
                    <a href="#" class="btn btn-primary">All v9 Releases</a>
                </div>
            </div>
        </form>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="get" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h1>
                                Get TYPO3 9.5.10
                                <a class="frame-header-permalink" href="#get" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h1>
                        </header>
                                            
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="release-information" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Release Information
                                <a class="frame-header-permalink" href="#release-information" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>Architecto molestias ipsum error id beatae sequi praesentium. Magnam tempora doloremque illum quia. Qui cumque quidem sapiente voluptas debitis nobis a.[DESCRIPTION]</p>
        <ul class="list-link">
            <li><a href="#">Release Notes</a></li>
            <li><a href="#">Download README (incl. signatures)</a></li>
        </ul>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="version-download" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Download
                                <a class="frame-header-permalink" href="#version-download" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <div class="accordion" id="accordion-download">
                            <div class="accordion-item card">
        <div class="accordion-header card-header" id="accordion-heading-ddev">
            <h4 class="accordion-title">
                <a href="#accordion-ddev" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordion-download" aria-expanded="false" aria-controls="accordion-ddev">
                    <span class="accordion-title-link-text">Set up a new project via DDEV and Composer<br><small>Highly recommended local development environment</small></span>
                    <span class="accordion-title-link-state"></span>
                </a>
            </h4>
        </div>
        <div id="accordion-ddev" class="accordion-collapse collapse" aria-labelledby="accordion-heading-ddev" data-bs-parent="#accordion-download">
            <div class="accordion-body card-body">
                <div class="accordion-content">
                    <div class="accordion-content-item accordion-content-text">
                                        <p><a href="#">DDEV</a> simplifies integrating the power and consistency of containerization into your workflows. Set up environments in minutes; switch contexts and projects quickly and easily; speed your time to deployment. DDEV handles the complexity. You get on with the valuable part of your job.</p>
                <p><b>Before proceeding, make sure your DDEV installation is up-to-date.</b></p>
                <p>In a new project folder using your favorite shell, run these lines:</p>
                <pre><code>ddev config --project-type='typo3' --docroot='public' --php-version='7.4' --webserver-type='apache-fpm' --web-environment='TYPO3_CONTEXT=Development'
ddev composer create-project --no-install "typo3/cms-base-distribution:^9.5"
ddev composer install
ddev typo3 install:setup
ddev launch /typo3/</code></pre>
                <div class="alert alert-warning" role="alert">
                    <p class="font-weight-bold">Important note for Git Bash users on Windows using the default terminal MSYS2, don't forget to prepend winpty to interactive commands:</p>
                    <pre><code>winpty ddev typo3 install:setup</code></pre>
                </div>
                <p>If you are experienced with Composer you can create your own composer.json and select the needed packages of TYPO3 via the <a href="#">Composer Helper</a>. Instead of the <code>ddev composer create</code> command above, run the command created with the Composer Helper prepended with <code>ddev</code>. E.g.:</p>
                <pre><code>ddev config --project-type='typo3' --docroot='public' --php-version='7.4' --webserver-type='apache-fpm' --web-environment='TYPO3_CONTEXT=Development'
ddev composer require "typo3/cms-core:^9.5" "typo3/minimal:^9.5" ...
ddev typo3 install:setup (if the TYPO3 Console is installed)
ddev launch /typo3/</code></pre>
            
                    </div>
                </div>
            </div>
        </div>
    </div>

                            <div class="accordion-item card">
        <div class="accordion-header card-header" id="accordion-heading-composer">
            <h4 class="accordion-title">
                <a href="#accordion-composer" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordion-download" aria-expanded="false" aria-controls="accordion-composer">
                    <span class="accordion-title-link-text">Set up a new project via Composer<br><small>Using the command line</small></span>
                    <span class="accordion-title-link-state"></span>
                </a>
            </h4>
        </div>
        <div id="accordion-composer" class="accordion-collapse collapse" aria-labelledby="accordion-heading-composer" data-bs-parent="#accordion-download">
            <div class="accordion-body card-body">
                <div class="accordion-content">
                    <div class="accordion-content-item accordion-content-text">
                                        <pre><code>composer create-project "typo3/cms-base-distribution:^9.5" my-new-project</code></pre>
                <p>If you are experienced with Composer you can create your own composer.json and select the needed packages of TYPO3 via the <a href="#">Composer Helper</a>.</p>
            
                    </div>
                </div>
            </div>
        </div>
    </div>

                            <div class="accordion-item card">
        <div class="accordion-header card-header" id="accordion-heading-curl">
            <h4 class="accordion-title">
                <a href="#accordion-curl" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordion-download" aria-expanded="false" aria-controls="accordion-curl">
                    <span class="accordion-title-link-text">Download via wget/curl<br><small>Useful directly on your server</small></span>
                    <span class="accordion-title-link-state"></span>
                </a>
            </h4>
        </div>
        <div id="accordion-curl" class="accordion-collapse collapse" aria-labelledby="accordion-heading-curl" data-bs-parent="#accordion-download">
            <div class="accordion-body card-body">
                <div class="accordion-content">
                    <div class="accordion-content-item accordion-content-text">
                                        <strong>Using wget</strong>
                <pre>wget --content-disposition https://get.typo3.org.ddev.site/9.5.10</pre>
                <strong>Using cURL (e.g., when wget fails with SSL error)</strong>
                <pre>curl -L -o typo3_src.tgz https://get.typo3.org.ddev.site/9.5.10</pre>
                <p>In case you are encountering SSL warnings (host name mismatch), please make sure that you are using a client that supports Server Name Indication (SNI). This especially affects old versions of wget (before version 1.14).</p>
            
                    </div>
                </div>
            </div>
        </div>
    </div>

                            <div class="accordion-item card">
        <div class="accordion-header card-header" id="accordion-heading-git">
            <h4 class="accordion-title">
                <a href="#accordion-git" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordion-download" aria-expanded="false" aria-controls="accordion-git">
                    <span class="accordion-title-link-text">Download from Source (GIT)<br><small>For developing on TYPO3 Core (e.g. bugfixes)</small></span>
                    <span class="accordion-title-link-state"></span>
                </a>
            </h4>
        </div>
        <div id="accordion-git" class="accordion-collapse collapse" aria-labelledby="accordion-heading-git" data-bs-parent="#accordion-download">
            <div class="accordion-body card-body">
                <div class="accordion-content">
                    <div class="accordion-content-item accordion-content-text">
                                        <pre>git clone https://github.com/typo3/typo3</pre>
                <p>See also: <a href="#">TYPO3 contribution quick start: Get ready to contribute to TYPO3 in under 30 minutes!</a></p>
            
                    </div>
                </div>
            </div>
        </div>
    </div>

                            <div class="accordion-item card">
        <div class="accordion-header card-header" id="accordion-heading-zip">
            <h4 class="accordion-title">
                <a href="#accordion-zip" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordion-download" aria-expanded="false" aria-controls="accordion-zip">
                    <span class="accordion-title-link-text">Package Download (tar.gz, zip, signatures)<br><small>The <em>classic</em> way</small></span>
                    <span class="accordion-title-link-state"></span>
                </a>
            </h4>
        </div>
        <div id="accordion-zip" class="accordion-collapse collapse" aria-labelledby="accordion-heading-zip" data-bs-parent="#accordion-download">
            <div class="accordion-body card-body">
                <div class="accordion-content">
                    <div class="accordion-content-item accordion-content-text">
                                        <ul class="list-link">
                    <li><a href="#">get.typo3.org.ddev.site/9.5.10/tar.gz</a></li><li><a href="#">get.typo3.org.ddev.site/9.5.10/zip</a></li><li><a href="#">get.typo3.org.ddev.site/9.5.10/tar.gz.sig - GPG signature</a></li><li><a href="#">get.typo3.org.ddev.site/9.5.10/zip.sig - GPG signature</a></li>                </ul>
            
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

    <div id="system-requirements" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                System Requirements
                                <a class="frame-header-permalink" href="#system-requirements" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>For more information and installation instructions read the <a href="#">Installation guide</a>.</p>
        <div class="card">
            <div class="datatable">
                <table class="datatable-table">
                    <tbody>
                                                    <tr>
                                <th scope="row">Operating System</th>
                                <td>Linux, Microsoft Windows or macOS (this also includes hosting on all common cloud environments)</td>
                            </tr>
                                                    <tr>
                                <th scope="row">Webserver</th>
                                <td>Apache httpd, Nginx, Microsoft IIS, Caddy Server</td>
                            </tr>
                                                    <tr>
                                <th scope="row">Supported Browsers</th>
                                <td>Chrome (latest)</td>
                            </tr>
                                                    <tr>
                                <th scope="row">Database</th>
                                <td>MariaDB &gt;= 10.0.0 &lt;= 10.2.26<br>Microsoft SQL Server<br>MySQL &gt;= 5.5 &lt;= 5.7<br>PostgreSQL<br>SQLite</td>
                            </tr>
                                                    <tr>
                                <th scope="row">Hardware</th>
                                <td>RAM &gt;= 256 MB</td>
                            </tr>
                                                    <tr>
                                <th scope="row">PHP</th>
                                <td>PHP &gt;= 7.2 &lt;= 7.4</td>
                            </tr>
                                            </tbody>
                </table>
            </div>
        </div>
        <p>TYPO3 has been tested to work on the platforms listed above. Further setups are conceivable. <a href="#">Let us know</a> which components we should add to the list.</p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="package-checksums" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Checksums of TYPO3 9.5.10
                                <a class="frame-header-permalink" href="#package-checksums" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                            <h3>SHA256</h3>
            <pre>8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a typo3_src-9.5.10.tar.gz
8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a typo3_src-9.5.10.zip</pre>
            
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="package-signatures" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Package Signatures
                                <a class="frame-header-permalink" href="#package-signatures" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>
            TYPO3 Release Packages (the downloadable tarballs and zip files) as well as Git tags are signed using PGP
            signatures during the automated release process. Besides that, MD5 and SHA2-256 hashes are being generated for
            these files. Find more details on verifying signatures and hashes in the <a href="#">infrastructure guide</a>.
        </p>
        <p><a href="#">Download GPG signed release README.md file</a></p>
        <p>Example of verifying integrity of tar.gz package of current release:</p>
        <pre>wget --content-disposition https://get.typo3.org.ddev.site/9.5.10/tar.gz
wget --content-disposition https://get.typo3.org.ddev.site/9.5.10/tar.gz.sig
gpg --verify typo3_src-9.5.10.tar.gz.sig typo3_src-9.5.10.tar.gz</pre>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card-group-element card-group-element-align-left card-group-element-columns-2">
            <div class="card-group-element-item">
                <p class="lead">Questions about the TYPO3 CMS?</p>
                <a class="btn btn-dark" href="#">Ask the community at TYPO3 Talk</a>
                <a class="btn btn-dark" href="#">Ask at Stack Overflow</a>
            </div>
            <div class="card-group-element-item">
                <p class="lead">Want to contribute to this website or report feedback?</p>
                <a class="btn btn-dark" href="#">Go to our GitHub repository</a>
            </div>
        </div>
    
                </div>
            </div>
        </div>
    </div>
</div>
</main>
                    </div>

        <footer class="page-footer">
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                
        
    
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
                                                        <ul class="page-footer-social">
                    <li>
                        <a class="page-footer-social-link" href="https://www.facebook.com/typo3" title="Follow us on Facebook">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.instagram.com/typo3_official" title="Follow us on Instagram">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.linkedin.com/company/typo3-gmbh" title="Follow us on LinkedIn">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://youtube.com/typo3" title="Follow us on YouTube">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://bsky.app/profile/typo3.com" title="Follow us on BlueSky">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://typo3.social/@typo3" title="Follow us on Mastodon">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon"></use></svg></span></span>
                        </a>
                    </li>
                </ul>
                <div class="page-footer-meta">
                    <div class="page-footer-copyright">
                        <span>© 2026 <a href="https://typo3.com" target="_blank">TYPO3 GmbH</a>.</span>
                    </div>
                    <div class="page-footer-menu">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                    <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/privacy-policy" class="nav-link">
            
            
                    <span class="nav-item-label">Privacy Policy</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/legal-notice" class="nav-link">
            
            
                    <span class="nav-item-label">Legal Notice</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://support.typo3.com" class="nav-link">
            
            
                    <span class="nav-item-label">Feedback</span>
    
            
                </a>

                            
                    </li>
            
                    
        </ul>
    
                    </div>
                </div>
            
                </div>
            </div>
        </div>
    </div>
</div>
        </footer>
    </div>
`),
};

export const ReleaseList = {
    name: "Release list",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">get.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Start page</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Version download</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Release list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release notes</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package form</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-small frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                                <h1>TYPO3 9</h1>\n        <p class=\"lead\">Aut commodi quos quas enim accusantium.[SUBTITLE]</p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <form action=\"#\">\n            <div class=\"row\">\n                <div class=\"col-sm-auto\">\n                    <div class=\"input-group\">\n                        <span class=\"input-group-text\">TYPO3 9</span>\n                        <select class=\"form-control form-select\" aria-label=\"Choose a different version\">\n                            <option>Choose a different version</option>\n                                                            <option value=\"10\">TYPO3 10</option>\n                                                            <option value=\"9\">TYPO3 9</option>\n                                                            <option value=\"8\">TYPO3 8</option>\n                                                            <option value=\"6.2\">TYPO3 6.2</option>\n                                                    </select>\n                    </div>\n                </div>\n                \n            </div>\n        </form>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"releases-list\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                List of Releases for TYPO3 9\n                                <a class=\"frame-header-permalink\" href=\"#releases-list\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <div class=\"card\">\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                        <tr>\n                            <th>Version</th>\n                            <th>Date</th>\n                            <th>Type</th>\n                            <th></th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                                                    <tr class=\"datatable-severity-danger\">\n                                <th data-type=\"title\">9.5.10</th>\n                                <td>04.11.2028</td>\n                                <td>security</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">9.5.5</th>\n                                <td>04.08.2027</td>\n                                <td>regular</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr class=\"datatable-severity-danger\">\n                                <th data-type=\"title\">9.5.0</th>\n                                <td>04.05.2026</td>\n                                <td>security</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">9.3.2</th>\n                                <td>04.11.2026</td>\n                                <td>development</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">9.2.8</th>\n                                <td>04.05.2028</td>\n                                <td>regular</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr class=\"datatable-severity-danger\">\n                                <th data-type=\"title\">9.2.3</th>\n                                <td>04.02.2027</td>\n                                <td>security</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">9.1.6</th>\n                                <td>04.11.2027</td>\n                                <td>development</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">9.1.4</th>\n                                <td>04.05.2027</td>\n                                <td>development</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">9.1.1</th>\n                                <td>04.08.2026</td>\n                                <td>development</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr class=\"datatable-severity-danger\">\n                                <th data-type=\"title\">9.0.11</th>\n                                <td>04.02.2029</td>\n                                <td>security</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">9.0.9</th>\n                                <td>04.08.2028</td>\n                                <td>development</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">9.0.7</th>\n                                <td>04.02.2028</td>\n                                <td>regular</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                            </tbody>\n                </table>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The list of all releases of one TYPO3 version on get.typo3.org. Security\n # releases are marked in the table. All data comes from the provider\n # \"example/get-releases\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}List of releases for TYPO3 v{{ current.major }}{% endblock %}\n\n{% block body %}\n    {% frame with { color: 'dark', height: 'small', center: true } %}\n        <h1>{{ current.title }}</h1>\n        <p class=\"lead\">{{ current.subtitle }}</p>\n    {% endframe %}\n\n    {% frame with { color: 'lighter', size: 'small' } %}\n        <form action=\"#\">\n            <div class=\"row\">\n                <div class=\"col-sm-auto\">\n                    <div class=\"input-group\">\n                        <span class=\"input-group-text\">{{ current.title }}</span>\n                        <select class=\"form-control form-select\" aria-label=\"Choose a different version\">\n                            <option>Choose a different version</option>\n                            {% for version in activeVersions %}\n                                <option value=\"{{ version.version }}\">{{ version.title }}</option>\n                            {% endfor %}\n                        </select>\n                    </div>\n                </div>\n\n            </div>\n        </form>\n    {% endframe %}\n\n    {% frame with { id: 'releases-list', title: 'List of Releases for ' ~ current.title } %}\n        <div class=\"card\">\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                        <tr>\n                            <th>Version</th>\n                            <th>Date</th>\n                            <th>Type</th>\n                            <th></th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                        {% for release in releases %}\n                            <tr{% if release.type == 'security' %} class=\"datatable-severity-danger\"{% endif %}>\n                                <th data-type=\"title\">{{ release.version }}</th>\n                                <td>{{ release.date }}</td>\n                                <td>{{ release.type }}</td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Release Notes\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Release Notes</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Download\" href=\"#\">\n                                        <span class=\"datatable-action-label\">Download</span>\n                                    </a>\n                                </td>\n                            </tr>\n                        {% endfor %}\n                    </tbody>\n                </table>\n            </div>\n        </div>\n    {% endframe %}\n\n    {% frame with { color: 'primary' } %}\n        <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"current\": {\n        \"major\": 9,\n        \"title\": \"TYPO3 9\",\n        \"subtitle\": \"Aut commodi quos quas enim accusantium.[SUBTITLE]\"\n    },\n    \"activeVersions\": [\n        {\n            \"version\": 10,\n            \"title\": \"TYPO3 10\"\n        },\n        {\n            \"version\": 9,\n            \"title\": \"TYPO3 9\"\n        },\n        {\n            \"version\": 8,\n            \"title\": \"TYPO3 8\"\n        },\n        {\n            \"version\": \"6.2\",\n            \"title\": \"TYPO3 6.2\"\n        }\n    ],\n    \"releases\": [\n        {\n            \"version\": \"9.5.10\",\n            \"date\": \"04.11.2028\",\n            \"type\": \"security\"\n        },\n        {\n            \"version\": \"9.5.5\",\n            \"date\": \"04.08.2027\",\n            \"type\": \"regular\"\n        },\n        {\n            \"version\": \"9.5.0\",\n            \"date\": \"04.05.2026\",\n            \"type\": \"security\"\n        },\n        {\n            \"version\": \"9.3.2\",\n            \"date\": \"04.11.2026\",\n            \"type\": \"development\"\n        },\n        {\n            \"version\": \"9.2.8\",\n            \"date\": \"04.05.2028\",\n            \"type\": \"regular\"\n        },\n        {\n            \"version\": \"9.2.3\",\n            \"date\": \"04.02.2027\",\n            \"type\": \"security\"\n        },\n        {\n            \"version\": \"9.1.6\",\n            \"date\": \"04.11.2027\",\n            \"type\": \"development\"\n        },\n        {\n            \"version\": \"9.1.4\",\n            \"date\": \"04.05.2027\",\n            \"type\": \"development\"\n        },\n        {\n            \"version\": \"9.1.1\",\n            \"date\": \"04.08.2026\",\n            \"type\": \"development\"\n        },\n        {\n            \"version\": \"9.0.11\",\n            \"date\": \"04.02.2029\",\n            \"type\": \"security\"\n        },\n        {\n            \"version\": \"9.0.9\",\n            \"date\": \"04.08.2028\",\n            \"type\": \"development\"\n        },\n        {\n            \"version\": \"9.0.7\",\n            \"date\": \"04.02.2028\",\n            \"type\": \"regular\"\n        }\n    ]\n}"}},
    render: () => fragment(`
<div class="page-wrapper page-background-lighter">
        <header class="page-header">
            <typo3-universe>
                <!-- Fallback to consume the defined space on loading and no component support -->
                <div style="display: block; height: 44px; background-color: #313131;"></div>
            </typo3-universe>
            <nav class="navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg" role="banner">
                <div class="container">
                    <a class="navbar-brand" href="#">
                        <span class="navbar-brand-text">
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">get.typo3.org</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Start page</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Version download</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Release list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release notes</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package form</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                            </ul>
    
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                            <li class="nav-item nav-item-search">
                                                                                                                <a href="#" class="nav-link js-search-dialog-toggle" title="Search" aria-controls="search-dialog" aria-expanded="false">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
            
                    <span class="nav-item-label">Search</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                                            <li class="nav-item dropdown dropdown-hover">
                                                                                                                                                <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
            
            
                    <span class="nav-item-label">Jane Doe</span>
    
            
                </a>

                                                                                                                                                                                                        <div class="dropdown-menu">
                                                                                                                                                                                                                                                                                                                        <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span>
            
                    <span class="nav-item-label">Settings</span>
    
            
                </a>

                            
            
                                                                                                                                                                                                                        <div class="dropdown-divider"></div>
            
                            
            
                                                                                                                                                                                                                                                                                <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-logout"></use></svg></span></span>
            
                    <span class="nav-item-label">Sign out</span>
    
            
                </a>

                            
            
                    
        </div>
    
                    </li>
            
                    
        </ul>
    
                    </div>
                                        <template class="navbar-more-template">
                        <li class="nav-item dropdown navbar-more">
                            <button type="button" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                                <span aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal"></use></svg></span></span></span>
                                <span class="nav-item-label">More</span>
                            </button>
                            <div class="dropdown-menu"></div>
                        </li>
                    </template>
                </div>
            </nav>
            
                                     
    
                    </header>

        <div class="page-main">
                                                    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                                                                                                <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Home">Home</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">Examples</li>
                                    </ol>
    </nav>

                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                                                        
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-small frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                                <h1>TYPO3 9</h1>
        <p class="lead">Aut commodi quos quas enim accusantium.[SUBTITLE]</p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <form action="#">
            <div class="row">
                <div class="col-sm-auto">
                    <div class="input-group">
                        <span class="input-group-text">TYPO3 9</span>
                        <select class="form-control form-select" aria-label="Choose a different version">
                            <option>Choose a different version</option>
                                                            <option value="10">TYPO3 10</option>
                                                            <option value="9">TYPO3 9</option>
                                                            <option value="8">TYPO3 8</option>
                                                            <option value="6.2">TYPO3 6.2</option>
                                                    </select>
                    </div>
                </div>
                
            </div>
        </form>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="releases-list" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                List of Releases for TYPO3 9
                                <a class="frame-header-permalink" href="#releases-list" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <div class="card">
            <div class="datatable">
                <table class="datatable-table">
                    <thead>
                        <tr>
                            <th>Version</th>
                            <th>Date</th>
                            <th>Type</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                                                    <tr class="datatable-severity-danger">
                                <th data-type="title">9.5.10</th>
                                <td>04.11.2028</td>
                                <td>security</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">9.5.5</th>
                                <td>04.08.2027</td>
                                <td>regular</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr class="datatable-severity-danger">
                                <th data-type="title">9.5.0</th>
                                <td>04.05.2026</td>
                                <td>security</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">9.3.2</th>
                                <td>04.11.2026</td>
                                <td>development</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">9.2.8</th>
                                <td>04.05.2028</td>
                                <td>regular</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr class="datatable-severity-danger">
                                <th data-type="title">9.2.3</th>
                                <td>04.02.2027</td>
                                <td>security</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">9.1.6</th>
                                <td>04.11.2027</td>
                                <td>development</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">9.1.4</th>
                                <td>04.05.2027</td>
                                <td>development</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">9.1.1</th>
                                <td>04.08.2026</td>
                                <td>development</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr class="datatable-severity-danger">
                                <th data-type="title">9.0.11</th>
                                <td>04.02.2029</td>
                                <td>security</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">9.0.9</th>
                                <td>04.08.2028</td>
                                <td>development</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">9.0.7</th>
                                <td>04.02.2028</td>
                                <td>regular</td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Release Notes" href="#">
                                        <span class="datatable-action-label">Release Notes</span>
                                    </a>
                                    <a class="datatable-action" title="Download" href="#">
                                        <span class="datatable-action-label">Download</span>
                                    </a>
                                </td>
                            </tr>
                                            </tbody>
                </table>
            </div>
        </div>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card-group-element card-group-element-align-left card-group-element-columns-2">
            <div class="card-group-element-item">
                <p class="lead">Questions about the TYPO3 CMS?</p>
                <a class="btn btn-dark" href="#">Ask the community at TYPO3 Talk</a>
                <a class="btn btn-dark" href="#">Ask at Stack Overflow</a>
            </div>
            <div class="card-group-element-item">
                <p class="lead">Want to contribute to this website or report feedback?</p>
                <a class="btn btn-dark" href="#">Go to our GitHub repository</a>
            </div>
        </div>
    
                </div>
            </div>
        </div>
    </div>
</div>
</main>
                    </div>

        <footer class="page-footer">
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                
        
    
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
                                                        <ul class="page-footer-social">
                    <li>
                        <a class="page-footer-social-link" href="https://www.facebook.com/typo3" title="Follow us on Facebook">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.instagram.com/typo3_official" title="Follow us on Instagram">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.linkedin.com/company/typo3-gmbh" title="Follow us on LinkedIn">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://youtube.com/typo3" title="Follow us on YouTube">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://bsky.app/profile/typo3.com" title="Follow us on BlueSky">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://typo3.social/@typo3" title="Follow us on Mastodon">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon"></use></svg></span></span>
                        </a>
                    </li>
                </ul>
                <div class="page-footer-meta">
                    <div class="page-footer-copyright">
                        <span>© 2026 <a href="https://typo3.com" target="_blank">TYPO3 GmbH</a>.</span>
                    </div>
                    <div class="page-footer-menu">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                    <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/privacy-policy" class="nav-link">
            
            
                    <span class="nav-item-label">Privacy Policy</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/legal-notice" class="nav-link">
            
            
                    <span class="nav-item-label">Legal Notice</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://support.typo3.com" class="nav-link">
            
            
                    <span class="nav-item-label">Feedback</span>
    
            
                </a>

                            
                    </li>
            
                    
        </ul>
    
                    </div>
                </div>
            
                </div>
            </div>
        </div>
    </div>
</div>
        </footer>
    </div>
`),
};

export const ReleaseNotes = {
    name: "Release notes",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">get.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Start page</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Version download</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Release notes</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package form</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-small frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                                <h1>TYPO3 9.5.10</h1>\n        <p class=\"lead\">Release Notes</p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <form action=\"#\">\n            <div class=\"row\">\n                <div class=\"col-sm-auto\">\n                    <div class=\"input-group\">\n                        <span class=\"input-group-text\">Version 9.5.10</span>\n                        <select class=\"form-control form-select\" aria-label=\"Go to another version\">\n                            <option>Go to another version</option>\n                                                            <optgroup label=\"10\">\n                                                                            <option value=\"10.0.5\">10.0.5</option>\n                                                                            <option value=\"10.0.4\">10.0.4</option>\n                                                                            <option value=\"10.0.3\">10.0.3</option>\n                                                                            <option value=\"10.0.2\">10.0.2</option>\n                                                                            <option value=\"10.0.1\">10.0.1</option>\n                                                                            <option value=\"10.0.0\">10.0.0</option>\n                                                                    </optgroup>\n                                                            <optgroup label=\"9\">\n                                                                            <option value=\"9.5.10\">9.5.10</option>\n                                                                            <option value=\"9.5.5\">9.5.5</option>\n                                                                            <option value=\"9.5.0\">9.5.0</option>\n                                                                            <option value=\"9.3.2\">9.3.2</option>\n                                                                            <option value=\"9.2.8\">9.2.8</option>\n                                                                            <option value=\"9.2.3\">9.2.3</option>\n                                                                            <option value=\"9.1.6\">9.1.6</option>\n                                                                            <option value=\"9.1.4\">9.1.4</option>\n                                                                            <option value=\"9.1.1\">9.1.1</option>\n                                                                            <option value=\"9.0.11\">9.0.11</option>\n                                                                            <option value=\"9.0.9\">9.0.9</option>\n                                                                            <option value=\"9.0.7\">9.0.7</option>\n                                                                    </optgroup>\n                                                            <optgroup label=\"8\">\n                                                                            <option value=\"8.7.16 ELTS\">8.7.16 ELTS</option>\n                                                                            <option value=\"8.6.11\">8.6.11</option>\n                                                                            <option value=\"8.6.9\">8.6.9</option>\n                                                                            <option value=\"8.5.8\">8.5.8</option>\n                                                                            <option value=\"8.5.6\">8.5.6</option>\n                                                                            <option value=\"8.4.7\">8.4.7</option>\n                                                                            <option value=\"8.4.2\">8.4.2</option>\n                                                                            <option value=\"8.3.14 ELTS\">8.3.14 ELTS</option>\n                                                                            <option value=\"8.3.3\">8.3.3</option>\n                                                                            <option value=\"8.2.17 ELTS\">8.2.17 ELTS</option>\n                                                                            <option value=\"8.2.12 ELTS\">8.2.12 ELTS</option>\n                                                                            <option value=\"8.2.1\">8.2.1</option>\n                                                                            <option value=\"8.1.5\">8.1.5</option>\n                                                                            <option value=\"8.0.15 ELTS\">8.0.15 ELTS</option>\n                                                                            <option value=\"8.0.13 ELTS\">8.0.13 ELTS</option>\n                                                                            <option value=\"8.0.10\">8.0.10</option>\n                                                                            <option value=\"8.0.4\">8.0.4</option>\n                                                                            <option value=\"8.0.0\">8.0.0</option>\n                                                                    </optgroup>\n                                                            <optgroup label=\"7\">\n                                                                            <option value=\"7.6.12 ELTS\">7.6.12 ELTS</option>\n                                                                            <option value=\"7.6.9\">7.6.9</option>\n                                                                            <option value=\"7.6.5\">7.6.5</option>\n                                                                            <option value=\"7.5.7\">7.5.7</option>\n                                                                            <option value=\"7.5.3\">7.5.3</option>\n                                                                            <option value=\"7.5.0\">7.5.0</option>\n                                                                            <option value=\"7.4.17 ELTS\">7.4.17 ELTS</option>\n                                                                            <option value=\"7.4.1\">7.4.1</option>\n                                                                            <option value=\"7.3.23 ELTS\">7.3.23 ELTS</option>\n                                                                            <option value=\"7.3.22 ELTS\">7.3.22 ELTS</option>\n                                                                            <option value=\"7.3.14 ELTS\">7.3.14 ELTS</option>\n                                                                            <option value=\"7.2.19 ELTS\">7.2.19 ELTS</option>\n                                                                            <option value=\"7.2.18 ELTS\">7.2.18 ELTS</option>\n                                                                            <option value=\"7.2.16 ELTS\">7.2.16 ELTS</option>\n                                                                            <option value=\"7.1.21 ELTS\">7.1.21 ELTS</option>\n                                                                            <option value=\"7.1.20 ELTS\">7.1.20 ELTS</option>\n                                                                            <option value=\"7.1.15 ELTS\">7.1.15 ELTS</option>\n                                                                            <option value=\"7.1.13 ELTS\">7.1.13 ELTS</option>\n                                                                            <option value=\"7.1.8\">7.1.8</option>\n                                                                            <option value=\"7.1.6\">7.1.6</option>\n                                                                            <option value=\"7.0.11\">7.0.11</option>\n                                                                            <option value=\"7.0.10\">7.0.10</option>\n                                                                            <option value=\"7.0.4\">7.0.4</option>\n                                                                            <option value=\"7.0.2\">7.0.2</option>\n                                                                    </optgroup>\n                                                            <optgroup label=\"6.2\">\n                                                                            <option value=\"6.2.23 ELTS\">6.2.23 ELTS</option>\n                                                                            <option value=\"6.2.22 ELTS\">6.2.22 ELTS</option>\n                                                                            <option value=\"6.2.21 ELTS\">6.2.21 ELTS</option>\n                                                                            <option value=\"6.2.20 ELTS\">6.2.20 ELTS</option>\n                                                                            <option value=\"6.2.19 ELTS\">6.2.19 ELTS</option>\n                                                                            <option value=\"6.2.18 ELTS\">6.2.18 ELTS</option>\n                                                                            <option value=\"6.2.17 ELTS\">6.2.17 ELTS</option>\n                                                                            <option value=\"6.2.16 ELTS\">6.2.16 ELTS</option>\n                                                                            <option value=\"6.2.15 ELTS\">6.2.15 ELTS</option>\n                                                                            <option value=\"6.2.14 ELTS\">6.2.14 ELTS</option>\n                                                                            <option value=\"6.2.13 ELTS\">6.2.13 ELTS</option>\n                                                                            <option value=\"6.2.12 ELTS\">6.2.12 ELTS</option>\n                                                                            <option value=\"6.2.11\">6.2.11</option>\n                                                                            <option value=\"6.2.10\">6.2.10</option>\n                                                                            <option value=\"6.2.9\">6.2.9</option>\n                                                                            <option value=\"6.2.8\">6.2.8</option>\n                                                                            <option value=\"6.2.7\">6.2.7</option>\n                                                                            <option value=\"6.2.6\">6.2.6</option>\n                                                                            <option value=\"6.2.5\">6.2.5</option>\n                                                                            <option value=\"6.2.4\">6.2.4</option>\n                                                                            <option value=\"6.2.3\">6.2.3</option>\n                                                                            <option value=\"6.2.2\">6.2.2</option>\n                                                                            <option value=\"6.2.1\">6.2.1</option>\n                                                                            <option value=\"6.2.0\">6.2.0</option>\n                                                                    </optgroup>\n                                                            <optgroup label=\"4.5\">\n                                                                            <option value=\"4.5.23 ELTS\">4.5.23 ELTS</option>\n                                                                            <option value=\"4.5.22 ELTS\">4.5.22 ELTS</option>\n                                                                            <option value=\"4.5.21 ELTS\">4.5.21 ELTS</option>\n                                                                            <option value=\"4.5.20 ELTS\">4.5.20 ELTS</option>\n                                                                            <option value=\"4.5.19 ELTS\">4.5.19 ELTS</option>\n                                                                            <option value=\"4.5.18 ELTS\">4.5.18 ELTS</option>\n                                                                            <option value=\"4.5.17 ELTS\">4.5.17 ELTS</option>\n                                                                            <option value=\"4.5.16 ELTS\">4.5.16 ELTS</option>\n                                                                            <option value=\"4.5.15 ELTS\">4.5.15 ELTS</option>\n                                                                            <option value=\"4.5.14 ELTS\">4.5.14 ELTS</option>\n                                                                            <option value=\"4.5.13 ELTS\">4.5.13 ELTS</option>\n                                                                            <option value=\"4.5.12 ELTS\">4.5.12 ELTS</option>\n                                                                            <option value=\"4.5.11\">4.5.11</option>\n                                                                            <option value=\"4.5.10\">4.5.10</option>\n                                                                            <option value=\"4.5.9\">4.5.9</option>\n                                                                            <option value=\"4.5.8\">4.5.8</option>\n                                                                            <option value=\"4.5.7\">4.5.7</option>\n                                                                            <option value=\"4.5.6\">4.5.6</option>\n                                                                            <option value=\"4.5.5\">4.5.5</option>\n                                                                            <option value=\"4.5.4\">4.5.4</option>\n                                                                            <option value=\"4.5.3\">4.5.3</option>\n                                                                            <option value=\"4.5.2\">4.5.2</option>\n                                                                            <option value=\"4.5.1\">4.5.1</option>\n                                                                            <option value=\"4.5.0\">4.5.0</option>\n                                                                    </optgroup>\n                                                    </select>\n                    </div>\n                </div>\n            </div>\n        </form>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"release-notes\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h1>\n                                Release Notes for TYPO3 CMS 9.5.10\n                                <a class=\"frame-header-permalink\" href=\"#release-notes\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h1>\n                        </header>\n                                                <p>This document contains information about TYPO3 CMS 9.5.10 which was released on 04.11.2028.</p>\n        <p><a href=\"#\" class=\"btn btn-primary\">Get TYPO3 9.5.10 now</a></p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n            <div id=\"news\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                News\n                                <a class=\"frame-header-permalink\" href=\"#news\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                    <p>Dolore a unde itaque odio. Id cupiditate ipsum nulla et qui officiis. Voluptatem sint rem asperiores sed accusamus. Reiciendis qui quibusdam qui sequi autem. Officia nesciunt asperiores facilis est quia. Asperiores est aspernatur dolorem ut quidem ut fugiat. Asperiores et quia suscipit alias voluptatem.</p>\n            <p><a href=\"#\" class=\"btn btn-primary\">Read TYPO3 9.5.10 Release News</a></p>\n        \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    \n            <div id=\"package-checksums\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Checksums of TYPO3 9.5.10\n                                <a class=\"frame-header-permalink\" href=\"#package-checksums\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                                    <h3>SHA256</h3>\n                <pre>8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a typo3_src-9.5.10.tar.gz\n8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a typo3_src-9.5.10.zip</pre>\n                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n        <div id=\"package-signatures\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Package Signatures\n                                <a class=\"frame-header-permalink\" href=\"#package-signatures\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                    <p>\n                TYPO3 Release Packages (the downloadable tarballs and zip files) as well as Git tags are signed using PGP\n                signatures during the automated release process. Besides that, MD5 and SHA2-256 hashes are being generated for\n                these files. Find more details on verifying signatures and hashes in the <a href=\"#\">infrastructure guide</a>.\n            </p>\n            <p><a href=\"#\">Download GPG signed release README.md file</a></p>\n            <p>Example of verifying integrity of tar.gz package of current release:</p>\n            <pre>wget --content-disposition https://get.typo3.org.ddev.site/9.5.10/tar.gz\nwget --content-disposition https://get.typo3.org.ddev.site/9.5.10/tar.gz.sig\ngpg --verify typo3_src-9.5.10.tar.gz.sig typo3_src-9.5.10.tar.gz</pre>\n        \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    \n    <div id=\"upgrading\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Upgrading\n                                <a class=\"frame-header-permalink\" href=\"#upgrading\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <p>Eius distinctio minima unde culpa.</p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"changes\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Changes\n                                <a class=\"frame-header-permalink\" href=\"#changes\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <ul class=\"change-list\">\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-release\">[RELEASE]</span>\n                    <span class=\"change-list-subject\">Atque expedita voluptates optio. (thanks to Oren Ebert)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-task\">[TASK]</span>\n                    <span class=\"change-list-subject\">Dolorum voluptatum laudantium quas harum repellendus et. (thanks to Arnold Adams)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-task\">[TASK]</span>\n                    <span class=\"change-list-subject\">Earum autem a adipisci. (thanks to Sedrick Breitenberg)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-feature\">[FEATURE]</span>\n                    <span class=\"change-list-subject\">Est est perspiciatis optio tempore similique sit molestiae commodi. (thanks to Emie Jaskolski)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-bugfix\">[BUGFIX]</span>\n                    <span class=\"change-list-subject\">Unde ab sint. (thanks to Miss Alessandra Orn III)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-task\">[TASK]</span>\n                    <span class=\"change-list-subject\">Error veniam animi sint voluptates. (thanks to Janae Douglas V)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-feature\">[FEATURE]</span>\n                    <span class=\"change-list-subject\">Qui repellendus numquam rem. (thanks to Paula Moore)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-bugfix\">[BUGFIX]</span>\n                    <span class=\"change-list-subject\">Ut perferendis sed id repellendus quia. (thanks to Antonetta Rau)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-task\">[TASK]</span>\n                    <span class=\"change-list-subject\">Non nobis vitae illum nulla est laudantium ut. (thanks to Yasmine Crona)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-task\">[TASK]</span>\n                    <span class=\"change-list-subject\">Ut accusamus sunt ducimus. (thanks to Eden Feil)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-feature\">[FEATURE]</span>\n                    <span class=\"change-list-subject\">Officiis dolorum ducimus voluptates distinctio quibusdam aliquid perspiciatis non molestias dignissimos voluptas. (thanks to Mr. Ibrahim Jakubowski MD)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-feature\">[FEATURE]</span>\n                    <span class=\"change-list-subject\">Maiores et reiciendis quo. (thanks to Dr. Okey Tremblay)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-feature\">[FEATURE]</span>\n                    <span class=\"change-list-subject\">Ullam doloremque corporis rem architecto ea inventore. (thanks to Wayne Hills)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-bugfix\">[BUGFIX]</span>\n                    <span class=\"change-list-subject\">Nulla alias natus quas dolor dolores. (thanks to Kaelyn Jenkins)</span>\n                </li>\n                            <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">2019-10-30</span>\n                    <code class=\"change-list-hash\">7254d67918</code>\n                    <span class=\"tag-label tag-label-task\">[TASK]</span>\n                    <span class=\"change-list-subject\">Eum hic sint nesciunt et fugiat ullam. (thanks to Christian Feest MD)</span>\n                </li>\n                    </ul>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The release notes of one TYPO3 release on get.typo3.org: a hero with a\n # version selector, the notes with news and upgrading hints and the list of\n # changes. All data comes from the provider \"example/get-releasenotes\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Release Notes {{ current.release }}{% endblock %}\n\n{% block body %}\n    {% frame with { color: 'dark', height: 'small', center: true } %}\n        <h1>TYPO3 {{ current.release }}</h1>\n        <p class=\"lead\">Release Notes</p>\n    {% endframe %}\n\n    {% frame with { color: 'lighter', size: 'small' } %}\n        <form action=\"#\">\n            <div class=\"row\">\n                <div class=\"col-sm-auto\">\n                    <div class=\"input-group\">\n                        <span class=\"input-group-text\">Version {{ current.release }}</span>\n                        <select class=\"form-control form-select\" aria-label=\"Go to another version\">\n                            <option>Go to another version</option>\n                            {% for group, versions in versionGroups %}\n                                <optgroup label=\"{{ group }}\">\n                                    {% for version in versions %}\n                                        <option value=\"{{ version }}\">{{ version }}</option>\n                                    {% endfor %}\n                                </optgroup>\n                            {% endfor %}\n                        </select>\n                    </div>\n                </div>\n            </div>\n        </form>\n    {% endframe %}\n\n    {% frame with { id: 'release-notes', title: 'Release Notes for TYPO3 CMS ' ~ current.release, titleSize: 1 } %}\n        <p>This document contains information about TYPO3 CMS {{ current.release }} which was released on {{ current.date }}.</p>\n        <p><a href=\"#\" class=\"btn btn-primary\">Get TYPO3 {{ current.release }} now</a></p>\n    {% endframe %}\n\n    {% if news is defined %}\n        {% frame with { id: 'news', title: 'News' } %}\n            <p>{{ news.text }}</p>\n            <p><a href=\"#\" class=\"btn btn-primary\">{{ news.action }}</a></p>\n        {% endframe %}\n    {% endif %}\n\n    {% if checksums is defined %}\n        {% frame with { id: 'package-checksums', title: 'Checksums of TYPO3 ' ~ current.release } %}\n            {% for algorithm, sums in checksums %}\n                <h3>{{ algorithm }}</h3>\n                <pre>{{ sums.tar }} typo3_src-{{ current.release }}.tar.gz\n{{ sums.zip }} typo3_src-{{ current.release }}.zip</pre>\n            {% endfor %}\n        {% endframe %}\n\n        {% frame with { id: 'package-signatures', title: 'Package Signatures' } %}\n            <p>\n                TYPO3 Release Packages (the downloadable tarballs and zip files) as well as Git tags are signed using PGP\n                signatures during the automated release process. Besides that, MD5 and SHA2-256 hashes are being generated for\n                these files. Find more details on verifying signatures and hashes in the <a href=\"#\">infrastructure guide</a>.\n            </p>\n            <p><a href=\"#\">Download GPG signed release README.md file</a></p>\n            <p>Example of verifying integrity of tar.gz package of current release:</p>\n            <pre>wget --content-disposition {{ baseUrl }}/{{ current.release }}/tar.gz\nwget --content-disposition {{ baseUrl }}/{{ current.release }}/tar.gz.sig\ngpg --verify typo3_src-{{ current.release }}.tar.gz.sig typo3_src-{{ current.release }}.tar.gz</pre>\n        {% endframe %}\n    {% endif %}\n\n    {% frame with { id: 'upgrading', title: 'Upgrading' } %}\n        <p>{{ upgrading }}</p>\n    {% endframe %}\n\n    {% frame with { id: 'changes', title: 'Changes' } %}\n        <ul class=\"change-list\">\n            {% for change in changes %}\n                <li class=\"change-list-item\">\n                    <span class=\"change-list-hash\">{{ change.date }}</span>\n                    <code class=\"change-list-hash\">{{ change.hash }}</code>\n                    <span class=\"tag-label tag-label-{{ change.type }}\">[{{ change.type|upper }}]</span>\n                    <span class=\"change-list-subject\">{{ change.subject }} (thanks to {{ change.author }})</span>\n                </li>\n            {% endfor %}\n        </ul>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"current\": {\n        \"release\": \"9.5.10\",\n        \"date\": \"04.11.2028\"\n    },\n    \"versionGroups\": {\n        \"10\": [\n            \"10.0.5\",\n            \"10.0.4\",\n            \"10.0.3\",\n            \"10.0.2\",\n            \"10.0.1\",\n            \"10.0.0\"\n        ],\n        \"9\": [\n            \"9.5.10\",\n            \"9.5.5\",\n            \"9.5.0\",\n            \"9.3.2\",\n            \"9.2.8\",\n            \"9.2.3\",\n            \"9.1.6\",\n            \"9.1.4\",\n            \"9.1.1\",\n            \"9.0.11\",\n            \"9.0.9\",\n            \"9.0.7\"\n        ],\n        \"8\": [\n            \"8.7.16 ELTS\",\n            \"8.6.11\",\n            \"8.6.9\",\n            \"8.5.8\",\n            \"8.5.6\",\n            \"8.4.7\",\n            \"8.4.2\",\n            \"8.3.14 ELTS\",\n            \"8.3.3\",\n            \"8.2.17 ELTS\",\n            \"8.2.12 ELTS\",\n            \"8.2.1\",\n            \"8.1.5\",\n            \"8.0.15 ELTS\",\n            \"8.0.13 ELTS\",\n            \"8.0.10\",\n            \"8.0.4\",\n            \"8.0.0\"\n        ],\n        \"7\": [\n            \"7.6.12 ELTS\",\n            \"7.6.9\",\n            \"7.6.5\",\n            \"7.5.7\",\n            \"7.5.3\",\n            \"7.5.0\",\n            \"7.4.17 ELTS\",\n            \"7.4.1\",\n            \"7.3.23 ELTS\",\n            \"7.3.22 ELTS\",\n            \"7.3.14 ELTS\",\n            \"7.2.19 ELTS\",\n            \"7.2.18 ELTS\",\n            \"7.2.16 ELTS\",\n            \"7.1.21 ELTS\",\n            \"7.1.20 ELTS\",\n            \"7.1.15 ELTS\",\n            \"7.1.13 ELTS\",\n            \"7.1.8\",\n            \"7.1.6\",\n            \"7.0.11\",\n            \"7.0.10\",\n            \"7.0.4\",\n            \"7.0.2\"\n        ],\n        \"6.2\": [\n            \"6.2.23 ELTS\",\n            \"6.2.22 ELTS\",\n            \"6.2.21 ELTS\",\n            \"6.2.20 ELTS\",\n            \"6.2.19 ELTS\",\n            \"6.2.18 ELTS\",\n            \"6.2.17 ELTS\",\n            \"6.2.16 ELTS\",\n            \"6.2.15 ELTS\",\n            \"6.2.14 ELTS\",\n            \"6.2.13 ELTS\",\n            \"6.2.12 ELTS\",\n            \"6.2.11\",\n            \"6.2.10\",\n            \"6.2.9\",\n            \"6.2.8\",\n            \"6.2.7\",\n            \"6.2.6\",\n            \"6.2.5\",\n            \"6.2.4\",\n            \"6.2.3\",\n            \"6.2.2\",\n            \"6.2.1\",\n            \"6.2.0\"\n        ],\n        \"4.5\": [\n            \"4.5.23 ELTS\",\n            \"4.5.22 ELTS\",\n            \"4.5.21 ELTS\",\n            \"4.5.20 ELTS\",\n            \"4.5.19 ELTS\",\n            \"4.5.18 ELTS\",\n            \"4.5.17 ELTS\",\n            \"4.5.16 ELTS\",\n            \"4.5.15 ELTS\",\n            \"4.5.14 ELTS\",\n            \"4.5.13 ELTS\",\n            \"4.5.12 ELTS\",\n            \"4.5.11\",\n            \"4.5.10\",\n            \"4.5.9\",\n            \"4.5.8\",\n            \"4.5.7\",\n            \"4.5.6\",\n            \"4.5.5\",\n            \"4.5.4\",\n            \"4.5.3\",\n            \"4.5.2\",\n            \"4.5.1\",\n            \"4.5.0\"\n        ]\n    },\n    \"news\": {\n        \"text\": \"Dolore a unde itaque odio. Id cupiditate ipsum nulla et qui officiis. Voluptatem sint rem asperiores sed accusamus. Reiciendis qui quibusdam qui sequi autem. Officia nesciunt asperiores facilis est quia. Asperiores est aspernatur dolorem ut quidem ut fugiat. Asperiores et quia suscipit alias voluptatem.\",\n        \"action\": \"Read TYPO3 9.5.10 Release News\"\n    },\n    \"checksums\": {\n        \"SHA256\": {\n            \"tar\": \"8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a\",\n            \"zip\": \"8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a\"\n        }\n    },\n    \"baseUrl\": \"https://get.typo3.org.ddev.site\",\n    \"upgrading\": \"Eius distinctio minima unde culpa.\",\n    \"changes\": [\n        {\n            \"type\": \"release\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Atque expedita voluptates optio.\",\n            \"author\": \"Oren Ebert\"\n        },\n        {\n            \"type\": \"task\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Dolorum voluptatum laudantium quas harum repellendus et.\",\n            \"author\": \"Arnold Adams\"\n        },\n        {\n            \"type\": \"task\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Earum autem a adipisci.\",\n            \"author\": \"Sedrick Breitenberg\"\n        },\n        {\n            \"type\": \"feature\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Est est perspiciatis optio tempore similique sit molestiae commodi.\",\n            \"author\": \"Emie Jaskolski\"\n        },\n        {\n            \"type\": \"bugfix\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Unde ab sint.\",\n            \"author\": \"Miss Alessandra Orn III\"\n        },\n        {\n            \"type\": \"task\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Error veniam animi sint voluptates.\",\n            \"author\": \"Janae Douglas V\"\n        },\n        {\n            \"type\": \"feature\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Qui repellendus numquam rem.\",\n            \"author\": \"Paula Moore\"\n        },\n        {\n            \"type\": \"bugfix\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Ut perferendis sed id repellendus quia.\",\n            \"author\": \"Antonetta Rau\"\n        },\n        {\n            \"type\": \"task\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Non nobis vitae illum nulla est laudantium ut.\",\n            \"author\": \"Yasmine Crona\"\n        },\n        {\n            \"type\": \"task\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Ut accusamus sunt ducimus.\",\n            \"author\": \"Eden Feil\"\n        },\n        {\n            \"type\": \"feature\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Officiis dolorum ducimus voluptates distinctio quibusdam aliquid perspiciatis non molestias dignissimos voluptas.\",\n            \"author\": \"Mr. Ibrahim Jakubowski MD\"\n        },\n        {\n            \"type\": \"feature\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Maiores et reiciendis quo.\",\n            \"author\": \"Dr. Okey Tremblay\"\n        },\n        {\n            \"type\": \"feature\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Ullam doloremque corporis rem architecto ea inventore.\",\n            \"author\": \"Wayne Hills\"\n        },\n        {\n            \"type\": \"bugfix\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Nulla alias natus quas dolor dolores.\",\n            \"author\": \"Kaelyn Jenkins\"\n        },\n        {\n            \"type\": \"task\",\n            \"date\": \"2019-10-30\",\n            \"hash\": \"7254d67918\",\n            \"subject\": \"Eum hic sint nesciunt et fugiat ullam.\",\n            \"author\": \"Christian Feest MD\"\n        }\n    ]\n}"}},
    render: () => fragment(`
<div class="page-wrapper page-background-lighter">
        <header class="page-header">
            <typo3-universe>
                <!-- Fallback to consume the defined space on loading and no component support -->
                <div style="display: block; height: 44px; background-color: #313131;"></div>
            </typo3-universe>
            <nav class="navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg" role="banner">
                <div class="container">
                    <a class="navbar-brand" href="#">
                        <span class="navbar-brand-text">
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">get.typo3.org</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Start page</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Version download</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Release notes</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package form</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                            </ul>
    
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                            <li class="nav-item nav-item-search">
                                                                                                                <a href="#" class="nav-link js-search-dialog-toggle" title="Search" aria-controls="search-dialog" aria-expanded="false">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
            
                    <span class="nav-item-label">Search</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                                            <li class="nav-item dropdown dropdown-hover">
                                                                                                                                                <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
            
            
                    <span class="nav-item-label">Jane Doe</span>
    
            
                </a>

                                                                                                                                                                                                        <div class="dropdown-menu">
                                                                                                                                                                                                                                                                                                                        <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span>
            
                    <span class="nav-item-label">Settings</span>
    
            
                </a>

                            
            
                                                                                                                                                                                                                        <div class="dropdown-divider"></div>
            
                            
            
                                                                                                                                                                                                                                                                                <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-logout"></use></svg></span></span>
            
                    <span class="nav-item-label">Sign out</span>
    
            
                </a>

                            
            
                    
        </div>
    
                    </li>
            
                    
        </ul>
    
                    </div>
                                        <template class="navbar-more-template">
                        <li class="nav-item dropdown navbar-more">
                            <button type="button" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                                <span aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal"></use></svg></span></span></span>
                                <span class="nav-item-label">More</span>
                            </button>
                            <div class="dropdown-menu"></div>
                        </li>
                    </template>
                </div>
            </nav>
            
                                     
    
                    </header>

        <div class="page-main">
                                                    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                                                                                                <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Home">Home</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">Examples</li>
                                    </ol>
    </nav>

                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                                                        
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-small frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                                <h1>TYPO3 9.5.10</h1>
        <p class="lead">Release Notes</p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <form action="#">
            <div class="row">
                <div class="col-sm-auto">
                    <div class="input-group">
                        <span class="input-group-text">Version 9.5.10</span>
                        <select class="form-control form-select" aria-label="Go to another version">
                            <option>Go to another version</option>
                                                            <optgroup label="10">
                                                                            <option value="10.0.5">10.0.5</option>
                                                                            <option value="10.0.4">10.0.4</option>
                                                                            <option value="10.0.3">10.0.3</option>
                                                                            <option value="10.0.2">10.0.2</option>
                                                                            <option value="10.0.1">10.0.1</option>
                                                                            <option value="10.0.0">10.0.0</option>
                                                                    </optgroup>
                                                            <optgroup label="9">
                                                                            <option value="9.5.10">9.5.10</option>
                                                                            <option value="9.5.5">9.5.5</option>
                                                                            <option value="9.5.0">9.5.0</option>
                                                                            <option value="9.3.2">9.3.2</option>
                                                                            <option value="9.2.8">9.2.8</option>
                                                                            <option value="9.2.3">9.2.3</option>
                                                                            <option value="9.1.6">9.1.6</option>
                                                                            <option value="9.1.4">9.1.4</option>
                                                                            <option value="9.1.1">9.1.1</option>
                                                                            <option value="9.0.11">9.0.11</option>
                                                                            <option value="9.0.9">9.0.9</option>
                                                                            <option value="9.0.7">9.0.7</option>
                                                                    </optgroup>
                                                            <optgroup label="8">
                                                                            <option value="8.7.16 ELTS">8.7.16 ELTS</option>
                                                                            <option value="8.6.11">8.6.11</option>
                                                                            <option value="8.6.9">8.6.9</option>
                                                                            <option value="8.5.8">8.5.8</option>
                                                                            <option value="8.5.6">8.5.6</option>
                                                                            <option value="8.4.7">8.4.7</option>
                                                                            <option value="8.4.2">8.4.2</option>
                                                                            <option value="8.3.14 ELTS">8.3.14 ELTS</option>
                                                                            <option value="8.3.3">8.3.3</option>
                                                                            <option value="8.2.17 ELTS">8.2.17 ELTS</option>
                                                                            <option value="8.2.12 ELTS">8.2.12 ELTS</option>
                                                                            <option value="8.2.1">8.2.1</option>
                                                                            <option value="8.1.5">8.1.5</option>
                                                                            <option value="8.0.15 ELTS">8.0.15 ELTS</option>
                                                                            <option value="8.0.13 ELTS">8.0.13 ELTS</option>
                                                                            <option value="8.0.10">8.0.10</option>
                                                                            <option value="8.0.4">8.0.4</option>
                                                                            <option value="8.0.0">8.0.0</option>
                                                                    </optgroup>
                                                            <optgroup label="7">
                                                                            <option value="7.6.12 ELTS">7.6.12 ELTS</option>
                                                                            <option value="7.6.9">7.6.9</option>
                                                                            <option value="7.6.5">7.6.5</option>
                                                                            <option value="7.5.7">7.5.7</option>
                                                                            <option value="7.5.3">7.5.3</option>
                                                                            <option value="7.5.0">7.5.0</option>
                                                                            <option value="7.4.17 ELTS">7.4.17 ELTS</option>
                                                                            <option value="7.4.1">7.4.1</option>
                                                                            <option value="7.3.23 ELTS">7.3.23 ELTS</option>
                                                                            <option value="7.3.22 ELTS">7.3.22 ELTS</option>
                                                                            <option value="7.3.14 ELTS">7.3.14 ELTS</option>
                                                                            <option value="7.2.19 ELTS">7.2.19 ELTS</option>
                                                                            <option value="7.2.18 ELTS">7.2.18 ELTS</option>
                                                                            <option value="7.2.16 ELTS">7.2.16 ELTS</option>
                                                                            <option value="7.1.21 ELTS">7.1.21 ELTS</option>
                                                                            <option value="7.1.20 ELTS">7.1.20 ELTS</option>
                                                                            <option value="7.1.15 ELTS">7.1.15 ELTS</option>
                                                                            <option value="7.1.13 ELTS">7.1.13 ELTS</option>
                                                                            <option value="7.1.8">7.1.8</option>
                                                                            <option value="7.1.6">7.1.6</option>
                                                                            <option value="7.0.11">7.0.11</option>
                                                                            <option value="7.0.10">7.0.10</option>
                                                                            <option value="7.0.4">7.0.4</option>
                                                                            <option value="7.0.2">7.0.2</option>
                                                                    </optgroup>
                                                            <optgroup label="6.2">
                                                                            <option value="6.2.23 ELTS">6.2.23 ELTS</option>
                                                                            <option value="6.2.22 ELTS">6.2.22 ELTS</option>
                                                                            <option value="6.2.21 ELTS">6.2.21 ELTS</option>
                                                                            <option value="6.2.20 ELTS">6.2.20 ELTS</option>
                                                                            <option value="6.2.19 ELTS">6.2.19 ELTS</option>
                                                                            <option value="6.2.18 ELTS">6.2.18 ELTS</option>
                                                                            <option value="6.2.17 ELTS">6.2.17 ELTS</option>
                                                                            <option value="6.2.16 ELTS">6.2.16 ELTS</option>
                                                                            <option value="6.2.15 ELTS">6.2.15 ELTS</option>
                                                                            <option value="6.2.14 ELTS">6.2.14 ELTS</option>
                                                                            <option value="6.2.13 ELTS">6.2.13 ELTS</option>
                                                                            <option value="6.2.12 ELTS">6.2.12 ELTS</option>
                                                                            <option value="6.2.11">6.2.11</option>
                                                                            <option value="6.2.10">6.2.10</option>
                                                                            <option value="6.2.9">6.2.9</option>
                                                                            <option value="6.2.8">6.2.8</option>
                                                                            <option value="6.2.7">6.2.7</option>
                                                                            <option value="6.2.6">6.2.6</option>
                                                                            <option value="6.2.5">6.2.5</option>
                                                                            <option value="6.2.4">6.2.4</option>
                                                                            <option value="6.2.3">6.2.3</option>
                                                                            <option value="6.2.2">6.2.2</option>
                                                                            <option value="6.2.1">6.2.1</option>
                                                                            <option value="6.2.0">6.2.0</option>
                                                                    </optgroup>
                                                            <optgroup label="4.5">
                                                                            <option value="4.5.23 ELTS">4.5.23 ELTS</option>
                                                                            <option value="4.5.22 ELTS">4.5.22 ELTS</option>
                                                                            <option value="4.5.21 ELTS">4.5.21 ELTS</option>
                                                                            <option value="4.5.20 ELTS">4.5.20 ELTS</option>
                                                                            <option value="4.5.19 ELTS">4.5.19 ELTS</option>
                                                                            <option value="4.5.18 ELTS">4.5.18 ELTS</option>
                                                                            <option value="4.5.17 ELTS">4.5.17 ELTS</option>
                                                                            <option value="4.5.16 ELTS">4.5.16 ELTS</option>
                                                                            <option value="4.5.15 ELTS">4.5.15 ELTS</option>
                                                                            <option value="4.5.14 ELTS">4.5.14 ELTS</option>
                                                                            <option value="4.5.13 ELTS">4.5.13 ELTS</option>
                                                                            <option value="4.5.12 ELTS">4.5.12 ELTS</option>
                                                                            <option value="4.5.11">4.5.11</option>
                                                                            <option value="4.5.10">4.5.10</option>
                                                                            <option value="4.5.9">4.5.9</option>
                                                                            <option value="4.5.8">4.5.8</option>
                                                                            <option value="4.5.7">4.5.7</option>
                                                                            <option value="4.5.6">4.5.6</option>
                                                                            <option value="4.5.5">4.5.5</option>
                                                                            <option value="4.5.4">4.5.4</option>
                                                                            <option value="4.5.3">4.5.3</option>
                                                                            <option value="4.5.2">4.5.2</option>
                                                                            <option value="4.5.1">4.5.1</option>
                                                                            <option value="4.5.0">4.5.0</option>
                                                                    </optgroup>
                                                    </select>
                    </div>
                </div>
            </div>
        </form>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="release-notes" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h1>
                                Release Notes for TYPO3 CMS 9.5.10
                                <a class="frame-header-permalink" href="#release-notes" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h1>
                        </header>
                                                <p>This document contains information about TYPO3 CMS 9.5.10 which was released on 04.11.2028.</p>
        <p><a href="#" class="btn btn-primary">Get TYPO3 9.5.10 now</a></p>
    
                </div>
            </div>
        </div>
    </div>
</div>

            <div id="news" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                News
                                <a class="frame-header-permalink" href="#news" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                    <p>Dolore a unde itaque odio. Id cupiditate ipsum nulla et qui officiis. Voluptatem sint rem asperiores sed accusamus. Reiciendis qui quibusdam qui sequi autem. Officia nesciunt asperiores facilis est quia. Asperiores est aspernatur dolorem ut quidem ut fugiat. Asperiores et quia suscipit alias voluptatem.</p>
            <p><a href="#" class="btn btn-primary">Read TYPO3 9.5.10 Release News</a></p>
        
                </div>
            </div>
        </div>
    </div>
</div>
    
            <div id="package-checksums" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Checksums of TYPO3 9.5.10
                                <a class="frame-header-permalink" href="#package-checksums" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                                    <h3>SHA256</h3>
                <pre>8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a typo3_src-9.5.10.tar.gz
8c99011238486dc7ef2dfc3fc4dbaa8762a5b28655c4f4cc214c9ff7e648309a typo3_src-9.5.10.zip</pre>
                    
                </div>
            </div>
        </div>
    </div>
</div>

        <div id="package-signatures" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Package Signatures
                                <a class="frame-header-permalink" href="#package-signatures" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                    <p>
                TYPO3 Release Packages (the downloadable tarballs and zip files) as well as Git tags are signed using PGP
                signatures during the automated release process. Besides that, MD5 and SHA2-256 hashes are being generated for
                these files. Find more details on verifying signatures and hashes in the <a href="#">infrastructure guide</a>.
            </p>
            <p><a href="#">Download GPG signed release README.md file</a></p>
            <p>Example of verifying integrity of tar.gz package of current release:</p>
            <pre>wget --content-disposition https://get.typo3.org.ddev.site/9.5.10/tar.gz
wget --content-disposition https://get.typo3.org.ddev.site/9.5.10/tar.gz.sig
gpg --verify typo3_src-9.5.10.tar.gz.sig typo3_src-9.5.10.tar.gz</pre>
        
                </div>
            </div>
        </div>
    </div>
</div>
    
    <div id="upgrading" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Upgrading
                                <a class="frame-header-permalink" href="#upgrading" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <p>Eius distinctio minima unde culpa.</p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="changes" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Changes
                                <a class="frame-header-permalink" href="#changes" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <ul class="change-list">
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-release">[RELEASE]</span>
                    <span class="change-list-subject">Atque expedita voluptates optio. (thanks to Oren Ebert)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-task">[TASK]</span>
                    <span class="change-list-subject">Dolorum voluptatum laudantium quas harum repellendus et. (thanks to Arnold Adams)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-task">[TASK]</span>
                    <span class="change-list-subject">Earum autem a adipisci. (thanks to Sedrick Breitenberg)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-feature">[FEATURE]</span>
                    <span class="change-list-subject">Est est perspiciatis optio tempore similique sit molestiae commodi. (thanks to Emie Jaskolski)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-bugfix">[BUGFIX]</span>
                    <span class="change-list-subject">Unde ab sint. (thanks to Miss Alessandra Orn III)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-task">[TASK]</span>
                    <span class="change-list-subject">Error veniam animi sint voluptates. (thanks to Janae Douglas V)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-feature">[FEATURE]</span>
                    <span class="change-list-subject">Qui repellendus numquam rem. (thanks to Paula Moore)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-bugfix">[BUGFIX]</span>
                    <span class="change-list-subject">Ut perferendis sed id repellendus quia. (thanks to Antonetta Rau)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-task">[TASK]</span>
                    <span class="change-list-subject">Non nobis vitae illum nulla est laudantium ut. (thanks to Yasmine Crona)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-task">[TASK]</span>
                    <span class="change-list-subject">Ut accusamus sunt ducimus. (thanks to Eden Feil)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-feature">[FEATURE]</span>
                    <span class="change-list-subject">Officiis dolorum ducimus voluptates distinctio quibusdam aliquid perspiciatis non molestias dignissimos voluptas. (thanks to Mr. Ibrahim Jakubowski MD)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-feature">[FEATURE]</span>
                    <span class="change-list-subject">Maiores et reiciendis quo. (thanks to Dr. Okey Tremblay)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-feature">[FEATURE]</span>
                    <span class="change-list-subject">Ullam doloremque corporis rem architecto ea inventore. (thanks to Wayne Hills)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-bugfix">[BUGFIX]</span>
                    <span class="change-list-subject">Nulla alias natus quas dolor dolores. (thanks to Kaelyn Jenkins)</span>
                </li>
                            <li class="change-list-item">
                    <span class="change-list-hash">2019-10-30</span>
                    <code class="change-list-hash">7254d67918</code>
                    <span class="tag-label tag-label-task">[TASK]</span>
                    <span class="change-list-subject">Eum hic sint nesciunt et fugiat ullam. (thanks to Christian Feest MD)</span>
                </li>
                    </ul>
    
                </div>
            </div>
        </div>
    </div>
</div>
</main>
                    </div>

        <footer class="page-footer">
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                
        
    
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
                                                        <ul class="page-footer-social">
                    <li>
                        <a class="page-footer-social-link" href="https://www.facebook.com/typo3" title="Follow us on Facebook">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.instagram.com/typo3_official" title="Follow us on Instagram">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.linkedin.com/company/typo3-gmbh" title="Follow us on LinkedIn">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://youtube.com/typo3" title="Follow us on YouTube">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://bsky.app/profile/typo3.com" title="Follow us on BlueSky">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://typo3.social/@typo3" title="Follow us on Mastodon">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon"></use></svg></span></span>
                        </a>
                    </li>
                </ul>
                <div class="page-footer-meta">
                    <div class="page-footer-copyright">
                        <span>© 2026 <a href="https://typo3.com" target="_blank">TYPO3 GmbH</a>.</span>
                    </div>
                    <div class="page-footer-menu">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                    <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/privacy-policy" class="nav-link">
            
            
                    <span class="nav-item-label">Privacy Policy</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/legal-notice" class="nav-link">
            
            
                    <span class="nav-item-label">Legal Notice</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://support.typo3.com" class="nav-link">
            
            
                    <span class="nav-item-label">Feedback</span>
    
            
                </a>

                            
                    </li>
            
                    
        </ul>
    
                    </div>
                </div>
            
                </div>
            </div>
        </div>
    </div>
</div>
        </footer>
    </div>
`),
};

export const SitePackageForm = {
    name: "Site package form",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">get.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Start page</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Version download</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release notes</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Site package form</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-small frame-indent frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                                <h1>Create your very own Site Package</h1>\n        <p class=\"lead\">\n            Awesome - you made it here! We just need a bit more information about your project and then your very own\n            site package will be ready to download.\n        </p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Configuration</h2>\n        <form action=\"#\" novalidate=\"\">\n            <div class=\"form-group\">\n                <legend class=\"form-label col-form-label required\">Base Package</legend>\n                                    <div class=\"form-check\">\n                        <input class=\"form-check-input\" type=\"radio\" id=\"sitepackage-base-0\" name=\"base_package\" value=\"bootstrap_package\" checked=\"\">\n                        <label class=\"form-check-label required\" for=\"sitepackage-base-0\">Bootstrap Package</label>\n                    </div>\n                                    <div class=\"form-check\">\n                        <input class=\"form-check-input\" type=\"radio\" id=\"sitepackage-base-1\" name=\"base_package\" value=\"fluid_styled_content\">\n                        <label class=\"form-check-label required\" for=\"sitepackage-base-1\">Fluid Styled Content</label>\n                    </div>\n                                    <div class=\"form-check\">\n                        <input class=\"form-check-input\" type=\"radio\" id=\"sitepackage-base-2\" name=\"base_package\" value=\"site_package_tutorial\">\n                        <label class=\"form-check-label required\" for=\"sitepackage-base-2\">Site Package Tutorial (Educational)</label>\n                    </div>\n                            </div>\n            <div class=\"form-group\">\n                <legend class=\"form-label col-form-label required\">TYPO3 Version</legend>\n                                    <div class=\"form-check\">\n                        <input class=\"form-check-input\" type=\"radio\" id=\"sitepackage-version-0\" name=\"typo3_version\" value=\"14.3\" checked=\"\">\n                        <label class=\"form-check-label required\" for=\"sitepackage-version-0\">14.3</label>\n                    </div>\n                                    <div class=\"form-check\">\n                        <input class=\"form-check-input\" type=\"radio\" id=\"sitepackage-version-1\" name=\"typo3_version\" value=\"13.4\">\n                        <label class=\"form-check-label required\" for=\"sitepackage-version-1\">13.4</label>\n                    </div>\n                                    <div class=\"form-check\">\n                        <input class=\"form-check-input\" type=\"radio\" id=\"sitepackage-version-2\" name=\"typo3_version\" value=\"12.4\">\n                        <label class=\"form-check-label required\" for=\"sitepackage-version-2\">12.4</label>\n                    </div>\n                            </div>\n            <div class=\"form-group\">\n                <label for=\"sitepackage-title\" class=\"form-label required\">Title</label>\n                <input type=\"text\" class=\"form-control\" id=\"sitepackage-title\" placeholder=\"My Site Package\">\n            </div>\n            <div class=\"form-group\">\n                <label for=\"sitepackage-description\" class=\"form-label\">Description</label>\n                <textarea class=\"form-control\" id=\"sitepackage-description\" rows=\"3\" placeholder=\"Optional description for the use of this Site Package\"></textarea>\n            </div>\n            <div class=\"form-group\">\n                <label for=\"sitepackage-repository\" class=\"form-label\">Repository URL</label>\n                <input type=\"text\" class=\"form-control\" id=\"sitepackage-repository\" placeholder=\"https://github.com/username/my_sitepackage\">\n            </div>\n            <div class=\"form-group\">\n                <legend class=\"form-label col-form-label required\">Author</legend>\n                <div class=\"form-group\">\n                    <label for=\"sitepackage-author-name\" class=\"form-label required\">Name</label>\n                    <input type=\"text\" class=\"form-control\" id=\"sitepackage-author-name\" placeholder=\"John Doe\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"sitepackage-author-email\" class=\"form-label required\">Email</label>\n                    <input type=\"email\" class=\"form-control\" id=\"sitepackage-author-email\" placeholder=\"john.doe@example.com\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"sitepackage-author-company\" class=\"form-label required\">Company</label>\n                    <input type=\"text\" class=\"form-control\" id=\"sitepackage-author-company\" placeholder=\"Company Inc.\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"sitepackage-author-homepage\" class=\"form-label required\">Homepage</label>\n                    <input type=\"text\" class=\"form-control\" id=\"sitepackage-author-homepage\" placeholder=\"https://www.example.com\">\n                </div>\n            </div>\n            <div class=\"form-group\">\n                <button type=\"submit\" class=\"btn btn-primary\">Create SitePackage</button>\n            </div>\n        </form>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The form of get.typo3.org that creates a site package: base package,\n # TYPO3 version, title and the author. The choices come from the provider\n # \"example/get-sitepackage\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Create your very own TYPO3 site package{% endblock %}\n\n{% block body %}\n    {% frame with { color: 'dark', height: 'small', center: true, indent: true } %}\n        <h1>Create your very own Site Package</h1>\n        <p class=\"lead\">\n            Awesome - you made it here! We just need a bit more information about your project and then your very own\n            site package will be ready to download.\n        </p>\n    {% endframe %}\n\n    {% frame with { indent: true } %}\n        <h2>Configuration</h2>\n        <form action=\"#\" novalidate>\n            <div class=\"form-group\">\n                <legend class=\"form-label col-form-label required\">Base Package</legend>\n                {% for package in basePackages %}\n                    <div class=\"form-check\">\n                        <input class=\"form-check-input\" type=\"radio\" id=\"sitepackage-base-{{ loop.index0 }}\" name=\"base_package\" value=\"{{ package.value }}\"{{ loop.first ? ' checked' }}>\n                        <label class=\"form-check-label required\" for=\"sitepackage-base-{{ loop.index0 }}\">{{ package.label }}</label>\n                    </div>\n                {% endfor %}\n            </div>\n            <div class=\"form-group\">\n                <legend class=\"form-label col-form-label required\">TYPO3 Version</legend>\n                {% for version in typo3Versions %}\n                    <div class=\"form-check\">\n                        <input class=\"form-check-input\" type=\"radio\" id=\"sitepackage-version-{{ loop.index0 }}\" name=\"typo3_version\" value=\"{{ version }}\"{{ loop.first ? ' checked' }}>\n                        <label class=\"form-check-label required\" for=\"sitepackage-version-{{ loop.index0 }}\">{{ version }}</label>\n                    </div>\n                {% endfor %}\n            </div>\n            <div class=\"form-group\">\n                <label for=\"sitepackage-title\" class=\"form-label required\">Title</label>\n                <input type=\"text\" class=\"form-control\" id=\"sitepackage-title\" placeholder=\"My Site Package\">\n            </div>\n            <div class=\"form-group\">\n                <label for=\"sitepackage-description\" class=\"form-label\">Description</label>\n                <textarea class=\"form-control\" id=\"sitepackage-description\" rows=\"3\" placeholder=\"Optional description for the use of this Site Package\"></textarea>\n            </div>\n            <div class=\"form-group\">\n                <label for=\"sitepackage-repository\" class=\"form-label\">Repository URL</label>\n                <input type=\"text\" class=\"form-control\" id=\"sitepackage-repository\" placeholder=\"https://github.com/username/my_sitepackage\">\n            </div>\n            <div class=\"form-group\">\n                <legend class=\"form-label col-form-label required\">Author</legend>\n                <div class=\"form-group\">\n                    <label for=\"sitepackage-author-name\" class=\"form-label required\">Name</label>\n                    <input type=\"text\" class=\"form-control\" id=\"sitepackage-author-name\" placeholder=\"John Doe\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"sitepackage-author-email\" class=\"form-label required\">Email</label>\n                    <input type=\"email\" class=\"form-control\" id=\"sitepackage-author-email\" placeholder=\"john.doe@example.com\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"sitepackage-author-company\" class=\"form-label required\">Company</label>\n                    <input type=\"text\" class=\"form-control\" id=\"sitepackage-author-company\" placeholder=\"Company Inc.\">\n                </div>\n                <div class=\"form-group\">\n                    <label for=\"sitepackage-author-homepage\" class=\"form-label required\">Homepage</label>\n                    <input type=\"text\" class=\"form-control\" id=\"sitepackage-author-homepage\" placeholder=\"https://www.example.com\">\n                </div>\n            </div>\n            <div class=\"form-group\">\n                <button type=\"submit\" class=\"btn btn-primary\">Create SitePackage</button>\n            </div>\n        </form>\n    {% endframe %}\n    {% frame with { color: 'primary' } %}\n        <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"basePackages\": [\n        {\n            \"value\": \"bootstrap_package\",\n            \"label\": \"Bootstrap Package\"\n        },\n        {\n            \"value\": \"fluid_styled_content\",\n            \"label\": \"Fluid Styled Content\"\n        },\n        {\n            \"value\": \"site_package_tutorial\",\n            \"label\": \"Site Package Tutorial (Educational)\"\n        }\n    ],\n    \"typo3Versions\": [\n        \"14.3\",\n        \"13.4\",\n        \"12.4\"\n    ]\n}"}},
    render: () => fragment(`
<div class="page-wrapper page-background-lighter">
        <header class="page-header">
            <typo3-universe>
                <!-- Fallback to consume the defined space on loading and no component support -->
                <div style="display: block; height: 44px; background-color: #313131;"></div>
            </typo3-universe>
            <nav class="navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg" role="banner">
                <div class="container">
                    <a class="navbar-brand" href="#">
                        <span class="navbar-brand-text">
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">get.typo3.org</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Start page</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Version download</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release notes</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Site package form</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                            </ul>
    
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                            <li class="nav-item nav-item-search">
                                                                                                                <a href="#" class="nav-link js-search-dialog-toggle" title="Search" aria-controls="search-dialog" aria-expanded="false">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
            
                    <span class="nav-item-label">Search</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                                            <li class="nav-item dropdown dropdown-hover">
                                                                                                                                                <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
            
            
                    <span class="nav-item-label">Jane Doe</span>
    
            
                </a>

                                                                                                                                                                                                        <div class="dropdown-menu">
                                                                                                                                                                                                                                                                                                                        <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span>
            
                    <span class="nav-item-label">Settings</span>
    
            
                </a>

                            
            
                                                                                                                                                                                                                        <div class="dropdown-divider"></div>
            
                            
            
                                                                                                                                                                                                                                                                                <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-logout"></use></svg></span></span>
            
                    <span class="nav-item-label">Sign out</span>
    
            
                </a>

                            
            
                    
        </div>
    
                    </li>
            
                    
        </ul>
    
                    </div>
                                        <template class="navbar-more-template">
                        <li class="nav-item dropdown navbar-more">
                            <button type="button" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                                <span aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal"></use></svg></span></span></span>
                                <span class="nav-item-label">More</span>
                            </button>
                            <div class="dropdown-menu"></div>
                        </li>
                    </template>
                </div>
            </nav>
            
                                     
    
                    </header>

        <div class="page-main">
                                                    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                                                                                                <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Home">Home</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">Examples</li>
                                    </ol>
    </nav>

                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                                                        
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-small frame-indent frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                                <h1>Create your very own Site Package</h1>
        <p class="lead">
            Awesome - you made it here! We just need a bit more information about your project and then your very own
            site package will be ready to download.
        </p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Configuration</h2>
        <form action="#" novalidate="">
            <div class="form-group">
                <legend class="form-label col-form-label required">Base Package</legend>
                                    <div class="form-check">
                        <input class="form-check-input" type="radio" id="sitepackage-base-0" name="base_package" value="bootstrap_package" checked="">
                        <label class="form-check-label required" for="sitepackage-base-0">Bootstrap Package</label>
                    </div>
                                    <div class="form-check">
                        <input class="form-check-input" type="radio" id="sitepackage-base-1" name="base_package" value="fluid_styled_content">
                        <label class="form-check-label required" for="sitepackage-base-1">Fluid Styled Content</label>
                    </div>
                                    <div class="form-check">
                        <input class="form-check-input" type="radio" id="sitepackage-base-2" name="base_package" value="site_package_tutorial">
                        <label class="form-check-label required" for="sitepackage-base-2">Site Package Tutorial (Educational)</label>
                    </div>
                            </div>
            <div class="form-group">
                <legend class="form-label col-form-label required">TYPO3 Version</legend>
                                    <div class="form-check">
                        <input class="form-check-input" type="radio" id="sitepackage-version-0" name="typo3_version" value="14.3" checked="">
                        <label class="form-check-label required" for="sitepackage-version-0">14.3</label>
                    </div>
                                    <div class="form-check">
                        <input class="form-check-input" type="radio" id="sitepackage-version-1" name="typo3_version" value="13.4">
                        <label class="form-check-label required" for="sitepackage-version-1">13.4</label>
                    </div>
                                    <div class="form-check">
                        <input class="form-check-input" type="radio" id="sitepackage-version-2" name="typo3_version" value="12.4">
                        <label class="form-check-label required" for="sitepackage-version-2">12.4</label>
                    </div>
                            </div>
            <div class="form-group">
                <label for="sitepackage-title" class="form-label required">Title</label>
                <input type="text" class="form-control" id="sitepackage-title" placeholder="My Site Package">
            </div>
            <div class="form-group">
                <label for="sitepackage-description" class="form-label">Description</label>
                <textarea class="form-control" id="sitepackage-description" rows="3" placeholder="Optional description for the use of this Site Package"></textarea>
            </div>
            <div class="form-group">
                <label for="sitepackage-repository" class="form-label">Repository URL</label>
                <input type="text" class="form-control" id="sitepackage-repository" placeholder="https://github.com/username/my_sitepackage">
            </div>
            <div class="form-group">
                <legend class="form-label col-form-label required">Author</legend>
                <div class="form-group">
                    <label for="sitepackage-author-name" class="form-label required">Name</label>
                    <input type="text" class="form-control" id="sitepackage-author-name" placeholder="John Doe">
                </div>
                <div class="form-group">
                    <label for="sitepackage-author-email" class="form-label required">Email</label>
                    <input type="email" class="form-control" id="sitepackage-author-email" placeholder="john.doe@example.com">
                </div>
                <div class="form-group">
                    <label for="sitepackage-author-company" class="form-label required">Company</label>
                    <input type="text" class="form-control" id="sitepackage-author-company" placeholder="Company Inc.">
                </div>
                <div class="form-group">
                    <label for="sitepackage-author-homepage" class="form-label required">Homepage</label>
                    <input type="text" class="form-control" id="sitepackage-author-homepage" placeholder="https://www.example.com">
                </div>
            </div>
            <div class="form-group">
                <button type="submit" class="btn btn-primary">Create SitePackage</button>
            </div>
        </form>
    
                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card-group-element card-group-element-align-left card-group-element-columns-2">
            <div class="card-group-element-item">
                <p class="lead">Questions about the TYPO3 CMS?</p>
                <a class="btn btn-dark" href="#">Ask the community at TYPO3 Talk</a>
                <a class="btn btn-dark" href="#">Ask at Stack Overflow</a>
            </div>
            <div class="card-group-element-item">
                <p class="lead">Want to contribute to this website or report feedback?</p>
                <a class="btn btn-dark" href="#">Go to our GitHub repository</a>
            </div>
        </div>
    
                </div>
            </div>
        </div>
    </div>
</div>
</main>
                    </div>

        <footer class="page-footer">
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                
        
    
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
                                                        <ul class="page-footer-social">
                    <li>
                        <a class="page-footer-social-link" href="https://www.facebook.com/typo3" title="Follow us on Facebook">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.instagram.com/typo3_official" title="Follow us on Instagram">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.linkedin.com/company/typo3-gmbh" title="Follow us on LinkedIn">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://youtube.com/typo3" title="Follow us on YouTube">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://bsky.app/profile/typo3.com" title="Follow us on BlueSky">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://typo3.social/@typo3" title="Follow us on Mastodon">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon"></use></svg></span></span>
                        </a>
                    </li>
                </ul>
                <div class="page-footer-meta">
                    <div class="page-footer-copyright">
                        <span>© 2026 <a href="https://typo3.com" target="_blank">TYPO3 GmbH</a>.</span>
                    </div>
                    <div class="page-footer-menu">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                    <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/privacy-policy" class="nav-link">
            
            
                    <span class="nav-item-label">Privacy Policy</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/legal-notice" class="nav-link">
            
            
                    <span class="nav-item-label">Legal Notice</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://support.typo3.com" class="nav-link">
            
            
                    <span class="nav-item-label">Feedback</span>
    
            
                </a>

                            
                    </li>
            
                    
        </ul>
    
                    </div>
                </div>
            
                </div>
            </div>
        </div>
    </div>
</div>
        </footer>
    </div>
`),
};

export const SitePackageResult = {
    name: "Site package result",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">get.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Start page</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Version download</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Release notes</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Site package form</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Site package result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">    \n    <div class=\"frame frame-layout-default frame-size-default frame-height-small frame-indent frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner text-center\">\n                                                <h1>Congratulations!</h1>\n        <p class=\"lead\">\n            We have successfully generated your site package. You can review the generated configuration below, or\n            download your site package.\n        </p>\n        <a href=\"#\" class=\"btn btn-lg btn-primary\"><span class=\"btn-text\">Download</span></a>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div id=\"sitepackage-installation\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                            <header class=\"frame-header\">\n                            <h2>\n                                Install the Site Package\n                                <a class=\"frame-header-permalink\" href=\"#sitepackage-installation\" title=\"Permalink to this headline\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span></a>                            </h2>\n                        </header>\n                                                <div class=\"accordion\" id=\"accordion-installation\">\n                                        <div class=\"accordion-item card\">\n        <div class=\"accordion-header card-header\" id=\"accordion-heading-composer\">\n            <h4 class=\"accordion-title\">\n                <a href=\"#accordion-composer\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordion-installation\" aria-expanded=\"false\" aria-controls=\"accordion-composer\">\n                    <span class=\"accordion-title-link-text\">Composer-based TYPO3 installation</span>\n                    <span class=\"accordion-title-link-state\"></span>\n                </a>\n            </h4>\n        </div>\n        <div id=\"accordion-composer\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordion-heading-composer\" data-bs-parent=\"#accordion-installation\">\n            <div class=\"accordion-body card-body\">\n                <div class=\"accordion-content\">\n                    <div class=\"accordion-content-item accordion-content-text\">\n                                        <p>Use this method if you have a <a href=\"#\">Composer-based TYPO3 installation</a>.</p>\n                <p>Download the site package, save and unzip it into the folder <a href=\"#\">packages/</a> in the root of your TYPO3 installation. Then require it with Composer in the folder that contains your root composer.json file.</p>\n                <pre><code>unzip my_site_package.zip -d packages/my_site_package\ncomposer req example/my-site-package:@dev</code></pre>\n                <p>See also: <a href=\"#\">Install the site package you just created</a>.</p>\n            \n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n                <div class=\"accordion-item card\">\n        <div class=\"accordion-header card-header\" id=\"accordion-heading-classic\">\n            <h4 class=\"accordion-title\">\n                <a href=\"#accordion-classic\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordion-installation\" aria-expanded=\"false\" aria-controls=\"accordion-classic\">\n                    <span class=\"accordion-title-link-text\">Classic TYPO3 installation (no Composer)</span>\n                    <span class=\"accordion-title-link-state\"></span>\n                </a>\n            </h4>\n        </div>\n        <div id=\"accordion-classic\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordion-heading-classic\" data-bs-parent=\"#accordion-installation\">\n            <div class=\"accordion-body card-body\">\n                <div class=\"accordion-content\">\n                    <div class=\"accordion-content-item accordion-content-text\">\n                                        <p>Use this method if you have a <a href=\"#\">classic TYPO3 installation (no Composer)</a>.</p>\n                <p>Download the site package, save and unzip it into the folder <a href=\"#\">typo3conf/ext/my_site_package/</a>, then activate the extension in the Extension Manager.</p>\n                <pre><code>unzip my_site_package.zip -d typo3conf/ext/my_site_package</code></pre>\n            \n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h2>Generated Configuration</h2>\n                        <h3>Base package</h3>\n    <dl class=\"row gy-0\">\n                    <dt class=\"col-sm-3\">TYPO3 version</dt>\n            <dd class=\"col-sm-9\">13.4</dd>\n                    <dt class=\"col-sm-3\">Base package</dt>\n            <dd class=\"col-sm-9\">bootstrap_package</dd>\n            </dl>\n\n                        <h3>Extension</h3>\n    <dl class=\"row gy-0\">\n                    <dt class=\"col-sm-3\">Title</dt>\n            <dd class=\"col-sm-9\">My Site Package</dd>\n                    <dt class=\"col-sm-3\">Description</dt>\n            <dd class=\"col-sm-9\">A site package for the relaunch of example.org</dd>\n                    <dt class=\"col-sm-3\">Extension key</dt>\n            <dd class=\"col-sm-9\">my_site_package</dd>\n                    <dt class=\"col-sm-3\">Repository</dt>\n            <dd class=\"col-sm-9\">https://github.com/example/my-site-package</dd>\n            </dl>\n\n                        <h3>Php</h3>\n    <dl class=\"row gy-0\">\n                    <dt class=\"col-sm-3\">Vendor</dt>\n            <dd class=\"col-sm-9\">Example</dd>\n                    <dt class=\"col-sm-3\">Package</dt>\n            <dd class=\"col-sm-9\">MySitePackage</dd>\n                    <dt class=\"col-sm-3\">PSR-4</dt>\n            <dd class=\"col-sm-9\">Example\\MySitePackage</dd>\n                    <dt class=\"col-sm-3\">Composer</dt>\n            <dd class=\"col-sm-9\">example/my-site-package</dd>\n            </dl>\n\n                        <h3>Author</h3>\n    <dl class=\"row gy-0\">\n                    <dt class=\"col-sm-3\">Name</dt>\n            <dd class=\"col-sm-9\">Jane Doe</dd>\n                    <dt class=\"col-sm-3\">Email</dt>\n            <dd class=\"col-sm-9\">jane.doe@example.org</dd>\n                    <dt class=\"col-sm-3\">Company</dt>\n            <dd class=\"col-sm-9\">Example Agency GmbH</dd>\n                    <dt class=\"col-sm-3\">Homepage</dt>\n            <dd class=\"col-sm-9\">https://example.org</dd>\n            </dl>\n\n                <p>\n            <a href=\"#\" class=\"btn btn-light\"><span class=\"btn-text\">Restart</span></a>\n            <a href=\"#\" class=\"btn btn-primary\"><span class=\"btn-text\">Edit configuration</span></a>\n        </p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The page after a site package was generated on get.typo3.org: download,\n # install instructions and the generated configuration. All data comes from\n # the provider \"example/get-sitepackage-success\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Success{% endblock %}\n\n{% macro group(title, rows) %}\n    <h3>{{ title }}</h3>\n    <dl class=\"row gy-0\">\n        {% for label, value in rows %}\n            <dt class=\"col-sm-3\">{{ label }}</dt>\n            <dd class=\"col-sm-9\">{{ value }}</dd>\n        {% endfor %}\n    </dl>\n{% endmacro %}\n\n{% macro step(id, title, content) %}\n    <div class=\"accordion-item card\">\n        <div class=\"accordion-header card-header\" id=\"accordion-heading-{{ id }}\">\n            <h4 class=\"accordion-title\">\n                <a href=\"#accordion-{{ id }}\" class=\"accordion-title-link collapsed\" data-bs-toggle=\"collapse\" data-bs-parent=\"#accordion-installation\" aria-expanded=\"false\" aria-controls=\"accordion-{{ id }}\">\n                    <span class=\"accordion-title-link-text\">{{ title }}</span>\n                    <span class=\"accordion-title-link-state\"></span>\n                </a>\n            </h4>\n        </div>\n        <div id=\"accordion-{{ id }}\" class=\"accordion-collapse collapse\" aria-labelledby=\"accordion-heading-{{ id }}\" data-bs-parent=\"#accordion-installation\">\n            <div class=\"accordion-body card-body\">\n                <div class=\"accordion-content\">\n                    <div class=\"accordion-content-item accordion-content-text\">\n                        {{ content }}\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n{% endmacro %}\n\n{% block body %}\n    {% import _self as ui %}\n\n    {% frame with { color: 'dark', height: 'small', center: true, indent: true } %}\n        <h1>Congratulations!</h1>\n        <p class=\"lead\">\n            We have successfully generated your site package. You can review the generated configuration below, or\n            download your site package.\n        </p>\n        <a href=\"#\" class=\"btn btn-lg btn-primary\"><span class=\"btn-text\">Download</span></a>\n    {% endframe %}\n\n    {% frame with { indent: true, id: 'sitepackage-installation', title: 'Install the Site Package', color: 'lighter' } %}\n        <div class=\"accordion\" id=\"accordion-installation\">\n            {% set composer %}\n                <p>Use this method if you have a <a href=\"#\">Composer-based TYPO3 installation</a>.</p>\n                <p>Download the site package, save and unzip it into the folder <a href=\"#\">packages/</a> in the root of your TYPO3 installation. Then require it with Composer in the folder that contains your root composer.json file.</p>\n                <pre><code>unzip {{ config.extension['Extension key'] }}.zip -d packages/{{ config.extension['Extension key'] }}\ncomposer req {{ config.php.Composer }}:@dev</code></pre>\n                <p>See also: <a href=\"#\">Install the site package you just created</a>.</p>\n            {% endset %}\n            {% set classic %}\n                <p>Use this method if you have a <a href=\"#\">classic TYPO3 installation (no Composer)</a>.</p>\n                <p>Download the site package, save and unzip it into the folder <a href=\"#\">typo3conf/ext/{{ config.extension['Extension key'] }}/</a>, then activate the extension in the Extension Manager.</p>\n                <pre><code>unzip {{ config.extension['Extension key'] }}.zip -d typo3conf/ext/{{ config.extension['Extension key'] }}</code></pre>\n            {% endset %}\n            {{ ui.step('composer', 'Composer-based TYPO3 installation', composer) }}\n            {{ ui.step('classic', 'Classic TYPO3 installation (no Composer)', classic) }}\n        </div>\n    {% endframe %}\n\n    {% frame with { indent: true } %}\n        <h2>Generated Configuration</h2>\n        {% for title, rows in config %}\n            {{ ui.group(title|capitalize, rows) }}\n        {% endfor %}\n        <p>\n            <a href=\"#\" class=\"btn btn-light\"><span class=\"btn-text\">Restart</span></a>\n            <a href=\"#\" class=\"btn btn-primary\"><span class=\"btn-text\">Edit configuration</span></a>\n        </p>\n    {% endframe %}\n    {% frame with { color: 'primary' } %}\n        <div class=\"card-group-element card-group-element-align-left card-group-element-columns-2\">\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Questions about the TYPO3 CMS?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Ask the community at TYPO3 Talk</a>\n                <a class=\"btn btn-dark\" href=\"#\">Ask at Stack Overflow</a>\n            </div>\n            <div class=\"card-group-element-item\">\n                <p class=\"lead\">Want to contribute to this website or report feedback?</p>\n                <a class=\"btn btn-dark\" href=\"#\">Go to our GitHub repository</a>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"config\": {\n        \"base package\": {\n            \"TYPO3 version\": \"13.4\",\n            \"Base package\": \"bootstrap_package\"\n        },\n        \"extension\": {\n            \"Title\": \"My Site Package\",\n            \"Description\": \"A site package for the relaunch of example.org\",\n            \"Extension key\": \"my_site_package\",\n            \"Repository\": \"https://github.com/example/my-site-package\"\n        },\n        \"php\": {\n            \"Vendor\": \"Example\",\n            \"Package\": \"MySitePackage\",\n            \"PSR-4\": \"Example\\\\MySitePackage\",\n            \"Composer\": \"example/my-site-package\"\n        },\n        \"author\": {\n            \"Name\": \"Jane Doe\",\n            \"Email\": \"jane.doe@example.org\",\n            \"Company\": \"Example Agency GmbH\",\n            \"Homepage\": \"https://example.org\"\n        }\n    }\n}"}},
    render: () => fragment(`
<div class="page-wrapper page-background-lighter">
        <header class="page-header">
            <typo3-universe>
                <!-- Fallback to consume the defined space on loading and no component support -->
                <div style="display: block; height: 44px; background-color: #313131;"></div>
            </typo3-universe>
            <nav class="navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg" role="banner">
                <div class="container">
                    <a class="navbar-brand" href="#">
                        <span class="navbar-brand-text">
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">get.typo3.org</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Start page</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Version download</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Release notes</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Site package form</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Site package result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                            </ul>
    
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                            <li class="nav-item nav-item-search">
                                                                                                                <a href="#" class="nav-link js-search-dialog-toggle" title="Search" aria-controls="search-dialog" aria-expanded="false">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-search"></use></svg></span></span>
            
                    <span class="nav-item-label">Search</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                                            <li class="nav-item dropdown dropdown-hover">
                                                                                                                                                <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
            
            
                    <span class="nav-item-label">Jane Doe</span>
    
            
                </a>

                                                                                                                                                                                                        <div class="dropdown-menu">
                                                                                                                                                                                                                                                                                                                        <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cog"></use></svg></span></span>
            
                    <span class="nav-item-label">Settings</span>
    
            
                </a>

                            
            
                                                                                                                                                                                                                        <div class="dropdown-divider"></div>
            
                            
            
                                                                                                                                                                                                                                                                                <a href="#" class="dropdown-item">
            
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-logout"></use></svg></span></span>
            
                    <span class="nav-item-label">Sign out</span>
    
            
                </a>

                            
            
                    
        </div>
    
                    </li>
            
                    
        </ul>
    
                    </div>
                                        <template class="navbar-more-template">
                        <li class="nav-item dropdown navbar-more">
                            <button type="button" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                                <span aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal"></use></svg></span></span></span>
                                <span class="nav-item-label">More</span>
                            </button>
                            <div class="dropdown-menu"></div>
                        </li>
                    </template>
                </div>
            </nav>
            
                                     
    
                    </header>

        <div class="page-main">
                                                    <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                                                                                                <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <ol class="breadcrumb breadcrumb-trail">
                            <li class="breadcrumb-item"><a href="#" title="Home">Home</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">Examples</li>
                                    </ol>
    </nav>

                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                                                        
            
                        <main class="page-main-content">    
    <div class="frame frame-layout-default frame-size-default frame-height-small frame-indent frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner text-center">
                                                <h1>Congratulations!</h1>
        <p class="lead">
            We have successfully generated your site package. You can review the generated configuration below, or
            download your site package.
        </p>
        <a href="#" class="btn btn-lg btn-primary"><span class="btn-text">Download</span></a>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div id="sitepackage-installation" class="frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                            <header class="frame-header">
                            <h2>
                                Install the Site Package
                                <a class="frame-header-permalink" href="#sitepackage-installation" title="Permalink to this headline"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span></a>                            </h2>
                        </header>
                                                <div class="accordion" id="accordion-installation">
                                        <div class="accordion-item card">
        <div class="accordion-header card-header" id="accordion-heading-composer">
            <h4 class="accordion-title">
                <a href="#accordion-composer" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordion-installation" aria-expanded="false" aria-controls="accordion-composer">
                    <span class="accordion-title-link-text">Composer-based TYPO3 installation</span>
                    <span class="accordion-title-link-state"></span>
                </a>
            </h4>
        </div>
        <div id="accordion-composer" class="accordion-collapse collapse" aria-labelledby="accordion-heading-composer" data-bs-parent="#accordion-installation">
            <div class="accordion-body card-body">
                <div class="accordion-content">
                    <div class="accordion-content-item accordion-content-text">
                                        <p>Use this method if you have a <a href="#">Composer-based TYPO3 installation</a>.</p>
                <p>Download the site package, save and unzip it into the folder <a href="#">packages/</a> in the root of your TYPO3 installation. Then require it with Composer in the folder that contains your root composer.json file.</p>
                <pre><code>unzip my_site_package.zip -d packages/my_site_package
composer req example/my-site-package:@dev</code></pre>
                <p>See also: <a href="#">Install the site package you just created</a>.</p>
            
                    </div>
                </div>
            </div>
        </div>
    </div>

                <div class="accordion-item card">
        <div class="accordion-header card-header" id="accordion-heading-classic">
            <h4 class="accordion-title">
                <a href="#accordion-classic" class="accordion-title-link collapsed" data-bs-toggle="collapse" data-bs-parent="#accordion-installation" aria-expanded="false" aria-controls="accordion-classic">
                    <span class="accordion-title-link-text">Classic TYPO3 installation (no Composer)</span>
                    <span class="accordion-title-link-state"></span>
                </a>
            </h4>
        </div>
        <div id="accordion-classic" class="accordion-collapse collapse" aria-labelledby="accordion-heading-classic" data-bs-parent="#accordion-installation">
            <div class="accordion-body card-body">
                <div class="accordion-content">
                    <div class="accordion-content-item accordion-content-text">
                                        <p>Use this method if you have a <a href="#">classic TYPO3 installation (no Composer)</a>.</p>
                <p>Download the site package, save and unzip it into the folder <a href="#">typo3conf/ext/my_site_package/</a>, then activate the extension in the Extension Manager.</p>
                <pre><code>unzip my_site_package.zip -d typo3conf/ext/my_site_package</code></pre>
            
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

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-indent frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <h2>Generated Configuration</h2>
                        <h3>Base package</h3>
    <dl class="row gy-0">
                    <dt class="col-sm-3">TYPO3 version</dt>
            <dd class="col-sm-9">13.4</dd>
                    <dt class="col-sm-3">Base package</dt>
            <dd class="col-sm-9">bootstrap_package</dd>
            </dl>

                        <h3>Extension</h3>
    <dl class="row gy-0">
                    <dt class="col-sm-3">Title</dt>
            <dd class="col-sm-9">My Site Package</dd>
                    <dt class="col-sm-3">Description</dt>
            <dd class="col-sm-9">A site package for the relaunch of example.org</dd>
                    <dt class="col-sm-3">Extension key</dt>
            <dd class="col-sm-9">my_site_package</dd>
                    <dt class="col-sm-3">Repository</dt>
            <dd class="col-sm-9">https://github.com/example/my-site-package</dd>
            </dl>

                        <h3>Php</h3>
    <dl class="row gy-0">
                    <dt class="col-sm-3">Vendor</dt>
            <dd class="col-sm-9">Example</dd>
                    <dt class="col-sm-3">Package</dt>
            <dd class="col-sm-9">MySitePackage</dd>
                    <dt class="col-sm-3">PSR-4</dt>
            <dd class="col-sm-9">Example\\MySitePackage</dd>
                    <dt class="col-sm-3">Composer</dt>
            <dd class="col-sm-9">example/my-site-package</dd>
            </dl>

                        <h3>Author</h3>
    <dl class="row gy-0">
                    <dt class="col-sm-3">Name</dt>
            <dd class="col-sm-9">Jane Doe</dd>
                    <dt class="col-sm-3">Email</dt>
            <dd class="col-sm-9">jane.doe@example.org</dd>
                    <dt class="col-sm-3">Company</dt>
            <dd class="col-sm-9">Example Agency GmbH</dd>
                    <dt class="col-sm-3">Homepage</dt>
            <dd class="col-sm-9">https://example.org</dd>
            </dl>

                <p>
            <a href="#" class="btn btn-light"><span class="btn-text">Restart</span></a>
            <a href="#" class="btn btn-primary"><span class="btn-text">Edit configuration</span></a>
        </p>
    
                </div>
            </div>
        </div>
    </div>
</div>
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card-group-element card-group-element-align-left card-group-element-columns-2">
            <div class="card-group-element-item">
                <p class="lead">Questions about the TYPO3 CMS?</p>
                <a class="btn btn-dark" href="#">Ask the community at TYPO3 Talk</a>
                <a class="btn btn-dark" href="#">Ask at Stack Overflow</a>
            </div>
            <div class="card-group-element-item">
                <p class="lead">Want to contribute to this website or report feedback?</p>
                <a class="btn btn-dark" href="#">Go to our GitHub repository</a>
            </div>
        </div>
    
                </div>
            </div>
        </div>
    </div>
</div>
</main>
                    </div>

        <footer class="page-footer">
                    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                
        
    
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
                                                        <ul class="page-footer-social">
                    <li>
                        <a class="page-footer-social-link" href="https://www.facebook.com/typo3" title="Follow us on Facebook">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.instagram.com/typo3_official" title="Follow us on Instagram">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://www.linkedin.com/company/typo3-gmbh" title="Follow us on LinkedIn">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://youtube.com/typo3" title="Follow us on YouTube">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://bsky.app/profile/typo3.com" title="Follow us on BlueSky">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky"></use></svg></span></span>
                        </a>
                    </li>
                    <li>
                        <a class="page-footer-social-link" href="https://typo3.social/@typo3" title="Follow us on Mastodon">
                            <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon"></use></svg></span></span>
                        </a>
                    </li>
                </ul>
                <div class="page-footer-meta">
                    <div class="page-footer-copyright">
                        <span>© 2026 <a href="https://typo3.com" target="_blank">TYPO3 GmbH</a>.</span>
                    </div>
                    <div class="page-footer-menu">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                    <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/privacy-policy" class="nav-link">
            
            
                    <span class="nav-item-label">Privacy Policy</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://typo3.com/legal-notice" class="nav-link">
            
            
                    <span class="nav-item-label">Legal Notice</span>
    
            
                </a>

                            
                    </li>
            
                                                                                                                                                        <li class="nav-item">
                                                                                                                        <a href="https://support.typo3.com" class="nav-link">
            
            
                    <span class="nav-item-label">Feedback</span>
    
            
                </a>

                            
                    </li>
            
                    
        </ul>
    
                    </div>
                </div>
            
                </div>
            </div>
        </div>
    </div>
</div>
        </footer>
    </div>
`),
};
