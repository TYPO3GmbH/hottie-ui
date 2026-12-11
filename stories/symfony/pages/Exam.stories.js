import { fragment } from '../../helpers.js';

export default {
    title: "Symfony apps/Pages/Exam",
    parameters: {
        layout: 'fullscreen',
        docs: { description: { component: "Whole pages of Exam as the application builds them from the components, with made-up data." }, story: { inline: false, iframeHeight: 900 } },
    },
};

export const Dashboard = {
    name: "Dashboard",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Exam</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My exams</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exam result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Schedule an exam</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Examination</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exams (admin)</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Exams\">Exams</a></li>\n                                </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    <div class=\"page-intro-bar\">\n                    <div class=\"frame-container frame-container-default\">\n                        <header class=\"page-intro\">\n                            <h1 class=\"page-intro-title\">Dashboard</h1>\n                                                            <div class=\"page-intro-actions\"><a class=\"btn btn-default\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span> My exams</a></div>\n                                                                                        <p class=\"page-intro-summary\">Your exams, what you can schedule next and your certifications.</p>\n                                                    </header>\n                    </div>\n                </div>\n                                                                \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"dashboard\">\n                            <div class=\"dashboard-item dashboard-span-base-12\">\n                    <h3 class=\"dashboard-item-title\">\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span>\n                        Current exams\n                    </h3>\n                    <div class=\"dashboard-item-body\">\n                        <div class=\"dashboard-actions\">\n                                                            <div class=\"dashboard-actions-entry\">\n                                    <div class=\"dashboard-actions-entry-icon\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span>\n                                    </div>\n                                    <div class=\"dashboard-actions-entry-content\">\n                                        <h4 class=\"dashboard-actions-entry-title\"><a href=\"#\">TCCI</a></h4>\n                                        <div class=\"dashboard-actions-entry-subtitle\">Online</div>\n                                        <div class=\"dashboard-actions-entry-subtitle\">Dec 3, 2026, 10:00 AM · in 2 days</div>\n                                    </div>\n                                    <div class=\"dashboard-actions-entry-actions\">\n                                                                                                                            <a class=\"btn btn-sm btn-primary\" href=\"#\">Take Exam</a>\n                                                                            </div>\n                                </div>\n                                                    </div>\n                    </div>\n                </div>\n                            <div class=\"dashboard-item dashboard-span-base-12\">\n                    <h3 class=\"dashboard-item-title\">\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span>\n                        Upcoming exams\n                    </h3>\n                    <div class=\"dashboard-item-body\">\n                        <div class=\"dashboard-actions\">\n                                                            <div class=\"dashboard-actions-entry\">\n                                    <div class=\"dashboard-actions-entry-icon\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span>\n                                    </div>\n                                    <div class=\"dashboard-actions-entry-content\">\n                                        <h4 class=\"dashboard-actions-entry-title\"><a href=\"#\">TCCD</a></h4>\n                                        <div class=\"dashboard-actions-entry-subtitle\">T3CON26 Berlin</div>\n                                        <div class=\"dashboard-actions-entry-subtitle\">Feb 12, 2027, 2:00 PM · in 2 months</div>\n                                    </div>\n                                    <div class=\"dashboard-actions-entry-actions\">\n                                                                                                                            <span class=\"status status-info\">Waiting for date</span>\n                                                                            </div>\n                                </div>\n                                                            <div class=\"dashboard-actions-entry\">\n                                    <div class=\"dashboard-actions-entry-icon\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span>\n                                    </div>\n                                    <div class=\"dashboard-actions-entry-content\">\n                                        <h4 class=\"dashboard-actions-entry-title\"><a href=\"#\">TCCI [MOCK]</a></h4>\n                                        <div class=\"dashboard-actions-entry-subtitle\">Online</div>\n                                        <div class=\"dashboard-actions-entry-subtitle\">Dec 20, 2026, 9:00 AM · in 19 days</div>\n                                    </div>\n                                    <div class=\"dashboard-actions-entry-actions\">\n                                                                                                                            <a class=\"btn btn-sm btn-primary\" href=\"#\">Prepare your Exam</a>\n                                                                            </div>\n                                </div>\n                                                    </div>\n                    </div>\n                </div>\n            \n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6\">\n                <h3 class=\"dashboard-item-title\">\n                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span>\n                    Schedule an exam\n                </h3>\n                <div class=\"dashboard-item-body\">\n                    <p>You have access to the following certifications. Schedule your exam now, for online or an on-location event.</p>\n                    <div class=\"dashboard-actions\">\n                        <div class=\"dashboard-actions-entry\">\n                            <div class=\"dashboard-actions-entry-icon\">\n                                <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span>\n                            </div>\n                            <div class=\"dashboard-actions-entry-content\">\n                                <h4 class=\"dashboard-actions-entry-title\">TYPO3 CMS Certification Bundle</h4>\n                                <div class=\"dashboard-actions-entry-subtitle\">Bundle properties</div>\n                                <ul class=\"dashboard-actions-entry-facts\">\n                                    <li>Used online exams: <strong>1 of 3</strong></li>\n                                    <li>Available certifications: <strong>TCCI, TCCD, TCCE</strong></li>\n                                    <li>Passed exam: <strong>TCCC</strong></li>\n                                </ul>\n                                <div class=\"dashboard-actions-entry-meta\">\n                                    <span class=\"status status-warning\">Valid until: Jun 30, 2027</span>\n                                </div>\n                                <p class=\"dashboard-actions-entry-note\">When scheduling, you can choose the certification type in the next step.</p>\n                            </div>\n                            <div class=\"dashboard-actions-entry-actions\">\n                                <a class=\"btn btn-sm btn-default\" href=\"#\">Schedule</a>\n                            </div>\n                        </div>\n                                                    <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span>\n                                </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <h4 class=\"dashboard-actions-entry-title\">TCCE</h4>\n                                    <div class=\"dashboard-actions-entry-subtitle\">Single certification purchase</div>\n                                    <div class=\"dashboard-actions-entry-meta\">\n                                        <span class=\"status status-success\">Valid until: Nov 15, 2027</span>\n                                    </div>\n                                                                    </div>\n                                <div class=\"dashboard-actions-entry-actions\">\n                                                                            <a class=\"btn btn-sm btn-default\" href=\"#\">Schedule</a>\n                                                                    </div>\n                            </div>\n                                                    <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span>\n                                </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <h4 class=\"dashboard-actions-entry-title\">TCCD</h4>\n                                    <div class=\"dashboard-actions-entry-subtitle\">Single certification purchase</div>\n                                    <div class=\"dashboard-actions-entry-meta\">\n                                        <span class=\"status status-danger\">Valid until: Jan 20, 2027</span>\n                                    </div>\n                                                                            <p class=\"dashboard-actions-entry-note\">Scheduling is currently unavailable because a certification process for this type is already in progress.</p>\n                                                                    </div>\n                                <div class=\"dashboard-actions-entry-actions\">\n                                                                            <button class=\"btn btn-sm btn-default\" disabled=\"\" type=\"button\">Schedule</button>\n                                                                    </div>\n                            </div>\n                                            </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a class=\"dashboard-item-footer-link\" href=\"#\">Purchase exam access</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6\">\n                <h3 class=\"dashboard-item-title\">\n                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span>\n                    Upcoming On-Site Events\n                </h3>\n                <div class=\"dashboard-item-body\">\n                    <p>The next TYPO3 events with on-site certification opportunities.</p>\n                    <div class=\"dashboard-actions\">\n                                                    <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span>\n                                </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <h4 class=\"dashboard-actions-entry-title\"><a href=\"#\">T3CON26 Berlin</a></h4>\n                                    <div class=\"dashboard-actions-entry-subtitle\">Feb 12, 2027, 9:00 AM</div>\n                                    <div class=\"dashboard-actions-entry-subtitle\">Estrel Congress Center, Sonnenallee 225, 12057 Berlin</div>\n                                    <div class=\"dashboard-actions-entry-meta\">\n                                        <span class=\"status status-success\">Seats available</span>\n                                    </div>\n                                </div>\n                                <div class=\"dashboard-actions-entry-actions\">\n                                    <a class=\"btn btn-sm btn-default\" href=\"#\">Show more details</a>\n                                </div>\n                            </div>\n                                                    <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span>\n                                </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <h4 class=\"dashboard-actions-entry-title\"><a href=\"#\">TYPO3 Developer Days 2027</a></h4>\n                                    <div class=\"dashboard-actions-entry-subtitle\">Apr 22, 2027, 9:00 AM</div>\n                                    <div class=\"dashboard-actions-entry-subtitle\">Hotel Bergblick, Alpenstrasse 4, 6020 Innsbruck</div>\n                                    <div class=\"dashboard-actions-entry-meta\">\n                                        <span class=\"status status-warning\">Few seats left</span>\n                                    </div>\n                                </div>\n                                <div class=\"dashboard-actions-entry-actions\">\n                                    <a class=\"btn btn-sm btn-default\" href=\"#\">Show more details</a>\n                                </div>\n                            </div>\n                                                    <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span>\n                                </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <h4 class=\"dashboard-actions-entry-title\"><a href=\"#\">TYPO3 Community Day Utrecht</a></h4>\n                                    <div class=\"dashboard-actions-entry-subtitle\">Jun 5, 2027, 10:00 AM</div>\n                                    <div class=\"dashboard-actions-entry-subtitle\">Jaarbeurs Utrecht, Jaarbeursplein 6, 3521 AL Utrecht</div>\n                                    <div class=\"dashboard-actions-entry-meta\">\n                                        <span class=\"status status-danger\">Fully booked</span>\n                                    </div>\n                                </div>\n                                <div class=\"dashboard-actions-entry-actions\">\n                                    <a class=\"btn btn-sm btn-default\" href=\"#\">Show more details</a>\n                                </div>\n                            </div>\n                                            </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a class=\"dashboard-item-footer-link\" href=\"#\">See all upcoming events</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-certificate\"></use></svg></span></span> Certifications</h3>\n                <div class=\"dashboard-item-body\">\n                    <ul class=\"certification-tiles\">\n                                                    <li>\n                                <div class=\"certification-tile\">\n                                    <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tcci.e34f4715.svg\" alt=\"\">\n                                    <span class=\"certification-tile-title\">TYPO3 CMS Certified Integrator (TCCI)</span>\n                                                                            <span class=\"status status-neutral is-plain\">Not certified yet</span>\n                                                                    </div>\n                            </li>\n                                                    <li>\n                                <div class=\"certification-tile\">\n                                    <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tccd.4000f395.svg\" alt=\"\">\n                                    <span class=\"certification-tile-title\">TYPO3 CMS Certified Developer (TCCD)</span>\n                                                                            <span class=\"certification-tile-meta\">Expired on Mar 14, 2026</span>\n                                        <span class=\"status status-neutral is-plain\">Expired</span>\n                                                                    </div>\n                            </li>\n                                                    <li>\n                                <div class=\"certification-tile\">\n                                    <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tcce.6c5eac49.svg\" alt=\"\">\n                                    <span class=\"certification-tile-title\">TYPO3 CMS Certified Editor (TCCE)</span>\n                                                                            <span class=\"status status-neutral is-plain\">Not certified yet</span>\n                                                                    </div>\n                            </li>\n                                                    <li>\n                                <div class=\"certification-tile is-active\">\n                                    <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tccc.e7238196.svg\" alt=\"\">\n                                    <span class=\"certification-tile-title\">TYPO3 CMS Certified Consultant (TCCC)</span>\n                                                                            <span class=\"certification-tile-meta\">Valid until Sep 30, 2028</span>\n                                        <span class=\"status status-success is-plain\">Active</span>\n                                                                    </div>\n                            </li>\n                                            </ul>\n                </div>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The start page of the exam platform: the exams that are current or\n # upcoming, what can be scheduled with the bundle or a single access, the\n # next on-site events and the certifications of the person. All data comes\n # from the provider \"example/exam-dashboard\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Dashboard{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([], {label: 'Exams', url: '#'}) }}\n{% endblock %}\n{% block page_title %}Dashboard{% endblock %}\n{% block page_actions %}<a class=\"btn btn-default\" href=\"#\">{{ icon('actions-graduation-cap') }} My exams</a>{% endblock %}\n{% block page_summary %}Your exams, what you can schedule next and your certifications.{% endblock %}\n\n{% block body %}\n    {% frame %}\n        <div class=\"dashboard\">\n            {% for group in groups %}\n                <div class=\"dashboard-item dashboard-span-base-12\">\n                    <h3 class=\"dashboard-item-title\">\n                        {{ icon('actions-graduation-cap') }}\n                        {{ group.title }}\n                    </h3>\n                    <div class=\"dashboard-item-body\">\n                        <div class=\"dashboard-actions\">\n                            {% for exam in group.exams %}\n                                <div class=\"dashboard-actions-entry\">\n                                    <div class=\"dashboard-actions-entry-icon\">\n                                        {{ icon('actions-graduation-cap') }}\n                                    </div>\n                                    <div class=\"dashboard-actions-entry-content\">\n                                        <h4 class=\"dashboard-actions-entry-title\"><a href=\"#\">{{ exam.title }}{% if exam.mock %} [MOCK]{% endif %}</a></h4>\n                                        <div class=\"dashboard-actions-entry-subtitle\">{{ exam.place }}</div>\n                                        <div class=\"dashboard-actions-entry-subtitle\">{{ exam.date }} · {{ exam.relative }}</div>\n                                    </div>\n                                    <div class=\"dashboard-actions-entry-actions\">\n                                        {# What the person does next is the main action, the only orange button of the page #}\n                                        {% if exam.action %}\n                                            <a class=\"btn btn-sm btn-{{ exam.action.tone }}\" href=\"#\">{{ exam.action.label }}</a>\n                                        {% else %}\n                                            <span class=\"status status-{{ exam.status.tone }}\">{{ exam.status.label }}</span>\n                                        {% endif %}\n                                    </div>\n                                </div>\n                            {% endfor %}\n                        </div>\n                    </div>\n                </div>\n            {% endfor %}\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6\">\n                <h3 class=\"dashboard-item-title\">\n                    {{ icon('actions-book') }}\n                    Schedule an exam\n                </h3>\n                <div class=\"dashboard-item-body\">\n                    <p>You have access to the following certifications. Schedule your exam now, for online or an on-location event.</p>\n                    <div class=\"dashboard-actions\">\n                        <div class=\"dashboard-actions-entry\">\n                            <div class=\"dashboard-actions-entry-icon\">\n                                {{ icon('actions-graduation-cap') }}\n                            </div>\n                            <div class=\"dashboard-actions-entry-content\">\n                                <h4 class=\"dashboard-actions-entry-title\">{{ schedule.bundle.title }}</h4>\n                                <div class=\"dashboard-actions-entry-subtitle\">Bundle properties</div>\n                                <ul class=\"dashboard-actions-entry-facts\">\n                                    <li>Used online exams: <strong>{{ schedule.bundle.usedOnline }} of {{ schedule.bundle.maxOnline }}</strong></li>\n                                    <li>Available certifications: <strong>{{ schedule.bundle.available }}</strong></li>\n                                    <li>Passed exam: <strong>{{ schedule.bundle.passed }}</strong></li>\n                                </ul>\n                                <div class=\"dashboard-actions-entry-meta\">\n                                    <span class=\"status status-{{ schedule.bundle.validityTone }}\">Valid until: {{ schedule.bundle.validUntil }}</span>\n                                </div>\n                                <p class=\"dashboard-actions-entry-note\">When scheduling, you can choose the certification type in the next step.</p>\n                            </div>\n                            <div class=\"dashboard-actions-entry-actions\">\n                                <a class=\"btn btn-sm btn-default\" href=\"#\">Schedule</a>\n                            </div>\n                        </div>\n                        {% for access in schedule.accesses %}\n                            <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                    {{ icon('actions-graduation-cap') }}\n                                </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <h4 class=\"dashboard-actions-entry-title\">{{ access.title }}</h4>\n                                    <div class=\"dashboard-actions-entry-subtitle\">Single certification purchase</div>\n                                    <div class=\"dashboard-actions-entry-meta\">\n                                        <span class=\"status status-{{ access.validityTone }}\">Valid until: {{ access.validUntil }}</span>\n                                    </div>\n                                    {% if access.blocked %}\n                                        <p class=\"dashboard-actions-entry-note\">Scheduling is currently unavailable because a certification process for this type is already in progress.</p>\n                                    {% endif %}\n                                </div>\n                                <div class=\"dashboard-actions-entry-actions\">\n                                    {% if access.blocked %}\n                                        <button class=\"btn btn-sm btn-default\" disabled type=\"button\">Schedule</button>\n                                    {% else %}\n                                        <a class=\"btn btn-sm btn-default\" href=\"#\">Schedule</a>\n                                    {% endif %}\n                                </div>\n                            </div>\n                        {% endfor %}\n                    </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a class=\"dashboard-item-footer-link\" href=\"#\">Purchase exam access</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6\">\n                <h3 class=\"dashboard-item-title\">\n                    {{ icon('actions-calendar') }}\n                    Upcoming On-Site Events\n                </h3>\n                <div class=\"dashboard-item-body\">\n                    <p>The next TYPO3 events with on-site certification opportunities.</p>\n                    <div class=\"dashboard-actions\">\n                        {% for event in events %}\n                            <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                    {{ icon('actions-calendar') }}\n                                </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <h4 class=\"dashboard-actions-entry-title\"><a href=\"#\">{{ event.title }}</a></h4>\n                                    <div class=\"dashboard-actions-entry-subtitle\">{{ event.date }}</div>\n                                    <div class=\"dashboard-actions-entry-subtitle\">{{ event.address|split(\"\\n\")|join(', ') }}</div>\n                                    <div class=\"dashboard-actions-entry-meta\">\n                                        <span class=\"status status-{{ event.badge.tone }}\">{{ event.badge.label }}</span>\n                                    </div>\n                                </div>\n                                <div class=\"dashboard-actions-entry-actions\">\n                                    <a class=\"btn btn-sm btn-default\" href=\"#\">Show more details</a>\n                                </div>\n                            </div>\n                        {% endfor %}\n                    </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a class=\"dashboard-item-footer-link\" href=\"#\">See all upcoming events</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-certificate') }} Certifications</h3>\n                <div class=\"dashboard-item-body\">\n                    <ul class=\"certification-tiles\">\n                        {% for certification in certifications %}\n                            <li>\n                                <div class=\"certification-tile{{ certification.state == 'active' ? ' is-active' }}\">\n                                    <img class=\"certification-tile-image\" src=\"{{ asset('bundles/template/images/badges/certifications/' ~ certification.type ~ '.svg', 'template') }}\" alt=\"\">\n                                    <span class=\"certification-tile-title\">{{ certification.title }}</span>\n                                    {% if certification.state == 'active' %}\n                                        <span class=\"certification-tile-meta\">Valid until {{ certification.date }}</span>\n                                        <span class=\"status status-success is-plain\">Active</span>\n                                    {% elseif certification.state == 'expired' %}\n                                        <span class=\"certification-tile-meta\">Expired on {{ certification.date }}</span>\n                                        <span class=\"status status-neutral is-plain\">Expired</span>\n                                    {% else %}\n                                        <span class=\"status status-neutral is-plain\">Not certified yet</span>\n                                    {% endif %}\n                                </div>\n                            </li>\n                        {% endfor %}\n                    </ul>\n                </div>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"groups\": [\n        {\n            \"title\": \"Current exams\",\n            \"exams\": [\n                {\n                    \"title\": \"TCCI\",\n                    \"mock\": false,\n                    \"place\": \"Online\",\n                    \"date\": \"Dec 3, 2026, 10:00 AM\",\n                    \"relative\": \"in 2 days\",\n                    \"action\": {\n                        \"label\": \"Take Exam\",\n                        \"tone\": \"primary\"\n                    },\n                    \"status\": null\n                }\n            ]\n        },\n        {\n            \"title\": \"Upcoming exams\",\n            \"exams\": [\n                {\n                    \"title\": \"TCCD\",\n                    \"mock\": false,\n                    \"place\": \"T3CON26 Berlin\",\n                    \"date\": \"Feb 12, 2027, 2:00 PM\",\n                    \"relative\": \"in 2 months\",\n                    \"action\": null,\n                    \"status\": {\n                        \"label\": \"Waiting for date\",\n                        \"tone\": \"info\"\n                    }\n                },\n                {\n                    \"title\": \"TCCI\",\n                    \"mock\": true,\n                    \"place\": \"Online\",\n                    \"date\": \"Dec 20, 2026, 9:00 AM\",\n                    \"relative\": \"in 19 days\",\n                    \"action\": {\n                        \"label\": \"Prepare your Exam\",\n                        \"tone\": \"primary\"\n                    },\n                    \"status\": null\n                }\n            ]\n        }\n    ],\n    \"schedule\": {\n        \"bundle\": {\n            \"title\": \"TYPO3 CMS Certification Bundle\",\n            \"usedOnline\": 1,\n            \"maxOnline\": 3,\n            \"available\": \"TCCI, TCCD, TCCE\",\n            \"passed\": \"TCCC\",\n            \"validUntil\": \"Jun 30, 2027\",\n            \"validityTone\": \"warning\",\n            \"canSchedule\": true\n        },\n        \"accesses\": [\n            {\n                \"title\": \"TCCE\",\n                \"validUntil\": \"Nov 15, 2027\",\n                \"validityTone\": \"success\",\n                \"blocked\": false\n            },\n            {\n                \"title\": \"TCCD\",\n                \"validUntil\": \"Jan 20, 2027\",\n                \"validityTone\": \"danger\",\n                \"blocked\": true\n            }\n        ]\n    },\n    \"events\": [\n        {\n            \"title\": \"T3CON26 Berlin\",\n            \"date\": \"Feb 12, 2027, 9:00 AM\",\n            \"address\": \"Estrel Congress Center\\nSonnenallee 225\\n12057 Berlin\",\n            \"badge\": {\n                \"label\": \"Seats available\",\n                \"tone\": \"success\"\n            }\n        },\n        {\n            \"title\": \"TYPO3 Developer Days 2027\",\n            \"date\": \"Apr 22, 2027, 9:00 AM\",\n            \"address\": \"Hotel Bergblick\\nAlpenstrasse 4\\n6020 Innsbruck\",\n            \"badge\": {\n                \"label\": \"Few seats left\",\n                \"tone\": \"warning\"\n            }\n        },\n        {\n            \"title\": \"TYPO3 Community Day Utrecht\",\n            \"date\": \"Jun 5, 2027, 10:00 AM\",\n            \"address\": \"Jaarbeurs Utrecht\\nJaarbeursplein 6\\n3521 AL Utrecht\",\n            \"badge\": {\n                \"label\": \"Fully booked\",\n                \"tone\": \"danger\"\n            }\n        }\n    ],\n    \"certifications\": [\n        {\n            \"type\": \"tcci\",\n            \"title\": \"TYPO3 CMS Certified Integrator (TCCI)\",\n            \"state\": \"none\",\n            \"date\": null\n        },\n        {\n            \"type\": \"tccd\",\n            \"title\": \"TYPO3 CMS Certified Developer (TCCD)\",\n            \"state\": \"expired\",\n            \"date\": \"Mar 14, 2026\"\n        },\n        {\n            \"type\": \"tcce\",\n            \"title\": \"TYPO3 CMS Certified Editor (TCCE)\",\n            \"state\": \"none\",\n            \"date\": null\n        },\n        {\n            \"type\": \"tccc\",\n            \"title\": \"TYPO3 CMS Certified Consultant (TCCC)\",\n            \"state\": \"active\",\n            \"date\": \"Sep 30, 2028\"\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Exam</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Dashboard</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My exams</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exam result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Schedule an exam</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Examination</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exams (admin)</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="Exams">Exams</a></li>
                                </ol>
    </nav>


                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                    <div class="page-intro-bar">
                    <div class="frame-container frame-container-default">
                        <header class="page-intro">
                            <h1 class="page-intro-title">Dashboard</h1>
                                                            <div class="page-intro-actions"><a class="btn btn-default" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span> My exams</a></div>
                                                                                        <p class="page-intro-summary">Your exams, what you can schedule next and your certifications.</p>
                                                    </header>
                    </div>
                </div>
                                                                
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="dashboard">
                            <div class="dashboard-item dashboard-span-base-12">
                    <h3 class="dashboard-item-title">
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span>
                        Current exams
                    </h3>
                    <div class="dashboard-item-body">
                        <div class="dashboard-actions">
                                                            <div class="dashboard-actions-entry">
                                    <div class="dashboard-actions-entry-icon">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span>
                                    </div>
                                    <div class="dashboard-actions-entry-content">
                                        <h4 class="dashboard-actions-entry-title"><a href="#">TCCI</a></h4>
                                        <div class="dashboard-actions-entry-subtitle">Online</div>
                                        <div class="dashboard-actions-entry-subtitle">Dec 3, 2026, 10:00 AM · in 2 days</div>
                                    </div>
                                    <div class="dashboard-actions-entry-actions">
                                                                                                                            <a class="btn btn-sm btn-primary" href="#">Take Exam</a>
                                                                            </div>
                                </div>
                                                    </div>
                    </div>
                </div>
                            <div class="dashboard-item dashboard-span-base-12">
                    <h3 class="dashboard-item-title">
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span>
                        Upcoming exams
                    </h3>
                    <div class="dashboard-item-body">
                        <div class="dashboard-actions">
                                                            <div class="dashboard-actions-entry">
                                    <div class="dashboard-actions-entry-icon">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span>
                                    </div>
                                    <div class="dashboard-actions-entry-content">
                                        <h4 class="dashboard-actions-entry-title"><a href="#">TCCD</a></h4>
                                        <div class="dashboard-actions-entry-subtitle">T3CON26 Berlin</div>
                                        <div class="dashboard-actions-entry-subtitle">Feb 12, 2027, 2:00 PM · in 2 months</div>
                                    </div>
                                    <div class="dashboard-actions-entry-actions">
                                                                                                                            <span class="status status-info">Waiting for date</span>
                                                                            </div>
                                </div>
                                                            <div class="dashboard-actions-entry">
                                    <div class="dashboard-actions-entry-icon">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span>
                                    </div>
                                    <div class="dashboard-actions-entry-content">
                                        <h4 class="dashboard-actions-entry-title"><a href="#">TCCI [MOCK]</a></h4>
                                        <div class="dashboard-actions-entry-subtitle">Online</div>
                                        <div class="dashboard-actions-entry-subtitle">Dec 20, 2026, 9:00 AM · in 19 days</div>
                                    </div>
                                    <div class="dashboard-actions-entry-actions">
                                                                                                                            <a class="btn btn-sm btn-primary" href="#">Prepare your Exam</a>
                                                                            </div>
                                </div>
                                                    </div>
                    </div>
                </div>
            
            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6">
                <h3 class="dashboard-item-title">
                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span>
                    Schedule an exam
                </h3>
                <div class="dashboard-item-body">
                    <p>You have access to the following certifications. Schedule your exam now, for online or an on-location event.</p>
                    <div class="dashboard-actions">
                        <div class="dashboard-actions-entry">
                            <div class="dashboard-actions-entry-icon">
                                <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span>
                            </div>
                            <div class="dashboard-actions-entry-content">
                                <h4 class="dashboard-actions-entry-title">TYPO3 CMS Certification Bundle</h4>
                                <div class="dashboard-actions-entry-subtitle">Bundle properties</div>
                                <ul class="dashboard-actions-entry-facts">
                                    <li>Used online exams: <strong>1 of 3</strong></li>
                                    <li>Available certifications: <strong>TCCI, TCCD, TCCE</strong></li>
                                    <li>Passed exam: <strong>TCCC</strong></li>
                                </ul>
                                <div class="dashboard-actions-entry-meta">
                                    <span class="status status-warning">Valid until: Jun 30, 2027</span>
                                </div>
                                <p class="dashboard-actions-entry-note">When scheduling, you can choose the certification type in the next step.</p>
                            </div>
                            <div class="dashboard-actions-entry-actions">
                                <a class="btn btn-sm btn-default" href="#">Schedule</a>
                            </div>
                        </div>
                                                    <div class="dashboard-actions-entry">
                                <div class="dashboard-actions-entry-icon">
                                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span>
                                </div>
                                <div class="dashboard-actions-entry-content">
                                    <h4 class="dashboard-actions-entry-title">TCCE</h4>
                                    <div class="dashboard-actions-entry-subtitle">Single certification purchase</div>
                                    <div class="dashboard-actions-entry-meta">
                                        <span class="status status-success">Valid until: Nov 15, 2027</span>
                                    </div>
                                                                    </div>
                                <div class="dashboard-actions-entry-actions">
                                                                            <a class="btn btn-sm btn-default" href="#">Schedule</a>
                                                                    </div>
                            </div>
                                                    <div class="dashboard-actions-entry">
                                <div class="dashboard-actions-entry-icon">
                                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span>
                                </div>
                                <div class="dashboard-actions-entry-content">
                                    <h4 class="dashboard-actions-entry-title">TCCD</h4>
                                    <div class="dashboard-actions-entry-subtitle">Single certification purchase</div>
                                    <div class="dashboard-actions-entry-meta">
                                        <span class="status status-danger">Valid until: Jan 20, 2027</span>
                                    </div>
                                                                            <p class="dashboard-actions-entry-note">Scheduling is currently unavailable because a certification process for this type is already in progress.</p>
                                                                    </div>
                                <div class="dashboard-actions-entry-actions">
                                                                            <button class="btn btn-sm btn-default" disabled="" type="button">Schedule</button>
                                                                    </div>
                            </div>
                                            </div>
                </div>
                <div class="dashboard-item-footer">
                    <a class="dashboard-item-footer-link" href="#">Purchase exam access</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6">
                <h3 class="dashboard-item-title">
                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span>
                    Upcoming On-Site Events
                </h3>
                <div class="dashboard-item-body">
                    <p>The next TYPO3 events with on-site certification opportunities.</p>
                    <div class="dashboard-actions">
                                                    <div class="dashboard-actions-entry">
                                <div class="dashboard-actions-entry-icon">
                                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span>
                                </div>
                                <div class="dashboard-actions-entry-content">
                                    <h4 class="dashboard-actions-entry-title"><a href="#">T3CON26 Berlin</a></h4>
                                    <div class="dashboard-actions-entry-subtitle">Feb 12, 2027, 9:00 AM</div>
                                    <div class="dashboard-actions-entry-subtitle">Estrel Congress Center, Sonnenallee 225, 12057 Berlin</div>
                                    <div class="dashboard-actions-entry-meta">
                                        <span class="status status-success">Seats available</span>
                                    </div>
                                </div>
                                <div class="dashboard-actions-entry-actions">
                                    <a class="btn btn-sm btn-default" href="#">Show more details</a>
                                </div>
                            </div>
                                                    <div class="dashboard-actions-entry">
                                <div class="dashboard-actions-entry-icon">
                                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span>
                                </div>
                                <div class="dashboard-actions-entry-content">
                                    <h4 class="dashboard-actions-entry-title"><a href="#">TYPO3 Developer Days 2027</a></h4>
                                    <div class="dashboard-actions-entry-subtitle">Apr 22, 2027, 9:00 AM</div>
                                    <div class="dashboard-actions-entry-subtitle">Hotel Bergblick, Alpenstrasse 4, 6020 Innsbruck</div>
                                    <div class="dashboard-actions-entry-meta">
                                        <span class="status status-warning">Few seats left</span>
                                    </div>
                                </div>
                                <div class="dashboard-actions-entry-actions">
                                    <a class="btn btn-sm btn-default" href="#">Show more details</a>
                                </div>
                            </div>
                                                    <div class="dashboard-actions-entry">
                                <div class="dashboard-actions-entry-icon">
                                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span>
                                </div>
                                <div class="dashboard-actions-entry-content">
                                    <h4 class="dashboard-actions-entry-title"><a href="#">TYPO3 Community Day Utrecht</a></h4>
                                    <div class="dashboard-actions-entry-subtitle">Jun 5, 2027, 10:00 AM</div>
                                    <div class="dashboard-actions-entry-subtitle">Jaarbeurs Utrecht, Jaarbeursplein 6, 3521 AL Utrecht</div>
                                    <div class="dashboard-actions-entry-meta">
                                        <span class="status status-danger">Fully booked</span>
                                    </div>
                                </div>
                                <div class="dashboard-actions-entry-actions">
                                    <a class="btn btn-sm btn-default" href="#">Show more details</a>
                                </div>
                            </div>
                                            </div>
                </div>
                <div class="dashboard-item-footer">
                    <a class="dashboard-item-footer-link" href="#">See all upcoming events</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-certificate"></use></svg></span></span> Certifications</h3>
                <div class="dashboard-item-body">
                    <ul class="certification-tiles">
                                                    <li>
                                <div class="certification-tile">
                                    <img class="certification-tile-image" src="dist/images/badges/certifications/tcci.e34f4715.svg" alt="">
                                    <span class="certification-tile-title">TYPO3 CMS Certified Integrator (TCCI)</span>
                                                                            <span class="status status-neutral is-plain">Not certified yet</span>
                                                                    </div>
                            </li>
                                                    <li>
                                <div class="certification-tile">
                                    <img class="certification-tile-image" src="dist/images/badges/certifications/tccd.4000f395.svg" alt="">
                                    <span class="certification-tile-title">TYPO3 CMS Certified Developer (TCCD)</span>
                                                                            <span class="certification-tile-meta">Expired on Mar 14, 2026</span>
                                        <span class="status status-neutral is-plain">Expired</span>
                                                                    </div>
                            </li>
                                                    <li>
                                <div class="certification-tile">
                                    <img class="certification-tile-image" src="dist/images/badges/certifications/tcce.6c5eac49.svg" alt="">
                                    <span class="certification-tile-title">TYPO3 CMS Certified Editor (TCCE)</span>
                                                                            <span class="status status-neutral is-plain">Not certified yet</span>
                                                                    </div>
                            </li>
                                                    <li>
                                <div class="certification-tile is-active">
                                    <img class="certification-tile-image" src="dist/images/badges/certifications/tccc.e7238196.svg" alt="">
                                    <span class="certification-tile-title">TYPO3 CMS Certified Consultant (TCCC)</span>
                                                                            <span class="certification-tile-meta">Valid until Sep 30, 2028</span>
                                        <span class="status status-success is-plain">Active</span>
                                                                    </div>
                            </li>
                                            </ul>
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

export const MyExams = {
    name: "My exams",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Exam</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">My exams</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exam result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Schedule an exam</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Examination</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exams (admin)</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Exams\">Exams</a></li>\n                                </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    <div class=\"page-intro-bar\">\n                    <div class=\"frame-container frame-container-default\">\n                        <header class=\"page-intro\">\n                            <h1 class=\"page-intro-title\">My Exams</h1>\n                                                            <div class=\"page-intro-actions\"><a class=\"btn btn-primary\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span> Schedule an exam</a></div>\n                                                                                        <p class=\"page-intro-summary\">All exams you have scheduled, taken or are preparing for.</p>\n                                                    </header>\n                    </div>\n                </div>\n                                                                \n            \n                        <main class=\"page-main-content\">    \n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                    <section class=\"page-section\">\n                <header class=\"section-heading is-small\">\n                    <h2 class=\"section-title\">Current</h2>\n                </header>\n                            <div class=\"record-cards\">\n                    <article class=\"record-card is-running\">\n                <header class=\"record-card-head\">\n                    <h3 class=\"record-card-title\">TCCI</h3>\n                    <span class=\"status status-success\">Starting</span>\n                </header>\n                <dl class=\"fact-list is-small fact-list-columns\">\n                    <div><dt>Exam</dt><dd>90 min · 40 Questions</dd></div>\n                    <div><dt>Where</dt><dd>Online</dd></div>\n                    <div><dt>When</dt><dd>Dec 1, 2026, 10:00 AM<br><span class=\"text-secondary\">now</span></dd></div>\n                                    </dl>\n                <footer class=\"record-card-foot\">\n                                            <a class=\"btn btn-sm btn-primary\" href=\"#\">Take <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right\"></use></svg></span></span></a>\n                                    </footer>\n            </article>\n            </div>\n\n            </section>\n                    <section class=\"page-section\">\n                <header class=\"section-heading is-small\">\n                    <h2 class=\"section-title\">Upcoming</h2>\n                </header>\n                            <div class=\"record-cards\">\n                    <article class=\"record-card\">\n                <header class=\"record-card-head\">\n                    <h3 class=\"record-card-title\">TCCD</h3>\n                    <span class=\"status status-info\">Waiting for date</span>\n                </header>\n                <dl class=\"fact-list is-small fact-list-columns\">\n                    <div><dt>Exam</dt><dd>120 min · 60 Questions</dd></div>\n                    <div><dt>Where</dt><dd>T3CON26 Berlin</dd></div>\n                    <div><dt>When</dt><dd>Feb 12, 2027, 2:00 PM<br><span class=\"text-secondary\">in 2 months</span></dd></div>\n                                            <div><dt>Address</dt><dd>Estrel Congress Center<br>\nSonnenallee 225<br>\n12057 Berlin</dd></div>\n                                    </dl>\n                <footer class=\"record-card-foot\">\n                                            <a class=\"btn btn-sm btn-default\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span> View Exam</a>\n                                    </footer>\n            </article>\n                    <article class=\"record-card\">\n                <header class=\"record-card-head\">\n                    <h3 class=\"record-card-title\">TCCE</h3>\n                    <span class=\"status status-warning\">Waiting for check-in</span>\n                </header>\n                <dl class=\"fact-list is-small fact-list-columns\">\n                    <div><dt>Exam</dt><dd>60 min · 30 Questions</dd></div>\n                    <div><dt>Where</dt><dd>Online</dd></div>\n                    <div><dt>When</dt><dd>Dec 15, 2026, 11:00 AM<br><span class=\"text-secondary\">in 14 days</span></dd></div>\n                                    </dl>\n                <footer class=\"record-card-foot\">\n                                            <a class=\"btn btn-sm btn-default\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span> View Exam</a>\n                                    </footer>\n            </article>\n            </div>\n\n            </section>\n                    <section class=\"page-section\">\n                <header class=\"section-heading is-small\">\n                    <h2 class=\"section-title\">Preparation</h2>\n                </header>\n                            <div class=\"record-cards\">\n                    <article class=\"record-card\">\n                <header class=\"record-card-head\">\n                    <h3 class=\"record-card-title\">TCCC</h3>\n                    <span class=\"status status-neutral\">Scheduling</span>\n                </header>\n                <dl class=\"fact-list is-small fact-list-columns\">\n                    <div><dt>Exam</dt><dd>75 min · 35 Questions</dd></div>\n                    <div><dt>Where</dt><dd>T3 Developer Days 2027</dd></div>\n                    <div><dt>When</dt><dd>Apr 22, 2027, 9:00 AM<br><span class=\"text-secondary\">in 4 months</span></dd></div>\n                                            <div><dt>Address</dt><dd>Hotel Bergblick<br>\nAlpenstrasse 4<br>\n6020 Innsbruck</dd></div>\n                                    </dl>\n                <footer class=\"record-card-foot\">\n                                            <a class=\"btn btn-sm btn-default\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span> View Exam</a>\n                                    </footer>\n            </article>\n            </div>\n\n            </section>\n        \n        <section class=\"page-section\">\n            <header class=\"section-heading is-small\">\n                <h2 class=\"section-title\">Past</h2>\n            </header>\n        <div class=\"card\">\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                        <tr>\n                            <th colspan=\"3\">Exam</th>\n                            <th>Date</th>\n                            <th></th>\n                            <th></th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                                                    <tr>\n                                <th data-type=\"icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span></th>\n                                <th data-type=\"title\">\n                                    <a href=\"#\"><strong>TCCI</strong></a>\n                                    <br><small>Online</small>\n                                </th>\n                                <th data-type=\"badge\"><span class=\"status status-success\">Passed</span></th>\n                                <td>Mar 14, 2026, 9:30 AM<br><small>8 months ago</small></td>\n                                <td data-type=\"fill\"></td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span></th>\n                                <th data-type=\"title\">\n                                    <a href=\"#\"><strong>TCCD</strong></a>\n                                    <br><small>T3CON25 Dresden</small>\n                                </th>\n                                <th data-type=\"badge\"><span class=\"status status-danger\">Failed</span></th>\n                                <td>Oct 9, 2025, 3:00 PM<br><small>1 year ago</small></td>\n                                <td data-type=\"fill\"></td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap\"></use></svg></span></span></th>\n                                <th data-type=\"title\">\n                                    <a href=\"#\"><strong>TCCE</strong></a>\n                                    <br><small>Online</small>\n                                </th>\n                                <th data-type=\"badge\"><span class=\"status status-success\">Passed</span></th>\n                                <td>May 2, 2025, 1:00 PM<br><small>1 year ago</small></td>\n                                <td data-type=\"fill\"></td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                            </tbody>\n                </table>\n            </div>\n        </div>\n        </section>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The exams of a person, grouped by status: current, upcoming and in\n # preparation as record cards, the past ones as a table. All data comes\n # from the provider \"example/exam-myexams\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}My Exams{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([], {label: 'Exams', url: '#'}) }}\n{% endblock %}\n{% block page_title %}My Exams{% endblock %}\n{% block page_actions %}<a class=\"btn btn-primary\" href=\"#\">{{ icon('actions-book') }} Schedule an exam</a>{% endblock %}\n{% block page_summary %}All exams you have scheduled, taken or are preparing for.{% endblock %}\n\n{#\n # The exams of a status as record cards: the name and the status in the\n # head, the facts of the exam, then what to do with it. The exam that runs\n # now has the blue border and the one orange button.\n #}\n{% macro deck(exams) %}\n    {# The severities of the exam platform as tones of the bundle #}\n    {% set tones = {secondary: 'neutral', primary: 'info'} %}\n    <div class=\"record-cards\">\n        {% for exam in exams %}\n            <article class=\"record-card{{ exam.action ? ' is-running' }}\">\n                <header class=\"record-card-head\">\n                    <h3 class=\"record-card-title\">{{ exam.title }}</h3>\n                    <span class=\"status status-{{ tones[exam.tone] ?? exam.tone }}\">{{ exam.status }}</span>\n                </header>\n                <dl class=\"fact-list is-small fact-list-columns\">\n                    <div><dt>Exam</dt><dd>{{ exam.info }}</dd></div>\n                    <div><dt>Where</dt><dd>{{ exam.place }}</dd></div>\n                    <div><dt>When</dt><dd>{{ exam.date }}<br><span class=\"text-secondary\">{{ exam.relative }}</span></dd></div>\n                    {% if exam.address %}\n                        <div><dt>Address</dt><dd>{{ exam.address|nl2br }}</dd></div>\n                    {% endif %}\n                </dl>\n                <footer class=\"record-card-foot\">\n                    {% if exam.action %}\n                        <a class=\"btn btn-sm btn-primary\" href=\"#\">{{ exam.action }} {{ icon('actions-arrow-right') }}</a>\n                    {% else %}\n                        <a class=\"btn btn-sm btn-default\" href=\"#\">{{ icon('actions-eye') }} View Exam</a>\n                    {% endif %}\n                </footer>\n            </article>\n        {% endfor %}\n    </div>\n{% endmacro %}\n\n{% block body %}\n    {% import _self as ui %}\n\n    {% frame %}\n        {# What runs now comes first #}\n        {% for title, exams in {Current: current, Upcoming: upcoming, Preparation: preparation} %}\n            <section class=\"page-section\">\n                <header class=\"section-heading is-small\">\n                    <h2 class=\"section-title\">{{ title }}</h2>\n                </header>\n                {{ ui.deck(exams) }}\n            </section>\n        {% endfor %}\n\n        <section class=\"page-section\">\n            <header class=\"section-heading is-small\">\n                <h2 class=\"section-title\">Past</h2>\n            </header>\n        <div class=\"card\">\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                        <tr>\n                            <th colspan=\"3\">Exam</th>\n                            <th>Date</th>\n                            <th></th>\n                            <th></th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                        {% for exam in past %}\n                            <tr>\n                                <th data-type=\"icon\">{{ icon('actions-graduation-cap') }}</th>\n                                <th data-type=\"title\">\n                                    <a href=\"#\"><strong>{{ exam.title }}</strong></a>\n                                    <br><small>{{ exam.place }}</small>\n                                </th>\n                                <th data-type=\"badge\"><span class=\"status status-{{ exam.tone }}\">{{ exam.status }}</span></th>\n                                <td>{{ exam.date }}<br><small>{{ exam.relative }}</small></td>\n                                <td data-type=\"fill\"></td>\n                                <td data-type=\"actions\">\n                                    <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                        <span class=\"datatable-action-icon\">{{ icon('actions-eye') }}</span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                    </a>\n                                </td>\n                            </tr>\n                        {% endfor %}\n                    </tbody>\n                </table>\n            </div>\n        </div>\n        </section>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"upcoming\": [\n        {\n            \"title\": \"TCCD\",\n            \"info\": \"120 min · 60 Questions\",\n            \"status\": \"Waiting for date\",\n            \"tone\": \"info\",\n            \"place\": \"T3CON26 Berlin\",\n            \"date\": \"Feb 12, 2027, 2:00 PM\",\n            \"relative\": \"in 2 months\",\n            \"address\": \"Estrel Congress Center\\nSonnenallee 225\\n12057 Berlin\",\n            \"action\": null\n        },\n        {\n            \"title\": \"TCCE\",\n            \"info\": \"60 min · 30 Questions\",\n            \"status\": \"Waiting for check-in\",\n            \"tone\": \"warning\",\n            \"place\": \"Online\",\n            \"date\": \"Dec 15, 2026, 11:00 AM\",\n            \"relative\": \"in 14 days\",\n            \"address\": null,\n            \"action\": null\n        }\n    ],\n    \"current\": [\n        {\n            \"title\": \"TCCI\",\n            \"info\": \"90 min · 40 Questions\",\n            \"status\": \"Starting\",\n            \"tone\": \"success\",\n            \"place\": \"Online\",\n            \"date\": \"Dec 1, 2026, 10:00 AM\",\n            \"relative\": \"now\",\n            \"address\": null,\n            \"action\": \"Take\"\n        }\n    ],\n    \"preparation\": [\n        {\n            \"title\": \"TCCC\",\n            \"info\": \"75 min · 35 Questions\",\n            \"status\": \"Scheduling\",\n            \"tone\": \"secondary\",\n            \"place\": \"T3 Developer Days 2027\",\n            \"date\": \"Apr 22, 2027, 9:00 AM\",\n            \"relative\": \"in 4 months\",\n            \"address\": \"Hotel Bergblick\\nAlpenstrasse 4\\n6020 Innsbruck\",\n            \"action\": null\n        }\n    ],\n    \"past\": [\n        {\n            \"title\": \"TCCI\",\n            \"place\": \"Online\",\n            \"status\": \"Passed\",\n            \"tone\": \"success\",\n            \"date\": \"Mar 14, 2026, 9:30 AM\",\n            \"relative\": \"8 months ago\"\n        },\n        {\n            \"title\": \"TCCD\",\n            \"place\": \"T3CON25 Dresden\",\n            \"status\": \"Failed\",\n            \"tone\": \"danger\",\n            \"date\": \"Oct 9, 2025, 3:00 PM\",\n            \"relative\": \"1 year ago\"\n        },\n        {\n            \"title\": \"TCCE\",\n            \"place\": \"Online\",\n            \"status\": \"Passed\",\n            \"tone\": \"success\",\n            \"date\": \"May 2, 2025, 1:00 PM\",\n            \"relative\": \"1 year ago\"\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Exam</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Dashboard</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">My exams</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exam result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Schedule an exam</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Examination</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exams (admin)</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="Exams">Exams</a></li>
                                </ol>
    </nav>


                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                    <div class="page-intro-bar">
                    <div class="frame-container frame-container-default">
                        <header class="page-intro">
                            <h1 class="page-intro-title">My Exams</h1>
                                                            <div class="page-intro-actions"><a class="btn btn-primary" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span> Schedule an exam</a></div>
                                                                                        <p class="page-intro-summary">All exams you have scheduled, taken or are preparing for.</p>
                                                    </header>
                    </div>
                </div>
                                                                
            
                        <main class="page-main-content">    
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                                    <section class="page-section">
                <header class="section-heading is-small">
                    <h2 class="section-title">Current</h2>
                </header>
                            <div class="record-cards">
                    <article class="record-card is-running">
                <header class="record-card-head">
                    <h3 class="record-card-title">TCCI</h3>
                    <span class="status status-success">Starting</span>
                </header>
                <dl class="fact-list is-small fact-list-columns">
                    <div><dt>Exam</dt><dd>90 min · 40 Questions</dd></div>
                    <div><dt>Where</dt><dd>Online</dd></div>
                    <div><dt>When</dt><dd>Dec 1, 2026, 10:00 AM<br><span class="text-secondary">now</span></dd></div>
                                    </dl>
                <footer class="record-card-foot">
                                            <a class="btn btn-sm btn-primary" href="#">Take <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right"></use></svg></span></span></a>
                                    </footer>
            </article>
            </div>

            </section>
                    <section class="page-section">
                <header class="section-heading is-small">
                    <h2 class="section-title">Upcoming</h2>
                </header>
                            <div class="record-cards">
                    <article class="record-card">
                <header class="record-card-head">
                    <h3 class="record-card-title">TCCD</h3>
                    <span class="status status-info">Waiting for date</span>
                </header>
                <dl class="fact-list is-small fact-list-columns">
                    <div><dt>Exam</dt><dd>120 min · 60 Questions</dd></div>
                    <div><dt>Where</dt><dd>T3CON26 Berlin</dd></div>
                    <div><dt>When</dt><dd>Feb 12, 2027, 2:00 PM<br><span class="text-secondary">in 2 months</span></dd></div>
                                            <div><dt>Address</dt><dd>Estrel Congress Center<br>
Sonnenallee 225<br>
12057 Berlin</dd></div>
                                    </dl>
                <footer class="record-card-foot">
                                            <a class="btn btn-sm btn-default" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span> View Exam</a>
                                    </footer>
            </article>
                    <article class="record-card">
                <header class="record-card-head">
                    <h3 class="record-card-title">TCCE</h3>
                    <span class="status status-warning">Waiting for check-in</span>
                </header>
                <dl class="fact-list is-small fact-list-columns">
                    <div><dt>Exam</dt><dd>60 min · 30 Questions</dd></div>
                    <div><dt>Where</dt><dd>Online</dd></div>
                    <div><dt>When</dt><dd>Dec 15, 2026, 11:00 AM<br><span class="text-secondary">in 14 days</span></dd></div>
                                    </dl>
                <footer class="record-card-foot">
                                            <a class="btn btn-sm btn-default" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span> View Exam</a>
                                    </footer>
            </article>
            </div>

            </section>
                    <section class="page-section">
                <header class="section-heading is-small">
                    <h2 class="section-title">Preparation</h2>
                </header>
                            <div class="record-cards">
                    <article class="record-card">
                <header class="record-card-head">
                    <h3 class="record-card-title">TCCC</h3>
                    <span class="status status-neutral">Scheduling</span>
                </header>
                <dl class="fact-list is-small fact-list-columns">
                    <div><dt>Exam</dt><dd>75 min · 35 Questions</dd></div>
                    <div><dt>Where</dt><dd>T3 Developer Days 2027</dd></div>
                    <div><dt>When</dt><dd>Apr 22, 2027, 9:00 AM<br><span class="text-secondary">in 4 months</span></dd></div>
                                            <div><dt>Address</dt><dd>Hotel Bergblick<br>
Alpenstrasse 4<br>
6020 Innsbruck</dd></div>
                                    </dl>
                <footer class="record-card-foot">
                                            <a class="btn btn-sm btn-default" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span> View Exam</a>
                                    </footer>
            </article>
            </div>

            </section>
        
        <section class="page-section">
            <header class="section-heading is-small">
                <h2 class="section-title">Past</h2>
            </header>
        <div class="card">
            <div class="datatable">
                <table class="datatable-table">
                    <thead>
                        <tr>
                            <th colspan="3">Exam</th>
                            <th>Date</th>
                            <th></th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                                                    <tr>
                                <th data-type="icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span></th>
                                <th data-type="title">
                                    <a href="#"><strong>TCCI</strong></a>
                                    <br><small>Online</small>
                                </th>
                                <th data-type="badge"><span class="status status-success">Passed</span></th>
                                <td>Mar 14, 2026, 9:30 AM<br><small>8 months ago</small></td>
                                <td data-type="fill"></td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Show" href="#">
                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Show</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span></th>
                                <th data-type="title">
                                    <a href="#"><strong>TCCD</strong></a>
                                    <br><small>T3CON25 Dresden</small>
                                </th>
                                <th data-type="badge"><span class="status status-danger">Failed</span></th>
                                <td>Oct 9, 2025, 3:00 PM<br><small>1 year ago</small></td>
                                <td data-type="fill"></td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Show" href="#">
                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Show</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-graduation-cap"></use></svg></span></span></th>
                                <th data-type="title">
                                    <a href="#"><strong>TCCE</strong></a>
                                    <br><small>Online</small>
                                </th>
                                <th data-type="badge"><span class="status status-success">Passed</span></th>
                                <td>May 2, 2025, 1:00 PM<br><small>1 year ago</small></td>
                                <td data-type="fill"></td>
                                <td data-type="actions">
                                    <a class="datatable-action" title="Show" href="#">
                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Show</span>
                                    </a>
                                </td>
                            </tr>
                                            </tbody>
                </table>
            </div>
        </div>
        </section>
    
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

export const ExamResult = {
    name: "Exam result",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Exam</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My exams</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Exam result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Schedule an exam</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Examination</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exams (admin)</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Exam\">Exam</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">My Exams</li>\n                                    </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">            \n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"d-flex flex-wrap gap-4 align-items-center\">\n                                    <img class=\"flex-shrink-0\" src=\"dist/images/badges/certifications/tcci.e34f4715.svg\" alt=\"\" style=\"height: 9rem;\">\n            <div class=\"hero flex-grow-1\">\n                <span class=\"text-muted\">My Exams / Exam</span>\n                <h1 class=\"hero-title\">Congratulations, you have passed the exam!</h1>\n                <p class=\"hero-lead mb-0\">TYPO3 CMS Certified Integrator (TCCI) · Online</p>\n            </div>\n            <dl class=\"fact-list is-small ms-auto\">\n                <div>\n                    <dt>Status</dt>\n                    <dd><span class=\"status status-success\">Passed</span></dd>\n                </div>\n                <div>\n                    <dt>Date</dt>\n                    <dd><strong>Mar 14, 2026, 9:30 AM</strong><br>8 months ago</dd>\n                </div>\n            </dl>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                <div class=\"row g-4\">\n            <div class=\"col-lg-5\">\n                <section class=\"info-card h-100\" aria-labelledby=\"exam-result-title\">\n                    <h2 class=\"info-card-title\" id=\"exam-result-title\">Result</h2>\n                    <div class=\"d-flex flex-wrap gap-4 align-items-center mt-3\">\n                                                <div class=\"position-relative flex-shrink-0\" style=\"width: 160px; height: 160px;\">\n                            <canvas class=\"js-chart\" data-chart-type=\"doughnut\" data-options=\"{&quot;plugins&quot;:{&quot;legend&quot;:{&quot;display&quot;:false}}}\" data-dataset=\"{&quot;labels&quot;:[&quot;Correct&quot;,&quot;Incorrect&quot;],&quot;datasets&quot;:[{&quot;data&quot;:[34,6],&quot;backgroundColor&quot;:[&quot;#5cb85c&quot;,&quot;#d9534f&quot;],&quot;hoverBackgroundColor&quot;:[&quot;#5cb85c&quot;,&quot;#d9534f&quot;],&quot;hoverOffset&quot;:0}]}\" role=\"img\" aria-label=\"85 percent of the questions correct\"></canvas>\n                            <span class=\"position-absolute top-50 start-50 translate-middle fs-3 fw-bold\">85%</span>\n                        </div>\n                        <div>\n                            <p class=\"stat-figure is-large mb-1\"><span class=\"stat-figure-value\">34</span><span class=\"stat-figure-label\">of 40 questions correct</span></p>\n                            <p class=\"info-card-text\">28 correct answers, 70%, were needed to pass.</p>\n                        </div>\n                    </div>\n                </section>\n            </div>\n            <div class=\"col-lg-7\">\n                <section class=\"info-card h-100\" aria-labelledby=\"exam-categories-title\">\n                    <h2 class=\"info-card-title\" id=\"exam-categories-title\">Categories</h2>\n                    <ol class=\"bar-rows mt-3\">\n                                                    <li class=\"bar-row\">\n                                <span class=\"bar-row-name\"><span>TypoScript and TSconfig</span></span>\n                                <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 100%\"></span></span>\n                                <span class=\"bar-row-count\">8 of 8</span>\n                            </li>\n                                                    <li class=\"bar-row\">\n                                <span class=\"bar-row-name\"><span>Content elements</span></span>\n                                <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 88%\"></span></span>\n                                <span class=\"bar-row-count\">7 of 8</span>\n                            </li>\n                                                    <li class=\"bar-row\">\n                                <span class=\"bar-row-name\"><span>Site configuration</span></span>\n                                <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 88%\"></span></span>\n                                <span class=\"bar-row-count\">7 of 8</span>\n                            </li>\n                                                    <li class=\"bar-row\">\n                                <span class=\"bar-row-name\"><span>Templating with Fluid</span></span>\n                                <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 75%\"></span></span>\n                                <span class=\"bar-row-count\">6 of 8</span>\n                            </li>\n                                                    <li class=\"bar-row\">\n                                <span class=\"bar-row-name\"><span>Backend users and permissions</span></span>\n                                <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 80%\"></span></span>\n                                <span class=\"bar-row-count\">4 of 5</span>\n                            </li>\n                                                    <li class=\"bar-row\">\n                                <span class=\"bar-row-name\"><span>Extensions and updates</span></span>\n                                <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: 67%\"></span></span>\n                                <span class=\"bar-row-count\">2 of 3</span>\n                            </li>\n                                            </ol>\n                </section>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"dashboard\">\n                            <div class=\"dashboard-item dashboard-item-severity-success dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3\">\n                    <h3 class=\"dashboard-item-title\">\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle-alt\"></use></svg></span></span>\n                        Non-disclosure agreement (NDA)\n                    </h3>\n                    <div class=\"dashboard-item-body\">You have signed the NDA.</div>\n                    <div class=\"dashboard-item-footer\">\n                        <a href=\"#\" class=\"dashboard-item-footer-link\">View NDA</a>\n                    </div>\n                </div>\n                            <div class=\"dashboard-item dashboard-item-severity-success dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3\">\n                    <h3 class=\"dashboard-item-title\">\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle-alt\"></use></svg></span></span>\n                        Rules\n                    </h3>\n                    <div class=\"dashboard-item-body\">You have accepted the rules.</div>\n                    <div class=\"dashboard-item-footer\">\n                        <a href=\"#\" class=\"dashboard-item-footer-link\">View Rules</a>\n                    </div>\n                </div>\n                            <div class=\"dashboard-item dashboard-item-severity-success dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3\">\n                    <h3 class=\"dashboard-item-title\">\n                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle-alt\"></use></svg></span></span>\n                        Address\n                    </h3>\n                    <div class=\"dashboard-item-body\">Jane Doe<br>\nExample Street 12<br>\n12345 Sample City</div>\n                    <div class=\"dashboard-item-footer\">\n                        <a href=\"#\" class=\"dashboard-item-footer-link\">Manage Address</a>\n                    </div>\n                </div>\n                                    <div class=\"dashboard-item dashboard-item-severity-success dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3\">\n                <h3 class=\"dashboard-item-title\">\n                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle-alt\"></use></svg></span></span>\n                    Schedule\n                </h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"d-flex\">\n                        <div class=\"me-2\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span></div>\n                        <div>\n                            <strong>Online</strong>\n                            <br>Mar 14, 2026, 9:30 AM\n                            <br>8 months ago\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"row justify-content-between\">\n            <div class=\"col-auto\">\n                <a href=\"#\" class=\"btn btn-outline-secondary\">\n                    <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-left-alt\"></use></svg></span></span>\n                    Back to my exams\n                </a>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The page of a passed exam, after templates/exam/view.html.twig of the exam\n # application: a hero with the badge of the certification, the message, the\n # exam, its status and date; the result as one ring with its count and the\n # mark to pass beside it; the categories as bars in a second card; the\n # checklist of NDA, rules, address and schedule; and the way back. All data\n # comes from the provider \"example/exam-result\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Your Exam - {{ exam.name }}{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([{label: 'My Exams', url: '#'}], {label: 'Exam', url: '#'}) }}\n{% endblock %}\n\n{% block body %}\n    {# The colors and options of the charts of the exam application #}\n    {% set chartColors = ['#5cb85c', '#d9534f'] %}\n    {% set chartOptions = {plugins: {legend: {display: false}}} %}\n\n    {% frame with { color: 'white', rulerAfter: true } %}\n        <div class=\"d-flex flex-wrap gap-4 align-items-center\">\n            {# The badge of the certification, named by the short form in the name of the exam: \"(TCCI)\" #}\n            {% set badge = exam.name|split('(')|last|trim(')')|lower %}\n            <img class=\"flex-shrink-0\" src=\"{{ asset('bundles/template/images/badges/certifications/' ~ badge ~ '.svg', 'template') }}\" alt=\"\" style=\"height: 9rem;\">\n            <div class=\"hero flex-grow-1\">\n                <span class=\"text-muted\">My Exams / Exam</span>\n                <h1 class=\"hero-title\">{{ exam.message }}</h1>\n                <p class=\"hero-lead mb-0\">{{ exam.name }} · {{ exam.place }}</p>\n            </div>\n            <dl class=\"fact-list is-small ms-auto\">\n                <div>\n                    <dt>Status</dt>\n                    <dd><span class=\"status status-{{ exam.tone }}\">{{ exam.status }}</span></dd>\n                </div>\n                <div>\n                    <dt>Date</dt>\n                    <dd><strong>{{ exam.date }}</strong><br>{{ exam.relative }}</dd>\n                </div>\n            </dl>\n        </div>\n    {% endframe %}\n\n    {% frame with { rulerAfter: true } %}\n        {% set percent = (result.correct / result.total * 100)|number_format(0) %}\n        {% set dataset = {\n            labels: ['Correct', 'Incorrect'],\n            datasets: [{\n                data: [result.correct, result.total - result.correct],\n                backgroundColor: chartColors,\n                hoverBackgroundColor: chartColors,\n                hoverOffset: 0,\n            }],\n        } %}\n        <div class=\"row g-4\">\n            <div class=\"col-lg-5\">\n                <section class=\"info-card h-100\" aria-labelledby=\"exam-result-title\">\n                    <h2 class=\"info-card-title\" id=\"exam-result-title\">Result</h2>\n                    <div class=\"d-flex flex-wrap gap-4 align-items-center mt-3\">\n                        {# The share of correct answers in the middle of the ring #}\n                        <div class=\"position-relative flex-shrink-0\" style=\"width: 160px; height: 160px;\">\n                            <canvas class=\"js-chart\" data-chart-type=\"doughnut\" data-options=\"{{ chartOptions|json_encode }}\" data-dataset=\"{{ dataset|json_encode }}\" role=\"img\" aria-label=\"{{ percent }} percent of the questions correct\"></canvas>\n                            <span class=\"position-absolute top-50 start-50 translate-middle fs-3 fw-bold\">{{ percent }}%</span>\n                        </div>\n                        <div>\n                            <p class=\"stat-figure is-large mb-1\"><span class=\"stat-figure-value\">{{ result.correct }}</span><span class=\"stat-figure-label\">of {{ result.total }} questions correct</span></p>\n                            <p class=\"info-card-text\">{{ result.required }} correct answers, {{ (result.required / result.total * 100)|number_format(0) }}%, were needed to pass.</p>\n                        </div>\n                    </div>\n                </section>\n            </div>\n            <div class=\"col-lg-7\">\n                <section class=\"info-card h-100\" aria-labelledby=\"exam-categories-title\">\n                    <h2 class=\"info-card-title\" id=\"exam-categories-title\">Categories</h2>\n                    <ol class=\"bar-rows mt-3\">\n                        {% for category in result.categories %}\n                            <li class=\"bar-row\">\n                                <span class=\"bar-row-name\"><span>{{ category.name }}</span></span>\n                                <span class=\"bar-row-track\" aria-hidden=\"true\"><span style=\"width: {{ (category.correct / category.total * 100)|number_format(0) }}%\"></span></span>\n                                <span class=\"bar-row-count\">{{ category.correct }} of {{ category.total }}</span>\n                            </li>\n                        {% endfor %}\n                    </ol>\n                </section>\n            </div>\n        </div>\n    {% endframe %}\n\n    {% frame %}\n        <div class=\"dashboard\">\n            {% for check in checks %}\n                <div class=\"dashboard-item dashboard-item-severity-{{ check.ok ? 'success' : 'danger' }} dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3\">\n                    <h3 class=\"dashboard-item-title\">\n                        {{ icon(check.ok ? 'actions-check-circle-alt' : 'actions-exclamation-circle-alt') }}\n                        {{ check.title }}\n                    </h3>\n                    <div class=\"dashboard-item-body\">{{ check.text|nl2br }}</div>\n                    <div class=\"dashboard-item-footer\">\n                        <a href=\"#\" class=\"dashboard-item-footer-link\">{{ check.link }}</a>\n                    </div>\n                </div>\n            {% endfor %}\n            {# The fourth card of the application: where and when the exam took place #}\n            <div class=\"dashboard-item dashboard-item-severity-success dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3\">\n                <h3 class=\"dashboard-item-title\">\n                    {{ icon('actions-check-circle-alt') }}\n                    Schedule\n                </h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"d-flex\">\n                        <div class=\"me-2\">{{ icon('actions-calendar') }}</div>\n                        <div>\n                            <strong>{{ exam.place }}</strong>\n                            <br>{{ exam.date }}\n                            <br>{{ exam.relative }}\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n    {% endframe %}\n\n    {% frame %}\n        <div class=\"row justify-content-between\">\n            <div class=\"col-auto\">\n                <a href=\"#\" class=\"btn btn-outline-secondary\">\n                    {{ icon('actions-arrow-left-alt') }}\n                    Back to my exams\n                </a>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"exam\": {\n        \"name\": \"TYPO3 CMS Certified Integrator (TCCI)\",\n        \"place\": \"Online\",\n        \"status\": \"Passed\",\n        \"tone\": \"success\",\n        \"date\": \"Mar 14, 2026, 9:30 AM\",\n        \"relative\": \"8 months ago\",\n        \"message\": \"Congratulations, you have passed the exam!\"\n    },\n    \"result\": {\n        \"total\": 40,\n        \"required\": 28,\n        \"correct\": 34,\n        \"categories\": [\n            {\n                \"name\": \"TypoScript and TSconfig\",\n                \"correct\": 8,\n                \"total\": 8\n            },\n            {\n                \"name\": \"Content elements\",\n                \"correct\": 7,\n                \"total\": 8\n            },\n            {\n                \"name\": \"Site configuration\",\n                \"correct\": 7,\n                \"total\": 8\n            },\n            {\n                \"name\": \"Templating with Fluid\",\n                \"correct\": 6,\n                \"total\": 8\n            },\n            {\n                \"name\": \"Backend users and permissions\",\n                \"correct\": 4,\n                \"total\": 5\n            },\n            {\n                \"name\": \"Extensions and updates\",\n                \"correct\": 2,\n                \"total\": 3\n            }\n        ]\n    },\n    \"checks\": [\n        {\n            \"title\": \"Non-disclosure agreement (NDA)\",\n            \"ok\": true,\n            \"text\": \"You have signed the NDA.\",\n            \"link\": \"View NDA\"\n        },\n        {\n            \"title\": \"Rules\",\n            \"ok\": true,\n            \"text\": \"You have accepted the rules.\",\n            \"link\": \"View Rules\"\n        },\n        {\n            \"title\": \"Address\",\n            \"ok\": true,\n            \"text\": \"Jane Doe\\nExample Street 12\\n12345 Sample City\",\n            \"link\": \"Manage Address\"\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Exam</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Dashboard</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My exams</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Exam result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Schedule an exam</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Examination</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exams (admin)</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="Exam">Exam</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">My Exams</li>
                                    </ol>
    </nav>


                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                                                        
            
                        <main class="page-main-content">            
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-white frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="d-flex flex-wrap gap-4 align-items-center">
                                    <img class="flex-shrink-0" src="dist/images/badges/certifications/tcci.e34f4715.svg" alt="" style="height: 9rem;">
            <div class="hero flex-grow-1">
                <span class="text-muted">My Exams / Exam</span>
                <h1 class="hero-title">Congratulations, you have passed the exam!</h1>
                <p class="hero-lead mb-0">TYPO3 CMS Certified Integrator (TCCI) · Online</p>
            </div>
            <dl class="fact-list is-small ms-auto">
                <div>
                    <dt>Status</dt>
                    <dd><span class="status status-success">Passed</span></dd>
                </div>
                <div>
                    <dt>Date</dt>
                    <dd><strong>Mar 14, 2026, 9:30 AM</strong><br>8 months ago</dd>
                </div>
            </dl>
        </div>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                                <div class="row g-4">
            <div class="col-lg-5">
                <section class="info-card h-100" aria-labelledby="exam-result-title">
                    <h2 class="info-card-title" id="exam-result-title">Result</h2>
                    <div class="d-flex flex-wrap gap-4 align-items-center mt-3">
                                                <div class="position-relative flex-shrink-0" style="width: 160px; height: 160px;">
                            <canvas class="js-chart" data-chart-type="doughnut" data-options="{&quot;plugins&quot;:{&quot;legend&quot;:{&quot;display&quot;:false}}}" data-dataset="{&quot;labels&quot;:[&quot;Correct&quot;,&quot;Incorrect&quot;],&quot;datasets&quot;:[{&quot;data&quot;:[34,6],&quot;backgroundColor&quot;:[&quot;#5cb85c&quot;,&quot;#d9534f&quot;],&quot;hoverBackgroundColor&quot;:[&quot;#5cb85c&quot;,&quot;#d9534f&quot;],&quot;hoverOffset&quot;:0}]}" role="img" aria-label="85 percent of the questions correct"></canvas>
                            <span class="position-absolute top-50 start-50 translate-middle fs-3 fw-bold">85%</span>
                        </div>
                        <div>
                            <p class="stat-figure is-large mb-1"><span class="stat-figure-value">34</span><span class="stat-figure-label">of 40 questions correct</span></p>
                            <p class="info-card-text">28 correct answers, 70%, were needed to pass.</p>
                        </div>
                    </div>
                </section>
            </div>
            <div class="col-lg-7">
                <section class="info-card h-100" aria-labelledby="exam-categories-title">
                    <h2 class="info-card-title" id="exam-categories-title">Categories</h2>
                    <ol class="bar-rows mt-3">
                                                    <li class="bar-row">
                                <span class="bar-row-name"><span>TypoScript and TSconfig</span></span>
                                <span class="bar-row-track" aria-hidden="true"><span style="width: 100%"></span></span>
                                <span class="bar-row-count">8 of 8</span>
                            </li>
                                                    <li class="bar-row">
                                <span class="bar-row-name"><span>Content elements</span></span>
                                <span class="bar-row-track" aria-hidden="true"><span style="width: 88%"></span></span>
                                <span class="bar-row-count">7 of 8</span>
                            </li>
                                                    <li class="bar-row">
                                <span class="bar-row-name"><span>Site configuration</span></span>
                                <span class="bar-row-track" aria-hidden="true"><span style="width: 88%"></span></span>
                                <span class="bar-row-count">7 of 8</span>
                            </li>
                                                    <li class="bar-row">
                                <span class="bar-row-name"><span>Templating with Fluid</span></span>
                                <span class="bar-row-track" aria-hidden="true"><span style="width: 75%"></span></span>
                                <span class="bar-row-count">6 of 8</span>
                            </li>
                                                    <li class="bar-row">
                                <span class="bar-row-name"><span>Backend users and permissions</span></span>
                                <span class="bar-row-track" aria-hidden="true"><span style="width: 80%"></span></span>
                                <span class="bar-row-count">4 of 5</span>
                            </li>
                                                    <li class="bar-row">
                                <span class="bar-row-name"><span>Extensions and updates</span></span>
                                <span class="bar-row-track" aria-hidden="true"><span style="width: 67%"></span></span>
                                <span class="bar-row-count">2 of 3</span>
                            </li>
                                            </ol>
                </section>
            </div>
        </div>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="dashboard">
                            <div class="dashboard-item dashboard-item-severity-success dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3">
                    <h3 class="dashboard-item-title">
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle-alt"></use></svg></span></span>
                        Non-disclosure agreement (NDA)
                    </h3>
                    <div class="dashboard-item-body">You have signed the NDA.</div>
                    <div class="dashboard-item-footer">
                        <a href="#" class="dashboard-item-footer-link">View NDA</a>
                    </div>
                </div>
                            <div class="dashboard-item dashboard-item-severity-success dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3">
                    <h3 class="dashboard-item-title">
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle-alt"></use></svg></span></span>
                        Rules
                    </h3>
                    <div class="dashboard-item-body">You have accepted the rules.</div>
                    <div class="dashboard-item-footer">
                        <a href="#" class="dashboard-item-footer-link">View Rules</a>
                    </div>
                </div>
                            <div class="dashboard-item dashboard-item-severity-success dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3">
                    <h3 class="dashboard-item-title">
                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle-alt"></use></svg></span></span>
                        Address
                    </h3>
                    <div class="dashboard-item-body">Jane Doe<br>
Example Street 12<br>
12345 Sample City</div>
                    <div class="dashboard-item-footer">
                        <a href="#" class="dashboard-item-footer-link">Manage Address</a>
                    </div>
                </div>
                                    <div class="dashboard-item dashboard-item-severity-success dashboard-span-base-12 dashboard-span-sm-6 dashboard-span-xl-3">
                <h3 class="dashboard-item-title">
                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check-circle-alt"></use></svg></span></span>
                    Schedule
                </h3>
                <div class="dashboard-item-body">
                    <div class="d-flex">
                        <div class="me-2"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span></div>
                        <div>
                            <strong>Online</strong>
                            <br>Mar 14, 2026, 9:30 AM
                            <br>8 months ago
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

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="row justify-content-between">
            <div class="col-auto">
                <a href="#" class="btn btn-outline-secondary">
                    <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-left-alt"></use></svg></span></span>
                    Back to my exams
                </a>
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

export const ScheduleAnExam = {
    name: "Schedule an exam",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Exam</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My exams</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exam result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Schedule an exam</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Examination</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exams (admin)</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Exams\">Exams</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Schedule</li>\n                                    </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <span class=\"text-muted mb-3 d-block\">Schedule Your Certification Exam</span>\n        <h1>How would you like to take your certification?</h1>\n        <p class=\"lead\">Choose between flexible online exams or join us at a TYPO3 community event. Your certifications are ready to be scheduled!</p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <ul class=\"info-cards info-cards-2\">\n                                            <li>    <section class=\"info-card\" aria-labelledby=\"schedule-choice-1\">\n        <div class=\"info-card-head\">\n            <span class=\"info-card-tile mb-0\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span></span>\n            <span class=\"info-card-who\">\n                <h2 class=\"info-card-name\" id=\"schedule-choice-1\">Online</h2>\n                <span class=\"info-card-meta\">Take your exam online, anytime, anywhere</span>\n            </span>\n        </div>\n        <p class=\"info-card-text\">Take your certification exam from the comfort of your home or office. All you need is a stable internet connection and a quiet environment. You choose the time: fully flexible, fully official.</p>\n                <div class=\"info-card-foot\">\n                            <a class=\"btn btn-primary btn-sm\" href=\"#\">Schedule Online Exam <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right\"></use></svg></span></span></a>\n                    </div>\n    </section>\n</li>\n                                            <li>    <section class=\"info-card\" aria-labelledby=\"schedule-choice-2\">\n        <div class=\"info-card-head\">\n            <span class=\"info-card-tile mb-0\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span></span>\n            <span class=\"info-card-who\">\n                <h2 class=\"info-card-name\" id=\"schedule-choice-2\">At an Event</h2>\n                <span class=\"info-card-meta\">Take your exam at a TYPO3 event</span>\n            </span>\n        </div>\n        <p class=\"info-card-text\">Join the TYPO3 community and take your certification exam in person at a TYPO3 event. Choose from a list of upcoming events across Europe. Great atmosphere, face-to-face interaction, and support from the TYPO3 team.</p>\n                <div class=\"info-card-foot\">\n                            <a class=\"btn btn-primary btn-sm\" href=\"#\">Schedule Exam at an Event <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right\"></use></svg></span></span></a>\n                    </div>\n    </section>\n</li>\n                    </ul>\n\n        <section class=\"page-section mt-5\">\n            <header class=\"section-heading is-small\">\n                <h2 class=\"section-title\">While no event can be scheduled</h2>\n            </header>\n            <ul class=\"info-cards info-cards-2\">\n                                    <li>    <section class=\"info-card\" aria-labelledby=\"schedule-choice-closed-1\">\n        <div class=\"info-card-head\">\n            <span class=\"info-card-tile mb-0\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar\"></use></svg></span></span></span>\n            <span class=\"info-card-who\">\n                <h2 class=\"info-card-name\" id=\"schedule-choice-closed-1\">At an Event</h2>\n                <span class=\"info-card-meta\">Take your exam at a TYPO3 event</span>\n            </span>\n        </div>\n        <p class=\"info-card-text\">Join the TYPO3 community and take your certification exam in person at a TYPO3 event. Choose from a list of upcoming events across Europe. Great atmosphere, face-to-face interaction, and support from the TYPO3 team.</p>\n                    <div class=\"notice notice-info is-tinted\">\n                <div class=\"notice-body\">\n                    <p class=\"notice-detail mt-0\">Currently, there is no event available for scheduling. If you wish to schedule for an upcoming event, please contact the event's organizers.</p>\n                </div>\n            </div>\n                <div class=\"info-card-foot\">\n                            <a class=\"btn btn-primary btn-sm disabled\" href=\"#\" aria-disabled=\"true\" tabindex=\"-1\">Schedule Exam at an Event</a>\n                    </div>\n    </section>\n</li>\n                            </ul>\n        </section>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The first step to schedule an exam: a dark hero with the question and a\n # card for each way to take it, online or at an event. Below them the card\n # of the events as it stands while no event can be scheduled. All data\n # comes from the provider \"example/exam-schedule\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Schedule Your Certification Exam{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([{label: 'Schedule', url: '#'}], {label: 'Exams', url: '#'}) }}\n{% endblock %}\n\n{% block body %}\n    {% frame with { color: 'dark' } %}\n        <span class=\"text-muted mb-3 d-block\">Schedule Your Certification Exam</span>\n        <h1>How would you like to take your certification?</h1>\n        <p class=\"lead\">Choose between flexible online exams or join us at a TYPO3 community event. Your certifications are ready to be scheduled!</p>\n    {% endframe %}\n\n    {% frame %}\n        <ul class=\"info-cards info-cards-2\">\n            {% for choice in choices %}\n                {# With events to schedule the card has no note and its button works #}\n                <li>{{ _self.choice(choice|merge({disabled: false, note: null}), 'schedule-choice-' ~ loop.index) }}</li>\n            {% endfor %}\n        </ul>\n\n        <section class=\"page-section mt-5\">\n            <header class=\"section-heading is-small\">\n                <h2 class=\"section-title\">While no event can be scheduled</h2>\n            </header>\n            <ul class=\"info-cards info-cards-2\">\n                {% for choice in choices|filter(choice => choice.disabled) %}\n                    <li>{{ _self.choice(choice, 'schedule-choice-closed-' ~ loop.index) }}</li>\n                {% endfor %}\n            </ul>\n        </section>\n    {% endframe %}\n{% endblock %}\n\n{#\n # A way to take the exam: what it is in the head, why to choose it, a note\n # while it is closed, and the button that goes on at the end of the card.\n #}\n{% macro choice(choice, id) %}\n    <section class=\"info-card\" aria-labelledby=\"{{ id }}\">\n        <div class=\"info-card-head\">\n            <span class=\"info-card-tile mb-0\" aria-hidden=\"true\">{{ icon(choice.icon) }}</span>\n            <span class=\"info-card-who\">\n                <h2 class=\"info-card-name\" id=\"{{ id }}\">{{ choice.title }}</h2>\n                <span class=\"info-card-meta\">{{ choice.lead }}</span>\n            </span>\n        </div>\n        <p class=\"info-card-text\">{{ choice.text }}</p>\n        {% if choice.note %}\n            <div class=\"notice notice-info is-tinted\">\n                <div class=\"notice-body\">\n                    <p class=\"notice-detail mt-0\">{{ choice.note }}</p>\n                </div>\n            </div>\n        {% endif %}\n        <div class=\"info-card-foot\">\n            {% if choice.disabled %}\n                <a class=\"btn btn-primary btn-sm disabled\" href=\"#\" aria-disabled=\"true\" tabindex=\"-1\">{{ choice.action }}</a>\n            {% else %}\n                <a class=\"btn btn-primary btn-sm\" href=\"#\">{{ choice.action }} {{ icon('actions-arrow-right') }}</a>\n            {% endif %}\n        </div>\n    </section>\n{% endmacro %}", "data": "{\n    \"choices\": [\n        {\n            \"icon\": \"actions-globe\",\n            \"title\": \"Online\",\n            \"lead\": \"Take your exam online, anytime, anywhere\",\n            \"text\": \"Take your certification exam from the comfort of your home or office. All you need is a stable internet connection and a quiet environment. You choose the time: fully flexible, fully official.\",\n            \"action\": \"Schedule Online Exam\",\n            \"disabled\": false,\n            \"note\": null\n        },\n        {\n            \"icon\": \"actions-calendar\",\n            \"title\": \"At an Event\",\n            \"lead\": \"Take your exam at a TYPO3 event\",\n            \"text\": \"Join the TYPO3 community and take your certification exam in person at a TYPO3 event. Choose from a list of upcoming events across Europe. Great atmosphere, face-to-face interaction, and support from the TYPO3 team.\",\n            \"action\": \"Schedule Exam at an Event\",\n            \"disabled\": true,\n            \"note\": \"Currently, there is no event available for scheduling. If you wish to schedule for an upcoming event, please contact the event's organizers.\"\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Exam</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Dashboard</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My exams</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exam result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Schedule an exam</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Examination</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exams (admin)</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="Exams">Exams</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">Schedule</li>
                                    </ol>
    </nav>


                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                                                        
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <span class="text-muted mb-3 d-block">Schedule Your Certification Exam</span>
        <h1>How would you like to take your certification?</h1>
        <p class="lead">Choose between flexible online exams or join us at a TYPO3 community event. Your certifications are ready to be scheduled!</p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <ul class="info-cards info-cards-2">
                                            <li>    <section class="info-card" aria-labelledby="schedule-choice-1">
        <div class="info-card-head">
            <span class="info-card-tile mb-0" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span></span>
            <span class="info-card-who">
                <h2 class="info-card-name" id="schedule-choice-1">Online</h2>
                <span class="info-card-meta">Take your exam online, anytime, anywhere</span>
            </span>
        </div>
        <p class="info-card-text">Take your certification exam from the comfort of your home or office. All you need is a stable internet connection and a quiet environment. You choose the time: fully flexible, fully official.</p>
                <div class="info-card-foot">
                            <a class="btn btn-primary btn-sm" href="#">Schedule Online Exam <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right"></use></svg></span></span></a>
                    </div>
    </section>
</li>
                                            <li>    <section class="info-card" aria-labelledby="schedule-choice-2">
        <div class="info-card-head">
            <span class="info-card-tile mb-0" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span></span>
            <span class="info-card-who">
                <h2 class="info-card-name" id="schedule-choice-2">At an Event</h2>
                <span class="info-card-meta">Take your exam at a TYPO3 event</span>
            </span>
        </div>
        <p class="info-card-text">Join the TYPO3 community and take your certification exam in person at a TYPO3 event. Choose from a list of upcoming events across Europe. Great atmosphere, face-to-face interaction, and support from the TYPO3 team.</p>
                <div class="info-card-foot">
                            <a class="btn btn-primary btn-sm" href="#">Schedule Exam at an Event <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right"></use></svg></span></span></a>
                    </div>
    </section>
</li>
                    </ul>

        <section class="page-section mt-5">
            <header class="section-heading is-small">
                <h2 class="section-title">While no event can be scheduled</h2>
            </header>
            <ul class="info-cards info-cards-2">
                                    <li>    <section class="info-card" aria-labelledby="schedule-choice-closed-1">
        <div class="info-card-head">
            <span class="info-card-tile mb-0" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-calendar"></use></svg></span></span></span>
            <span class="info-card-who">
                <h2 class="info-card-name" id="schedule-choice-closed-1">At an Event</h2>
                <span class="info-card-meta">Take your exam at a TYPO3 event</span>
            </span>
        </div>
        <p class="info-card-text">Join the TYPO3 community and take your certification exam in person at a TYPO3 event. Choose from a list of upcoming events across Europe. Great atmosphere, face-to-face interaction, and support from the TYPO3 team.</p>
                    <div class="notice notice-info is-tinted">
                <div class="notice-body">
                    <p class="notice-detail mt-0">Currently, there is no event available for scheduling. If you wish to schedule for an upcoming event, please contact the event's organizers.</p>
                </div>
            </div>
                <div class="info-card-foot">
                            <a class="btn btn-primary btn-sm disabled" href="#" aria-disabled="true" tabindex="-1">Schedule Exam at an Event</a>
                    </div>
    </section>
</li>
                            </ul>
        </section>
    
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

export const Examination = {
    name: "Examination",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Exam</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My exams</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exam result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Schedule an exam</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Examination</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exams (admin)</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Exams\">Exams</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examination</li>\n                                    </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"row justify-content-between\">\n            <div class=\"col-auto\">\n                <h2 class=\"mb-0\">Site configuration</h2>\n                <p class=\"mb-0\">TYPO3 CMS Certified Integrator (TCCI)</p>\n            </div>\n            <div class=\"col-auto\">\n                <div class=\"row mt-3 mt-md-0\">\n                    <div class=\"col-auto\">\n                        Current Category<br>\n                        <strong style=\"font-size: 1.2em\">3 of 6</strong>\n                    </div>\n                    <div class=\"col-auto\">\n                        Questions answered<br>\n                        <strong style=\"font-size: 1.2em\">2 of 8</strong>\n                    </div>\n                    <div class=\"col-auto\">\n                                                <div class=\"timer-anchor\">\n                            <div class=\"timer\" data-timer-end=\"2026-12-11T10:26:53+00:00\" data-timer-warning=\"300\">\n                                <span class=\"timer-label\">Timer</span>\n                                <span class=\"timer-time\">42:10</span>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n\n        <div class=\"row mt-4\">\n            <div class=\"col-md-12\">\n                <div class=\"progress bg-darkest position-relative\">\n                    <div class=\"progress-text\">\n                        <div class=\"progress-text-inner\">Total exam progress: 19 of 40 questions answered</div>\n                    </div>\n                    <div class=\"progress-bar progress-bar-striped bg-primary\" role=\"progressbar\" style=\"width: 47.5%\" aria-valuenow=\"19\" aria-valuemin=\"0\" aria-valuemax=\"40\"></div>\n                </div>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n            \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <form action=\"#\" method=\"post\">\n                            <div class=\"card card-hassidebar\" data-question=\"true\">\n                    <div class=\"card-sidebar\">\n                        <span>Site configuration</span>\n                    </div>\n                    <div class=\"card-body\">\n                        <strong>Question:</strong>\n                        <p>Which TypoScript setting disables the page cache for the current page?</p>\n                    </div>\n                    <div class=\"card-body\">\n                        <div style=\"max-width: 400px; margin: 0 auto;\">\n                            <div class=\"row text-center\">\n                                <div class=\"col\">\n                                    Valid Answers<br>\n                                    <strong style=\"font-size: 1.75em; line-height: 1em;\">1</strong>\n                                </div>\n                                <div class=\"col\">\n                                    Answers given<br>\n                                    <strong class=\"\" style=\"font-size: 1.75em; line-height: 1em;\">1</strong>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"card-body\">\n                        <ul class=\"list-bubble list-bubble-alpha\">\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q1-a1\" name=\"q1[]\" checked=\"\">\n                                        <label class=\"form-check-label\" for=\"q1-a1\">config.no_cache = 1</label>\n                                    </div>\n                                </li>\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q1-a2\" name=\"q1[]\">\n                                        <label class=\"form-check-label\" for=\"q1-a2\">config.cache_period = 0</label>\n                                    </div>\n                                </li>\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q1-a3\" name=\"q1[]\">\n                                        <label class=\"form-check-label\" for=\"q1-a3\">page.config.disableAllHeaderCode = 1</label>\n                                    </div>\n                                </li>\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q1-a4\" name=\"q1[]\">\n                                        <label class=\"form-check-label\" for=\"q1-a4\">config.sendCacheHeaders = 0</label>\n                                    </div>\n                                </li>\n                                                    </ul>\n                    </div>\n                </div>\n                            <div class=\"card card-hassidebar\" data-question=\"true\">\n                    <div class=\"card-sidebar\">\n                        <span>Site configuration</span>\n                    </div>\n                    <div class=\"card-body\">\n                        <strong>Question:</strong>\n                        <p>Which file types are allowed for the Fluid template of a page layout in a site package?</p>\n                    </div>\n                    <div class=\"card-body\">\n                        <div style=\"max-width: 400px; margin: 0 auto;\">\n                            <div class=\"row text-center\">\n                                <div class=\"col\">\n                                    Valid Answers<br>\n                                    <strong style=\"font-size: 1.75em; line-height: 1em;\">2</strong>\n                                </div>\n                                <div class=\"col\">\n                                    Answers given<br>\n                                    <strong class=\"\" style=\"font-size: 1.75em; line-height: 1em;\">2</strong>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"card-body\">\n                        <ul class=\"list-bubble list-bubble-alpha\">\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q2-a1\" name=\"q2[]\" checked=\"\">\n                                        <label class=\"form-check-label\" for=\"q2-a1\">.html</label>\n                                    </div>\n                                </li>\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q2-a2\" name=\"q2[]\" checked=\"\">\n                                        <label class=\"form-check-label\" for=\"q2-a2\">.fluid</label>\n                                    </div>\n                                </li>\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q2-a3\" name=\"q2[]\">\n                                        <label class=\"form-check-label\" for=\"q2-a3\">.tmpl</label>\n                                    </div>\n                                </li>\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q2-a4\" name=\"q2[]\">\n                                        <label class=\"form-check-label\" for=\"q2-a4\">.xml</label>\n                                    </div>\n                                </li>\n                                                    </ul>\n                    </div>\n                </div>\n                            <div class=\"card card-hassidebar\" data-question=\"true\">\n                    <div class=\"card-sidebar\">\n                        <span>Site configuration</span>\n                    </div>\n                    <div class=\"card-body\">\n                        <strong>Question:</strong>\n                        <p>Where is the base URL of a site defined in TYPO3 v13?</p>\n                    </div>\n                    <div class=\"card-body\">\n                        <div style=\"max-width: 400px; margin: 0 auto;\">\n                            <div class=\"row text-center\">\n                                <div class=\"col\">\n                                    Valid Answers<br>\n                                    <strong style=\"font-size: 1.75em; line-height: 1em;\">1</strong>\n                                </div>\n                                <div class=\"col\">\n                                    Answers given<br>\n                                    <strong class=\"text-danger\" style=\"font-size: 1.75em; line-height: 1em;\">0</strong>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"card-body\">\n                        <ul class=\"list-bubble list-bubble-alpha\">\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q3-a1\" name=\"q3[]\">\n                                        <label class=\"form-check-label\" for=\"q3-a1\">In the site configuration</label>\n                                    </div>\n                                </li>\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q3-a2\" name=\"q3[]\">\n                                        <label class=\"form-check-label\" for=\"q3-a2\">In the TypoScript constants</label>\n                                    </div>\n                                </li>\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q3-a3\" name=\"q3[]\">\n                                        <label class=\"form-check-label\" for=\"q3-a3\">In the .htaccess file</label>\n                                    </div>\n                                </li>\n                                                            <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q3-a4\" name=\"q3[]\">\n                                        <label class=\"form-check-label\" for=\"q3-a4\">In the extension configuration</label>\n                                    </div>\n                                </li>\n                                                    </ul>\n                    </div>\n                </div>\n                    </form>\n\n        <div>\n            <nav class=\"float-right\" aria-label=\"Finish\">\n                <ul class=\"pagination\">\n                    <li class=\"page-item\"><a class=\"page-link\" href=\"#\">Questions with missing answers</a></li>\n                    <li class=\"page-item\"><a class=\"page-link\" href=\"#\">Finalize</a></li>\n                </ul>\n            </nav>\n            <nav aria-label=\"Categories\">\n                <ul class=\"pagination\">\n                                            <li class=\"page-item\"><a class=\"page-link\" href=\"#\">Previous category</a></li>\n                                                                <li class=\"page-item\"><a class=\"page-link\" href=\"#\">1</a></li>\n                                            <li class=\"page-item\"><a class=\"page-link\" href=\"#\">2</a></li>\n                                            <li class=\"page-item active\"><a class=\"page-link\" href=\"#\">3</a></li>\n                                            <li class=\"page-item\"><a class=\"page-link\" href=\"#\">4</a></li>\n                                            <li class=\"page-item\"><a class=\"page-link\" href=\"#\">5</a></li>\n                                            <li class=\"page-item\"><a class=\"page-link\" href=\"#\">6</a></li>\n                                                                <li class=\"page-item\"><a class=\"page-link\" href=\"#\">Next category</a></li>\n                                    </ul>\n            </nav>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # One step of a running exam, as templates/examination/step.html.twig and\n # the form theme of the exam platform render it: in the header the category\n # with its counters and the timer and the progress of the whole exam, then\n # a card per question (the category in its sidebar, the question, how many\n # answers are valid and how many are given, the answers) and the pagers.\n # All data comes from the provider \"example/exam-examination\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}{{ category.name }}{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([{label: 'Examination', url: '#'}], {label: 'Exams', url: '#'}) }}\n{% endblock %}\n\n{% block header %}\n    {% frame with { color: 'lighter' } %}\n        <div class=\"row justify-content-between\">\n            <div class=\"col-auto\">\n                <h2 class=\"mb-0\">{{ category.name }}</h2>\n                <p class=\"mb-0\">{{ category.exam }}</p>\n            </div>\n            <div class=\"col-auto\">\n                <div class=\"row mt-3 mt-md-0\">\n                    <div class=\"col-auto\">\n                        Current Category<br>\n                        <strong style=\"font-size: 1.2em\">{{ step }} of {{ totalSteps }}</strong>\n                    </div>\n                    <div class=\"col-auto\">\n                        Questions answered<br>\n                        <strong style=\"font-size: 1.2em\">{{ answered }} of {{ inStep }}</strong>\n                    </div>\n                    <div class=\"col-auto\">\n                        {# The exam platform counts with its own script and styles (#exam-timer); the timer of the bundle takes their place #}\n                        <div class=\"timer-anchor\">\n                            <div class=\"timer\" data-timer-end=\"{{ timerEnd }}\" data-timer-warning=\"300\">\n                                <span class=\"timer-label\">Timer</span>\n                                <span class=\"timer-time\">{{ timer }}</span>\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>\n\n        <div class=\"row mt-4\">\n            <div class=\"col-md-12\">\n                <div class=\"progress bg-darkest position-relative\">\n                    <div class=\"progress-text\">\n                        <div class=\"progress-text-inner\">Total exam progress: {{ progress.answered }} of {{ progress.total }} questions answered</div>\n                    </div>\n                    <div class=\"progress-bar progress-bar-striped bg-primary\" role=\"progressbar\" style=\"width: {{ progress.answered / progress.total * 100 }}%\" aria-valuenow=\"{{ progress.answered }}\" aria-valuemin=\"0\" aria-valuemax=\"{{ progress.total }}\"></div>\n                </div>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}\n\n{% block body %}\n    {% frame %}\n        <form action=\"#\" method=\"post\">\n            {% for question in questions %}\n                <div class=\"card card-hassidebar\" data-question=\"true\">\n                    <div class=\"card-sidebar\">\n                        <span>{{ category.name }}</span>\n                    </div>\n                    <div class=\"card-body\">\n                        <strong>Question:</strong>\n                        <p>{{ question.text }}</p>\n                    </div>\n                    <div class=\"card-body\">\n                        <div style=\"max-width: 400px; margin: 0 auto;\">\n                            <div class=\"row text-center\">\n                                <div class=\"col\">\n                                    Valid Answers<br>\n                                    <strong style=\"font-size: 1.75em; line-height: 1em;\">{{ question.valid }}</strong>\n                                </div>\n                                <div class=\"col\">\n                                    Answers given<br>\n                                    <strong class=\"{{ question.checked|length != question.valid ? 'text-danger' }}\" style=\"font-size: 1.75em; line-height: 1em;\">{{ question.checked|length }}</strong>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"card-body\">\n                        <ul class=\"list-bubble list-bubble-alpha\">\n                            {% for answer in question.answers %}\n                                <li>\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"q{{ question.number }}-a{{ loop.index }}\" name=\"q{{ question.number }}[]\"{{ (loop.index0 in question.checked) ? ' checked' }}>\n                                        <label class=\"form-check-label\" for=\"q{{ question.number }}-a{{ loop.index }}\">{{ answer }}</label>\n                                    </div>\n                                </li>\n                            {% endfor %}\n                        </ul>\n                    </div>\n                </div>\n            {% endfor %}\n        </form>\n\n        <div>\n            <nav class=\"float-right\" aria-label=\"Finish\">\n                <ul class=\"pagination\">\n                    <li class=\"page-item\"><a class=\"page-link\" href=\"#\">Questions with missing answers</a></li>\n                    <li class=\"page-item\"><a class=\"page-link\" href=\"#\">Finalize</a></li>\n                </ul>\n            </nav>\n            <nav aria-label=\"Categories\">\n                <ul class=\"pagination\">\n                    {% if step != 1 %}\n                        <li class=\"page-item\"><a class=\"page-link\" href=\"#\">Previous category</a></li>\n                    {% endif %}\n                    {% for i in 1..totalSteps %}\n                        <li class=\"page-item{{ i == step ? ' active' }}\"><a class=\"page-link\" href=\"#\">{{ i }}</a></li>\n                    {% endfor %}\n                    {% if step == totalSteps %}\n                        <li class=\"page-item\"><a class=\"page-link\" href=\"#\">Next</a></li>\n                    {% else %}\n                        <li class=\"page-item\"><a class=\"page-link\" href=\"#\">Next category</a></li>\n                    {% endif %}\n                </ul>\n            </nav>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"category\": {\n        \"name\": \"Site configuration\",\n        \"exam\": \"TYPO3 CMS Certified Integrator (TCCI)\"\n    },\n    \"step\": 3,\n    \"totalSteps\": 6,\n    \"answered\": 2,\n    \"inStep\": 8,\n    \"timer\": \"42:10\",\n    \"timerEnd\": \"2026-12-11T10:26:53+00:00\",\n    \"progress\": {\n        \"answered\": 19,\n        \"total\": 40\n    },\n    \"questions\": [\n        {\n            \"number\": 1,\n            \"text\": \"Which TypoScript setting disables the page cache for the current page?\",\n            \"valid\": 1,\n            \"answers\": [\n                \"config.no_cache = 1\",\n                \"config.cache_period = 0\",\n                \"page.config.disableAllHeaderCode = 1\",\n                \"config.sendCacheHeaders = 0\"\n            ],\n            \"checked\": [\n                0\n            ]\n        },\n        {\n            \"number\": 2,\n            \"text\": \"Which file types are allowed for the Fluid template of a page layout in a site package?\",\n            \"valid\": 2,\n            \"answers\": [\n                \".html\",\n                \".fluid\",\n                \".tmpl\",\n                \".xml\"\n            ],\n            \"checked\": [\n                0,\n                1\n            ]\n        },\n        {\n            \"number\": 3,\n            \"text\": \"Where is the base URL of a site defined in TYPO3 v13?\",\n            \"valid\": 1,\n            \"answers\": [\n                \"In the site configuration\",\n                \"In the TypoScript constants\",\n                \"In the .htaccess file\",\n                \"In the extension configuration\"\n            ],\n            \"checked\": []\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Exam</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Dashboard</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My exams</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exam result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Schedule an exam</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Examination</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exams (admin)</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="Exams">Exams</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">Examination</li>
                                    </ol>
    </nav>


                                    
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
                                                <div class="row justify-content-between">
            <div class="col-auto">
                <h2 class="mb-0">Site configuration</h2>
                <p class="mb-0">TYPO3 CMS Certified Integrator (TCCI)</p>
            </div>
            <div class="col-auto">
                <div class="row mt-3 mt-md-0">
                    <div class="col-auto">
                        Current Category<br>
                        <strong style="font-size: 1.2em">3 of 6</strong>
                    </div>
                    <div class="col-auto">
                        Questions answered<br>
                        <strong style="font-size: 1.2em">2 of 8</strong>
                    </div>
                    <div class="col-auto">
                                                <div class="timer-anchor">
                            <div class="timer" data-timer-end="2026-12-11T10:26:53+00:00" data-timer-warning="300">
                                <span class="timer-label">Timer</span>
                                <span class="timer-time">42:10</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row mt-4">
            <div class="col-md-12">
                <div class="progress bg-darkest position-relative">
                    <div class="progress-text">
                        <div class="progress-text-inner">Total exam progress: 19 of 40 questions answered</div>
                    </div>
                    <div class="progress-bar progress-bar-striped bg-primary" role="progressbar" style="width: 47.5%" aria-valuenow="19" aria-valuemin="0" aria-valuemax="40"></div>
                </div>
            </div>
        </div>
    
                </div>
            </div>
        </div>
    </div>
</div>
            
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <form action="#" method="post">
                            <div class="card card-hassidebar" data-question="true">
                    <div class="card-sidebar">
                        <span>Site configuration</span>
                    </div>
                    <div class="card-body">
                        <strong>Question:</strong>
                        <p>Which TypoScript setting disables the page cache for the current page?</p>
                    </div>
                    <div class="card-body">
                        <div style="max-width: 400px; margin: 0 auto;">
                            <div class="row text-center">
                                <div class="col">
                                    Valid Answers<br>
                                    <strong style="font-size: 1.75em; line-height: 1em;">1</strong>
                                </div>
                                <div class="col">
                                    Answers given<br>
                                    <strong class="" style="font-size: 1.75em; line-height: 1em;">1</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-body">
                        <ul class="list-bubble list-bubble-alpha">
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q1-a1" name="q1[]" checked="">
                                        <label class="form-check-label" for="q1-a1">config.no_cache = 1</label>
                                    </div>
                                </li>
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q1-a2" name="q1[]">
                                        <label class="form-check-label" for="q1-a2">config.cache_period = 0</label>
                                    </div>
                                </li>
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q1-a3" name="q1[]">
                                        <label class="form-check-label" for="q1-a3">page.config.disableAllHeaderCode = 1</label>
                                    </div>
                                </li>
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q1-a4" name="q1[]">
                                        <label class="form-check-label" for="q1-a4">config.sendCacheHeaders = 0</label>
                                    </div>
                                </li>
                                                    </ul>
                    </div>
                </div>
                            <div class="card card-hassidebar" data-question="true">
                    <div class="card-sidebar">
                        <span>Site configuration</span>
                    </div>
                    <div class="card-body">
                        <strong>Question:</strong>
                        <p>Which file types are allowed for the Fluid template of a page layout in a site package?</p>
                    </div>
                    <div class="card-body">
                        <div style="max-width: 400px; margin: 0 auto;">
                            <div class="row text-center">
                                <div class="col">
                                    Valid Answers<br>
                                    <strong style="font-size: 1.75em; line-height: 1em;">2</strong>
                                </div>
                                <div class="col">
                                    Answers given<br>
                                    <strong class="" style="font-size: 1.75em; line-height: 1em;">2</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-body">
                        <ul class="list-bubble list-bubble-alpha">
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q2-a1" name="q2[]" checked="">
                                        <label class="form-check-label" for="q2-a1">.html</label>
                                    </div>
                                </li>
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q2-a2" name="q2[]" checked="">
                                        <label class="form-check-label" for="q2-a2">.fluid</label>
                                    </div>
                                </li>
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q2-a3" name="q2[]">
                                        <label class="form-check-label" for="q2-a3">.tmpl</label>
                                    </div>
                                </li>
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q2-a4" name="q2[]">
                                        <label class="form-check-label" for="q2-a4">.xml</label>
                                    </div>
                                </li>
                                                    </ul>
                    </div>
                </div>
                            <div class="card card-hassidebar" data-question="true">
                    <div class="card-sidebar">
                        <span>Site configuration</span>
                    </div>
                    <div class="card-body">
                        <strong>Question:</strong>
                        <p>Where is the base URL of a site defined in TYPO3 v13?</p>
                    </div>
                    <div class="card-body">
                        <div style="max-width: 400px; margin: 0 auto;">
                            <div class="row text-center">
                                <div class="col">
                                    Valid Answers<br>
                                    <strong style="font-size: 1.75em; line-height: 1em;">1</strong>
                                </div>
                                <div class="col">
                                    Answers given<br>
                                    <strong class="text-danger" style="font-size: 1.75em; line-height: 1em;">0</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-body">
                        <ul class="list-bubble list-bubble-alpha">
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q3-a1" name="q3[]">
                                        <label class="form-check-label" for="q3-a1">In the site configuration</label>
                                    </div>
                                </li>
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q3-a2" name="q3[]">
                                        <label class="form-check-label" for="q3-a2">In the TypoScript constants</label>
                                    </div>
                                </li>
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q3-a3" name="q3[]">
                                        <label class="form-check-label" for="q3-a3">In the .htaccess file</label>
                                    </div>
                                </li>
                                                            <li>
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="q3-a4" name="q3[]">
                                        <label class="form-check-label" for="q3-a4">In the extension configuration</label>
                                    </div>
                                </li>
                                                    </ul>
                    </div>
                </div>
                    </form>

        <div>
            <nav class="float-right" aria-label="Finish">
                <ul class="pagination">
                    <li class="page-item"><a class="page-link" href="#">Questions with missing answers</a></li>
                    <li class="page-item"><a class="page-link" href="#">Finalize</a></li>
                </ul>
            </nav>
            <nav aria-label="Categories">
                <ul class="pagination">
                                            <li class="page-item"><a class="page-link" href="#">Previous category</a></li>
                                                                <li class="page-item"><a class="page-link" href="#">1</a></li>
                                            <li class="page-item"><a class="page-link" href="#">2</a></li>
                                            <li class="page-item active"><a class="page-link" href="#">3</a></li>
                                            <li class="page-item"><a class="page-link" href="#">4</a></li>
                                            <li class="page-item"><a class="page-link" href="#">5</a></li>
                                            <li class="page-item"><a class="page-link" href="#">6</a></li>
                                                                <li class="page-item"><a class="page-link" href="#">Next category</a></li>
                                    </ul>
            </nav>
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

export const ExamsAdmin = {
    name: "Exams (admin)",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Exam</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My exams</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Exam result</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Schedule an exam</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Examination</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Exams (admin)</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Administration\">Administration</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Exams</li>\n                                    </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    <div class=\"page-intro-bar\">\n                    <div class=\"frame-container frame-container-default\">\n                        <header class=\"page-intro\">\n                            <h1 class=\"page-intro-title\">Exams</h1>\n                                                                                        <p class=\"page-intro-summary\">The exams per version, with the questions that are released for them.</p>\n                                                    </header>\n                    </div>\n                </div>\n                                                                \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-full\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-full\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\"></div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-secondary\">Create new</a>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                        <tr>\n                            <th colspan=\"3\">Name</th>\n                            <th>Duration</th>\n                            <th>Questions required / released</th>\n                            <th>Categories</th>\n                            <th></th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                                                    <tr>\n                                <th colspan=\"7\"><strong>Version 13</strong></th>\n                            </tr>\n                                                            <tr>\n                                    <th data-type=\"icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span></th>\n                                    <th data-type=\"title\">\n                                        <strong><a class=\"datatable-link-highlight\" href=\"#\">TYPO3 CMS Certified Integrator (TCCI)</a></strong><br>\n                                        <small>0f6c2a1e-5b7d-4e0a-9d33-7a1c2b4e8f10</small>\n                                    </th>\n                                    <th data-type=\"badge\">\n                                                                                                                            <span class=\"badge badge-success\">Active</span>\n                                                                            </th>\n                                    <td>90</td>\n                                    <td>\n                                                                                    40 / 126\n                                                                            </td>\n                                    <td>6</td>\n                                    <td data-type=\"actions\" data-label=\"Actions\">\n                                        <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Questions\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Questions</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Edit\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-open\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Edit</span>\n                                        </a>\n                                    </td>\n                                </tr>\n                                                            <tr class=\"bg-lighter\">\n                                    <th data-type=\"icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span></th>\n                                    <th data-type=\"title\">\n                                        <strong><a class=\"datatable-link-highlight\" href=\"#\">TYPO3 CMS Certified Integrator (TCCI) Mock</a></strong><br>\n                                        <small>4a9e83d2-1c64-4f5b-8e07-b3d5a6c9e211</small>\n                                    </th>\n                                    <th data-type=\"badge\">\n                                        <span class=\"badge badge-info\">MOCK</span>                                                                                    <span class=\"badge badge-success\">Active</span>\n                                                                            </th>\n                                    <td>90</td>\n                                    <td>\n                                                                                    40 / 74\n                                                                            </td>\n                                    <td>6</td>\n                                    <td data-type=\"actions\" data-label=\"Actions\">\n                                        <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Questions\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Questions</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Edit\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-open\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Edit</span>\n                                        </a>\n                                    </td>\n                                </tr>\n                                                            <tr>\n                                    <th data-type=\"icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span></th>\n                                    <th data-type=\"title\">\n                                        <strong><a class=\"datatable-link-highlight\" href=\"#\">TYPO3 CMS Certified Developer (TCCD)</a></strong><br>\n                                        <small>8d12f7b0-3a45-49c6-a1e8-c60f9d27b3a4</small>\n                                    </th>\n                                    <th data-type=\"badge\">\n                                                                                                                            <span class=\"badge badge-success\">Active</span>\n                                                                            </th>\n                                    <td>120</td>\n                                    <td>\n                                                                                    <span class=\"text-danger\"><strong>60 / 52</strong></span>\n                                            <span class=\"badge badge-danger\">Too few questions released!</span>\n                                                                            </td>\n                                    <td>8</td>\n                                    <td data-type=\"actions\" data-label=\"Actions\">\n                                        <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Questions\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Questions</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Edit\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-open\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Edit</span>\n                                        </a>\n                                    </td>\n                                </tr>\n                                                                                <tr>\n                                <th colspan=\"7\"><strong>Version 12</strong></th>\n                            </tr>\n                                                            <tr>\n                                    <th data-type=\"icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span></th>\n                                    <th data-type=\"title\">\n                                        <strong><a class=\"datatable-link-highlight\" href=\"#\">TYPO3 CMS Certified Integrator (TCCI)</a></strong><br>\n                                        <small>c3b70e95-6d28-4a1f-b5c9-1e4f8a0d7266</small>\n                                    </th>\n                                    <th data-type=\"badge\">\n                                                                                                                            <span class=\"badge badge-danger\">Inactive</span>\n                                                                            </th>\n                                    <td>90</td>\n                                    <td>\n                                                                                    40 / 118\n                                                                            </td>\n                                    <td>6</td>\n                                    <td data-type=\"actions\" data-label=\"Actions\">\n                                        <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Questions\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Questions</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Edit\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-open\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Edit</span>\n                                        </a>\n                                    </td>\n                                </tr>\n                                                            <tr>\n                                    <th data-type=\"icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-book\"></use></svg></span></span></th>\n                                    <th data-type=\"title\">\n                                        <strong><a class=\"datatable-link-highlight\" href=\"#\">TYPO3 CMS Certified Editor (TCCE)</a></strong><br>\n                                        <small>e51a4c7d-92f0-4b38-8d6a-2f7c1b9e0a53</small>\n                                    </th>\n                                    <th data-type=\"badge\">\n                                                                                                                            <span class=\"badge badge-danger\">Inactive</span>\n                                                                            </th>\n                                    <td>60</td>\n                                    <td>\n                                                                                    30 / 88\n                                                                            </td>\n                                    <td>4</td>\n                                    <td data-type=\"actions\" data-label=\"Actions\">\n                                        <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Questions\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Questions</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Edit\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-open\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Edit</span>\n                                        </a>\n                                    </td>\n                                </tr>\n                                                                        </tbody>\n                </table>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The exams in the admin area: a card with an action in its header and a\n # table grouped by version, with mock and status badges, a warning when too\n # few questions are released and icon-only actions. All data comes from the\n # provider \"example/exam-admin-exams\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Exams{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([{label: 'Exams', url: '#'}], {label: 'Administration', url: '#'}) }}\n{% endblock %}\n{% block page_title %}Exams{% endblock %}\n{% block page_summary %}The exams per version, with the questions that are released for them.{% endblock %}\n\n{% block body %}\n    {% frame with { innerWidth: 'full' } %}\n        <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\"></div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-secondary\">Create new</a>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                        <tr>\n                            <th colspan=\"3\">Name</th>\n                            <th>Duration</th>\n                            <th>Questions required / released</th>\n                            <th>Categories</th>\n                            <th></th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                        {% for version, exams in versions %}\n                            <tr>\n                                <th colspan=\"7\"><strong>Version {{ version }}</strong></th>\n                            </tr>\n                            {% for exam in exams %}\n                                <tr{% if exam.mock %} class=\"bg-lighter\"{% endif %}>\n                                    <th data-type=\"icon\">{{ icon('actions-book') }}</th>\n                                    <th data-type=\"title\">\n                                        <strong><a class=\"datatable-link-highlight\" href=\"#\">{{ exam.name }}</a></strong><br>\n                                        <small>{{ exam.id }}</small>\n                                    </th>\n                                    <th data-type=\"badge\">\n                                        {% if exam.mock %}<span class=\"badge badge-info\">MOCK</span>{% endif %}\n                                        {% if exam.active %}\n                                            <span class=\"badge badge-success\">Active</span>\n                                        {% else %}\n                                            <span class=\"badge badge-danger\">Inactive</span>\n                                        {% endif %}\n                                    </th>\n                                    <td>{{ exam.duration }}</td>\n                                    <td>\n                                        {% if exam.tooFew %}\n                                            <span class=\"text-danger\"><strong>{{ exam.required }} / {{ exam.released }}</strong></span>\n                                            <span class=\"badge badge-danger\">Too few questions released!</span>\n                                        {% else %}\n                                            {{ exam.required }} / {{ exam.released }}\n                                        {% endif %}\n                                    </td>\n                                    <td>{{ exam.categories }}</td>\n                                    <td data-type=\"actions\" data-label=\"Actions\">\n                                        <a class=\"datatable-action\" title=\"Show\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">{{ icon('actions-eye') }}</span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Show</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Questions\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">{{ icon('actions-paste-after') }}</span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Questions</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Edit\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">{{ icon('actions-open') }}</span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Edit</span>\n                                        </a>\n                                    </td>\n                                </tr>\n                            {% endfor %}\n                        {% endfor %}\n                    </tbody>\n                </table>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"versions\": {\n        \"13\": [\n            {\n                \"name\": \"TYPO3 CMS Certified Integrator (TCCI)\",\n                \"id\": \"0f6c2a1e-5b7d-4e0a-9d33-7a1c2b4e8f10\",\n                \"mock\": false,\n                \"active\": true,\n                \"duration\": 90,\n                \"required\": 40,\n                \"released\": 126,\n                \"categories\": 6,\n                \"tooFew\": false\n            },\n            {\n                \"name\": \"TYPO3 CMS Certified Integrator (TCCI) Mock\",\n                \"id\": \"4a9e83d2-1c64-4f5b-8e07-b3d5a6c9e211\",\n                \"mock\": true,\n                \"active\": true,\n                \"duration\": 90,\n                \"required\": 40,\n                \"released\": 74,\n                \"categories\": 6,\n                \"tooFew\": false\n            },\n            {\n                \"name\": \"TYPO3 CMS Certified Developer (TCCD)\",\n                \"id\": \"8d12f7b0-3a45-49c6-a1e8-c60f9d27b3a4\",\n                \"mock\": false,\n                \"active\": true,\n                \"duration\": 120,\n                \"required\": 60,\n                \"released\": 52,\n                \"categories\": 8,\n                \"tooFew\": true\n            }\n        ],\n        \"12\": [\n            {\n                \"name\": \"TYPO3 CMS Certified Integrator (TCCI)\",\n                \"id\": \"c3b70e95-6d28-4a1f-b5c9-1e4f8a0d7266\",\n                \"mock\": false,\n                \"active\": false,\n                \"duration\": 90,\n                \"required\": 40,\n                \"released\": 118,\n                \"categories\": 6,\n                \"tooFew\": false\n            },\n            {\n                \"name\": \"TYPO3 CMS Certified Editor (TCCE)\",\n                \"id\": \"e51a4c7d-92f0-4b38-8d6a-2f7c1b9e0a53\",\n                \"mock\": false,\n                \"active\": false,\n                \"duration\": 60,\n                \"required\": 30,\n                \"released\": 88,\n                \"categories\": 4,\n                \"tooFew\": false\n            }\n        ]\n    }\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Exam</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Dashboard</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My exams</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Exam result</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Schedule an exam</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Examination</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Exams (admin)</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="Administration">Administration</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">Exams</li>
                                    </ol>
    </nav>


                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                    <div class="page-intro-bar">
                    <div class="frame-container frame-container-default">
                        <header class="page-intro">
                            <h1 class="page-intro-title">Exams</h1>
                                                                                        <p class="page-intro-summary">The exams per version, with the questions that are released for them.</p>
                                                    </header>
                    </div>
                </div>
                                                                
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-full">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-full">
                <div class="frame-inner">
                                                <div class="card">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-title"></div>
                    <div class="card-header-actions">
                        <a href="#" class="btn btn-secondary">Create new</a>
                    </div>
                </div>
            </div>
            <div class="datatable">
                <table class="datatable-table">
                    <thead>
                        <tr>
                            <th colspan="3">Name</th>
                            <th>Duration</th>
                            <th>Questions required / released</th>
                            <th>Categories</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                                                    <tr>
                                <th colspan="7"><strong>Version 13</strong></th>
                            </tr>
                                                            <tr>
                                    <th data-type="icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span></th>
                                    <th data-type="title">
                                        <strong><a class="datatable-link-highlight" href="#">TYPO3 CMS Certified Integrator (TCCI)</a></strong><br>
                                        <small>0f6c2a1e-5b7d-4e0a-9d33-7a1c2b4e8f10</small>
                                    </th>
                                    <th data-type="badge">
                                                                                                                            <span class="badge badge-success">Active</span>
                                                                            </th>
                                    <td>90</td>
                                    <td>
                                                                                    40 / 126
                                                                            </td>
                                    <td>6</td>
                                    <td data-type="actions" data-label="Actions">
                                        <a class="datatable-action" title="Show" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Show</span>
                                        </a>
                                        <a class="datatable-action" title="Questions" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Questions</span>
                                        </a>
                                        <a class="datatable-action" title="Edit" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-open"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Edit</span>
                                        </a>
                                    </td>
                                </tr>
                                                            <tr class="bg-lighter">
                                    <th data-type="icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span></th>
                                    <th data-type="title">
                                        <strong><a class="datatable-link-highlight" href="#">TYPO3 CMS Certified Integrator (TCCI) Mock</a></strong><br>
                                        <small>4a9e83d2-1c64-4f5b-8e07-b3d5a6c9e211</small>
                                    </th>
                                    <th data-type="badge">
                                        <span class="badge badge-info">MOCK</span>                                                                                    <span class="badge badge-success">Active</span>
                                                                            </th>
                                    <td>90</td>
                                    <td>
                                                                                    40 / 74
                                                                            </td>
                                    <td>6</td>
                                    <td data-type="actions" data-label="Actions">
                                        <a class="datatable-action" title="Show" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Show</span>
                                        </a>
                                        <a class="datatable-action" title="Questions" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Questions</span>
                                        </a>
                                        <a class="datatable-action" title="Edit" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-open"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Edit</span>
                                        </a>
                                    </td>
                                </tr>
                                                            <tr>
                                    <th data-type="icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span></th>
                                    <th data-type="title">
                                        <strong><a class="datatable-link-highlight" href="#">TYPO3 CMS Certified Developer (TCCD)</a></strong><br>
                                        <small>8d12f7b0-3a45-49c6-a1e8-c60f9d27b3a4</small>
                                    </th>
                                    <th data-type="badge">
                                                                                                                            <span class="badge badge-success">Active</span>
                                                                            </th>
                                    <td>120</td>
                                    <td>
                                                                                    <span class="text-danger"><strong>60 / 52</strong></span>
                                            <span class="badge badge-danger">Too few questions released!</span>
                                                                            </td>
                                    <td>8</td>
                                    <td data-type="actions" data-label="Actions">
                                        <a class="datatable-action" title="Show" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Show</span>
                                        </a>
                                        <a class="datatable-action" title="Questions" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Questions</span>
                                        </a>
                                        <a class="datatable-action" title="Edit" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-open"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Edit</span>
                                        </a>
                                    </td>
                                </tr>
                                                                                <tr>
                                <th colspan="7"><strong>Version 12</strong></th>
                            </tr>
                                                            <tr>
                                    <th data-type="icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span></th>
                                    <th data-type="title">
                                        <strong><a class="datatable-link-highlight" href="#">TYPO3 CMS Certified Integrator (TCCI)</a></strong><br>
                                        <small>c3b70e95-6d28-4a1f-b5c9-1e4f8a0d7266</small>
                                    </th>
                                    <th data-type="badge">
                                                                                                                            <span class="badge badge-danger">Inactive</span>
                                                                            </th>
                                    <td>90</td>
                                    <td>
                                                                                    40 / 118
                                                                            </td>
                                    <td>6</td>
                                    <td data-type="actions" data-label="Actions">
                                        <a class="datatable-action" title="Show" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Show</span>
                                        </a>
                                        <a class="datatable-action" title="Questions" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Questions</span>
                                        </a>
                                        <a class="datatable-action" title="Edit" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-open"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Edit</span>
                                        </a>
                                    </td>
                                </tr>
                                                            <tr>
                                    <th data-type="icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-book"></use></svg></span></span></th>
                                    <th data-type="title">
                                        <strong><a class="datatable-link-highlight" href="#">TYPO3 CMS Certified Editor (TCCE)</a></strong><br>
                                        <small>e51a4c7d-92f0-4b38-8d6a-2f7c1b9e0a53</small>
                                    </th>
                                    <th data-type="badge">
                                                                                                                            <span class="badge badge-danger">Inactive</span>
                                                                            </th>
                                    <td>60</td>
                                    <td>
                                                                                    30 / 88
                                                                            </td>
                                    <td>4</td>
                                    <td data-type="actions" data-label="Actions">
                                        <a class="datatable-action" title="Show" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Show</span>
                                        </a>
                                        <a class="datatable-action" title="Questions" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-paste-after"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Questions</span>
                                        </a>
                                        <a class="datatable-action" title="Edit" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-open"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Edit</span>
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
