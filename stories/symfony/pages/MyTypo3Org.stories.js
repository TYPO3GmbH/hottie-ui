import { fragment } from '../../helpers.js';

export default {
    title: "Symfony apps/Pages/my.typo3.org",
    parameters: {
        layout: 'fullscreen',
        docs: { description: { component: "Whole pages of my.typo3.org as the application builds them from the components, with made-up data." }, story: { inline: false, iframeHeight: 900 } },
    },
};

export const Dashboard = {
    name: "Dashboard",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">my.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Orders</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Subscriptions</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">ELTS plans</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Shop</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Addresses</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Public profile</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                                                                                \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"dashboard dashboard-aligned\">\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-user\"></use></svg></span></span> Personal Profile</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"account-summary\">\n                        <div class=\"account-summary-avatar\">\n                            <img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"100\" height=\"100\">\n                        </div>\n                        <div class=\"account-summary-body\">\n                            <p class=\"account-summary-name\">Jane Doe</p>\n                            <p class=\"account-summary-meta\">jane.doe</p>\n                        </div>\n                    </div>\n                    <p>Welcome to your profile. Here you can manage your personal data, connect to Slack or Discord and manage your addresses.</p>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Manage Profile</a>\n                    <a href=\"#\" class=\"dashboard-item-footer-link float-end\">View Public Profile</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-typo3\"></use></svg></span></span> Association Membership</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"membership-badge\">\n                        <img src=\"dist/images/badges/memberships/regular/gold.7e7abe97.svg\" alt=\"Regular membership, Gold\">\n                    </div>\n                                            <p class=\"mt-3\">Thank you for supporting the TYPO3 Project. Contributions &amp; memberships help to improve the TYPO3 Ecosystem.</p>\n                                    </div>\n                <div class=\"dashboard-item-footer\">\n                                        <a class=\"dashboard-item-footer-link\" href=\"#\">Manage Membership</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-building\"></use></svg></span></span> My Organizations</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                                                    <a class=\"dashboard-list-entry\" href=\"#\">\n                                <span class=\"dashboard-list-entry-icon\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"32\" height=\"32\"></span>\n                                <span class=\"dashboard-list-entry-title\">TYPO3 GmbH</span>\n                            </a>\n                                                    <a class=\"dashboard-list-entry\" href=\"#\">\n                                <span class=\"dashboard-list-entry-icon\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"32\" height=\"32\"></span>\n                                <span class=\"dashboard-list-entry-title\">TYPO3 Association</span>\n                            </a>\n                                                    <a class=\"dashboard-list-entry\" href=\"#\">\n                                <span class=\"dashboard-list-entry-icon\"><img src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" class=\"avatar\" alt=\"\" width=\"32\" height=\"32\"></span>\n                                <span class=\"dashboard-list-entry-title\">Example Agency GmbH</span>\n                            </a>\n                                            </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a class=\"dashboard-item-footer-link\" href=\"#\">Manage Organizations</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-12 dashboard-span-xl-12 dashboard-start-lg-1 dashboard-certification-widget\">\n                <div class=\"dashboard-certification\">\n                    <div class=\"dashboard-certification-intro\">\n                        <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-certificate\"></use></svg></span></span> Certifications</h3>\n                        <div class=\"dashboard-item-body\">\n                            <p>\n                                Prove your TYPO3 expertise with official certifications.\n                                Purchase exams directly here and showcase your certification on typo3.org.\n                            </p>\n                        </div>\n                        <div class=\"dashboard-item-footer\">\n                            <a class=\"dashboard-item-footer-link\" href=\"#\">Certification overview</a>\n                        </div>\n                    </div>\n                    <ul class=\"dashboard-certification-grid\">\n                                                                            <li>\n                                <div class=\"certification-tile\">\n                                    <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tccc.e7238196.svg\" alt=\"\">\n                                    <span class=\"certification-tile-title\">TYPO3 CMS Certified Consultant</span>\n                                                                    </div>\n                            </li>\n                                                    <li>\n                                <div class=\"certification-tile\">\n                                    <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tccd.4000f395.svg\" alt=\"\">\n                                    <span class=\"certification-tile-title\">TYPO3 CMS Certified Developer</span>\n                                                                    </div>\n                            </li>\n                                                    <li>\n                                <div class=\"certification-tile\">\n                                    <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tcce.6c5eac49.svg\" alt=\"\">\n                                    <span class=\"certification-tile-title\">TYPO3 CMS Certified Editor</span>\n                                    <span class=\"certification-tile-meta\">Expired 30 Jun 2025</span>                                </div>\n                            </li>\n                                                    <li>\n                                <div class=\"certification-tile is-active\">\n                                    <img class=\"certification-tile-image\" src=\"dist/images/badges/certifications/tcci.e34f4715.svg\" alt=\"\">\n                                    <span class=\"certification-tile-title\">TYPO3 CMS Certified Integrator</span>\n                                    <span class=\"certification-tile-meta\">12 Mar 2026 - 12 Mar 2028</span>                                </div>\n                            </li>\n                                            </ul>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4 dashboard-start-lg-1 dashboard-promotion-widget\">\n                <article class=\"dashboard-promotion dashboard-promotion-suite\">\n                    <div class=\"dashboard-promotion-content\">\n                        <h3 class=\"dashboard-promotion-title\">\n                            <svg viewBox=\"0 0 168 26\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" class=\"dashboard-promotion-logo\" role=\"img\" aria-label=\"TYPO3 Suite\">\n<path d=\"M18.755 17.3739C18.3803 17.4926 18.0844 17.5322 17.69 17.5322C14.4952 17.5322 9.82121 6.35195 9.82121 2.63181C9.82121 1.26643 10.1368 0.811309 10.6101 0.415548C6.70525 0.850885 2.01157 2.29541 0.512754 4.11591C0.197213 4.57103 0 5.2834 0 6.21344C0 12.0311 6.17277 25.2099 10.5312 25.2099C12.5625 25.2099 15.9545 21.8658 18.755 17.3739ZM16.7237 0C20.7468 0 24.7897 0.653005 24.7897 2.92863C24.7897 7.55902 21.8512 13.1788 20.3721 13.1788C17.7097 13.1788 14.3768 5.73853 14.3768 2.01838C14.3768 0.336396 15.0276 0 16.7237 0Z\" fill=\"#FF8700\"></path>\n<path d=\"M38.3182 8.21189V25.2296H35.9516V8.21189H31.751V6.15393H42.4794V8.23168L38.3182 8.21189ZM50.7623 16.3646V25.2296H48.3169V16.3646L43.4457 6.13415H46.0489L49.6382 14.0691L53.2275 6.13415H55.6927L50.7623 16.3646ZM63.2065 18.0267H60.9188V25.2296H58.5522V6.15393C58.5522 6.15393 60.8794 5.95605 63.1473 5.95605C67.2691 5.95605 68.4721 8.5285 68.4721 11.8727C68.4721 16.0084 67.0521 18.0267 63.2065 18.0267ZM63.4826 7.91507C61.9838 7.91507 60.9188 8.07337 60.9188 8.07337V16.0282H63.4826C65.0011 16.0282 66.0661 15.019 66.0661 12.0508C66.0463 9.33981 65.3955 7.91507 63.4826 7.91507ZM77.2875 25.4275C72.8108 25.4275 71.6078 22.1624 71.6078 15.4741C71.6078 9.06277 72.8108 5.95605 77.2875 5.95605C81.7642 5.95605 82.9672 9.06277 82.9672 15.4741C82.9672 22.1427 81.7642 25.4275 77.2875 25.4275ZM77.2875 7.93486C74.8421 7.93486 74.0335 9.59705 74.0335 15.5928C74.0335 21.4501 74.8421 23.4091 77.2875 23.4091C79.7329 23.4091 80.5415 21.4501 80.5415 15.5928C80.5415 9.61684 79.7329 7.93486 77.2875 7.93486ZM90.2641 25.4275C88.9428 25.4275 86.9509 25.0119 86.6946 24.9723V22.9342C87.3454 23.0727 89.0414 23.3695 90.2247 23.3695C91.6052 23.3695 92.5124 22.2218 92.5124 20.1243C92.5124 17.5914 92.0982 16.325 90.1655 16.325H87.9567V14.3264H89.9091C92.1179 14.3264 92.2165 12.0706 92.2165 10.9822C92.2165 8.82532 91.546 7.95464 90.1852 7.95464C88.9822 7.95464 87.6215 8.25147 86.8326 8.40977V6.41118C87.1284 6.35182 88.7259 5.95605 90.1261 5.95605C92.9265 5.95605 94.5239 7.16312 94.5239 11.2197C94.5239 13.0797 93.952 14.7024 92.4532 15.1773C94.2281 15.4147 94.8395 17.1759 94.8395 19.8472C94.8592 23.9038 93.2815 25.4275 90.2641 25.4275Z\" fill=\"currentColor\"></path>\n<rect x=\"104.041\" y=\"5.93164\" width=\"1.7514\" height=\"19.2654\" fill=\"currentColor\"></rect>\n<path d=\"M160.423 19.427C160.476 20.4 160.653 21.0723 160.954 21.4438C161.272 21.7976 161.83 21.9745 162.626 21.9745C163.369 21.9745 164.068 21.9303 164.722 21.8418C165.394 21.7534 165.925 21.6649 166.314 21.5765V24.5485C166.102 24.6016 165.837 24.6635 165.518 24.7343C165.2 24.7873 164.864 24.8316 164.51 24.867C164.156 24.9023 163.811 24.9289 163.475 24.9466C163.156 24.9819 162.873 24.9996 162.626 24.9996C161.67 24.9996 160.83 24.92 160.105 24.7608C159.379 24.6016 158.769 24.2743 158.274 23.779C157.796 23.2836 157.433 22.5937 157.186 21.7092C156.956 20.8069 156.841 19.6128 156.841 18.1268C156.841 16.9061 156.956 15.8624 157.186 14.9955C157.433 14.111 157.787 13.3945 158.247 12.8461C158.725 12.2977 159.3 11.8996 159.972 11.6519C160.644 11.3866 161.414 11.2539 162.281 11.2539C163.289 11.2539 164.112 11.3866 164.749 11.6519C165.403 11.9173 165.916 12.3065 166.288 12.8195C166.659 13.3149 166.916 13.9341 167.057 14.6771C167.216 15.4201 167.296 16.2604 167.296 17.198V19.427H160.423ZM162.228 14.1729C161.679 14.1729 161.264 14.3675 160.98 14.7567C160.715 15.1459 160.538 15.8358 160.45 16.8265H163.899V16.1366C163.899 15.482 163.767 14.9955 163.501 14.6771C163.236 14.3409 162.811 14.1729 162.228 14.1729Z\" fill=\"currentColor\"></path>\n<path d=\"M152.074 14.5441V20.7801C152.074 21.2047 152.154 21.5143 152.313 21.7089C152.49 21.8858 152.782 21.9742 153.189 21.9742C153.472 21.9742 153.773 21.9477 154.091 21.8946C154.41 21.8415 154.666 21.7885 154.861 21.7354V24.6809C154.772 24.6986 154.622 24.7251 154.41 24.7605C154.197 24.8136 153.959 24.849 153.693 24.8667C153.428 24.9021 153.154 24.9286 152.871 24.9463C152.588 24.9817 152.322 24.9993 152.074 24.9993C151.331 24.9993 150.73 24.8844 150.27 24.6544C149.81 24.4067 149.447 24.0883 149.182 23.6991C148.934 23.2922 148.766 22.8322 148.678 22.3192C148.589 21.7885 148.545 21.2312 148.545 20.6474V14.5441H146.82V11.4924H148.545V8.30811H152.074V11.4924H154.728V14.5441H152.074Z\" fill=\"currentColor\"></path>\n<path d=\"M140.911 9.23721V6.18555H144.706V9.23721H140.911ZM141.044 24.7609V11.4928H144.573V24.7609H141.044Z\" fill=\"currentColor\"></path>\n<path d=\"M130.705 11.4932V19.9317C130.705 20.3739 130.74 20.7277 130.811 20.9931C130.882 21.2585 130.979 21.4619 131.103 21.6034C131.227 21.745 131.377 21.8423 131.554 21.8953C131.749 21.9307 131.961 21.9484 132.191 21.9484C132.863 21.9484 133.341 21.7361 133.624 21.3115C133.925 20.887 134.075 20.4358 134.075 19.9582V11.4932H137.604V24.7612H134.739L134.5 23.7263C134.093 24.1155 133.633 24.4251 133.12 24.6551C132.607 24.8851 132.014 25.0001 131.342 25.0001C130.51 25.0001 129.821 24.8939 129.272 24.6816C128.741 24.4693 128.317 24.1509 127.998 23.7263C127.698 23.2841 127.485 22.7445 127.362 22.1076C127.238 21.4531 127.176 20.6924 127.176 19.8255V11.4932H130.705Z\" fill=\"currentColor\"></path>\n<path d=\"M125.057 19.2415C125.057 20.4799 124.898 21.4794 124.58 22.2401C124.279 22.9831 123.854 23.5581 123.306 23.965C122.775 24.3719 122.129 24.6372 121.369 24.7611C120.626 24.8849 119.812 24.9468 118.927 24.9468C118.644 24.9468 118.326 24.938 117.972 24.9203C117.636 24.9026 117.291 24.8761 116.937 24.8407C116.601 24.8053 116.274 24.7611 115.955 24.708C115.655 24.6549 115.389 24.6018 115.159 24.5488V21.391C115.372 21.444 115.619 21.4971 115.902 21.5502C116.203 21.6033 116.513 21.6475 116.831 21.6829C117.149 21.7183 117.468 21.7536 117.786 21.789C118.105 21.8067 118.397 21.8156 118.662 21.8156C119.493 21.8156 120.148 21.6475 120.626 21.3114C121.121 20.9575 121.369 20.3561 121.369 19.5069C121.369 19.0293 121.316 18.6224 121.209 18.2862C121.121 17.9501 120.979 17.6759 120.785 17.4636C120.59 17.2513 120.351 17.0833 120.068 16.9594C119.785 16.8356 119.467 16.7383 119.113 16.6675C117.627 16.3668 116.566 15.7918 115.929 14.9427C115.31 14.0935 115 12.8906 115 11.3338C115 10.3431 115.133 9.51162 115.398 8.83937C115.681 8.16712 116.088 7.61871 116.619 7.19413C117.167 6.76955 117.831 6.4688 118.609 6.2919C119.405 6.0973 120.307 6 121.316 6C121.563 6 121.837 6.00885 122.138 6.02654C122.439 6.04423 122.74 6.07961 123.04 6.13268C123.341 6.16806 123.624 6.21229 123.89 6.26536C124.173 6.30074 124.411 6.34497 124.606 6.39804V9.52931C124.376 9.47624 124.102 9.43201 123.783 9.39663C123.483 9.34356 123.164 9.29933 122.828 9.26395C122.51 9.21088 122.191 9.17549 121.873 9.1578C121.554 9.14011 121.28 9.13127 121.05 9.13127C120.29 9.13127 119.706 9.28164 119.299 9.58238C118.892 9.88313 118.689 10.3696 118.689 11.0419C118.689 11.4664 118.715 11.8203 118.768 12.1033C118.839 12.3687 118.954 12.5898 119.113 12.7667C119.272 12.9259 119.485 13.0586 119.75 13.1648C120.015 13.2709 120.36 13.3682 120.785 13.4567C121.422 13.5805 121.997 13.7751 122.51 14.0405C123.04 14.2881 123.492 14.6331 123.863 15.0754C124.252 15.5176 124.544 16.0749 124.739 16.7471C124.951 17.4194 125.057 18.2509 125.057 19.2415Z\" fill=\"currentColor\"></path>\n</svg>\n                        </h3>\n                        <p class=\"dashboard-promotion-subline\">Unlock What’s Next in TYPO3</p>\n                        <p class=\"dashboard-promotion-copy\">Early access to selected TYPO3 features and extensions. Including support and CRA manufacturer responsibility by the TYPO3 Company. Available through official TYPO3 Partners.</p>\n                        <div class=\"dashboard-promotion-actions\">\n                            <a href=\"#\" class=\"btn btn-primary btn-sm\">Discover TYPO3 Suite</a>\n                        </div>\n                    </div>\n                    <div class=\"dashboard-promotion-image\">\n                        <img src=\"dist/images/placeholder.11a52bcc.png\" alt=\"\" class=\"img-fluid\">\n                    </div>\n                </article>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4 dashboard-promotion-widget\">\n                <article class=\"dashboard-promotion dashboard-promotion-analytics\">\n                    <div class=\"dashboard-promotion-content\">\n                        <h3 class=\"dashboard-promotion-title\">TYPO3 Analytics</h3>\n                        <p class=\"dashboard-promotion-subline\">Cookieless tracking, native in TYPO3.</p>\n                        <p class=\"dashboard-promotion-copy\">\n                            Privacy-first website analytics directly in your TYPO3 backend. See more of your traffic — without cookies, consent banners, or data blind spots. Hosted in Germany, GDPR-compliant.\n                        </p>\n                        <div class=\"dashboard-promotion-actions\">\n                            <a href=\"#\" class=\"btn btn-primary btn-sm\">Discover TYPO3 Analytics</a>\n                        </div>\n                    </div>\n                    <div class=\"dashboard-promotion-image\">\n                        <img src=\"dist/images/placeholder.11a52bcc.png\" alt=\"\" class=\"img-fluid\">\n                    </div>\n                </article>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4 dashboard-promotion-widget\">\n                <article class=\"dashboard-promotion\">\n                    <div class=\"dashboard-promotion-content\">\n                        <h3 class=\"dashboard-promotion-title\">Certification Bundle</h3>\n                        <p class=\"dashboard-promotion-subline\">All certifications. One purchase.</p>\n                        <p class=\"dashboard-promotion-copy\">\n                            €840.00 per person* for all TCCx certifications, incl. mock exams and multiple attempts. Valid for two years.\n                            <small><br>* Net price, additional taxes may apply</small>\n                        </p>\n                        <div class=\"dashboard-promotion-actions\">\n                            <a href=\"#\" class=\"btn btn-primary btn-sm\">Get the Bundle</a>\n                        </div>\n                    </div>\n                    <div class=\"dashboard-promotion-image\">\n                        <img src=\"dist/images/placeholder.11a52bcc.png\" alt=\"\" class=\"img-fluid\">\n                    </div>\n                </article>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cart\"></use></svg></span></span> Orders</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                                                    <a class=\"dashboard-list-entry\" href=\"#\" title=\"View STR-2026-10482\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>28 Nov 2026, 14:12</strong>\n                                    <br><small>STR-2026-10482</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    €299.00\n                                    <br><small>1 Item</small>\n                                </div>\n                            </a>\n                                                    <a class=\"dashboard-list-entry\" href=\"#\" title=\"View Y-883214\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>03 Nov 2026, 09:40</strong>\n                                    <br><small>Y-883214</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    €142.50\n                                    <br><small>3 Items</small>\n                                </div>\n                            </a>\n                                                    <a class=\"dashboard-list-entry\" href=\"#\" title=\"View STR-2026-10077\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>17 Oct 2026, 18:05</strong>\n                                    <br><small>STR-2026-10077</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    €99.00\n                                    <br><small>1 Item</small>\n                                </div>\n                            </a>\n                                            </div>\n                    <p><a href=\"#\">4 more orders</a></p>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Manage Orders</a>\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Discount Codes</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-file\"></use></svg></span></span> Offers</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                                                    <a href=\"#\" class=\"dashboard-list-entry\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>OF-2026-0142</strong>\n                                    <br><small>until 31.12.2026</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    €1,190.00\n                                    <br><small>5 Items</small>\n                                </div>\n                            </a>\n                                                    <a href=\"#\" class=\"dashboard-list-entry\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>OF-2026-0139</strong>\n                                    <br><small>until 15.12.2026</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    €299.00\n                                    <br><small>1 Item</small>\n                                </div>\n                            </a>\n                                            </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Manage Offers</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-house\"></use></svg></span></span> Addresses</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                                                    <a class=\"dashboard-list-entry\" href=\"#\">\n                                <span class=\"dashboard-list-entry-title\">Office Hamburg</span>\n                                <span class=\"dashboard-list-entry-badge\"></span>\n                            </a>\n                                                    <a class=\"dashboard-list-entry\" href=\"#\">\n                                <span class=\"dashboard-list-entry-title\">Home office</span>\n                                <span class=\"dashboard-list-entry-badge\"></span>\n                            </a>\n                                                    <a class=\"dashboard-list-entry\" href=\"#\">\n                                <span class=\"dashboard-list-entry-title\">Invoicing Berlin</span>\n                                <span class=\"dashboard-list-entry-badge\"></span>\n                            </a>\n                                            </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Manage Addresses</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-store\"></use></svg></span></span> Shop</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                                                    <a href=\"#\" title=\"TYPO3 Mock Exam\" class=\"dashboard-list-entry dashboard-list-entry-external simple-product-widget\">\n                                                                    <div class=\"simple-product-widget-image-wrap\">\n                                        <img class=\"simple-product-widget-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"TYPO3 Mock Exam\">\n                                    </div>\n                                                                <div class=\"dashboard-list-entry-content\">\n                                    <div class=\"simple-product-widget-header\">\n                                        <div class=\"simple-product-widget-title\">TYPO3 Mock Exam</div>\n                                        <small class=\"text-muted\">Practice for your certification</small>\n                                    </div>\n                                    <div class=\"simple-product-widget-footer\">\n                                        <div class=\"pricing-item pricing-item-main\">\n                                            <span class=\"pricing-item-price\" data-currency=\"EUR\">€49.00</span>\n                                            <span class=\"pricing-item-addition\">excl. VAT</span>\n                                        </div>\n                                    </div>\n                                </div>\n                            </a>\n                                                    <a href=\"#\" title=\"TYPO3 Developer Days 2027\" class=\"dashboard-list-entry dashboard-list-entry-external simple-product-widget\">\n                                                                    <div class=\"simple-product-widget-image-wrap\">\n                                        <img class=\"simple-product-widget-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"TYPO3 Developer Days 2027\">\n                                    </div>\n                                                                <div class=\"dashboard-list-entry-content\">\n                                    <div class=\"simple-product-widget-header\">\n                                        <div class=\"simple-product-widget-title\">TYPO3 Developer Days 2027</div>\n                                        <small class=\"text-muted\">Early bird ticket, three days</small>\n                                    </div>\n                                    <div class=\"simple-product-widget-footer\">\n                                        <div class=\"pricing-item pricing-item-main\">\n                                            <span class=\"pricing-item-price\" data-currency=\"EUR\">€399.00</span>\n                                            <span class=\"pricing-item-addition\">excl. VAT</span>\n                                        </div>\n                                    </div>\n                                </div>\n                            </a>\n                                                    <a href=\"#\" title=\"TYPO3 Project Review\" class=\"dashboard-list-entry dashboard-list-entry-external simple-product-widget\">\n                                                                    <div class=\"simple-product-widget-image-wrap simple-product-widget-image-placeholder\">\n                                        <span>No image</span>\n                                    </div>\n                                                                <div class=\"dashboard-list-entry-content\">\n                                    <div class=\"simple-product-widget-header\">\n                                        <div class=\"simple-product-widget-title\">TYPO3 Project Review</div>\n                                        <small class=\"text-muted\">One day with a core developer</small>\n                                    </div>\n                                    <div class=\"simple-product-widget-footer\">\n                                        <div class=\"pricing-item pricing-item-main\">\n                                            <span class=\"pricing-item-price\" data-currency=\"EUR\">€1,200.00</span>\n                                            <span class=\"pricing-item-addition\">excl. VAT</span>\n                                        </div>\n                                    </div>\n                                </div>\n                            </a>\n                                            </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">See all products</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-marker\"></use></svg></span></span> Upcoming On-Site Certification Events</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                                                    <a class=\"dashboard-list-entry\" href=\"#\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>TYPO3 Developer Days 2027</strong>\n                                    <br><small class=\"text-muted\">Messe Karlsruhe<br>\nFestplatz 9, 76137 Karlsruhe</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    12 Aug 2027\n                                    <br><small>18/40 seats booked</small>\n                                </div>\n                            </a>\n                                                    <a class=\"dashboard-list-entry\" href=\"#\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>TYPO3 Camp Munich</strong>\n                                    <br><small class=\"text-muted\">Werk1<br>\nAtelierstraße 29, 81671 München</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    24 Apr 2027\n                                    <br><small>7/20 seats booked</small>\n                                </div>\n                            </a>\n                                            </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a class=\"dashboard-item-footer-link\" href=\"#\">See all events</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-rss\"></use></svg></span></span> News</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                                                    <a href=\"#\" title=\"TYPO3 14.0 LTS is released\" class=\"dashboard-list-entry dashboard-list-entry-external\">\n                                <span class=\"dashboard-list-entry-image\"><img src=\"dist/images/placeholder.11a52bcc.png\" alt=\"\" loading=\"lazy\"></span>\n                                <div class=\"dashboard-list-entry-content\">\n                                    <small class=\"text-muted\">27 Nov 2026</small><br>\n                                    TYPO3 14.0 LTS is released\n                                </div>\n                            </a>\n                                                    <a href=\"#\" title=\"Security Bulletin: Multiple vulnerabilities in third-party extensions\" class=\"dashboard-list-entry dashboard-list-entry-external\">\n                                <span class=\"dashboard-list-entry-image\"><img src=\"dist/images/placeholder.11a52bcc.png\" alt=\"\" loading=\"lazy\"></span>\n                                <div class=\"dashboard-list-entry-content\">\n                                    <small class=\"text-muted\">19 Nov 2026</small><br>\n                                    Security Bulletin: Multiple vulnerabilities in third-party extensions\n                                </div>\n                            </a>\n                                                    <a href=\"#\" title=\"Community Sprint recap: what we merged in November\" class=\"dashboard-list-entry dashboard-list-entry-external\">\n                                <span class=\"dashboard-list-entry-image\"><img src=\"dist/images/placeholder.11a52bcc.png\" alt=\"\" loading=\"lazy\"></span>\n                                <div class=\"dashboard-list-entry-content\">\n                                    <small class=\"text-muted\">11 Nov 2026</small><br>\n                                    Community Sprint recap: what we merged in November\n                                </div>\n                            </a>\n                                            </div>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span> Connected Services</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-actions\">\n                                                                                <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                                                            <svg height=\"36\" width=\"36\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 2447.6 2452.5\" viewBox=\"0 0 2447.6 2452.5\"><g clip-rule=\"evenodd\" fill-rule=\"evenodd\"><path d=\"m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z\" fill=\"#36c5f0\"></path><path d=\"m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z\" fill=\"#2eb67d\"></path><path d=\"m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z\" fill=\"#ecb22e\"></path><path d=\"m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0\" fill=\"#e01e5a\"></path></g></svg>\n                                                                    </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <div class=\"dashboard-actions-entry-content-section dashboard-actions-entry-content-section--header\">\n                                        <h4 class=\"dashboard-actions-entry-title\">Slack</h4>\n                                        <div class=\"dashboard-actions-entry-subtitle\">Your collaboration place for all things TYPO3</div>\n                                    </div>\n                                                                        <div class=\"dashboard-actions-entry-content-section dashboard-actions-entry-content-section--footer\">\n                                                                                    <a class=\"btn btn-primary btn-sm\" href=\"#\">Connect</a>\n                                                                                            <a class=\"btn btn-primary btn-sm ms-2\" href=\"#\">Invite me</a>\n                                                                                                                        </div>\n                                </div>\n                            </div>\n                                                                                <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                                                            <svg width=\"36\" height=\"36\" class=\"datatable-inline-icon\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 256 293\" version=\"1.1\" preserveAspectRatio=\"xMidYMid\"><g><path d=\"M226.011429,0 L29.9885714,0 C13.4582857,0 0,13.4582857 0,30.1348571 L0,227.913143 C0,244.589714 13.4582857,258.048 29.9885714,258.048 L195.876571,258.048 L188.123429,230.985143 L206.848,248.393143 L224.548571,264.777143 L256,292.571429 L256,30.1348571 C256,13.4582857 242.541714,0 226.011429,0 Z M169.545143,191.049143 C169.545143,191.049143 164.278857,184.758857 159.890286,179.2 C179.053714,173.787429 186.368,161.792 186.368,161.792 C180.370286,165.741714 174.665143,168.521143 169.545143,170.422857 C162.230857,173.494857 155.209143,175.542857 148.333714,176.713143 C134.290286,179.346286 121.417143,178.614857 110.445714,176.566857 C102.107429,174.957714 94.9394286,172.617143 88.9417143,170.276571 C85.5771429,168.96 81.92,167.350857 78.2628571,165.302857 C77.824,165.010286 77.3851429,164.864 76.9462857,164.571429 C76.6537143,164.425143 76.5074286,164.278857 76.3611429,164.132571 C73.728,162.669714 72.2651429,161.645714 72.2651429,161.645714 C72.2651429,161.645714 79.2868571,173.348571 97.8651429,178.907429 C93.4765714,184.466286 88.064,191.049143 88.064,191.049143 C55.7348571,190.025143 43.4468571,168.813714 43.4468571,168.813714 C43.4468571,121.709714 64.512,83.5291429 64.512,83.5291429 C85.5771429,67.7302857 105.618286,68.1691429 105.618286,68.1691429 L107.081143,69.9245714 C80.7497143,77.5314286 68.608,89.088 68.608,89.088 C68.608,89.088 71.8262857,87.3325714 77.2388571,84.8457143 C92.8914286,77.9702857 105.325714,76.0685714 110.445714,75.6297143 C111.323429,75.4834286 112.054857,75.3371429 112.932571,75.3371429 C121.856,74.1668571 131.949714,73.8742857 142.482286,75.0445714 C156.379429,76.6537143 171.300571,80.7497143 186.514286,89.088 C186.514286,89.088 174.957714,78.1165714 150.089143,70.5097143 L152.137143,68.1691429 C152.137143,68.1691429 172.178286,67.7302857 193.243429,83.5291429 C193.243429,83.5291429 214.308571,121.709714 214.308571,168.813714 C214.308571,168.813714 201.874286,190.025143 169.545143,191.049143 Z M101.522286,122.733714 C93.184,122.733714 86.6011429,130.048 86.6011429,138.971429 C86.6011429,147.894857 93.3302857,155.209143 101.522286,155.209143 C109.860571,155.209143 116.443429,147.894857 116.443429,138.971429 C116.589714,130.048 109.860571,122.733714 101.522286,122.733714 M154.916571,122.733714 C146.578286,122.733714 139.995429,130.048 139.995429,138.971429 C139.995429,147.894857 146.724571,155.209143 154.916571,155.209143 C163.254857,155.209143 169.837714,147.894857 169.837714,138.971429 C169.837714,130.048 163.254857,122.733714 154.916571,122.733714\" fill=\"#7289DA\"></path></g></svg>\n                                                                    </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <div class=\"dashboard-actions-entry-content-section dashboard-actions-entry-content-section--header\">\n                                        <h4 class=\"dashboard-actions-entry-title\">Discord</h4>\n                                        <div class=\"dashboard-actions-entry-subtitle\">Your place to talk about TYPO3 and hang out</div>\n                                    </div>\n                                                                            <div class=\"dashboard-actions-entry-content-section dashboard-actions-entry-content-section--body\">\n                                            <div class=\"d-flex align-items-center\">\n                                                <div class=\"pe-1\">\n                                                    <img class=\"avatar\" height=\"32\" width=\"32\" src=\"dist/icons/svgs/avatar/avatar-default.6071f328.svg\" alt=\"Discord avatar\">\n                                                </div>\n                                                <div>\n                                                    <strong>Jane Doe</strong><br><small>(@jane.doe)</small>\n                                                </div>\n                                            </div>\n                                        </div>\n                                                                        <div class=\"dashboard-actions-entry-content-section dashboard-actions-entry-content-section--footer\">\n                                                                                    <a class=\"btn btn-primary btn-sm\" href=\"#\">Open Discord</a>\n                                            <a class=\"btn btn-light btn-sm ms-2\" href=\"#\">Disconnect</a>\n                                                                            </div>\n                                </div>\n                            </div>\n                                            </div>\n                </div>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The dashboard of my.typo3.org for a user, as its widgets render it: the\n # order and the widths follow the priorities and grid spans of the widgets\n # in the application, with the shop of the feature flag \"simpleProducts\".\n # All data comes from the provider\n # \"example/mytypo3-dashboard\". Like the application it has no breadcrumb\n # and no page title.\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Dashboard{% endblock %}\n{# my.typo3.org shows no trail of the menu, the dev app does #}\n{% set template = template|merge({application: template.application|merge({breadcrumb: template.application.breadcrumb|merge({enabled: false})})}) %}\n\n{% block body %}\n    {% frame %}\n        <div class=\"dashboard dashboard-aligned\">\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-user') }} Personal Profile</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"account-summary\">\n                        <div class=\"account-summary-avatar\">\n                            <img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" alt=\"\" width=\"100\" height=\"100\">\n                        </div>\n                        <div class=\"account-summary-body\">\n                            <p class=\"account-summary-name\">{{ account.name }}</p>\n                            <p class=\"account-summary-meta\">{{ account.username }}</p>\n                        </div>\n                    </div>\n                    <p>{{ account.text }}</p>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Manage Profile</a>\n                    <a href=\"#\" class=\"dashboard-item-footer-link float-end\">View Public Profile</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-brand-typo3') }} Association Membership</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"membership-badge{{ membership.unpaid ? ' membership-unpaid' }}\">\n                        <img src=\"{{ asset(membership.badge, 'template') }}\" alt=\"{{ membership.label }}\">\n                    </div>\n                    {% if membership.unpaid %}\n                        <p class=\"mt-3 text-danger\">\n                            Your membership is considered <strong>unpaid</strong> and its <strong>benefits are paused</strong>.<br>\n                            Please manage payment to re-gain your membership benefits.\n                        </p>\n                    {% else %}\n                        <p class=\"mt-3\">Thank you for supporting the TYPO3 Project. Contributions &amp; memberships help to improve the TYPO3 Ecosystem.</p>\n                    {% endif %}\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    {% if membership.unpaid %}\n                        <strong><a class=\"dashboard-item-footer-link me-2\" href=\"#\">Manage Payment</a></strong>\n                    {% endif %}\n                    <a class=\"dashboard-item-footer-link\" href=\"#\">Manage Membership</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-building') }} My Organizations</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                        {% for organization in organizations|slice(0, 3) %}\n                            <a class=\"dashboard-list-entry\" href=\"#\">\n                                <span class=\"dashboard-list-entry-icon\"><img src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" class=\"avatar\" alt=\"\" width=\"32\" height=\"32\"></span>\n                                <span class=\"dashboard-list-entry-title\">{{ organization }}</span>\n                            </a>\n                        {% endfor %}\n                    </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a class=\"dashboard-item-footer-link\" href=\"#\">Manage Organizations</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-12 dashboard-span-xl-12 dashboard-start-lg-1 dashboard-certification-widget\">\n                <div class=\"dashboard-certification\">\n                    <div class=\"dashboard-certification-intro\">\n                        <h3 class=\"dashboard-item-title\">{{ icon('actions-certificate') }} Certifications</h3>\n                        <div class=\"dashboard-item-body\">\n                            <p>\n                                Prove your TYPO3 expertise with official certifications.\n                                Purchase exams directly here and showcase your certification on typo3.org.\n                            </p>\n                        </div>\n                        <div class=\"dashboard-item-footer\">\n                            <a class=\"dashboard-item-footer-link\" href=\"#\">Certification overview</a>\n                        </div>\n                    </div>\n                    <ul class=\"dashboard-certification-grid\">\n                        {# The application lists the certifications by their type #}\n                        {% for certificate in certificates|sort((a, b) => a.badge <=> b.badge) %}\n                            <li>\n                                <div class=\"certification-tile{{ certificate.active ? ' is-active' }}\">\n                                    <img class=\"certification-tile-image\" src=\"{{ asset('bundles/template/images/badges/certifications/' ~ certificate.badge ~ '.svg', 'template') }}\" alt=\"\">\n                                    <span class=\"certification-tile-title\">{{ certificate.title }}</span>\n                                    {% if certificate.meta %}<span class=\"certification-tile-meta\">{{ certificate.meta }}</span>{% endif %}\n                                </div>\n                            </li>\n                        {% endfor %}\n                    </ul>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4 dashboard-start-lg-1 dashboard-promotion-widget\">\n                <article class=\"dashboard-promotion dashboard-promotion-suite\">\n                    <div class=\"dashboard-promotion-content\">\n                        <h3 class=\"dashboard-promotion-title\">\n                            <svg viewBox=\"0 0 168 26\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" class=\"dashboard-promotion-logo\" role=\"img\" aria-label=\"TYPO3 Suite\">\n<path d=\"M18.755 17.3739C18.3803 17.4926 18.0844 17.5322 17.69 17.5322C14.4952 17.5322 9.82121 6.35195 9.82121 2.63181C9.82121 1.26643 10.1368 0.811309 10.6101 0.415548C6.70525 0.850885 2.01157 2.29541 0.512754 4.11591C0.197213 4.57103 0 5.2834 0 6.21344C0 12.0311 6.17277 25.2099 10.5312 25.2099C12.5625 25.2099 15.9545 21.8658 18.755 17.3739ZM16.7237 0C20.7468 0 24.7897 0.653005 24.7897 2.92863C24.7897 7.55902 21.8512 13.1788 20.3721 13.1788C17.7097 13.1788 14.3768 5.73853 14.3768 2.01838C14.3768 0.336396 15.0276 0 16.7237 0Z\" fill=\"#FF8700\"/>\n<path d=\"M38.3182 8.21189V25.2296H35.9516V8.21189H31.751V6.15393H42.4794V8.23168L38.3182 8.21189ZM50.7623 16.3646V25.2296H48.3169V16.3646L43.4457 6.13415H46.0489L49.6382 14.0691L53.2275 6.13415H55.6927L50.7623 16.3646ZM63.2065 18.0267H60.9188V25.2296H58.5522V6.15393C58.5522 6.15393 60.8794 5.95605 63.1473 5.95605C67.2691 5.95605 68.4721 8.5285 68.4721 11.8727C68.4721 16.0084 67.0521 18.0267 63.2065 18.0267ZM63.4826 7.91507C61.9838 7.91507 60.9188 8.07337 60.9188 8.07337V16.0282H63.4826C65.0011 16.0282 66.0661 15.019 66.0661 12.0508C66.0463 9.33981 65.3955 7.91507 63.4826 7.91507ZM77.2875 25.4275C72.8108 25.4275 71.6078 22.1624 71.6078 15.4741C71.6078 9.06277 72.8108 5.95605 77.2875 5.95605C81.7642 5.95605 82.9672 9.06277 82.9672 15.4741C82.9672 22.1427 81.7642 25.4275 77.2875 25.4275ZM77.2875 7.93486C74.8421 7.93486 74.0335 9.59705 74.0335 15.5928C74.0335 21.4501 74.8421 23.4091 77.2875 23.4091C79.7329 23.4091 80.5415 21.4501 80.5415 15.5928C80.5415 9.61684 79.7329 7.93486 77.2875 7.93486ZM90.2641 25.4275C88.9428 25.4275 86.9509 25.0119 86.6946 24.9723V22.9342C87.3454 23.0727 89.0414 23.3695 90.2247 23.3695C91.6052 23.3695 92.5124 22.2218 92.5124 20.1243C92.5124 17.5914 92.0982 16.325 90.1655 16.325H87.9567V14.3264H89.9091C92.1179 14.3264 92.2165 12.0706 92.2165 10.9822C92.2165 8.82532 91.546 7.95464 90.1852 7.95464C88.9822 7.95464 87.6215 8.25147 86.8326 8.40977V6.41118C87.1284 6.35182 88.7259 5.95605 90.1261 5.95605C92.9265 5.95605 94.5239 7.16312 94.5239 11.2197C94.5239 13.0797 93.952 14.7024 92.4532 15.1773C94.2281 15.4147 94.8395 17.1759 94.8395 19.8472C94.8592 23.9038 93.2815 25.4275 90.2641 25.4275Z\" fill=\"currentColor\"/>\n<rect x=\"104.041\" y=\"5.93164\" width=\"1.7514\" height=\"19.2654\" fill=\"currentColor\"/>\n<path d=\"M160.423 19.427C160.476 20.4 160.653 21.0723 160.954 21.4438C161.272 21.7976 161.83 21.9745 162.626 21.9745C163.369 21.9745 164.068 21.9303 164.722 21.8418C165.394 21.7534 165.925 21.6649 166.314 21.5765V24.5485C166.102 24.6016 165.837 24.6635 165.518 24.7343C165.2 24.7873 164.864 24.8316 164.51 24.867C164.156 24.9023 163.811 24.9289 163.475 24.9466C163.156 24.9819 162.873 24.9996 162.626 24.9996C161.67 24.9996 160.83 24.92 160.105 24.7608C159.379 24.6016 158.769 24.2743 158.274 23.779C157.796 23.2836 157.433 22.5937 157.186 21.7092C156.956 20.8069 156.841 19.6128 156.841 18.1268C156.841 16.9061 156.956 15.8624 157.186 14.9955C157.433 14.111 157.787 13.3945 158.247 12.8461C158.725 12.2977 159.3 11.8996 159.972 11.6519C160.644 11.3866 161.414 11.2539 162.281 11.2539C163.289 11.2539 164.112 11.3866 164.749 11.6519C165.403 11.9173 165.916 12.3065 166.288 12.8195C166.659 13.3149 166.916 13.9341 167.057 14.6771C167.216 15.4201 167.296 16.2604 167.296 17.198V19.427H160.423ZM162.228 14.1729C161.679 14.1729 161.264 14.3675 160.98 14.7567C160.715 15.1459 160.538 15.8358 160.45 16.8265H163.899V16.1366C163.899 15.482 163.767 14.9955 163.501 14.6771C163.236 14.3409 162.811 14.1729 162.228 14.1729Z\" fill=\"currentColor\"/>\n<path d=\"M152.074 14.5441V20.7801C152.074 21.2047 152.154 21.5143 152.313 21.7089C152.49 21.8858 152.782 21.9742 153.189 21.9742C153.472 21.9742 153.773 21.9477 154.091 21.8946C154.41 21.8415 154.666 21.7885 154.861 21.7354V24.6809C154.772 24.6986 154.622 24.7251 154.41 24.7605C154.197 24.8136 153.959 24.849 153.693 24.8667C153.428 24.9021 153.154 24.9286 152.871 24.9463C152.588 24.9817 152.322 24.9993 152.074 24.9993C151.331 24.9993 150.73 24.8844 150.27 24.6544C149.81 24.4067 149.447 24.0883 149.182 23.6991C148.934 23.2922 148.766 22.8322 148.678 22.3192C148.589 21.7885 148.545 21.2312 148.545 20.6474V14.5441H146.82V11.4924H148.545V8.30811H152.074V11.4924H154.728V14.5441H152.074Z\" fill=\"currentColor\"/>\n<path d=\"M140.911 9.23721V6.18555H144.706V9.23721H140.911ZM141.044 24.7609V11.4928H144.573V24.7609H141.044Z\" fill=\"currentColor\"/>\n<path d=\"M130.705 11.4932V19.9317C130.705 20.3739 130.74 20.7277 130.811 20.9931C130.882 21.2585 130.979 21.4619 131.103 21.6034C131.227 21.745 131.377 21.8423 131.554 21.8953C131.749 21.9307 131.961 21.9484 132.191 21.9484C132.863 21.9484 133.341 21.7361 133.624 21.3115C133.925 20.887 134.075 20.4358 134.075 19.9582V11.4932H137.604V24.7612H134.739L134.5 23.7263C134.093 24.1155 133.633 24.4251 133.12 24.6551C132.607 24.8851 132.014 25.0001 131.342 25.0001C130.51 25.0001 129.821 24.8939 129.272 24.6816C128.741 24.4693 128.317 24.1509 127.998 23.7263C127.698 23.2841 127.485 22.7445 127.362 22.1076C127.238 21.4531 127.176 20.6924 127.176 19.8255V11.4932H130.705Z\" fill=\"currentColor\"/>\n<path d=\"M125.057 19.2415C125.057 20.4799 124.898 21.4794 124.58 22.2401C124.279 22.9831 123.854 23.5581 123.306 23.965C122.775 24.3719 122.129 24.6372 121.369 24.7611C120.626 24.8849 119.812 24.9468 118.927 24.9468C118.644 24.9468 118.326 24.938 117.972 24.9203C117.636 24.9026 117.291 24.8761 116.937 24.8407C116.601 24.8053 116.274 24.7611 115.955 24.708C115.655 24.6549 115.389 24.6018 115.159 24.5488V21.391C115.372 21.444 115.619 21.4971 115.902 21.5502C116.203 21.6033 116.513 21.6475 116.831 21.6829C117.149 21.7183 117.468 21.7536 117.786 21.789C118.105 21.8067 118.397 21.8156 118.662 21.8156C119.493 21.8156 120.148 21.6475 120.626 21.3114C121.121 20.9575 121.369 20.3561 121.369 19.5069C121.369 19.0293 121.316 18.6224 121.209 18.2862C121.121 17.9501 120.979 17.6759 120.785 17.4636C120.59 17.2513 120.351 17.0833 120.068 16.9594C119.785 16.8356 119.467 16.7383 119.113 16.6675C117.627 16.3668 116.566 15.7918 115.929 14.9427C115.31 14.0935 115 12.8906 115 11.3338C115 10.3431 115.133 9.51162 115.398 8.83937C115.681 8.16712 116.088 7.61871 116.619 7.19413C117.167 6.76955 117.831 6.4688 118.609 6.2919C119.405 6.0973 120.307 6 121.316 6C121.563 6 121.837 6.00885 122.138 6.02654C122.439 6.04423 122.74 6.07961 123.04 6.13268C123.341 6.16806 123.624 6.21229 123.89 6.26536C124.173 6.30074 124.411 6.34497 124.606 6.39804V9.52931C124.376 9.47624 124.102 9.43201 123.783 9.39663C123.483 9.34356 123.164 9.29933 122.828 9.26395C122.51 9.21088 122.191 9.17549 121.873 9.1578C121.554 9.14011 121.28 9.13127 121.05 9.13127C120.29 9.13127 119.706 9.28164 119.299 9.58238C118.892 9.88313 118.689 10.3696 118.689 11.0419C118.689 11.4664 118.715 11.8203 118.768 12.1033C118.839 12.3687 118.954 12.5898 119.113 12.7667C119.272 12.9259 119.485 13.0586 119.75 13.1648C120.015 13.2709 120.36 13.3682 120.785 13.4567C121.422 13.5805 121.997 13.7751 122.51 14.0405C123.04 14.2881 123.492 14.6331 123.863 15.0754C124.252 15.5176 124.544 16.0749 124.739 16.7471C124.951 17.4194 125.057 18.2509 125.057 19.2415Z\" fill=\"currentColor\"/>\n</svg>\n                        </h3>\n                        <p class=\"dashboard-promotion-subline\">{{ suite.subline }}</p>\n                        <p class=\"dashboard-promotion-copy\">{{ suite.text }}</p>\n                        <div class=\"dashboard-promotion-actions\">\n                            <a href=\"#\" class=\"btn btn-primary btn-sm\">{{ suite.link }}</a>\n                        </div>\n                    </div>\n                    <div class=\"dashboard-promotion-image\">\n                        <img src=\"{{ asset('bundles/template/images/placeholder.png', 'template') }}\" alt=\"\" class=\"img-fluid\">\n                    </div>\n                </article>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4 dashboard-promotion-widget\">\n                <article class=\"dashboard-promotion dashboard-promotion-analytics\">\n                    <div class=\"dashboard-promotion-content\">\n                        <h3 class=\"dashboard-promotion-title\">TYPO3 Analytics</h3>\n                        <p class=\"dashboard-promotion-subline\">Cookieless tracking, native in TYPO3.</p>\n                        <p class=\"dashboard-promotion-copy\">\n                            Privacy-first website analytics directly in your TYPO3 backend. See more of your traffic — without cookies, consent banners, or data blind spots. Hosted in Germany, GDPR-compliant.\n                        </p>\n                        <div class=\"dashboard-promotion-actions\">\n                            <a href=\"#\" class=\"btn btn-primary btn-sm\">Discover TYPO3 Analytics</a>\n                        </div>\n                    </div>\n                    <div class=\"dashboard-promotion-image\">\n                        <img src=\"{{ asset('bundles/template/images/placeholder.png', 'template') }}\" alt=\"\" class=\"img-fluid\">\n                    </div>\n                </article>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4 dashboard-promotion-widget\">\n                <article class=\"dashboard-promotion\">\n                    <div class=\"dashboard-promotion-content\">\n                        <h3 class=\"dashboard-promotion-title\">Certification Bundle</h3>\n                        <p class=\"dashboard-promotion-subline\">All certifications. One purchase.</p>\n                        <p class=\"dashboard-promotion-copy\">\n                            {{ certificationBundle.price }} per person* for all TCCx certifications, incl. mock exams and multiple attempts. Valid for two years.\n                            <small><br>* Net price, additional taxes may apply</small>\n                        </p>\n                        <div class=\"dashboard-promotion-actions\">\n                            <a href=\"#\" class=\"btn btn-primary btn-sm\">Get the Bundle</a>\n                        </div>\n                    </div>\n                    <div class=\"dashboard-promotion-image\">\n                        <img src=\"{{ asset('bundles/template/images/placeholder.png', 'template') }}\" alt=\"\" class=\"img-fluid\">\n                    </div>\n                </article>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-cart') }} Orders</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                        {% for order in orders|slice(0, 3) %}\n                            <a class=\"dashboard-list-entry\" href=\"#\" title=\"View {{ order.number }}\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>{{ order.date }}</strong>\n                                    <br><small>{{ order.number }}</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    &euro;{{ (order.cents / 100)|number_format(2) }}\n                                    <br><small>{{ order.items }} Item{{ order.items > 1 ? 's' }}</small>\n                                </div>\n                            </a>\n                        {% endfor %}\n                    </div>\n                    <p><a href=\"#\">{{ moreOrders }} more order{{ moreOrders > 1 ? 's' }}</a></p>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Manage Orders</a>\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Discount Codes</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-file') }} Offers</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                        {% for offer in offers|slice(0, 3) %}\n                            <a href=\"#\" class=\"dashboard-list-entry\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>{{ offer.number }}</strong>\n                                    <br><small>until {{ offer.validUntil }}</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    &euro;{{ (offer.cents / 100)|number_format(2) }}\n                                    <br><small>{{ offer.items }} Item{{ offer.items > 1 ? 's' }}</small>\n                                </div>\n                            </a>\n                        {% endfor %}\n                    </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Manage Offers</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-house') }} Addresses</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                        {% for address in addresses|slice(0, 3) %}\n                            <a class=\"dashboard-list-entry\" href=\"#\">\n                                <span class=\"dashboard-list-entry-title\">{{ address }}</span>\n                                <span class=\"dashboard-list-entry-badge\"></span>\n                            </a>\n                        {% endfor %}\n                    </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">Manage Addresses</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-store') }} Shop</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                        {% for product in products|slice(0, 3) %}\n                            <a href=\"#\" title=\"{{ product.name }}\" class=\"dashboard-list-entry dashboard-list-entry-external simple-product-widget\">\n                                {% if product.image %}\n                                    <div class=\"simple-product-widget-image-wrap\">\n                                        <img class=\"simple-product-widget-image\" src=\"{{ asset('bundles/template/images/placeholder.png', 'template') }}\" alt=\"{{ product.name }}\">\n                                    </div>\n                                {% else %}\n                                    <div class=\"simple-product-widget-image-wrap simple-product-widget-image-placeholder\">\n                                        <span>No image</span>\n                                    </div>\n                                {% endif %}\n                                <div class=\"dashboard-list-entry-content\">\n                                    <div class=\"simple-product-widget-header\">\n                                        <div class=\"simple-product-widget-title\">{{ product.name }}</div>\n                                        <small class=\"text-muted\">{{ product.subtitle }}</small>\n                                    </div>\n                                    <div class=\"simple-product-widget-footer\">\n                                        <div class=\"pricing-item pricing-item-main\">\n                                            <span class=\"pricing-item-price\" data-currency=\"EUR\">&euro;{{ (product.cents / 100)|number_format(2) }}</span>\n                                            <span class=\"pricing-item-addition\">excl. VAT</span>\n                                        </div>\n                                    </div>\n                                </div>\n                            </a>\n                        {% endfor %}\n                    </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a href=\"#\" class=\"dashboard-item-footer-link\">See all products</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-marker') }} Upcoming On-Site Certification Events</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                        {% for event in events|slice(0, 3) %}\n                            <a class=\"dashboard-list-entry\" href=\"#\">\n                                <div class=\"dashboard-list-entry-title\">\n                                    <strong>{{ event.title }}</strong>\n                                    <br><small class=\"text-muted\">{{ event.address|nl2br }}</small>\n                                </div>\n                                <div class=\"dashboard-list-entry-summary text-right\">\n                                    {{ event.date }}\n                                    <br><small>{{ event.booked }}/{{ event.seats }} seats booked</small>\n                                </div>\n                            </a>\n                        {% endfor %}\n                    </div>\n                </div>\n                <div class=\"dashboard-item-footer\">\n                    <a class=\"dashboard-item-footer-link\" href=\"#\">See all events</a>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-rss') }} News</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-list\">\n                        {% for article in articles %}\n                            <a href=\"#\" title=\"{{ article.title }}\" class=\"dashboard-list-entry dashboard-list-entry-external\">\n                                <span class=\"dashboard-list-entry-image\"><img src=\"{{ asset('bundles/template/images/placeholder.png', 'template') }}\" alt=\"\" loading=\"lazy\"></span>\n                                <div class=\"dashboard-list-entry-content\">\n                                    <small class=\"text-muted\">{{ article.date }}</small><br>\n                                    {{ article.title }}\n                                </div>\n                            </a>\n                        {% endfor %}\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4\">\n                <h3 class=\"dashboard-item-title\">{{ icon('actions-link') }} Connected Services</h3>\n                <div class=\"dashboard-item-body\">\n                    <div class=\"dashboard-actions\">\n                        {% for service in [\n                            {key: 'slack', title: 'Slack', subtitle: 'Your collaboration place for all things TYPO3', open: 'Open slack'},\n                            {key: 'discord', title: 'Discord', subtitle: 'Your place to talk about TYPO3 and hang out', open: 'Open Discord'},\n                        ] %}\n                            {% set user = connectedServices[service.key] %}\n                            <div class=\"dashboard-actions-entry\">\n                                <div class=\"dashboard-actions-entry-icon\">\n                                    {% if service.key == 'slack' %}\n                                        <svg height=\"36\" width=\"36\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 2447.6 2452.5\" viewBox=\"0 0 2447.6 2452.5\"><g clip-rule=\"evenodd\" fill-rule=\"evenodd\"><path d=\"m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z\" fill=\"#36c5f0\"/><path d=\"m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z\" fill=\"#2eb67d\"/><path d=\"m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z\" fill=\"#ecb22e\"/><path d=\"m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0\" fill=\"#e01e5a\"/></g></svg>\n                                    {% else %}\n                                        <svg width=\"36\" height=\"36\" class=\"datatable-inline-icon\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"256px\" height=\"293px\" viewBox=\"0 0 256 293\" version=\"1.1\" preserveAspectRatio=\"xMidYMid\"><g><path d=\"M226.011429,0 L29.9885714,0 C13.4582857,0 0,13.4582857 0,30.1348571 L0,227.913143 C0,244.589714 13.4582857,258.048 29.9885714,258.048 L195.876571,258.048 L188.123429,230.985143 L206.848,248.393143 L224.548571,264.777143 L256,292.571429 L256,30.1348571 C256,13.4582857 242.541714,0 226.011429,0 Z M169.545143,191.049143 C169.545143,191.049143 164.278857,184.758857 159.890286,179.2 C179.053714,173.787429 186.368,161.792 186.368,161.792 C180.370286,165.741714 174.665143,168.521143 169.545143,170.422857 C162.230857,173.494857 155.209143,175.542857 148.333714,176.713143 C134.290286,179.346286 121.417143,178.614857 110.445714,176.566857 C102.107429,174.957714 94.9394286,172.617143 88.9417143,170.276571 C85.5771429,168.96 81.92,167.350857 78.2628571,165.302857 C77.824,165.010286 77.3851429,164.864 76.9462857,164.571429 C76.6537143,164.425143 76.5074286,164.278857 76.3611429,164.132571 C73.728,162.669714 72.2651429,161.645714 72.2651429,161.645714 C72.2651429,161.645714 79.2868571,173.348571 97.8651429,178.907429 C93.4765714,184.466286 88.064,191.049143 88.064,191.049143 C55.7348571,190.025143 43.4468571,168.813714 43.4468571,168.813714 C43.4468571,121.709714 64.512,83.5291429 64.512,83.5291429 C85.5771429,67.7302857 105.618286,68.1691429 105.618286,68.1691429 L107.081143,69.9245714 C80.7497143,77.5314286 68.608,89.088 68.608,89.088 C68.608,89.088 71.8262857,87.3325714 77.2388571,84.8457143 C92.8914286,77.9702857 105.325714,76.0685714 110.445714,75.6297143 C111.323429,75.4834286 112.054857,75.3371429 112.932571,75.3371429 C121.856,74.1668571 131.949714,73.8742857 142.482286,75.0445714 C156.379429,76.6537143 171.300571,80.7497143 186.514286,89.088 C186.514286,89.088 174.957714,78.1165714 150.089143,70.5097143 L152.137143,68.1691429 C152.137143,68.1691429 172.178286,67.7302857 193.243429,83.5291429 C193.243429,83.5291429 214.308571,121.709714 214.308571,168.813714 C214.308571,168.813714 201.874286,190.025143 169.545143,191.049143 Z M101.522286,122.733714 C93.184,122.733714 86.6011429,130.048 86.6011429,138.971429 C86.6011429,147.894857 93.3302857,155.209143 101.522286,155.209143 C109.860571,155.209143 116.443429,147.894857 116.443429,138.971429 C116.589714,130.048 109.860571,122.733714 101.522286,122.733714 M154.916571,122.733714 C146.578286,122.733714 139.995429,130.048 139.995429,138.971429 C139.995429,147.894857 146.724571,155.209143 154.916571,155.209143 C163.254857,155.209143 169.837714,147.894857 169.837714,138.971429 C169.837714,130.048 163.254857,122.733714 154.916571,122.733714\" fill=\"#7289DA\"/></g></svg>\n                                    {% endif %}\n                                </div>\n                                <div class=\"dashboard-actions-entry-content\">\n                                    <div class=\"dashboard-actions-entry-content-section dashboard-actions-entry-content-section--header\">\n                                        <h4 class=\"dashboard-actions-entry-title\">{{ service.title }}</h4>\n                                        <div class=\"dashboard-actions-entry-subtitle\">{{ service.subtitle }}</div>\n                                    </div>\n                                    {% if user %}\n                                        <div class=\"dashboard-actions-entry-content-section dashboard-actions-entry-content-section--body\">\n                                            <div class=\"d-flex align-items-center\">\n                                                <div class=\"pe-1\">\n                                                    <img class=\"avatar\" height=\"32\" width=\"32\" src=\"{{ asset('bundles/template/icons/svgs/avatar/avatar-default.svg', 'template') }}\" alt=\"{{ service.title }} avatar\">\n                                                </div>\n                                                <div>\n                                                    <strong>{{ user.name }}</strong><br><small>(@{{ user.username }})</small>\n                                                </div>\n                                            </div>\n                                        </div>\n                                    {% endif %}\n                                    <div class=\"dashboard-actions-entry-content-section dashboard-actions-entry-content-section--footer\">\n                                        {% if user %}\n                                            <a class=\"btn btn-primary btn-sm\" href=\"#\">{{ service.open }}</a>\n                                            <a class=\"btn btn-light btn-sm ms-2\" href=\"#\">Disconnect</a>\n                                        {% else %}\n                                            <a class=\"btn btn-primary btn-sm\" href=\"#\">Connect</a>\n                                            {% if service.key == 'slack' %}\n                                                <a class=\"btn btn-primary btn-sm ms-2\" href=\"#\">Invite me</a>\n                                            {% endif %}\n                                        {% endif %}\n                                    </div>\n                                </div>\n                            </div>\n                        {% endfor %}\n                    </div>\n                </div>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"account\": {\n        \"name\": \"Jane Doe\",\n        \"username\": \"jane.doe\",\n        \"text\": \"Welcome to your profile. Here you can manage your personal data, connect to Slack or Discord and manage your addresses.\"\n    },\n    \"orders\": [\n        {\n            \"date\": \"28 Nov 2026, 14:12\",\n            \"number\": \"STR-2026-10482\",\n            \"cents\": 29900,\n            \"items\": 1\n        },\n        {\n            \"date\": \"03 Nov 2026, 09:40\",\n            \"number\": \"Y-883214\",\n            \"cents\": 14250,\n            \"items\": 3\n        },\n        {\n            \"date\": \"17 Oct 2026, 18:05\",\n            \"number\": \"STR-2026-10077\",\n            \"cents\": 9900,\n            \"items\": 1\n        }\n    ],\n    \"moreOrders\": 4,\n    \"membership\": {\n        \"badge\": \"bundles/template/images/badges/memberships/regular/gold.svg\",\n        \"label\": \"Regular membership, Gold\",\n        \"unpaid\": false\n    },\n    \"certificates\": [\n        {\n            \"title\": \"TYPO3 CMS Certified Integrator\",\n            \"badge\": \"tcci\",\n            \"meta\": \"12 Mar 2026 - 12 Mar 2028\",\n            \"active\": true\n        },\n        {\n            \"title\": \"TYPO3 CMS Certified Editor\",\n            \"badge\": \"tcce\",\n            \"meta\": \"Expired 30 Jun 2025\",\n            \"active\": false\n        },\n        {\n            \"title\": \"TYPO3 CMS Certified Developer\",\n            \"badge\": \"tccd\",\n            \"meta\": null,\n            \"active\": false\n        },\n        {\n            \"title\": \"TYPO3 CMS Certified Consultant\",\n            \"badge\": \"tccc\",\n            \"meta\": null,\n            \"active\": false\n        }\n    ],\n    \"articles\": [\n        {\n            \"date\": \"27 Nov 2026\",\n            \"title\": \"TYPO3 14.0 LTS is released\",\n            \"external\": false\n        },\n        {\n            \"date\": \"19 Nov 2026\",\n            \"title\": \"Security Bulletin: Multiple vulnerabilities in third-party extensions\",\n            \"external\": false\n        },\n        {\n            \"date\": \"11 Nov 2026\",\n            \"title\": \"Community Sprint recap: what we merged in November\",\n            \"external\": true\n        }\n    ],\n    \"organizations\": [\n        \"TYPO3 GmbH\",\n        \"TYPO3 Association\",\n        \"Example Agency GmbH\"\n    ],\n    \"offers\": [\n        {\n            \"number\": \"OF-2026-0142\",\n            \"validUntil\": \"31.12.2026\",\n            \"cents\": 119000,\n            \"items\": 5\n        },\n        {\n            \"number\": \"OF-2026-0139\",\n            \"validUntil\": \"15.12.2026\",\n            \"cents\": 29900,\n            \"items\": 1\n        }\n    ],\n    \"events\": [\n        {\n            \"title\": \"TYPO3 Developer Days 2027\",\n            \"address\": \"Messe Karlsruhe\\nFestplatz 9, 76137 Karlsruhe\",\n            \"date\": \"12 Aug 2027\",\n            \"booked\": 18,\n            \"seats\": 40\n        },\n        {\n            \"title\": \"TYPO3 Camp Munich\",\n            \"address\": \"Werk1\\nAtelierstraße 29, 81671 München\",\n            \"date\": \"24 Apr 2027\",\n            \"booked\": 7,\n            \"seats\": 20\n        }\n    ],\n    \"suite\": {\n        \"subline\": \"Unlock What’s Next in TYPO3\",\n        \"text\": \"Early access to selected TYPO3 features and extensions. Including support and CRA manufacturer responsibility by the TYPO3 Company. Available through official TYPO3 Partners.\",\n        \"link\": \"Discover TYPO3 Suite\"\n    },\n    \"certificationBundle\": {\n        \"price\": \"€840.00\"\n    },\n    \"connectedServices\": {\n        \"slack\": null,\n        \"discord\": {\n            \"name\": \"Jane Doe\",\n            \"username\": \"jane.doe\"\n        }\n    },\n    \"products\": [\n        {\n            \"name\": \"TYPO3 Mock Exam\",\n            \"subtitle\": \"Practice for your certification\",\n            \"cents\": 4900,\n            \"image\": true\n        },\n        {\n            \"name\": \"TYPO3 Developer Days 2027\",\n            \"subtitle\": \"Early bird ticket, three days\",\n            \"cents\": 39900,\n            \"image\": true\n        },\n        {\n            \"name\": \"TYPO3 Project Review\",\n            \"subtitle\": \"One day with a core developer\",\n            \"cents\": 120000,\n            \"image\": false\n        }\n    ],\n    \"addresses\": [\n        \"Office Hamburg\",\n        \"Home office\",\n        \"Invoicing Berlin\"\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">my.typo3.org</span>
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
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Orders</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Subscriptions</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">ELTS plans</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Shop</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Addresses</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Public profile</span></a>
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
                                                                                                                
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="dashboard dashboard-aligned">
            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-user"></use></svg></span></span> Personal Profile</h3>
                <div class="dashboard-item-body">
                    <div class="account-summary">
                        <div class="account-summary-avatar">
                            <img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="100" height="100">
                        </div>
                        <div class="account-summary-body">
                            <p class="account-summary-name">Jane Doe</p>
                            <p class="account-summary-meta">jane.doe</p>
                        </div>
                    </div>
                    <p>Welcome to your profile. Here you can manage your personal data, connect to Slack or Discord and manage your addresses.</p>
                </div>
                <div class="dashboard-item-footer">
                    <a href="#" class="dashboard-item-footer-link">Manage Profile</a>
                    <a href="#" class="dashboard-item-footer-link float-end">View Public Profile</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-typo3"></use></svg></span></span> Association Membership</h3>
                <div class="dashboard-item-body">
                    <div class="membership-badge">
                        <img src="dist/images/badges/memberships/regular/gold.7e7abe97.svg" alt="Regular membership, Gold">
                    </div>
                                            <p class="mt-3">Thank you for supporting the TYPO3 Project. Contributions &amp; memberships help to improve the TYPO3 Ecosystem.</p>
                                    </div>
                <div class="dashboard-item-footer">
                                        <a class="dashboard-item-footer-link" href="#">Manage Membership</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-building"></use></svg></span></span> My Organizations</h3>
                <div class="dashboard-item-body">
                    <div class="dashboard-list">
                                                    <a class="dashboard-list-entry" href="#">
                                <span class="dashboard-list-entry-icon"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="32" height="32"></span>
                                <span class="dashboard-list-entry-title">TYPO3 GmbH</span>
                            </a>
                                                    <a class="dashboard-list-entry" href="#">
                                <span class="dashboard-list-entry-icon"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="32" height="32"></span>
                                <span class="dashboard-list-entry-title">TYPO3 Association</span>
                            </a>
                                                    <a class="dashboard-list-entry" href="#">
                                <span class="dashboard-list-entry-icon"><img src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" class="avatar" alt="" width="32" height="32"></span>
                                <span class="dashboard-list-entry-title">Example Agency GmbH</span>
                            </a>
                                            </div>
                </div>
                <div class="dashboard-item-footer">
                    <a class="dashboard-item-footer-link" href="#">Manage Organizations</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-12 dashboard-span-xl-12 dashboard-start-lg-1 dashboard-certification-widget">
                <div class="dashboard-certification">
                    <div class="dashboard-certification-intro">
                        <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-certificate"></use></svg></span></span> Certifications</h3>
                        <div class="dashboard-item-body">
                            <p>
                                Prove your TYPO3 expertise with official certifications.
                                Purchase exams directly here and showcase your certification on typo3.org.
                            </p>
                        </div>
                        <div class="dashboard-item-footer">
                            <a class="dashboard-item-footer-link" href="#">Certification overview</a>
                        </div>
                    </div>
                    <ul class="dashboard-certification-grid">
                                                                            <li>
                                <div class="certification-tile">
                                    <img class="certification-tile-image" src="dist/images/badges/certifications/tccc.e7238196.svg" alt="">
                                    <span class="certification-tile-title">TYPO3 CMS Certified Consultant</span>
                                                                    </div>
                            </li>
                                                    <li>
                                <div class="certification-tile">
                                    <img class="certification-tile-image" src="dist/images/badges/certifications/tccd.4000f395.svg" alt="">
                                    <span class="certification-tile-title">TYPO3 CMS Certified Developer</span>
                                                                    </div>
                            </li>
                                                    <li>
                                <div class="certification-tile">
                                    <img class="certification-tile-image" src="dist/images/badges/certifications/tcce.6c5eac49.svg" alt="">
                                    <span class="certification-tile-title">TYPO3 CMS Certified Editor</span>
                                    <span class="certification-tile-meta">Expired 30 Jun 2025</span>                                </div>
                            </li>
                                                    <li>
                                <div class="certification-tile is-active">
                                    <img class="certification-tile-image" src="dist/images/badges/certifications/tcci.e34f4715.svg" alt="">
                                    <span class="certification-tile-title">TYPO3 CMS Certified Integrator</span>
                                    <span class="certification-tile-meta">12 Mar 2026 - 12 Mar 2028</span>                                </div>
                            </li>
                                            </ul>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4 dashboard-start-lg-1 dashboard-promotion-widget">
                <article class="dashboard-promotion dashboard-promotion-suite">
                    <div class="dashboard-promotion-content">
                        <h3 class="dashboard-promotion-title">
                            <svg viewBox="0 0 168 26" fill="none" xmlns="http://www.w3.org/2000/svg" class="dashboard-promotion-logo" role="img" aria-label="TYPO3 Suite">
<path d="M18.755 17.3739C18.3803 17.4926 18.0844 17.5322 17.69 17.5322C14.4952 17.5322 9.82121 6.35195 9.82121 2.63181C9.82121 1.26643 10.1368 0.811309 10.6101 0.415548C6.70525 0.850885 2.01157 2.29541 0.512754 4.11591C0.197213 4.57103 0 5.2834 0 6.21344C0 12.0311 6.17277 25.2099 10.5312 25.2099C12.5625 25.2099 15.9545 21.8658 18.755 17.3739ZM16.7237 0C20.7468 0 24.7897 0.653005 24.7897 2.92863C24.7897 7.55902 21.8512 13.1788 20.3721 13.1788C17.7097 13.1788 14.3768 5.73853 14.3768 2.01838C14.3768 0.336396 15.0276 0 16.7237 0Z" fill="#FF8700"></path>
<path d="M38.3182 8.21189V25.2296H35.9516V8.21189H31.751V6.15393H42.4794V8.23168L38.3182 8.21189ZM50.7623 16.3646V25.2296H48.3169V16.3646L43.4457 6.13415H46.0489L49.6382 14.0691L53.2275 6.13415H55.6927L50.7623 16.3646ZM63.2065 18.0267H60.9188V25.2296H58.5522V6.15393C58.5522 6.15393 60.8794 5.95605 63.1473 5.95605C67.2691 5.95605 68.4721 8.5285 68.4721 11.8727C68.4721 16.0084 67.0521 18.0267 63.2065 18.0267ZM63.4826 7.91507C61.9838 7.91507 60.9188 8.07337 60.9188 8.07337V16.0282H63.4826C65.0011 16.0282 66.0661 15.019 66.0661 12.0508C66.0463 9.33981 65.3955 7.91507 63.4826 7.91507ZM77.2875 25.4275C72.8108 25.4275 71.6078 22.1624 71.6078 15.4741C71.6078 9.06277 72.8108 5.95605 77.2875 5.95605C81.7642 5.95605 82.9672 9.06277 82.9672 15.4741C82.9672 22.1427 81.7642 25.4275 77.2875 25.4275ZM77.2875 7.93486C74.8421 7.93486 74.0335 9.59705 74.0335 15.5928C74.0335 21.4501 74.8421 23.4091 77.2875 23.4091C79.7329 23.4091 80.5415 21.4501 80.5415 15.5928C80.5415 9.61684 79.7329 7.93486 77.2875 7.93486ZM90.2641 25.4275C88.9428 25.4275 86.9509 25.0119 86.6946 24.9723V22.9342C87.3454 23.0727 89.0414 23.3695 90.2247 23.3695C91.6052 23.3695 92.5124 22.2218 92.5124 20.1243C92.5124 17.5914 92.0982 16.325 90.1655 16.325H87.9567V14.3264H89.9091C92.1179 14.3264 92.2165 12.0706 92.2165 10.9822C92.2165 8.82532 91.546 7.95464 90.1852 7.95464C88.9822 7.95464 87.6215 8.25147 86.8326 8.40977V6.41118C87.1284 6.35182 88.7259 5.95605 90.1261 5.95605C92.9265 5.95605 94.5239 7.16312 94.5239 11.2197C94.5239 13.0797 93.952 14.7024 92.4532 15.1773C94.2281 15.4147 94.8395 17.1759 94.8395 19.8472C94.8592 23.9038 93.2815 25.4275 90.2641 25.4275Z" fill="currentColor"></path>
<rect x="104.041" y="5.93164" width="1.7514" height="19.2654" fill="currentColor"></rect>
<path d="M160.423 19.427C160.476 20.4 160.653 21.0723 160.954 21.4438C161.272 21.7976 161.83 21.9745 162.626 21.9745C163.369 21.9745 164.068 21.9303 164.722 21.8418C165.394 21.7534 165.925 21.6649 166.314 21.5765V24.5485C166.102 24.6016 165.837 24.6635 165.518 24.7343C165.2 24.7873 164.864 24.8316 164.51 24.867C164.156 24.9023 163.811 24.9289 163.475 24.9466C163.156 24.9819 162.873 24.9996 162.626 24.9996C161.67 24.9996 160.83 24.92 160.105 24.7608C159.379 24.6016 158.769 24.2743 158.274 23.779C157.796 23.2836 157.433 22.5937 157.186 21.7092C156.956 20.8069 156.841 19.6128 156.841 18.1268C156.841 16.9061 156.956 15.8624 157.186 14.9955C157.433 14.111 157.787 13.3945 158.247 12.8461C158.725 12.2977 159.3 11.8996 159.972 11.6519C160.644 11.3866 161.414 11.2539 162.281 11.2539C163.289 11.2539 164.112 11.3866 164.749 11.6519C165.403 11.9173 165.916 12.3065 166.288 12.8195C166.659 13.3149 166.916 13.9341 167.057 14.6771C167.216 15.4201 167.296 16.2604 167.296 17.198V19.427H160.423ZM162.228 14.1729C161.679 14.1729 161.264 14.3675 160.98 14.7567C160.715 15.1459 160.538 15.8358 160.45 16.8265H163.899V16.1366C163.899 15.482 163.767 14.9955 163.501 14.6771C163.236 14.3409 162.811 14.1729 162.228 14.1729Z" fill="currentColor"></path>
<path d="M152.074 14.5441V20.7801C152.074 21.2047 152.154 21.5143 152.313 21.7089C152.49 21.8858 152.782 21.9742 153.189 21.9742C153.472 21.9742 153.773 21.9477 154.091 21.8946C154.41 21.8415 154.666 21.7885 154.861 21.7354V24.6809C154.772 24.6986 154.622 24.7251 154.41 24.7605C154.197 24.8136 153.959 24.849 153.693 24.8667C153.428 24.9021 153.154 24.9286 152.871 24.9463C152.588 24.9817 152.322 24.9993 152.074 24.9993C151.331 24.9993 150.73 24.8844 150.27 24.6544C149.81 24.4067 149.447 24.0883 149.182 23.6991C148.934 23.2922 148.766 22.8322 148.678 22.3192C148.589 21.7885 148.545 21.2312 148.545 20.6474V14.5441H146.82V11.4924H148.545V8.30811H152.074V11.4924H154.728V14.5441H152.074Z" fill="currentColor"></path>
<path d="M140.911 9.23721V6.18555H144.706V9.23721H140.911ZM141.044 24.7609V11.4928H144.573V24.7609H141.044Z" fill="currentColor"></path>
<path d="M130.705 11.4932V19.9317C130.705 20.3739 130.74 20.7277 130.811 20.9931C130.882 21.2585 130.979 21.4619 131.103 21.6034C131.227 21.745 131.377 21.8423 131.554 21.8953C131.749 21.9307 131.961 21.9484 132.191 21.9484C132.863 21.9484 133.341 21.7361 133.624 21.3115C133.925 20.887 134.075 20.4358 134.075 19.9582V11.4932H137.604V24.7612H134.739L134.5 23.7263C134.093 24.1155 133.633 24.4251 133.12 24.6551C132.607 24.8851 132.014 25.0001 131.342 25.0001C130.51 25.0001 129.821 24.8939 129.272 24.6816C128.741 24.4693 128.317 24.1509 127.998 23.7263C127.698 23.2841 127.485 22.7445 127.362 22.1076C127.238 21.4531 127.176 20.6924 127.176 19.8255V11.4932H130.705Z" fill="currentColor"></path>
<path d="M125.057 19.2415C125.057 20.4799 124.898 21.4794 124.58 22.2401C124.279 22.9831 123.854 23.5581 123.306 23.965C122.775 24.3719 122.129 24.6372 121.369 24.7611C120.626 24.8849 119.812 24.9468 118.927 24.9468C118.644 24.9468 118.326 24.938 117.972 24.9203C117.636 24.9026 117.291 24.8761 116.937 24.8407C116.601 24.8053 116.274 24.7611 115.955 24.708C115.655 24.6549 115.389 24.6018 115.159 24.5488V21.391C115.372 21.444 115.619 21.4971 115.902 21.5502C116.203 21.6033 116.513 21.6475 116.831 21.6829C117.149 21.7183 117.468 21.7536 117.786 21.789C118.105 21.8067 118.397 21.8156 118.662 21.8156C119.493 21.8156 120.148 21.6475 120.626 21.3114C121.121 20.9575 121.369 20.3561 121.369 19.5069C121.369 19.0293 121.316 18.6224 121.209 18.2862C121.121 17.9501 120.979 17.6759 120.785 17.4636C120.59 17.2513 120.351 17.0833 120.068 16.9594C119.785 16.8356 119.467 16.7383 119.113 16.6675C117.627 16.3668 116.566 15.7918 115.929 14.9427C115.31 14.0935 115 12.8906 115 11.3338C115 10.3431 115.133 9.51162 115.398 8.83937C115.681 8.16712 116.088 7.61871 116.619 7.19413C117.167 6.76955 117.831 6.4688 118.609 6.2919C119.405 6.0973 120.307 6 121.316 6C121.563 6 121.837 6.00885 122.138 6.02654C122.439 6.04423 122.74 6.07961 123.04 6.13268C123.341 6.16806 123.624 6.21229 123.89 6.26536C124.173 6.30074 124.411 6.34497 124.606 6.39804V9.52931C124.376 9.47624 124.102 9.43201 123.783 9.39663C123.483 9.34356 123.164 9.29933 122.828 9.26395C122.51 9.21088 122.191 9.17549 121.873 9.1578C121.554 9.14011 121.28 9.13127 121.05 9.13127C120.29 9.13127 119.706 9.28164 119.299 9.58238C118.892 9.88313 118.689 10.3696 118.689 11.0419C118.689 11.4664 118.715 11.8203 118.768 12.1033C118.839 12.3687 118.954 12.5898 119.113 12.7667C119.272 12.9259 119.485 13.0586 119.75 13.1648C120.015 13.2709 120.36 13.3682 120.785 13.4567C121.422 13.5805 121.997 13.7751 122.51 14.0405C123.04 14.2881 123.492 14.6331 123.863 15.0754C124.252 15.5176 124.544 16.0749 124.739 16.7471C124.951 17.4194 125.057 18.2509 125.057 19.2415Z" fill="currentColor"></path>
</svg>
                        </h3>
                        <p class="dashboard-promotion-subline">Unlock What’s Next in TYPO3</p>
                        <p class="dashboard-promotion-copy">Early access to selected TYPO3 features and extensions. Including support and CRA manufacturer responsibility by the TYPO3 Company. Available through official TYPO3 Partners.</p>
                        <div class="dashboard-promotion-actions">
                            <a href="#" class="btn btn-primary btn-sm">Discover TYPO3 Suite</a>
                        </div>
                    </div>
                    <div class="dashboard-promotion-image">
                        <img src="dist/images/placeholder.11a52bcc.png" alt="" class="img-fluid">
                    </div>
                </article>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4 dashboard-promotion-widget">
                <article class="dashboard-promotion dashboard-promotion-analytics">
                    <div class="dashboard-promotion-content">
                        <h3 class="dashboard-promotion-title">TYPO3 Analytics</h3>
                        <p class="dashboard-promotion-subline">Cookieless tracking, native in TYPO3.</p>
                        <p class="dashboard-promotion-copy">
                            Privacy-first website analytics directly in your TYPO3 backend. See more of your traffic — without cookies, consent banners, or data blind spots. Hosted in Germany, GDPR-compliant.
                        </p>
                        <div class="dashboard-promotion-actions">
                            <a href="#" class="btn btn-primary btn-sm">Discover TYPO3 Analytics</a>
                        </div>
                    </div>
                    <div class="dashboard-promotion-image">
                        <img src="dist/images/placeholder.11a52bcc.png" alt="" class="img-fluid">
                    </div>
                </article>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-12 dashboard-span-lg-4 dashboard-span-xl-4 dashboard-promotion-widget">
                <article class="dashboard-promotion">
                    <div class="dashboard-promotion-content">
                        <h3 class="dashboard-promotion-title">Certification Bundle</h3>
                        <p class="dashboard-promotion-subline">All certifications. One purchase.</p>
                        <p class="dashboard-promotion-copy">
                            €840.00 per person* for all TCCx certifications, incl. mock exams and multiple attempts. Valid for two years.
                            <small><br>* Net price, additional taxes may apply</small>
                        </p>
                        <div class="dashboard-promotion-actions">
                            <a href="#" class="btn btn-primary btn-sm">Get the Bundle</a>
                        </div>
                    </div>
                    <div class="dashboard-promotion-image">
                        <img src="dist/images/placeholder.11a52bcc.png" alt="" class="img-fluid">
                    </div>
                </article>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-cart"></use></svg></span></span> Orders</h3>
                <div class="dashboard-item-body">
                    <div class="dashboard-list">
                                                    <a class="dashboard-list-entry" href="#" title="View STR-2026-10482">
                                <div class="dashboard-list-entry-title">
                                    <strong>28 Nov 2026, 14:12</strong>
                                    <br><small>STR-2026-10482</small>
                                </div>
                                <div class="dashboard-list-entry-summary text-right">
                                    €299.00
                                    <br><small>1 Item</small>
                                </div>
                            </a>
                                                    <a class="dashboard-list-entry" href="#" title="View Y-883214">
                                <div class="dashboard-list-entry-title">
                                    <strong>03 Nov 2026, 09:40</strong>
                                    <br><small>Y-883214</small>
                                </div>
                                <div class="dashboard-list-entry-summary text-right">
                                    €142.50
                                    <br><small>3 Items</small>
                                </div>
                            </a>
                                                    <a class="dashboard-list-entry" href="#" title="View STR-2026-10077">
                                <div class="dashboard-list-entry-title">
                                    <strong>17 Oct 2026, 18:05</strong>
                                    <br><small>STR-2026-10077</small>
                                </div>
                                <div class="dashboard-list-entry-summary text-right">
                                    €99.00
                                    <br><small>1 Item</small>
                                </div>
                            </a>
                                            </div>
                    <p><a href="#">4 more orders</a></p>
                </div>
                <div class="dashboard-item-footer">
                    <a href="#" class="dashboard-item-footer-link">Manage Orders</a>
                    <a href="#" class="dashboard-item-footer-link">Discount Codes</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-file"></use></svg></span></span> Offers</h3>
                <div class="dashboard-item-body">
                    <div class="dashboard-list">
                                                    <a href="#" class="dashboard-list-entry">
                                <div class="dashboard-list-entry-title">
                                    <strong>OF-2026-0142</strong>
                                    <br><small>until 31.12.2026</small>
                                </div>
                                <div class="dashboard-list-entry-summary text-right">
                                    €1,190.00
                                    <br><small>5 Items</small>
                                </div>
                            </a>
                                                    <a href="#" class="dashboard-list-entry">
                                <div class="dashboard-list-entry-title">
                                    <strong>OF-2026-0139</strong>
                                    <br><small>until 15.12.2026</small>
                                </div>
                                <div class="dashboard-list-entry-summary text-right">
                                    €299.00
                                    <br><small>1 Item</small>
                                </div>
                            </a>
                                            </div>
                </div>
                <div class="dashboard-item-footer">
                    <a href="#" class="dashboard-item-footer-link">Manage Offers</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-house"></use></svg></span></span> Addresses</h3>
                <div class="dashboard-item-body">
                    <div class="dashboard-list">
                                                    <a class="dashboard-list-entry" href="#">
                                <span class="dashboard-list-entry-title">Office Hamburg</span>
                                <span class="dashboard-list-entry-badge"></span>
                            </a>
                                                    <a class="dashboard-list-entry" href="#">
                                <span class="dashboard-list-entry-title">Home office</span>
                                <span class="dashboard-list-entry-badge"></span>
                            </a>
                                                    <a class="dashboard-list-entry" href="#">
                                <span class="dashboard-list-entry-title">Invoicing Berlin</span>
                                <span class="dashboard-list-entry-badge"></span>
                            </a>
                                            </div>
                </div>
                <div class="dashboard-item-footer">
                    <a href="#" class="dashboard-item-footer-link">Manage Addresses</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-store"></use></svg></span></span> Shop</h3>
                <div class="dashboard-item-body">
                    <div class="dashboard-list">
                                                    <a href="#" title="TYPO3 Mock Exam" class="dashboard-list-entry dashboard-list-entry-external simple-product-widget">
                                                                    <div class="simple-product-widget-image-wrap">
                                        <img class="simple-product-widget-image" src="dist/images/placeholder.11a52bcc.png" alt="TYPO3 Mock Exam">
                                    </div>
                                                                <div class="dashboard-list-entry-content">
                                    <div class="simple-product-widget-header">
                                        <div class="simple-product-widget-title">TYPO3 Mock Exam</div>
                                        <small class="text-muted">Practice for your certification</small>
                                    </div>
                                    <div class="simple-product-widget-footer">
                                        <div class="pricing-item pricing-item-main">
                                            <span class="pricing-item-price" data-currency="EUR">€49.00</span>
                                            <span class="pricing-item-addition">excl. VAT</span>
                                        </div>
                                    </div>
                                </div>
                            </a>
                                                    <a href="#" title="TYPO3 Developer Days 2027" class="dashboard-list-entry dashboard-list-entry-external simple-product-widget">
                                                                    <div class="simple-product-widget-image-wrap">
                                        <img class="simple-product-widget-image" src="dist/images/placeholder.11a52bcc.png" alt="TYPO3 Developer Days 2027">
                                    </div>
                                                                <div class="dashboard-list-entry-content">
                                    <div class="simple-product-widget-header">
                                        <div class="simple-product-widget-title">TYPO3 Developer Days 2027</div>
                                        <small class="text-muted">Early bird ticket, three days</small>
                                    </div>
                                    <div class="simple-product-widget-footer">
                                        <div class="pricing-item pricing-item-main">
                                            <span class="pricing-item-price" data-currency="EUR">€399.00</span>
                                            <span class="pricing-item-addition">excl. VAT</span>
                                        </div>
                                    </div>
                                </div>
                            </a>
                                                    <a href="#" title="TYPO3 Project Review" class="dashboard-list-entry dashboard-list-entry-external simple-product-widget">
                                                                    <div class="simple-product-widget-image-wrap simple-product-widget-image-placeholder">
                                        <span>No image</span>
                                    </div>
                                                                <div class="dashboard-list-entry-content">
                                    <div class="simple-product-widget-header">
                                        <div class="simple-product-widget-title">TYPO3 Project Review</div>
                                        <small class="text-muted">One day with a core developer</small>
                                    </div>
                                    <div class="simple-product-widget-footer">
                                        <div class="pricing-item pricing-item-main">
                                            <span class="pricing-item-price" data-currency="EUR">€1,200.00</span>
                                            <span class="pricing-item-addition">excl. VAT</span>
                                        </div>
                                    </div>
                                </div>
                            </a>
                                            </div>
                </div>
                <div class="dashboard-item-footer">
                    <a href="#" class="dashboard-item-footer-link">See all products</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-marker"></use></svg></span></span> Upcoming On-Site Certification Events</h3>
                <div class="dashboard-item-body">
                    <div class="dashboard-list">
                                                    <a class="dashboard-list-entry" href="#">
                                <div class="dashboard-list-entry-title">
                                    <strong>TYPO3 Developer Days 2027</strong>
                                    <br><small class="text-muted">Messe Karlsruhe<br>
Festplatz 9, 76137 Karlsruhe</small>
                                </div>
                                <div class="dashboard-list-entry-summary text-right">
                                    12 Aug 2027
                                    <br><small>18/40 seats booked</small>
                                </div>
                            </a>
                                                    <a class="dashboard-list-entry" href="#">
                                <div class="dashboard-list-entry-title">
                                    <strong>TYPO3 Camp Munich</strong>
                                    <br><small class="text-muted">Werk1<br>
Atelierstraße 29, 81671 München</small>
                                </div>
                                <div class="dashboard-list-entry-summary text-right">
                                    24 Apr 2027
                                    <br><small>7/20 seats booked</small>
                                </div>
                            </a>
                                            </div>
                </div>
                <div class="dashboard-item-footer">
                    <a class="dashboard-item-footer-link" href="#">See all events</a>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-rss"></use></svg></span></span> News</h3>
                <div class="dashboard-item-body">
                    <div class="dashboard-list">
                                                    <a href="#" title="TYPO3 14.0 LTS is released" class="dashboard-list-entry dashboard-list-entry-external">
                                <span class="dashboard-list-entry-image"><img src="dist/images/placeholder.11a52bcc.png" alt="" loading="lazy"></span>
                                <div class="dashboard-list-entry-content">
                                    <small class="text-muted">27 Nov 2026</small><br>
                                    TYPO3 14.0 LTS is released
                                </div>
                            </a>
                                                    <a href="#" title="Security Bulletin: Multiple vulnerabilities in third-party extensions" class="dashboard-list-entry dashboard-list-entry-external">
                                <span class="dashboard-list-entry-image"><img src="dist/images/placeholder.11a52bcc.png" alt="" loading="lazy"></span>
                                <div class="dashboard-list-entry-content">
                                    <small class="text-muted">19 Nov 2026</small><br>
                                    Security Bulletin: Multiple vulnerabilities in third-party extensions
                                </div>
                            </a>
                                                    <a href="#" title="Community Sprint recap: what we merged in November" class="dashboard-list-entry dashboard-list-entry-external">
                                <span class="dashboard-list-entry-image"><img src="dist/images/placeholder.11a52bcc.png" alt="" loading="lazy"></span>
                                <div class="dashboard-list-entry-content">
                                    <small class="text-muted">11 Nov 2026</small><br>
                                    Community Sprint recap: what we merged in November
                                </div>
                            </a>
                                            </div>
                </div>
            </div>

            <div class="dashboard-item dashboard-span-base-12 dashboard-span-md-6 dashboard-span-lg-4 dashboard-span-xl-4">
                <h3 class="dashboard-item-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span> Connected Services</h3>
                <div class="dashboard-item-body">
                    <div class="dashboard-actions">
                                                                                <div class="dashboard-actions-entry">
                                <div class="dashboard-actions-entry-icon">
                                                                            <svg height="36" width="36" xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 2447.6 2452.5" viewBox="0 0 2447.6 2452.5"><g clip-rule="evenodd" fill-rule="evenodd"><path d="m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z" fill="#36c5f0"></path><path d="m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z" fill="#2eb67d"></path><path d="m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z" fill="#ecb22e"></path><path d="m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0" fill="#e01e5a"></path></g></svg>
                                                                    </div>
                                <div class="dashboard-actions-entry-content">
                                    <div class="dashboard-actions-entry-content-section dashboard-actions-entry-content-section--header">
                                        <h4 class="dashboard-actions-entry-title">Slack</h4>
                                        <div class="dashboard-actions-entry-subtitle">Your collaboration place for all things TYPO3</div>
                                    </div>
                                                                        <div class="dashboard-actions-entry-content-section dashboard-actions-entry-content-section--footer">
                                                                                    <a class="btn btn-primary btn-sm" href="#">Connect</a>
                                                                                            <a class="btn btn-primary btn-sm ms-2" href="#">Invite me</a>
                                                                                                                        </div>
                                </div>
                            </div>
                                                                                <div class="dashboard-actions-entry">
                                <div class="dashboard-actions-entry-icon">
                                                                            <svg width="36" height="36" class="datatable-inline-icon" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 256 293" version="1.1" preserveAspectRatio="xMidYMid"><g><path d="M226.011429,0 L29.9885714,0 C13.4582857,0 0,13.4582857 0,30.1348571 L0,227.913143 C0,244.589714 13.4582857,258.048 29.9885714,258.048 L195.876571,258.048 L188.123429,230.985143 L206.848,248.393143 L224.548571,264.777143 L256,292.571429 L256,30.1348571 C256,13.4582857 242.541714,0 226.011429,0 Z M169.545143,191.049143 C169.545143,191.049143 164.278857,184.758857 159.890286,179.2 C179.053714,173.787429 186.368,161.792 186.368,161.792 C180.370286,165.741714 174.665143,168.521143 169.545143,170.422857 C162.230857,173.494857 155.209143,175.542857 148.333714,176.713143 C134.290286,179.346286 121.417143,178.614857 110.445714,176.566857 C102.107429,174.957714 94.9394286,172.617143 88.9417143,170.276571 C85.5771429,168.96 81.92,167.350857 78.2628571,165.302857 C77.824,165.010286 77.3851429,164.864 76.9462857,164.571429 C76.6537143,164.425143 76.5074286,164.278857 76.3611429,164.132571 C73.728,162.669714 72.2651429,161.645714 72.2651429,161.645714 C72.2651429,161.645714 79.2868571,173.348571 97.8651429,178.907429 C93.4765714,184.466286 88.064,191.049143 88.064,191.049143 C55.7348571,190.025143 43.4468571,168.813714 43.4468571,168.813714 C43.4468571,121.709714 64.512,83.5291429 64.512,83.5291429 C85.5771429,67.7302857 105.618286,68.1691429 105.618286,68.1691429 L107.081143,69.9245714 C80.7497143,77.5314286 68.608,89.088 68.608,89.088 C68.608,89.088 71.8262857,87.3325714 77.2388571,84.8457143 C92.8914286,77.9702857 105.325714,76.0685714 110.445714,75.6297143 C111.323429,75.4834286 112.054857,75.3371429 112.932571,75.3371429 C121.856,74.1668571 131.949714,73.8742857 142.482286,75.0445714 C156.379429,76.6537143 171.300571,80.7497143 186.514286,89.088 C186.514286,89.088 174.957714,78.1165714 150.089143,70.5097143 L152.137143,68.1691429 C152.137143,68.1691429 172.178286,67.7302857 193.243429,83.5291429 C193.243429,83.5291429 214.308571,121.709714 214.308571,168.813714 C214.308571,168.813714 201.874286,190.025143 169.545143,191.049143 Z M101.522286,122.733714 C93.184,122.733714 86.6011429,130.048 86.6011429,138.971429 C86.6011429,147.894857 93.3302857,155.209143 101.522286,155.209143 C109.860571,155.209143 116.443429,147.894857 116.443429,138.971429 C116.589714,130.048 109.860571,122.733714 101.522286,122.733714 M154.916571,122.733714 C146.578286,122.733714 139.995429,130.048 139.995429,138.971429 C139.995429,147.894857 146.724571,155.209143 154.916571,155.209143 C163.254857,155.209143 169.837714,147.894857 169.837714,138.971429 C169.837714,130.048 163.254857,122.733714 154.916571,122.733714" fill="#7289DA"></path></g></svg>
                                                                    </div>
                                <div class="dashboard-actions-entry-content">
                                    <div class="dashboard-actions-entry-content-section dashboard-actions-entry-content-section--header">
                                        <h4 class="dashboard-actions-entry-title">Discord</h4>
                                        <div class="dashboard-actions-entry-subtitle">Your place to talk about TYPO3 and hang out</div>
                                    </div>
                                                                            <div class="dashboard-actions-entry-content-section dashboard-actions-entry-content-section--body">
                                            <div class="d-flex align-items-center">
                                                <div class="pe-1">
                                                    <img class="avatar" height="32" width="32" src="dist/icons/svgs/avatar/avatar-default.6071f328.svg" alt="Discord avatar">
                                                </div>
                                                <div>
                                                    <strong>Jane Doe</strong><br><small>(@jane.doe)</small>
                                                </div>
                                            </div>
                                        </div>
                                                                        <div class="dashboard-actions-entry-content-section dashboard-actions-entry-content-section--footer">
                                                                                    <a class="btn btn-primary btn-sm" href="#">Open Discord</a>
                                            <a class="btn btn-light btn-sm ms-2" href="#">Disconnect</a>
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

export const Orders = {
    name: "Orders",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">my.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Orders</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Subscriptions</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">ELTS plans</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Shop</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Addresses</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Public profile</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"My TYPO3\">My TYPO3</a></li>\n                                </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    <div class=\"page-intro-bar\">\n                    <div class=\"frame-container frame-container-default\">\n                        <header class=\"page-intro\">\n                            <h1 class=\"page-intro-title\">Orders</h1>\n                                                                                        <p class=\"page-intro-summary\">Everything you ordered, with its invoices.</p>\n                                                    </header>\n                    </div>\n                </div>\n                                                                \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-form\">\n                        <form name=\"filter\" method=\"get\" novalidate=\"novalidate\">\n                            <div id=\"filter\">\n                                <div class=\"form-group\">\n                                    <input type=\"search\" name=\"filter[search]\" class=\"form-control\" placeholder=\"Order number or product\" aria-label=\"Order number or product\">\n                                </div>\n                                <div class=\"form-group\">\n                                    <select name=\"filter[year]\" class=\"form-select\" aria-label=\"Year\">\n                                        <option selected=\"\">All years</option>\n                                        <option value=\"2026\">2026</option><option value=\"2025\">2025</option><option value=\"2024\">2024</option>                                    </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <button type=\"submit\" class=\"btn btn-primary\">Search</button>\n                                </div>\n                            </div>\n                        </form>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                        <tr>\n                            <th data-type=\"title\">Date</th>\n                            <th>Amount</th>\n                            <th>Items</th>\n                            <th>Invoices</th>\n                            <th data-type=\"actions\"></th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                                                    <tr>\n                                <th data-type=\"title\">\n                                    28 Nov 2026, 14:12<br>\n                                    STR-2026-10482                                </th>\n                                <td data-type=\"number\">€299.00</td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                                    <li><span class=\"badge badge-primary\">1x</span> TYPO3 Certification Exam TCCI</li>\n                                                                            </ul>\n                                </td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                                    <li><a href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-download\"></use></svg></span></span> IN-2026-4411 (28 Nov 2026)</a></li>\n                                                                            </ul>\n                                </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                                                    </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">\n                                    03 Nov 2026, 09:40<br>\n                                    <a class=\"datatable-link-highlight\" href=\"#\">Y-883214</a>                                </th>\n                                <td data-type=\"number\">€142.50</td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                                    <li><span class=\"badge badge-primary\">3x</span> TYPO3 Conference Ticket</li>\n                                                                            </ul>\n                                </td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                                    <li><a href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-download\"></use></svg></span></span> 883214 (03 Nov 2026)</a></li>\n                                                                            </ul>\n                                </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                                                            <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                        </a>\n                                                                    </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">\n                                    17 Oct 2026, 18:05<br>\n                                    STR-2026-10077                                </th>\n                                <td data-type=\"number\">€99.00</td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                                    <li><span class=\"badge badge-primary\">1x</span> ELTS 11.5 - Instance</li>\n                                                                            </ul>\n                                </td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                                    <li><a href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-download\"></use></svg></span></span> IN-2026-3902 (17 Oct 2026)</a></li>\n                                                                                    <li><a href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-download\"></use></svg></span></span> IN-2026-3902-C (20 Oct 2026)</a></li>\n                                                                            </ul>\n                                </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                                                    </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">\n                                    02 Sep 2026, 11:21<br>\n                                    2026-0915                                </th>\n                                <td data-type=\"number\">€45.00</td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                                    <li><span class=\"badge badge-primary\">1x</span> TYPO3 Mug</li>\n                                                                                    <li><span class=\"badge badge-primary\">2x</span> TYPO3 Sticker Pack</li>\n                                                                            </ul>\n                                </td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                            </ul>\n                                </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                                                    </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">\n                                    14 Jul 2026, 16:48<br>\n                                    STR-2026-8120                                </th>\n                                <td data-type=\"number\">€990.00</td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                                    <li><span class=\"badge badge-primary\">1x</span> Association Membership, Regular</li>\n                                                                            </ul>\n                                </td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                                                                    <li><a href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-download\"></use></svg></span></span> IN-2026-2760 (14 Jul 2026)</a></li>\n                                                                            </ul>\n                                </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                                                    </td>\n                            </tr>\n                                            </tbody>\n                </table>\n            </div>\n            <div class=\"card-footer\">\n                <nav class=\"pagination-section\" aria-label=\"Pages\">\n                    <p class=\"pagination-count\"><strong>23</strong> orders</p>\n                    <ul class=\"pagination\">\n                        <li class=\"page-item disabled\"><a class=\"page-link\" href=\"#\" aria-label=\"Previous\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-left\"></use></svg></span></span></a></li>\n                                                    <li class=\"page-item active\">\n                                <span class=\"page-link\">1</span>                            </li>\n                                                    <li class=\"page-item\">\n                                <a class=\"page-link\" href=\"#\">2</a>                            </li>\n                                                    <li class=\"page-item\">\n                                <a class=\"page-link\" href=\"#\">3</a>                            </li>\n                                                <li class=\"page-item disabled page-gap\"><span class=\"page-link\">…</span></li>\n                        <li class=\"page-item page-edge\"><a class=\"page-link\" href=\"#\">5</a></li>\n                        <li class=\"page-item\"><a class=\"page-link\" href=\"#\" aria-label=\"Next\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right\"></use></svg></span></span></a></li>\n                    </ul>\n                </nav>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The order list of my.typo3.org: a card with a filter in its header, a\n # datatable of orders with items and invoice downloads, and the pagination\n # in the footer. All data comes from the provider \"example/mytypo3-orders\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Orders{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([], {label: 'My TYPO3', url: '#'}) }}\n{% endblock %}\n{% block page_title %}Orders{% endblock %}\n{% block page_summary %}Everything you ordered, with its invoices.{% endblock %}\n\n{% block body %}\n    {% frame %}\n        <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-form\">\n                        <form name=\"filter\" method=\"get\" novalidate=\"novalidate\">\n                            <div id=\"filter\">\n                                <div class=\"form-group\">\n                                    <input type=\"search\" name=\"filter[search]\" class=\"form-control\" placeholder=\"{{ filter.placeholder }}\" aria-label=\"{{ filter.placeholder }}\">\n                                </div>\n                                <div class=\"form-group\">\n                                    <select name=\"filter[year]\" class=\"form-select\" aria-label=\"Year\">\n                                        <option selected>All years</option>\n                                        {% for year in filter.years %}<option value=\"{{ year }}\">{{ year }}</option>{% endfor %}\n                                    </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <button type=\"submit\" class=\"btn btn-primary\">Search</button>\n                                </div>\n                            </div>\n                        </form>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                        <tr>\n                            <th data-type=\"title\">Date</th>\n                            <th>Amount</th>\n                            <th>Items</th>\n                            <th>Invoices</th>\n                            <th data-type=\"actions\"></th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                        {% for order in orders %}\n                            <tr>\n                                <th data-type=\"title\">\n                                    {{ order.date }}<br>\n                                    {% if order.link %}<a class=\"datatable-link-highlight\" href=\"{{ order.link }}\">{{ order.number }}</a>{% else %}{{ order.number }}{% endif %}\n                                </th>\n                                <td data-type=\"number\">&euro;{{ (order.cents / 100)|number_format(2) }}</td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                        {% for item in order.items %}\n                                            <li><span class=\"badge badge-primary\">{{ item[0] }}x</span> {{ item[1] }}</li>\n                                        {% endfor %}\n                                    </ul>\n                                </td>\n                                <td>\n                                    <ul class=\"list-unstyled mb-0\">\n                                        {% for invoice in order.invoices %}\n                                            <li><a href=\"#\">{{ icon('actions-download') }} {{ invoice[0] }} ({{ invoice[1] }})</a></li>\n                                        {% endfor %}\n                                    </ul>\n                                </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    {% if order.link %}\n                                        <a class=\"datatable-action\" title=\"View\" href=\"{{ order.link }}\">\n                                            <span class=\"datatable-action-icon\">{{ icon('actions-eye') }}</span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                        </a>\n                                    {% endif %}\n                                </td>\n                            </tr>\n                        {% endfor %}\n                    </tbody>\n                </table>\n            </div>\n            <div class=\"card-footer\">\n                <nav class=\"pagination-section\" aria-label=\"Pages\">\n                    <p class=\"pagination-count\"><strong>{{ total }}</strong> orders</p>\n                    <ul class=\"pagination\">\n                        <li class=\"page-item disabled\"><a class=\"page-link\" href=\"#\" aria-label=\"Previous\">{{ icon('actions-arrow-left') }}</a></li>\n                        {% for page in 1..3 %}\n                            <li class=\"page-item{{ page == pages.current ? ' active' }}\">\n                                {% if page == pages.current %}<span class=\"page-link\">{{ page }}</span>{% else %}<a class=\"page-link\" href=\"#\">{{ page }}</a>{% endif %}\n                            </li>\n                        {% endfor %}\n                        <li class=\"page-item disabled page-gap\"><span class=\"page-link\">&hellip;</span></li>\n                        <li class=\"page-item page-edge\"><a class=\"page-link\" href=\"#\">{{ pages.last }}</a></li>\n                        <li class=\"page-item\"><a class=\"page-link\" href=\"#\" aria-label=\"Next\">{{ icon('actions-arrow-right') }}</a></li>\n                    </ul>\n                </nav>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"filter\": {\n        \"placeholder\": \"Order number or product\",\n        \"years\": [\n            \"2026\",\n            \"2025\",\n            \"2024\"\n        ]\n    },\n    \"orders\": [\n        {\n            \"date\": \"28 Nov 2026, 14:12\",\n            \"number\": \"STR-2026-10482\",\n            \"link\": null,\n            \"cents\": 29900,\n            \"items\": [\n                [\n                    1,\n                    \"TYPO3 Certification Exam TCCI\"\n                ]\n            ],\n            \"invoices\": [\n                [\n                    \"IN-2026-4411\",\n                    \"28 Nov 2026\"\n                ]\n            ]\n        },\n        {\n            \"date\": \"03 Nov 2026, 09:40\",\n            \"number\": \"Y-883214\",\n            \"link\": \"#\",\n            \"cents\": 14250,\n            \"items\": [\n                [\n                    3,\n                    \"TYPO3 Conference Ticket\"\n                ]\n            ],\n            \"invoices\": [\n                [\n                    \"883214\",\n                    \"03 Nov 2026\"\n                ]\n            ]\n        },\n        {\n            \"date\": \"17 Oct 2026, 18:05\",\n            \"number\": \"STR-2026-10077\",\n            \"link\": null,\n            \"cents\": 9900,\n            \"items\": [\n                [\n                    1,\n                    \"ELTS 11.5 - Instance\"\n                ]\n            ],\n            \"invoices\": [\n                [\n                    \"IN-2026-3902\",\n                    \"17 Oct 2026\"\n                ],\n                [\n                    \"IN-2026-3902-C\",\n                    \"20 Oct 2026\"\n                ]\n            ]\n        },\n        {\n            \"date\": \"02 Sep 2026, 11:21\",\n            \"number\": \"2026-0915\",\n            \"link\": null,\n            \"cents\": 4500,\n            \"items\": [\n                [\n                    1,\n                    \"TYPO3 Mug\"\n                ],\n                [\n                    2,\n                    \"TYPO3 Sticker Pack\"\n                ]\n            ],\n            \"invoices\": []\n        },\n        {\n            \"date\": \"14 Jul 2026, 16:48\",\n            \"number\": \"STR-2026-8120\",\n            \"link\": null,\n            \"cents\": 99000,\n            \"items\": [\n                [\n                    1,\n                    \"Association Membership, Regular\"\n                ]\n            ],\n            \"invoices\": [\n                [\n                    \"IN-2026-2760\",\n                    \"14 Jul 2026\"\n                ]\n            ]\n        }\n    ],\n    \"total\": 23,\n    \"pages\": {\n        \"current\": 1,\n        \"last\": 5\n    }\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">my.typo3.org</span>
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
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Orders</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Subscriptions</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">ELTS plans</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Shop</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Addresses</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Public profile</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="My TYPO3">My TYPO3</a></li>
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
                            <h1 class="page-intro-title">Orders</h1>
                                                                                        <p class="page-intro-summary">Everything you ordered, with its invoices.</p>
                                                    </header>
                    </div>
                </div>
                                                                
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-form">
                        <form name="filter" method="get" novalidate="novalidate">
                            <div id="filter">
                                <div class="form-group">
                                    <input type="search" name="filter[search]" class="form-control" placeholder="Order number or product" aria-label="Order number or product">
                                </div>
                                <div class="form-group">
                                    <select name="filter[year]" class="form-select" aria-label="Year">
                                        <option selected="">All years</option>
                                        <option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option>                                    </select>
                                </div>
                                <div class="form-group">
                                    <button type="submit" class="btn btn-primary">Search</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div class="datatable">
                <table class="datatable-table">
                    <thead>
                        <tr>
                            <th data-type="title">Date</th>
                            <th>Amount</th>
                            <th>Items</th>
                            <th>Invoices</th>
                            <th data-type="actions"></th>
                        </tr>
                    </thead>
                    <tbody>
                                                    <tr>
                                <th data-type="title">
                                    28 Nov 2026, 14:12<br>
                                    STR-2026-10482                                </th>
                                <td data-type="number">€299.00</td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                                    <li><span class="badge badge-primary">1x</span> TYPO3 Certification Exam TCCI</li>
                                                                            </ul>
                                </td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                                    <li><a href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-download"></use></svg></span></span> IN-2026-4411 (28 Nov 2026)</a></li>
                                                                            </ul>
                                </td>
                                <td data-type="actions" data-label="Actions">
                                                                    </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">
                                    03 Nov 2026, 09:40<br>
                                    <a class="datatable-link-highlight" href="#">Y-883214</a>                                </th>
                                <td data-type="number">€142.50</td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                                    <li><span class="badge badge-primary">3x</span> TYPO3 Conference Ticket</li>
                                                                            </ul>
                                </td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                                    <li><a href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-download"></use></svg></span></span> 883214 (03 Nov 2026)</a></li>
                                                                            </ul>
                                </td>
                                <td data-type="actions" data-label="Actions">
                                                                            <a class="datatable-action" title="View" href="#">
                                            <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                            <span class="datatable-action-label datatable-visually-hidden">View</span>
                                        </a>
                                                                    </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">
                                    17 Oct 2026, 18:05<br>
                                    STR-2026-10077                                </th>
                                <td data-type="number">€99.00</td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                                    <li><span class="badge badge-primary">1x</span> ELTS 11.5 - Instance</li>
                                                                            </ul>
                                </td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                                    <li><a href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-download"></use></svg></span></span> IN-2026-3902 (17 Oct 2026)</a></li>
                                                                                    <li><a href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-download"></use></svg></span></span> IN-2026-3902-C (20 Oct 2026)</a></li>
                                                                            </ul>
                                </td>
                                <td data-type="actions" data-label="Actions">
                                                                    </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">
                                    02 Sep 2026, 11:21<br>
                                    2026-0915                                </th>
                                <td data-type="number">€45.00</td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                                    <li><span class="badge badge-primary">1x</span> TYPO3 Mug</li>
                                                                                    <li><span class="badge badge-primary">2x</span> TYPO3 Sticker Pack</li>
                                                                            </ul>
                                </td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                            </ul>
                                </td>
                                <td data-type="actions" data-label="Actions">
                                                                    </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">
                                    14 Jul 2026, 16:48<br>
                                    STR-2026-8120                                </th>
                                <td data-type="number">€990.00</td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                                    <li><span class="badge badge-primary">1x</span> Association Membership, Regular</li>
                                                                            </ul>
                                </td>
                                <td>
                                    <ul class="list-unstyled mb-0">
                                                                                    <li><a href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-download"></use></svg></span></span> IN-2026-2760 (14 Jul 2026)</a></li>
                                                                            </ul>
                                </td>
                                <td data-type="actions" data-label="Actions">
                                                                    </td>
                            </tr>
                                            </tbody>
                </table>
            </div>
            <div class="card-footer">
                <nav class="pagination-section" aria-label="Pages">
                    <p class="pagination-count"><strong>23</strong> orders</p>
                    <ul class="pagination">
                        <li class="page-item disabled"><a class="page-link" href="#" aria-label="Previous"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-left"></use></svg></span></span></a></li>
                                                    <li class="page-item active">
                                <span class="page-link">1</span>                            </li>
                                                    <li class="page-item">
                                <a class="page-link" href="#">2</a>                            </li>
                                                    <li class="page-item">
                                <a class="page-link" href="#">3</a>                            </li>
                                                <li class="page-item disabled page-gap"><span class="page-link">…</span></li>
                        <li class="page-item page-edge"><a class="page-link" href="#">5</a></li>
                        <li class="page-item"><a class="page-link" href="#" aria-label="Next"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-arrow-right"></use></svg></span></span></a></li>
                    </ul>
                </nav>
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

export const Subscriptions = {
    name: "Subscriptions",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">my.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Orders</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Subscriptions</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">ELTS plans</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Shop</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Addresses</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Public profile</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"My TYPO3\">My TYPO3</a></li>\n                                </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    <div class=\"page-intro-bar\">\n                    <div class=\"frame-container frame-container-default\">\n                        <header class=\"page-intro\">\n                            <h1 class=\"page-intro-title\">Subscriptions</h1>\n                                                                                        <p class=\"page-intro-summary\">What renews automatically, what runs out and what needs your attention.</p>\n                                                    </header>\n                    </div>\n                </div>\n                                                                \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"d-flex flex-column gap-4\">\n                            <div class=\"card\" id=\"membership\">\n                    <div class=\"card-header card-header-blend\">\n                        <div class=\"card-header-bar\">\n                            <div class=\"card-header-title\">\n                                <h3>Membership</h3>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <tbody>\n                                                                    <tr>\n                                        <th data-type=\"title\">\n                                            <strong>Association Membership, Regular</strong><br>\n                                            <small>Will automatically renew on: 14 Jul 2027</small>\n                                                                                    </th>\n                                        <td><span class=\"status status-success\">Active</span></td>\n                                        <td data-type=\"fill\"></td>\n                                        <td data-type=\"number\">\n                                                                                            <strong>€990.00</strong><br>\n                                                <small>per year</small>\n                                                                                    </td>\n                                        <td data-type=\"actions\">\n                                                                                            <a class=\"datatable-action datatable-action-danger\" href=\"#\">\n                                                    <span class=\"datatable-action-label\">Cancel Subscription</span>\n                                                </a>\n                                                                                    </td>\n                                    </tr>\n                                                            </tbody>\n                        </table>\n                    </div>\n                                            <div class=\"card-footer\">\n                            <a class=\"card-footer-link\" href=\"#\">Manage membership payment information</a>\n                        </div>\n                                    </div>\n                            <div class=\"card\" id=\"certification\">\n                    <div class=\"card-header card-header-blend\">\n                        <div class=\"card-header-bar\">\n                            <div class=\"card-header-title\">\n                                <h3>Certification</h3>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <tbody>\n                                                                    <tr>\n                                        <th data-type=\"title\">\n                                            <strong>Certification Bundle</strong><br>\n                                            <small>Will expire on: 31 Dec 2026</small>\n                                                                                    </th>\n                                        <td><span class=\"status status-warning\">Cancellation in progress</span></td>\n                                        <td data-type=\"fill\"></td>\n                                        <td data-type=\"number\">\n                                                                                            <strong>€49.00</strong><br>\n                                                <small>per month</small>\n                                                                                    </td>\n                                        <td data-type=\"actions\">\n                                                                                    </td>\n                                    </tr>\n                                                            </tbody>\n                        </table>\n                    </div>\n                                    </div>\n                            <div class=\"card\" id=\"typo3-suite\">\n                    <div class=\"card-header card-header-blend\">\n                        <div class=\"card-header-bar\">\n                            <div class=\"card-header-title\">\n                                <h3>TYPO3 Suite</h3>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <tbody>\n                                                                    <tr>\n                                        <th data-type=\"title\">\n                                            <strong>Suite Pro</strong><br>\n                                            <small>Will automatically renew on: 02 Jan 2027</small>\n                                            <br><small>Used for: example-shop.test</small>                                        </th>\n                                        <td><span class=\"status status-success\">Active</span></td>\n                                        <td data-type=\"fill\"></td>\n                                        <td data-type=\"number\">\n                                                                                            <strong>€29.00</strong><br>\n                                                <small>per month</small>\n                                                                                    </td>\n                                        <td data-type=\"actions\">\n                                                                                            <a class=\"datatable-action datatable-action-danger\" href=\"#\">\n                                                    <span class=\"datatable-action-label\">Cancel Subscription</span>\n                                                </a>\n                                                                                    </td>\n                                    </tr>\n                                                                    <tr>\n                                        <th data-type=\"title\">\n                                            <strong>Suite Basic</strong><br>\n                                            <small>Will automatically renew on: 15 Dec 2026</small>\n                                            <br><small>Used for: blog.example.test</small>                                        </th>\n                                        <td><span class=\"status status-danger\">Past due</span></td>\n                                        <td data-type=\"fill\"></td>\n                                        <td data-type=\"number\">\n                                                                                            <strong>€9.00</strong><br>\n                                                <small>per month</small>\n                                                                                    </td>\n                                        <td data-type=\"actions\">\n                                                                                    </td>\n                                    </tr>\n                                                            </tbody>\n                        </table>\n                    </div>\n                                    </div>\n                            <div class=\"card\" id=\"elts\">\n                    <div class=\"card-header card-header-blend\">\n                        <div class=\"card-header-bar\">\n                            <div class=\"card-header-title\">\n                                <h3>ELTS</h3>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <tbody>\n                                                                    <tr>\n                                        <th data-type=\"title\">\n                                            <strong>ELTS 10.4</strong><br>\n                                            <small>Paid until: 30 Apr 2027</small>\n                                            <br><small>Used for: intranet.example.test</small>                                        </th>\n                                        <td><span class=\"status status-success\">Active</span></td>\n                                        <td data-type=\"fill\"></td>\n                                        <td data-type=\"number\">\n                                                                                    </td>\n                                        <td data-type=\"actions\">\n                                                                                            <a class=\"datatable-action\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-file-certificate\"></use></svg></span></span></span>\n                                                    <span class=\"datatable-action-label\">View ELTS plan</span>\n                                                </a>\n                                                                                    </td>\n                                    </tr>\n                                                            </tbody>\n                        </table>\n                    </div>\n                                    </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The subscriptions of my.typo3.org: one card per group, each with a\n # datatable of its subscriptions, their renewal, status, price and action.\n # All data comes from the provider \"example/mytypo3-subscriptions\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Subscriptions{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([], {label: 'My TYPO3', url: '#'}) }}\n{% endblock %}\n{% block page_title %}Subscriptions{% endblock %}\n{% block page_summary %}What renews automatically, what runs out and what needs your attention.{% endblock %}\n\n{% block body %}\n    {% frame %}\n        <div class=\"d-flex flex-column gap-4\">\n            {% for group in groups %}\n                <div class=\"card\" id=\"{{ group.title|lower|replace({' ': '-'}) }}\">\n                    <div class=\"card-header card-header-blend\">\n                        <div class=\"card-header-bar\">\n                            <div class=\"card-header-title\">\n                                <h3>{{ group.title }}</h3>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <tbody>\n                                {% for entry in group.entries %}\n                                    <tr>\n                                        <th data-type=\"title\">\n                                            <strong>{{ entry.name }}</strong><br>\n                                            <small>{{ entry.note }}</small>\n                                            {% if entry.usedFor %}<br><small>Used for: {{ entry.usedFor }}</small>{% endif %}\n                                        </th>\n                                        <td><span class=\"status status-{{ entry.status[1] }}\">{{ entry.status[2] }}</span></td>\n                                        <td data-type=\"fill\"></td>\n                                        <td data-type=\"number\">\n                                            {% if entry.cents %}\n                                                <strong>&euro;{{ (entry.cents / 100)|number_format(2) }}</strong><br>\n                                                <small>per {{ entry.interval }}</small>\n                                            {% endif %}\n                                        </td>\n                                        <td data-type=\"actions\">\n                                            {% if group.elts|default(false) %}\n                                                <a class=\"datatable-action\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">{{ icon('actions-file-certificate') }}</span>\n                                                    <span class=\"datatable-action-label\">View ELTS plan</span>\n                                                </a>\n                                            {% elseif entry.cancel %}\n                                                <a class=\"datatable-action datatable-action-danger\" href=\"#\">\n                                                    <span class=\"datatable-action-label\">Cancel Subscription</span>\n                                                </a>\n                                            {% endif %}\n                                        </td>\n                                    </tr>\n                                {% endfor %}\n                            </tbody>\n                        </table>\n                    </div>\n                    {% if group.footerLink %}\n                        <div class=\"card-footer\">\n                            <a class=\"card-footer-link\" href=\"#\">{{ group.footerLink }}</a>\n                        </div>\n                    {% endif %}\n                </div>\n            {% endfor %}\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"groups\": [\n        {\n            \"title\": \"Membership\",\n            \"footerLink\": \"Manage membership payment information\",\n            \"entries\": [\n                {\n                    \"name\": \"Association Membership, Regular\",\n                    \"note\": \"Will automatically renew on: 14 Jul 2027\",\n                    \"usedFor\": null,\n                    \"status\": [\n                        \"active\",\n                        \"success\",\n                        \"Active\"\n                    ],\n                    \"cents\": 99000,\n                    \"interval\": \"year\",\n                    \"cancel\": true\n                }\n            ]\n        },\n        {\n            \"title\": \"Certification\",\n            \"footerLink\": null,\n            \"entries\": [\n                {\n                    \"name\": \"Certification Bundle\",\n                    \"note\": \"Will expire on: 31 Dec 2026\",\n                    \"usedFor\": null,\n                    \"status\": [\n                        \"cancel_in_progress\",\n                        \"warning\",\n                        \"Cancellation in progress\"\n                    ],\n                    \"cents\": 4900,\n                    \"interval\": \"month\",\n                    \"cancel\": false\n                }\n            ]\n        },\n        {\n            \"title\": \"TYPO3 Suite\",\n            \"footerLink\": null,\n            \"entries\": [\n                {\n                    \"name\": \"Suite Pro\",\n                    \"note\": \"Will automatically renew on: 02 Jan 2027\",\n                    \"usedFor\": \"example-shop.test\",\n                    \"status\": [\n                        \"active\",\n                        \"success\",\n                        \"Active\"\n                    ],\n                    \"cents\": 2900,\n                    \"interval\": \"month\",\n                    \"cancel\": true\n                },\n                {\n                    \"name\": \"Suite Basic\",\n                    \"note\": \"Will automatically renew on: 15 Dec 2026\",\n                    \"usedFor\": \"blog.example.test\",\n                    \"status\": [\n                        \"past_due\",\n                        \"danger\",\n                        \"Past due\"\n                    ],\n                    \"cents\": 900,\n                    \"interval\": \"month\",\n                    \"cancel\": false\n                }\n            ]\n        },\n        {\n            \"title\": \"ELTS\",\n            \"footerLink\": null,\n            \"elts\": true,\n            \"entries\": [\n                {\n                    \"name\": \"ELTS 10.4\",\n                    \"note\": \"Paid until: 30 Apr 2027\",\n                    \"usedFor\": \"intranet.example.test\",\n                    \"status\": [\n                        \"active\",\n                        \"success\",\n                        \"Active\"\n                    ],\n                    \"cents\": null,\n                    \"interval\": null,\n                    \"cancel\": false\n                }\n            ]\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">my.typo3.org</span>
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
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Orders</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Subscriptions</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">ELTS plans</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Shop</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Addresses</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Public profile</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="My TYPO3">My TYPO3</a></li>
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
                            <h1 class="page-intro-title">Subscriptions</h1>
                                                                                        <p class="page-intro-summary">What renews automatically, what runs out and what needs your attention.</p>
                                                    </header>
                    </div>
                </div>
                                                                
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="d-flex flex-column gap-4">
                            <div class="card" id="membership">
                    <div class="card-header card-header-blend">
                        <div class="card-header-bar">
                            <div class="card-header-title">
                                <h3>Membership</h3>
                            </div>
                        </div>
                    </div>
                    <div class="datatable">
                        <table class="datatable-table">
                            <tbody>
                                                                    <tr>
                                        <th data-type="title">
                                            <strong>Association Membership, Regular</strong><br>
                                            <small>Will automatically renew on: 14 Jul 2027</small>
                                                                                    </th>
                                        <td><span class="status status-success">Active</span></td>
                                        <td data-type="fill"></td>
                                        <td data-type="number">
                                                                                            <strong>€990.00</strong><br>
                                                <small>per year</small>
                                                                                    </td>
                                        <td data-type="actions">
                                                                                            <a class="datatable-action datatable-action-danger" href="#">
                                                    <span class="datatable-action-label">Cancel Subscription</span>
                                                </a>
                                                                                    </td>
                                    </tr>
                                                            </tbody>
                        </table>
                    </div>
                                            <div class="card-footer">
                            <a class="card-footer-link" href="#">Manage membership payment information</a>
                        </div>
                                    </div>
                            <div class="card" id="certification">
                    <div class="card-header card-header-blend">
                        <div class="card-header-bar">
                            <div class="card-header-title">
                                <h3>Certification</h3>
                            </div>
                        </div>
                    </div>
                    <div class="datatable">
                        <table class="datatable-table">
                            <tbody>
                                                                    <tr>
                                        <th data-type="title">
                                            <strong>Certification Bundle</strong><br>
                                            <small>Will expire on: 31 Dec 2026</small>
                                                                                    </th>
                                        <td><span class="status status-warning">Cancellation in progress</span></td>
                                        <td data-type="fill"></td>
                                        <td data-type="number">
                                                                                            <strong>€49.00</strong><br>
                                                <small>per month</small>
                                                                                    </td>
                                        <td data-type="actions">
                                                                                    </td>
                                    </tr>
                                                            </tbody>
                        </table>
                    </div>
                                    </div>
                            <div class="card" id="typo3-suite">
                    <div class="card-header card-header-blend">
                        <div class="card-header-bar">
                            <div class="card-header-title">
                                <h3>TYPO3 Suite</h3>
                            </div>
                        </div>
                    </div>
                    <div class="datatable">
                        <table class="datatable-table">
                            <tbody>
                                                                    <tr>
                                        <th data-type="title">
                                            <strong>Suite Pro</strong><br>
                                            <small>Will automatically renew on: 02 Jan 2027</small>
                                            <br><small>Used for: example-shop.test</small>                                        </th>
                                        <td><span class="status status-success">Active</span></td>
                                        <td data-type="fill"></td>
                                        <td data-type="number">
                                                                                            <strong>€29.00</strong><br>
                                                <small>per month</small>
                                                                                    </td>
                                        <td data-type="actions">
                                                                                            <a class="datatable-action datatable-action-danger" href="#">
                                                    <span class="datatable-action-label">Cancel Subscription</span>
                                                </a>
                                                                                    </td>
                                    </tr>
                                                                    <tr>
                                        <th data-type="title">
                                            <strong>Suite Basic</strong><br>
                                            <small>Will automatically renew on: 15 Dec 2026</small>
                                            <br><small>Used for: blog.example.test</small>                                        </th>
                                        <td><span class="status status-danger">Past due</span></td>
                                        <td data-type="fill"></td>
                                        <td data-type="number">
                                                                                            <strong>€9.00</strong><br>
                                                <small>per month</small>
                                                                                    </td>
                                        <td data-type="actions">
                                                                                    </td>
                                    </tr>
                                                            </tbody>
                        </table>
                    </div>
                                    </div>
                            <div class="card" id="elts">
                    <div class="card-header card-header-blend">
                        <div class="card-header-bar">
                            <div class="card-header-title">
                                <h3>ELTS</h3>
                            </div>
                        </div>
                    </div>
                    <div class="datatable">
                        <table class="datatable-table">
                            <tbody>
                                                                    <tr>
                                        <th data-type="title">
                                            <strong>ELTS 10.4</strong><br>
                                            <small>Paid until: 30 Apr 2027</small>
                                            <br><small>Used for: intranet.example.test</small>                                        </th>
                                        <td><span class="status status-success">Active</span></td>
                                        <td data-type="fill"></td>
                                        <td data-type="number">
                                                                                    </td>
                                        <td data-type="actions">
                                                                                            <a class="datatable-action" href="#">
                                                    <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-file-certificate"></use></svg></span></span></span>
                                                    <span class="datatable-action-label">View ELTS plan</span>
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

export const ELTSPlans = {
    name: "ELTS plans",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">my.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Orders</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Subscriptions</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">ELTS plans</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Shop</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Addresses</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Public profile</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"My TYPO3\">My TYPO3</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">ELTS</li>\n                                    </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    <div class=\"page-intro-bar\">\n                    <div class=\"frame-container frame-container-default\">\n                        <header class=\"page-intro\">\n                            <h1 class=\"page-intro-title\">Plans</h1>\n                                                            <div class=\"page-intro-actions\">    <a class=\"btn btn-default\" href=\"#\"><span class=\"badge bg-warning\">1</span> Extend your Subscriptions</a></div>\n                                                                                        <p class=\"page-intro-summary\">Extended long term support for TYPO3 versions that reached their end of life.</p>\n                                                    </header>\n                    </div>\n                </div>\n                                                                \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"row mb-4\">\n            <div class=\"col-lg-8\">\n                                <form class=\"form-inline\" name=\"filter\" method=\"get\" novalidate=\"novalidate\">\n                    <div id=\"filter\">\n                        <div class=\"form-group\">\n                            <input type=\"text\" name=\"filter[query]\" class=\"form-control\" placeholder=\"Search plans\" aria-label=\"Search plans\">\n                        </div>\n                        <div class=\"form-group\">\n                            <select name=\"filter[version]\" class=\"form-select\" aria-label=\"Version\">\n                                <option>All versions</option><option>10.4</option><option>9.5</option><option>8.7</option>                            </select>\n                        </div>\n                        <div class=\"form-group\">\n                            <div class=\"form-check\">\n                                <input type=\"checkbox\" id=\"filter_inactive\" name=\"filter[inactive]\" class=\"form-check-input\">\n                                <label class=\"form-check-label\" for=\"filter_inactive\">Show inactive plans</label>\n                            </div>\n                        </div>\n                        <div class=\"form-group\">\n                            <button type=\"submit\" class=\"btn btn-default\">Filter</button>\n                        </div>\n                    </div>\n                </form>\n            </div>\n            <div class=\"col-lg-4 mt-4 mt-lg-0\">\n                <a href=\"#\" class=\"btn btn-primary float-start float-lg-end\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-plus\"></use></svg></span></span> Buy new plan</a>\n            </div>\n        </div>\n\n        <div>\n                                            <div class=\"card\">\n                                        <div class=\"card-header\">\n                        <div class=\"card-header-bar\">\n                            <div class=\"card-header-title\">\n                                <h3>ELTS 10.4 - Professional</h3>\n                                <a href=\"#\">Manage Plan</a>                            </div>\n                            <div class=\"card-header-info\">\n                                                                    <div>\n                                                                                <span>01 May 2026 - 30 Apr 2027</span>                                        <small>Order No.: STR-2026-6310 <span class=\"status status-success\">Active</span></small>\n                                    </div>\n                                                                    <div>\n                                                                                <s>01 May 2025 - 30 Apr 2026</s>                                        <small>Order No.: STR-2025-5921 <span class=\"status status-neutral\">Expired</span></small>\n                                    </div>\n                                                            </div>\n                        </div>\n                    </div>\n                                            <div class=\"datatable\">\n                            <table class=\"datatable-table\">\n                                <thead>\n                                    <tr>\n                                        <th data-type=\"title\" colspan=\"2\">Instance (3/5)</th>\n                                        <th data-type=\"text\" class=\"d-none d-sm-table-cell\">Technical Contacts on this instance</th>\n                                        <th data-type=\"actions\"></th>\n                                    </tr>\n                                </thead>\n                                <tbody>\n                                                                            <tr>\n                                            <th data-type=\"icon\">\n                                                <a href=\"#\" title=\"View Instance: intranet.example.test\" class=\"datatable-link-highlight\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span></a>                                            </th>\n                                            <th data-type=\"title\">\n                                                <a href=\"#\" title=\"View Instance: intranet.example.test\">intranet.example.test</a>                                            </th>\n                                            <td data-type=\"text\" class=\"d-none d-sm-table-cell\">Mira Svensson, Aiko Tanaka</td>\n                                            <td data-type=\"actions\">\n                                                                                                    <a class=\"datatable-action\" title=\"View Instance: intranet.example.test\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                    </a>\n                                                                                            </td>\n                                        </tr>\n                                                                            <tr>\n                                            <th data-type=\"icon\">\n                                                <a href=\"#\" title=\"View Instance: shop.example.test\" class=\"datatable-link-highlight\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span></a>                                            </th>\n                                            <th data-type=\"title\">\n                                                <a href=\"#\" title=\"View Instance: shop.example.test\">shop.example.test</a>                                            </th>\n                                            <td data-type=\"text\" class=\"d-none d-sm-table-cell\">Noor Haddad</td>\n                                            <td data-type=\"actions\">\n                                                                                                    <a class=\"datatable-action\" title=\"View Instance: shop.example.test\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                    </a>\n                                                                                            </td>\n                                        </tr>\n                                                                            <tr>\n                                            <th data-type=\"icon\">\n                                                <a href=\"#\" title=\"View Instance: staging.example.test\" class=\"datatable-link-highlight\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span></a>                                            </th>\n                                            <th data-type=\"title\">\n                                                <a href=\"#\" title=\"View Instance: staging.example.test\">staging.example.test</a>                                            </th>\n                                            <td data-type=\"text\" class=\"d-none d-sm-table-cell\">Lukas Berger</td>\n                                            <td data-type=\"actions\">\n                                                                                                    <a class=\"datatable-action\" title=\"View Instance: staging.example.test\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                    </a>\n                                                                                            </td>\n                                        </tr>\n                                                                    </tbody>\n                            </table>\n                        </div>\n                                                            </div>\n                                            <div class=\"card\">\n                                            <div class=\"card-alerts\">\n                            <div class=\"alert alert-warning\">\n                                <strong>Your plan will expire on 12 Dec 2026.</strong> Ensure to resubscribe to avoid losing access.\n                            </div>\n                        </div>\n                                        <div class=\"card-header\">\n                        <div class=\"card-header-bar\">\n                            <div class=\"card-header-title\">\n                                <h3>ELTS 9.5 - Starter</h3>\n                                <a href=\"#\">Manage Plan</a>                            </div>\n                            <div class=\"card-header-info\">\n                                                                    <div>\n                                                                                <span>13 Dec 2025 - 12 Dec 2026</span>                                        <small>Order No.: STR-2025-9040 <span class=\"status status-success\">Active</span></small>\n                                    </div>\n                                                            </div>\n                        </div>\n                    </div>\n                                            <div class=\"datatable\">\n                            <table class=\"datatable-table\">\n                                <thead>\n                                    <tr>\n                                        <th data-type=\"title\" colspan=\"2\">Instance (7/7)</th>\n                                        <th data-type=\"text\" class=\"d-none d-sm-table-cell\">Technical Contacts on this instance</th>\n                                        <th data-type=\"actions\"></th>\n                                    </tr>\n                                </thead>\n                                <tbody>\n                                                                            <tr>\n                                            <th data-type=\"icon\">\n                                                <a href=\"#\" title=\"View Instance: a.example.test\" class=\"datatable-link-highlight\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span></a>                                            </th>\n                                            <th data-type=\"title\">\n                                                <a href=\"#\" title=\"View Instance: a.example.test\">a.example.test</a>                                            </th>\n                                            <td data-type=\"text\" class=\"d-none d-sm-table-cell\">Tomás Rivera</td>\n                                            <td data-type=\"actions\">\n                                                                                                    <a class=\"datatable-action\" title=\"View Instance: a.example.test\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                    </a>\n                                                                                            </td>\n                                        </tr>\n                                                                            <tr>\n                                            <th data-type=\"icon\">\n                                                <a href=\"#\" title=\"View Instance: b.example.test\" class=\"datatable-link-highlight\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span></a>                                            </th>\n                                            <th data-type=\"title\">\n                                                <a href=\"#\" title=\"View Instance: b.example.test\">b.example.test</a>                                            </th>\n                                            <td data-type=\"text\" class=\"d-none d-sm-table-cell\">Tomás Rivera</td>\n                                            <td data-type=\"actions\">\n                                                                                                    <a class=\"datatable-action\" title=\"View Instance: b.example.test\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                    </a>\n                                                                                            </td>\n                                        </tr>\n                                                                            <tr>\n                                            <th data-type=\"icon\">\n                                                <a href=\"#\" title=\"View Instance: c.example.test\" class=\"datatable-link-highlight\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span></a>                                            </th>\n                                            <th data-type=\"title\">\n                                                <a href=\"#\" title=\"View Instance: c.example.test\">c.example.test</a>                                            </th>\n                                            <td data-type=\"text\" class=\"d-none d-sm-table-cell\">Aiko Tanaka</td>\n                                            <td data-type=\"actions\">\n                                                                                                    <a class=\"datatable-action\" title=\"View Instance: c.example.test\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                    </a>\n                                                                                            </td>\n                                        </tr>\n                                                                            <tr>\n                                            <th data-type=\"icon\">\n                                                <a href=\"#\" title=\"View Instance: d.example.test\" class=\"datatable-link-highlight\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span></a>                                            </th>\n                                            <th data-type=\"title\">\n                                                <a href=\"#\" title=\"View Instance: d.example.test\">d.example.test</a>                                            </th>\n                                            <td data-type=\"text\" class=\"d-none d-sm-table-cell\">Aiko Tanaka</td>\n                                            <td data-type=\"actions\">\n                                                                                                    <a class=\"datatable-action\" title=\"View Instance: d.example.test\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                    </a>\n                                                                                            </td>\n                                        </tr>\n                                                                            <tr>\n                                            <th data-type=\"icon\">\n                                                <a href=\"#\" title=\"View Instance: e.example.test\" class=\"datatable-link-highlight\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe\"></use></svg></span></span></a>                                            </th>\n                                            <th data-type=\"title\">\n                                                <a href=\"#\" title=\"View Instance: e.example.test\">e.example.test</a>                                            </th>\n                                            <td data-type=\"text\" class=\"d-none d-sm-table-cell\">Mira Svensson</td>\n                                            <td data-type=\"actions\">\n                                                                                                    <a class=\"datatable-action\" title=\"View Instance: e.example.test\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-eye\"></use></svg></span></span></span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                    </a>\n                                                                                            </td>\n                                        </tr>\n                                                                    </tbody>\n                            </table>\n                        </div>\n                                                    <div class=\"card-footer\">\n                                <nav class=\"d-md-flex justify-content-md-between align-items-md-center\">\n                                    <div class=\"mb-2 mb-md-0\">Showing 1 to 5 of 7 entries</div>\n                                    <div><a href=\"#\">Manage Plan and Instances</a></div>\n                                </nav>\n                            </div>\n                                                            </div>\n                                            <div class=\"card is-inactive\">\n                                            <div class=\"card-alerts\">\n                            <div class=\"alert alert-danger\">\n                                <strong>Your plan has expired on 31 Oct 2026.</strong> This version is no longer supported.\n                            </div>\n                        </div>\n                                        <div class=\"card-header\">\n                        <div class=\"card-header-bar\">\n                            <div class=\"card-header-title\">\n                                <h3>ELTS 8.7 - Starter</h3>\n                                                            </div>\n                            <div class=\"card-header-info\">\n                                                                    <div>\n                                                                                <s>01 Nov 2025 - 31 Oct 2026</s>                                        <small>Order No.: STR-2025-9877 <span class=\"status status-neutral\">Expired</span></small>\n                                    </div>\n                                                            </div>\n                        </div>\n                    </div>\n                                            <div class=\"card-body\">\n                            <p>This plan does not have an instance yet.</p>\n                        </div>\n                                    </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The ELTS plans of my.typo3.org: a toolbar with a filter and \"Buy new\n # plan\", then a card per plan with its runtimes in the header and a\n # datatable of its instances. All data comes from the provider\n # \"example/mytypo3-elts-plans\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}ELTS plans{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([{label: 'ELTS', url: '#'}], {label: 'My TYPO3', url: '#'}) }}\n{% endblock %}\n{% block page_title %}Plans{% endblock %}\n{% block page_actions %}\n    {% if expendables > 0 %}<a class=\"btn btn-default\" href=\"#\"><span class=\"badge bg-warning\">{{ expendables }}</span> Extend your Subscriptions</a>{% endif %}\n{% endblock %}\n{% block page_summary %}Extended long term support for TYPO3 versions that reached their end of life.{% endblock %}\n\n{% block body %}\n    {% frame %}\n        <div class=\"row mb-4\">\n            <div class=\"col-lg-8\">\n                {# As form(filter, {'attr': {'class': 'form-inline'}}) renders it #}\n                <form class=\"form-inline\" name=\"filter\" method=\"get\" novalidate=\"novalidate\">\n                    <div id=\"filter\">\n                        <div class=\"form-group\">\n                            <input type=\"text\" name=\"filter[query]\" class=\"form-control\" placeholder=\"{{ filter.placeholder }}\" aria-label=\"{{ filter.placeholder }}\">\n                        </div>\n                        <div class=\"form-group\">\n                            <select name=\"filter[version]\" class=\"form-select\" aria-label=\"Version\">\n                                {% for version in filter.versions %}<option>{{ version }}</option>{% endfor %}\n                            </select>\n                        </div>\n                        <div class=\"form-group\">\n                            <div class=\"form-check\">\n                                <input type=\"checkbox\" id=\"filter_inactive\" name=\"filter[inactive]\" class=\"form-check-input\">\n                                <label class=\"form-check-label\" for=\"filter_inactive\">Show inactive plans</label>\n                            </div>\n                        </div>\n                        <div class=\"form-group\">\n                            <button type=\"submit\" class=\"btn btn-default\">Filter</button>\n                        </div>\n                    </div>\n                </form>\n            </div>\n            <div class=\"col-lg-4 mt-4 mt-lg-0\">\n                <a href=\"#\" class=\"btn btn-primary float-start float-lg-end\">{{ icon('actions-plus') }} Buy new plan</a>\n            </div>\n        </div>\n\n        <div>\n            {% for plan in plans %}\n                {# An expired plan, the one with the red alert, steps back #}\n                <div class=\"card{% if plan.alert and plan.alert[0] == 'danger' %} is-inactive{% endif %}\">\n                    {% if plan.alert %}\n                        <div class=\"card-alerts\">\n                            <div class=\"alert alert-{{ plan.alert[0] }}\">\n                                <strong>{{ plan.alert[1] }}</strong> {{ plan.alert[2] }}\n                            </div>\n                        </div>\n                    {% endif %}\n                    <div class=\"card-header\">\n                        <div class=\"card-header-bar\">\n                            <div class=\"card-header-title\">\n                                <h3>{{ plan.title }}</h3>\n                                {% if plan.manage %}<a href=\"#\">Manage Plan</a>{% endif %}\n                            </div>\n                            <div class=\"card-header-info\">\n                                {% for runtime in plan.runtimes %}\n                                    <div>\n                                        {# A past runtime is struck through, as on my.typo3.org #}\n                                        {% if runtime.past %}<s>{{ runtime.from }} - {{ runtime.to }}</s>{% else %}<span>{{ runtime.from }} - {{ runtime.to }}</span>{% endif %}\n                                        <small>Order No.: {{ runtime.order }} <span class=\"status status-{{ runtime.status[1] }}\">{{ runtime.status[0] }}</span></small>\n                                    </div>\n                                {% endfor %}\n                            </div>\n                        </div>\n                    </div>\n                    {% if plan.instances is not empty %}\n                        <div class=\"datatable\">\n                            <table class=\"datatable-table\">\n                                <thead>\n                                    <tr>\n                                        <th data-type=\"title\" colspan=\"2\">Instance ({{ plan.totalInstances }}/{{ plan.licenses }})</th>\n                                        <th data-type=\"text\" class=\"d-none d-sm-table-cell\">Technical Contacts on this instance</th>\n                                        <th data-type=\"actions\"></th>\n                                    </tr>\n                                </thead>\n                                <tbody>\n                                    {% for instance in plan.instances %}\n                                        <tr>\n                                            <th data-type=\"icon\">\n                                                {% if plan.manage %}<a href=\"#\" title=\"View Instance: {{ instance.name }}\" class=\"datatable-link-highlight\">{{ icon('actions-globe') }}</a>{% else %}{{ icon('actions-globe') }}{% endif %}\n                                            </th>\n                                            <th data-type=\"title\">\n                                                {% if plan.manage %}<a href=\"#\" title=\"View Instance: {{ instance.name }}\">{{ instance.name }}</a>{% else %}{{ instance.name }}{% endif %}\n                                            </th>\n                                            <td data-type=\"text\" class=\"d-none d-sm-table-cell\">{{ instance.contacts }}</td>\n                                            <td data-type=\"actions\">\n                                                {% if plan.manage %}\n                                                    <a class=\"datatable-action\" title=\"View Instance: {{ instance.name }}\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\">{{ icon('actions-eye') }}</span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                    </a>\n                                                {% endif %}\n                                            </td>\n                                        </tr>\n                                    {% endfor %}\n                                </tbody>\n                            </table>\n                        </div>\n                        {% if plan.totalInstances > plan.instances|length %}\n                            <div class=\"card-footer\">\n                                <nav class=\"d-md-flex justify-content-md-between align-items-md-center\">\n                                    <div class=\"mb-2 mb-md-0\">Showing 1 to {{ plan.instances|length }} of {{ plan.totalInstances }} entries</div>\n                                    <div><a href=\"#\">Manage Plan and Instances</a></div>\n                                </nav>\n                            </div>\n                        {% endif %}\n                    {% else %}\n                        <div class=\"card-body\">\n                            <p>This plan does not have an instance yet.</p>\n                        </div>\n                    {% endif %}\n                </div>\n            {% endfor %}\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"expendables\": 1,\n    \"filter\": {\n        \"placeholder\": \"Search plans\",\n        \"versions\": [\n            \"All versions\",\n            \"10.4\",\n            \"9.5\",\n            \"8.7\"\n        ]\n    },\n    \"plans\": [\n        {\n            \"title\": \"ELTS 10.4 - Professional\",\n            \"manage\": true,\n            \"alert\": null,\n            \"runtimes\": [\n                {\n                    \"from\": \"01 May 2026\",\n                    \"to\": \"30 Apr 2027\",\n                    \"order\": \"STR-2026-6310\",\n                    \"status\": [\n                        \"Active\",\n                        \"success\"\n                    ],\n                    \"past\": false\n                },\n                {\n                    \"from\": \"01 May 2025\",\n                    \"to\": \"30 Apr 2026\",\n                    \"order\": \"STR-2025-5921\",\n                    \"status\": [\n                        \"Expired\",\n                        \"neutral\"\n                    ],\n                    \"past\": true\n                }\n            ],\n            \"licenses\": 5,\n            \"instances\": [\n                {\n                    \"name\": \"intranet.example.test\",\n                    \"contacts\": \"Mira Svensson, Aiko Tanaka\"\n                },\n                {\n                    \"name\": \"shop.example.test\",\n                    \"contacts\": \"Noor Haddad\"\n                },\n                {\n                    \"name\": \"staging.example.test\",\n                    \"contacts\": \"Lukas Berger\"\n                }\n            ],\n            \"totalInstances\": 3\n        },\n        {\n            \"title\": \"ELTS 9.5 - Starter\",\n            \"manage\": true,\n            \"alert\": [\n                \"warning\",\n                \"Your plan will expire on 12 Dec 2026.\",\n                \"Ensure to resubscribe to avoid losing access.\"\n            ],\n            \"runtimes\": [\n                {\n                    \"from\": \"13 Dec 2025\",\n                    \"to\": \"12 Dec 2026\",\n                    \"order\": \"STR-2025-9040\",\n                    \"status\": [\n                        \"Active\",\n                        \"success\"\n                    ],\n                    \"past\": false\n                }\n            ],\n            \"licenses\": 7,\n            \"instances\": [\n                {\n                    \"name\": \"a.example.test\",\n                    \"contacts\": \"Tomás Rivera\"\n                },\n                {\n                    \"name\": \"b.example.test\",\n                    \"contacts\": \"Tomás Rivera\"\n                },\n                {\n                    \"name\": \"c.example.test\",\n                    \"contacts\": \"Aiko Tanaka\"\n                },\n                {\n                    \"name\": \"d.example.test\",\n                    \"contacts\": \"Aiko Tanaka\"\n                },\n                {\n                    \"name\": \"e.example.test\",\n                    \"contacts\": \"Mira Svensson\"\n                }\n            ],\n            \"totalInstances\": 7\n        },\n        {\n            \"title\": \"ELTS 8.7 - Starter\",\n            \"manage\": false,\n            \"alert\": [\n                \"danger\",\n                \"Your plan has expired on 31 Oct 2026.\",\n                \"This version is no longer supported.\"\n            ],\n            \"runtimes\": [\n                {\n                    \"from\": \"01 Nov 2025\",\n                    \"to\": \"31 Oct 2026\",\n                    \"order\": \"STR-2025-9877\",\n                    \"status\": [\n                        \"Expired\",\n                        \"neutral\"\n                    ],\n                    \"past\": true\n                }\n            ],\n            \"licenses\": 1,\n            \"instances\": [],\n            \"totalInstances\": 0\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">my.typo3.org</span>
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
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Orders</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Subscriptions</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">ELTS plans</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Shop</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Addresses</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Public profile</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="My TYPO3">My TYPO3</a></li>
                                                            <li class="breadcrumb-item active" aria-current="page">ELTS</li>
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
                            <h1 class="page-intro-title">Plans</h1>
                                                            <div class="page-intro-actions">    <a class="btn btn-default" href="#"><span class="badge bg-warning">1</span> Extend your Subscriptions</a></div>
                                                                                        <p class="page-intro-summary">Extended long term support for TYPO3 versions that reached their end of life.</p>
                                                    </header>
                    </div>
                </div>
                                                                
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="row mb-4">
            <div class="col-lg-8">
                                <form class="form-inline" name="filter" method="get" novalidate="novalidate">
                    <div id="filter">
                        <div class="form-group">
                            <input type="text" name="filter[query]" class="form-control" placeholder="Search plans" aria-label="Search plans">
                        </div>
                        <div class="form-group">
                            <select name="filter[version]" class="form-select" aria-label="Version">
                                <option>All versions</option><option>10.4</option><option>9.5</option><option>8.7</option>                            </select>
                        </div>
                        <div class="form-group">
                            <div class="form-check">
                                <input type="checkbox" id="filter_inactive" name="filter[inactive]" class="form-check-input">
                                <label class="form-check-label" for="filter_inactive">Show inactive plans</label>
                            </div>
                        </div>
                        <div class="form-group">
                            <button type="submit" class="btn btn-default">Filter</button>
                        </div>
                    </div>
                </form>
            </div>
            <div class="col-lg-4 mt-4 mt-lg-0">
                <a href="#" class="btn btn-primary float-start float-lg-end"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-plus"></use></svg></span></span> Buy new plan</a>
            </div>
        </div>

        <div>
                                            <div class="card">
                                        <div class="card-header">
                        <div class="card-header-bar">
                            <div class="card-header-title">
                                <h3>ELTS 10.4 - Professional</h3>
                                <a href="#">Manage Plan</a>                            </div>
                            <div class="card-header-info">
                                                                    <div>
                                                                                <span>01 May 2026 - 30 Apr 2027</span>                                        <small>Order No.: STR-2026-6310 <span class="status status-success">Active</span></small>
                                    </div>
                                                                    <div>
                                                                                <s>01 May 2025 - 30 Apr 2026</s>                                        <small>Order No.: STR-2025-5921 <span class="status status-neutral">Expired</span></small>
                                    </div>
                                                            </div>
                        </div>
                    </div>
                                            <div class="datatable">
                            <table class="datatable-table">
                                <thead>
                                    <tr>
                                        <th data-type="title" colspan="2">Instance (3/5)</th>
                                        <th data-type="text" class="d-none d-sm-table-cell">Technical Contacts on this instance</th>
                                        <th data-type="actions"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                                                            <tr>
                                            <th data-type="icon">
                                                <a href="#" title="View Instance: intranet.example.test" class="datatable-link-highlight"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span></a>                                            </th>
                                            <th data-type="title">
                                                <a href="#" title="View Instance: intranet.example.test">intranet.example.test</a>                                            </th>
                                            <td data-type="text" class="d-none d-sm-table-cell">Mira Svensson, Aiko Tanaka</td>
                                            <td data-type="actions">
                                                                                                    <a class="datatable-action" title="View Instance: intranet.example.test" href="#">
                                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                    </a>
                                                                                            </td>
                                        </tr>
                                                                            <tr>
                                            <th data-type="icon">
                                                <a href="#" title="View Instance: shop.example.test" class="datatable-link-highlight"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span></a>                                            </th>
                                            <th data-type="title">
                                                <a href="#" title="View Instance: shop.example.test">shop.example.test</a>                                            </th>
                                            <td data-type="text" class="d-none d-sm-table-cell">Noor Haddad</td>
                                            <td data-type="actions">
                                                                                                    <a class="datatable-action" title="View Instance: shop.example.test" href="#">
                                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                    </a>
                                                                                            </td>
                                        </tr>
                                                                            <tr>
                                            <th data-type="icon">
                                                <a href="#" title="View Instance: staging.example.test" class="datatable-link-highlight"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span></a>                                            </th>
                                            <th data-type="title">
                                                <a href="#" title="View Instance: staging.example.test">staging.example.test</a>                                            </th>
                                            <td data-type="text" class="d-none d-sm-table-cell">Lukas Berger</td>
                                            <td data-type="actions">
                                                                                                    <a class="datatable-action" title="View Instance: staging.example.test" href="#">
                                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                    </a>
                                                                                            </td>
                                        </tr>
                                                                    </tbody>
                            </table>
                        </div>
                                                            </div>
                                            <div class="card">
                                            <div class="card-alerts">
                            <div class="alert alert-warning">
                                <strong>Your plan will expire on 12 Dec 2026.</strong> Ensure to resubscribe to avoid losing access.
                            </div>
                        </div>
                                        <div class="card-header">
                        <div class="card-header-bar">
                            <div class="card-header-title">
                                <h3>ELTS 9.5 - Starter</h3>
                                <a href="#">Manage Plan</a>                            </div>
                            <div class="card-header-info">
                                                                    <div>
                                                                                <span>13 Dec 2025 - 12 Dec 2026</span>                                        <small>Order No.: STR-2025-9040 <span class="status status-success">Active</span></small>
                                    </div>
                                                            </div>
                        </div>
                    </div>
                                            <div class="datatable">
                            <table class="datatable-table">
                                <thead>
                                    <tr>
                                        <th data-type="title" colspan="2">Instance (7/7)</th>
                                        <th data-type="text" class="d-none d-sm-table-cell">Technical Contacts on this instance</th>
                                        <th data-type="actions"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                                                            <tr>
                                            <th data-type="icon">
                                                <a href="#" title="View Instance: a.example.test" class="datatable-link-highlight"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span></a>                                            </th>
                                            <th data-type="title">
                                                <a href="#" title="View Instance: a.example.test">a.example.test</a>                                            </th>
                                            <td data-type="text" class="d-none d-sm-table-cell">Tomás Rivera</td>
                                            <td data-type="actions">
                                                                                                    <a class="datatable-action" title="View Instance: a.example.test" href="#">
                                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                    </a>
                                                                                            </td>
                                        </tr>
                                                                            <tr>
                                            <th data-type="icon">
                                                <a href="#" title="View Instance: b.example.test" class="datatable-link-highlight"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span></a>                                            </th>
                                            <th data-type="title">
                                                <a href="#" title="View Instance: b.example.test">b.example.test</a>                                            </th>
                                            <td data-type="text" class="d-none d-sm-table-cell">Tomás Rivera</td>
                                            <td data-type="actions">
                                                                                                    <a class="datatable-action" title="View Instance: b.example.test" href="#">
                                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                    </a>
                                                                                            </td>
                                        </tr>
                                                                            <tr>
                                            <th data-type="icon">
                                                <a href="#" title="View Instance: c.example.test" class="datatable-link-highlight"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span></a>                                            </th>
                                            <th data-type="title">
                                                <a href="#" title="View Instance: c.example.test">c.example.test</a>                                            </th>
                                            <td data-type="text" class="d-none d-sm-table-cell">Aiko Tanaka</td>
                                            <td data-type="actions">
                                                                                                    <a class="datatable-action" title="View Instance: c.example.test" href="#">
                                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                    </a>
                                                                                            </td>
                                        </tr>
                                                                            <tr>
                                            <th data-type="icon">
                                                <a href="#" title="View Instance: d.example.test" class="datatable-link-highlight"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span></a>                                            </th>
                                            <th data-type="title">
                                                <a href="#" title="View Instance: d.example.test">d.example.test</a>                                            </th>
                                            <td data-type="text" class="d-none d-sm-table-cell">Aiko Tanaka</td>
                                            <td data-type="actions">
                                                                                                    <a class="datatable-action" title="View Instance: d.example.test" href="#">
                                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                    </a>
                                                                                            </td>
                                        </tr>
                                                                            <tr>
                                            <th data-type="icon">
                                                <a href="#" title="View Instance: e.example.test" class="datatable-link-highlight"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe"></use></svg></span></span></a>                                            </th>
                                            <th data-type="title">
                                                <a href="#" title="View Instance: e.example.test">e.example.test</a>                                            </th>
                                            <td data-type="text" class="d-none d-sm-table-cell">Mira Svensson</td>
                                            <td data-type="actions">
                                                                                                    <a class="datatable-action" title="View Instance: e.example.test" href="#">
                                                        <span class="datatable-action-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-eye"></use></svg></span></span></span>
                                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                    </a>
                                                                                            </td>
                                        </tr>
                                                                    </tbody>
                            </table>
                        </div>
                                                    <div class="card-footer">
                                <nav class="d-md-flex justify-content-md-between align-items-md-center">
                                    <div class="mb-2 mb-md-0">Showing 1 to 5 of 7 entries</div>
                                    <div><a href="#">Manage Plan and Instances</a></div>
                                </nav>
                            </div>
                                                            </div>
                                            <div class="card is-inactive">
                                            <div class="card-alerts">
                            <div class="alert alert-danger">
                                <strong>Your plan has expired on 31 Oct 2026.</strong> This version is no longer supported.
                            </div>
                        </div>
                                        <div class="card-header">
                        <div class="card-header-bar">
                            <div class="card-header-title">
                                <h3>ELTS 8.7 - Starter</h3>
                                                            </div>
                            <div class="card-header-info">
                                                                    <div>
                                                                                <s>01 Nov 2025 - 31 Oct 2026</s>                                        <small>Order No.: STR-2025-9877 <span class="status status-neutral">Expired</span></small>
                                    </div>
                                                            </div>
                        </div>
                    </div>
                                            <div class="card-body">
                            <p>This plan does not have an instance yet.</p>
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

export const Shop = {
    name: "Shop",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">my.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Orders</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Subscriptions</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">ELTS plans</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Shop</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Addresses</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Public profile</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"My TYPO3\">My TYPO3</a></li>\n                                </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-small\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-small\">\n                <div class=\"frame-inner text-center\">\n                                                <h1>Shop</h1>\n        <p class=\"lead\">Overview of products in My TYPO3.</p>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-large\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-large\">\n                <div class=\"frame-inner\">\n                                                <div class=\"pricing-grid\">\n                            <div class=\"pricing-grid-item\">\n                    <article class=\"pricing\" data-active=\"true\">\n                        <img class=\"pricing-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"TYPO3 Certification Exam\">\n                        <div class=\"pricing-header\">\n                            <h2 class=\"pricing-header-title\">TYPO3 Certification Exam</h2>\n                            <p class=\"pricing-header-subtitle\">TCCI, TCCE, TCCD, TCCC</p>\n                        </div>\n                        <div class=\"pricing-content\">\n                            <p>Prove your TYPO3 expertise with an official online exam, valid for two years.</p>\n                        </div>\n                        <div class=\"pricing-items\">\n                            <div class=\"pricing-item pricing-item-main\">\n                                <span class=\"pricing-item-price\" data-currency=\"EUR\">€299.00</span>\n                                <span class=\"pricing-item-addition\">excl. VAT</span>\n                            </div>\n                        </div>\n                        <div class=\"pricing-select\">\n                            <a class=\"btn btn-primary\" href=\"#\">Open product</a>\n                        </div>\n                    </article>\n                </div>\n                            <div class=\"pricing-grid-item\">\n                    <article class=\"pricing\" data-active=\"true\">\n                        <img class=\"pricing-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"Certification Bundle\">\n                        <div class=\"pricing-header\">\n                            <h2 class=\"pricing-header-title\">Certification Bundle</h2>\n                            <p class=\"pricing-header-subtitle\">All certifications. One purchase.</p>\n                        </div>\n                        <div class=\"pricing-content\">\n                            <p>All TCCx certifications per person, including mock exams and multiple attempts.</p>\n                        </div>\n                        <div class=\"pricing-items\">\n                            <div class=\"pricing-item pricing-item-main\">\n                                <span class=\"pricing-item-price\" data-currency=\"EUR\">€799.00</span>\n                                <span class=\"pricing-item-addition\">excl. VAT</span>\n                            </div>\n                        </div>\n                        <div class=\"pricing-select\">\n                            <a class=\"btn btn-primary\" href=\"#\">Open product</a>\n                        </div>\n                    </article>\n                </div>\n                            <div class=\"pricing-grid-item\">\n                    <article class=\"pricing\" data-active=\"true\">\n                        <img class=\"pricing-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"TYPO3 Conference Ticket\">\n                        <div class=\"pricing-header\">\n                            <h2 class=\"pricing-header-title\">TYPO3 Conference Ticket</h2>\n                            <p class=\"pricing-header-subtitle\">Two days in Dortmund</p>\n                        </div>\n                        <div class=\"pricing-content\">\n                            <p>Talks, workshops and the community evening for one attendee.</p>\n                        </div>\n                        <div class=\"pricing-items\">\n                            <div class=\"pricing-item pricing-item-main\">\n                                <span class=\"pricing-item-price\" data-currency=\"EUR\">€249.00</span>\n                                <span class=\"pricing-item-addition\">excl. VAT</span>\n                            </div>\n                        </div>\n                        <div class=\"pricing-select\">\n                            <a class=\"btn btn-primary\" href=\"#\">Open product</a>\n                        </div>\n                    </article>\n                </div>\n                            <div class=\"pricing-grid-item\">\n                    <article class=\"pricing\" data-active=\"true\">\n                        <img class=\"pricing-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"ELTS Instance\">\n                        <div class=\"pricing-header\">\n                            <h2 class=\"pricing-header-title\">ELTS Instance</h2>\n                            <p class=\"pricing-header-subtitle\">Extended long term support</p>\n                        </div>\n                        <div class=\"pricing-content\">\n                            <p>Security updates for one TYPO3 instance after the end of its regular support.</p>\n                        </div>\n                        <div class=\"pricing-items\">\n                            <div class=\"pricing-item pricing-item-main\">\n                                <span class=\"pricing-item-price\" data-currency=\"EUR\">€99.00</span>\n                                <span class=\"pricing-item-addition\">excl. VAT</span>\n                            </div>\n                        </div>\n                        <div class=\"pricing-select\">\n                            <a class=\"btn btn-primary\" href=\"#\">Open product</a>\n                        </div>\n                    </article>\n                </div>\n                            <div class=\"pricing-grid-item\">\n                    <article class=\"pricing\" data-active=\"true\">\n                        <img class=\"pricing-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"TYPO3 Mug\">\n                        <div class=\"pricing-header\">\n                            <h2 class=\"pricing-header-title\">TYPO3 Mug</h2>\n                            <p class=\"pricing-header-subtitle\">Merchandise</p>\n                        </div>\n                        <div class=\"pricing-content\">\n                            <p>A ceramic mug in TYPO3 orange. Dishwasher safe.</p>\n                        </div>\n                        <div class=\"pricing-items\">\n                            <div class=\"pricing-item pricing-item-main\">\n                                <span class=\"pricing-item-price\" data-currency=\"EUR\">€15.00</span>\n                                <span class=\"pricing-item-addition\">excl. VAT</span>\n                            </div>\n                        </div>\n                        <div class=\"pricing-select\">\n                            <a class=\"btn btn-primary\" href=\"#\">Open product</a>\n                        </div>\n                    </article>\n                </div>\n                            <div class=\"pricing-grid-item\">\n                    <article class=\"pricing\" data-active=\"true\">\n                        <img class=\"pricing-image\" src=\"dist/images/placeholder.11a52bcc.png\" alt=\"Sticker Pack\">\n                        <div class=\"pricing-header\">\n                            <h2 class=\"pricing-header-title\">Sticker Pack</h2>\n                            <p class=\"pricing-header-subtitle\">Merchandise</p>\n                        </div>\n                        <div class=\"pricing-content\">\n                            <p>Ten vinyl stickers for your laptop and your water bottle.</p>\n                        </div>\n                        <div class=\"pricing-items\">\n                            <div class=\"pricing-item pricing-item-main\">\n                                <span class=\"pricing-item-price\" data-currency=\"EUR\">€8.00</span>\n                                <span class=\"pricing-item-addition\">excl. VAT</span>\n                            </div>\n                        </div>\n                        <div class=\"pricing-select\">\n                            <a class=\"btn btn-primary\" href=\"#\">Open product</a>\n                        </div>\n                    </article>\n                </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The shop of my.typo3.org: a dark centered hero and a pricing grid of the\n # products. All data comes from the provider \"example/mytypo3-shop\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Shop{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([], {label: 'My TYPO3', url: '#'}) }}\n{% endblock %}\n\n{% block body %}\n    {% frame with { color: 'dark', innerWidth: 'small', center: true } %}\n        <h1>Shop</h1>\n        <p class=\"lead\">Overview of products in My TYPO3.</p>\n    {% endframe %}\n\n    {% frame with { innerWidth: 'large' } %}\n        <div class=\"pricing-grid\">\n            {% for product in products %}\n                <div class=\"pricing-grid-item\">\n                    <article class=\"pricing\" data-active=\"true\">\n                        <img class=\"pricing-image\" src=\"{{ asset('bundles/template/images/placeholder.png', 'template') }}\" alt=\"{{ product.name }}\">\n                        <div class=\"pricing-header\">\n                            <h2 class=\"pricing-header-title\">{{ product.name }}</h2>\n                            <p class=\"pricing-header-subtitle\">{{ product.subtitle }}</p>\n                        </div>\n                        <div class=\"pricing-content\">\n                            <p>{{ product.text }}</p>\n                        </div>\n                        <div class=\"pricing-items\">\n                            <div class=\"pricing-item pricing-item-main\">\n                                <span class=\"pricing-item-price\" data-currency=\"EUR\">&euro;{{ (product.cents / 100)|number_format(2) }}</span>\n                                <span class=\"pricing-item-addition\">excl. VAT</span>\n                            </div>\n                        </div>\n                        <div class=\"pricing-select\">\n                            <a class=\"btn btn-primary\" href=\"#\">Open product</a>\n                        </div>\n                    </article>\n                </div>\n            {% endfor %}\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"products\": [\n        {\n            \"name\": \"TYPO3 Certification Exam\",\n            \"subtitle\": \"TCCI, TCCE, TCCD, TCCC\",\n            \"text\": \"Prove your TYPO3 expertise with an official online exam, valid for two years.\",\n            \"cents\": 29900\n        },\n        {\n            \"name\": \"Certification Bundle\",\n            \"subtitle\": \"All certifications. One purchase.\",\n            \"text\": \"All TCCx certifications per person, including mock exams and multiple attempts.\",\n            \"cents\": 79900\n        },\n        {\n            \"name\": \"TYPO3 Conference Ticket\",\n            \"subtitle\": \"Two days in Dortmund\",\n            \"text\": \"Talks, workshops and the community evening for one attendee.\",\n            \"cents\": 24900\n        },\n        {\n            \"name\": \"ELTS Instance\",\n            \"subtitle\": \"Extended long term support\",\n            \"text\": \"Security updates for one TYPO3 instance after the end of its regular support.\",\n            \"cents\": 9900\n        },\n        {\n            \"name\": \"TYPO3 Mug\",\n            \"subtitle\": \"Merchandise\",\n            \"text\": \"A ceramic mug in TYPO3 orange. Dishwasher safe.\",\n            \"cents\": 1500\n        },\n        {\n            \"name\": \"Sticker Pack\",\n            \"subtitle\": \"Merchandise\",\n            \"text\": \"Ten vinyl stickers for your laptop and your water bottle.\",\n            \"cents\": 800\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">my.typo3.org</span>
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
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Orders</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Subscriptions</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">ELTS plans</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Shop</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Addresses</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Public profile</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="My TYPO3">My TYPO3</a></li>
                                </ol>
    </nav>


                                    
                </div>
            </div>
        </div>
    </div>
</div>
                                                                                        
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-dark frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-small">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-small">
                <div class="frame-inner text-center">
                                                <h1>Shop</h1>
        <p class="lead">Overview of products in My TYPO3.</p>
    
                </div>
            </div>
        </div>
    </div>
</div>

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-large">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-large">
                <div class="frame-inner">
                                                <div class="pricing-grid">
                            <div class="pricing-grid-item">
                    <article class="pricing" data-active="true">
                        <img class="pricing-image" src="dist/images/placeholder.11a52bcc.png" alt="TYPO3 Certification Exam">
                        <div class="pricing-header">
                            <h2 class="pricing-header-title">TYPO3 Certification Exam</h2>
                            <p class="pricing-header-subtitle">TCCI, TCCE, TCCD, TCCC</p>
                        </div>
                        <div class="pricing-content">
                            <p>Prove your TYPO3 expertise with an official online exam, valid for two years.</p>
                        </div>
                        <div class="pricing-items">
                            <div class="pricing-item pricing-item-main">
                                <span class="pricing-item-price" data-currency="EUR">€299.00</span>
                                <span class="pricing-item-addition">excl. VAT</span>
                            </div>
                        </div>
                        <div class="pricing-select">
                            <a class="btn btn-primary" href="#">Open product</a>
                        </div>
                    </article>
                </div>
                            <div class="pricing-grid-item">
                    <article class="pricing" data-active="true">
                        <img class="pricing-image" src="dist/images/placeholder.11a52bcc.png" alt="Certification Bundle">
                        <div class="pricing-header">
                            <h2 class="pricing-header-title">Certification Bundle</h2>
                            <p class="pricing-header-subtitle">All certifications. One purchase.</p>
                        </div>
                        <div class="pricing-content">
                            <p>All TCCx certifications per person, including mock exams and multiple attempts.</p>
                        </div>
                        <div class="pricing-items">
                            <div class="pricing-item pricing-item-main">
                                <span class="pricing-item-price" data-currency="EUR">€799.00</span>
                                <span class="pricing-item-addition">excl. VAT</span>
                            </div>
                        </div>
                        <div class="pricing-select">
                            <a class="btn btn-primary" href="#">Open product</a>
                        </div>
                    </article>
                </div>
                            <div class="pricing-grid-item">
                    <article class="pricing" data-active="true">
                        <img class="pricing-image" src="dist/images/placeholder.11a52bcc.png" alt="TYPO3 Conference Ticket">
                        <div class="pricing-header">
                            <h2 class="pricing-header-title">TYPO3 Conference Ticket</h2>
                            <p class="pricing-header-subtitle">Two days in Dortmund</p>
                        </div>
                        <div class="pricing-content">
                            <p>Talks, workshops and the community evening for one attendee.</p>
                        </div>
                        <div class="pricing-items">
                            <div class="pricing-item pricing-item-main">
                                <span class="pricing-item-price" data-currency="EUR">€249.00</span>
                                <span class="pricing-item-addition">excl. VAT</span>
                            </div>
                        </div>
                        <div class="pricing-select">
                            <a class="btn btn-primary" href="#">Open product</a>
                        </div>
                    </article>
                </div>
                            <div class="pricing-grid-item">
                    <article class="pricing" data-active="true">
                        <img class="pricing-image" src="dist/images/placeholder.11a52bcc.png" alt="ELTS Instance">
                        <div class="pricing-header">
                            <h2 class="pricing-header-title">ELTS Instance</h2>
                            <p class="pricing-header-subtitle">Extended long term support</p>
                        </div>
                        <div class="pricing-content">
                            <p>Security updates for one TYPO3 instance after the end of its regular support.</p>
                        </div>
                        <div class="pricing-items">
                            <div class="pricing-item pricing-item-main">
                                <span class="pricing-item-price" data-currency="EUR">€99.00</span>
                                <span class="pricing-item-addition">excl. VAT</span>
                            </div>
                        </div>
                        <div class="pricing-select">
                            <a class="btn btn-primary" href="#">Open product</a>
                        </div>
                    </article>
                </div>
                            <div class="pricing-grid-item">
                    <article class="pricing" data-active="true">
                        <img class="pricing-image" src="dist/images/placeholder.11a52bcc.png" alt="TYPO3 Mug">
                        <div class="pricing-header">
                            <h2 class="pricing-header-title">TYPO3 Mug</h2>
                            <p class="pricing-header-subtitle">Merchandise</p>
                        </div>
                        <div class="pricing-content">
                            <p>A ceramic mug in TYPO3 orange. Dishwasher safe.</p>
                        </div>
                        <div class="pricing-items">
                            <div class="pricing-item pricing-item-main">
                                <span class="pricing-item-price" data-currency="EUR">€15.00</span>
                                <span class="pricing-item-addition">excl. VAT</span>
                            </div>
                        </div>
                        <div class="pricing-select">
                            <a class="btn btn-primary" href="#">Open product</a>
                        </div>
                    </article>
                </div>
                            <div class="pricing-grid-item">
                    <article class="pricing" data-active="true">
                        <img class="pricing-image" src="dist/images/placeholder.11a52bcc.png" alt="Sticker Pack">
                        <div class="pricing-header">
                            <h2 class="pricing-header-title">Sticker Pack</h2>
                            <p class="pricing-header-subtitle">Merchandise</p>
                        </div>
                        <div class="pricing-content">
                            <p>Ten vinyl stickers for your laptop and your water bottle.</p>
                        </div>
                        <div class="pricing-items">
                            <div class="pricing-item pricing-item-main">
                                <span class="pricing-item-price" data-currency="EUR">€8.00</span>
                                <span class="pricing-item-addition">excl. VAT</span>
                            </div>
                        </div>
                        <div class="pricing-select">
                            <a class="btn btn-primary" href="#">Open product</a>
                        </div>
                    </article>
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

export const Addresses = {
    name: "Addresses",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">my.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Orders</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Subscriptions</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">ELTS plans</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Shop</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Addresses</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Public profile</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                    <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"My TYPO3\">My TYPO3</a></li>\n                                </ol>\n    </nav>\n\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    <div class=\"page-intro-bar\">\n                    <div class=\"frame-container frame-container-default\">\n                        <header class=\"page-intro\">\n                            <h1 class=\"page-intro-title\">Addresses</h1>\n                                                            <div class=\"page-intro-actions\"><a class=\"btn btn-primary\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-plus\"></use></svg></span></span> Add address</a></div>\n                                                                                        <p class=\"page-intro-summary\">Billing, shipping and postal addresses for purchases, certifications and your membership.</p>\n                                                    </header>\n                    </div>\n                </div>\n                                                                \n            \n                        <main class=\"page-main-content\">    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"row g-3\">\n                            <div class=\"col-md-6 col-xl-4\">\n                    <article class=\"record-card h-100\" aria-labelledby=\"address-1\">\n                        <header class=\"record-card-head\">\n                            <div>\n                                <h2 class=\"h6 mb-1\" id=\"address-1\">Office Hamburg</h2>\n                                <span class=\"tag-label\" title=\"Invoice Address\">Invoice</span> <span class=\"tag-label\" title=\"Postal Address\">Postal</span>                             </div>\n                            <div class=\"icon-toolbar\">\n                                <a class=\"icon-tool\" title=\"Edit Office Hamburg\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit\"></use></svg></span></span><span class=\"visually-hidden\">Edit Office Hamburg</span></a>\n                                <a class=\"icon-tool is-danger\" title=\"Delete Office Hamburg\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-delete\"></use></svg></span></span><span class=\"visually-hidden\">Delete Office Hamburg</span></a>\n                            </div>\n                        </header>\n                                                <address class=\"mb-0\">\n                                                            <strong>Example Agency GmbH</strong><br>                                                            Jane Doe<br>                                                            Beispielweg 12<br>                                                            20095 Hamburg<br>                                                            Germany                                                    </address>\n                    </article>\n                </div>\n                            <div class=\"col-md-6 col-xl-4\">\n                    <article class=\"record-card h-100\" aria-labelledby=\"address-2\">\n                        <header class=\"record-card-head\">\n                            <div>\n                                <h2 class=\"h6 mb-1\" id=\"address-2\">Home office</h2>\n                                <span class=\"tag-label\" title=\"Delivery Address\">Delivery</span>                             </div>\n                            <div class=\"icon-toolbar\">\n                                <a class=\"icon-tool\" title=\"Edit Home office\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit\"></use></svg></span></span><span class=\"visually-hidden\">Edit Home office</span></a>\n                                <a class=\"icon-tool is-danger\" title=\"Delete Home office\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-delete\"></use></svg></span></span><span class=\"visually-hidden\">Delete Home office</span></a>\n                            </div>\n                        </header>\n                                                <address class=\"mb-0\">\n                                                            <strong>Jane Doe</strong><br>                                                            Musterstrasse 3<br>                                                            10115 Berlin<br>                                                            Germany                                                    </address>\n                    </article>\n                </div>\n                            <div class=\"col-md-6 col-xl-4\">\n                    <article class=\"record-card h-100\" aria-labelledby=\"address-3\">\n                        <header class=\"record-card-head\">\n                            <div>\n                                <h2 class=\"h6 mb-1\" id=\"address-3\">Warehouse</h2>\n                                <span class=\"tag-label\" title=\"Delivery Address\">Delivery</span> <span class=\"tag-label\" title=\"Location Address\">Location</span>                             </div>\n                            <div class=\"icon-toolbar\">\n                                <a class=\"icon-tool\" title=\"Edit Warehouse\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit\"></use></svg></span></span><span class=\"visually-hidden\">Edit Warehouse</span></a>\n                                <a class=\"icon-tool is-danger\" title=\"Delete Warehouse\" href=\"#\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-delete\"></use></svg></span></span><span class=\"visually-hidden\">Delete Warehouse</span></a>\n                            </div>\n                        </header>\n                                                <address class=\"mb-0\">\n                                                            <strong>Example Agency GmbH</strong><br>                                                            Lagerhalle 2<br>                                                            Hafenstrasse 41<br>                                                            28217 Bremen<br>                                                            Germany                                                    </address>\n                    </article>\n                </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The addresses of my.typo3.org: a record card per address with its name and\n # its types in the head, edit and delete as quiet tools beside them, and the\n # address below. All data comes from the provider \"example/mytypo3-addresses\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Addresses{% endblock %}\n\n{% block breadcrumb %}\n    {% import '@Template/breadcrumb/breadcrumb.html.twig' as breadcrumb %}\n    {{ breadcrumb.trail([], {label: 'My TYPO3', url: '#'}) }}\n{% endblock %}\n{% block page_title %}Addresses{% endblock %}\n{% block page_actions %}<a class=\"btn btn-primary\" href=\"#\">{{ icon('actions-plus') }} Add address</a>{% endblock %}\n{% block page_summary %}Billing, shipping and postal addresses for purchases, certifications and your membership.{% endblock %}\n\n{% block body %}\n    {% frame %}\n        <div class=\"row g-3\">\n            {% for address in addresses %}\n                <div class=\"col-md-6 col-xl-4\">\n                    <article class=\"record-card h-100\" aria-labelledby=\"address-{{ loop.index }}\">\n                        <header class=\"record-card-head\">\n                            <div>\n                                <h2 class=\"h6 mb-1\" id=\"address-{{ loop.index }}\">{{ address.title }}</h2>\n                                {% for type in address.types %}<span class=\"tag-label\" title=\"{{ type }} Address\">{{ type }}</span> {% endfor %}\n                            </div>\n                            <div class=\"icon-toolbar\">\n                                <a class=\"icon-tool\" title=\"Edit {{ address.title }}\" href=\"#\">{{ icon('actions-document-edit') }}<span class=\"visually-hidden\">Edit {{ address.title }}</span></a>\n                                <a class=\"icon-tool is-danger\" title=\"Delete {{ address.title }}\" href=\"#\">{{ icon('actions-delete') }}<span class=\"visually-hidden\">Delete {{ address.title }}</span></a>\n                            </div>\n                        </header>\n                        {# The first line is the company or the person the address belongs to #}\n                        <address class=\"mb-0\">\n                            {% for line in address.lines %}\n                                {% if loop.first %}<strong>{{ line }}</strong>{% else %}{{ line }}{% endif %}{% if not loop.last %}<br>{% endif %}\n                            {% endfor %}\n                        </address>\n                    </article>\n                </div>\n            {% endfor %}\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"addresses\": [\n        {\n            \"title\": \"Office Hamburg\",\n            \"lines\": [\n                \"Example Agency GmbH\",\n                \"Jane Doe\",\n                \"Beispielweg 12\",\n                \"20095 Hamburg\",\n                \"Germany\"\n            ],\n            \"types\": [\n                \"Invoice\",\n                \"Postal\"\n            ]\n        },\n        {\n            \"title\": \"Home office\",\n            \"lines\": [\n                \"Jane Doe\",\n                \"Musterstrasse 3\",\n                \"10115 Berlin\",\n                \"Germany\"\n            ],\n            \"types\": [\n                \"Delivery\"\n            ]\n        },\n        {\n            \"title\": \"Warehouse\",\n            \"lines\": [\n                \"Example Agency GmbH\",\n                \"Lagerhalle 2\",\n                \"Hafenstrasse 41\",\n                \"28217 Bremen\",\n                \"Germany\"\n            ],\n            \"types\": [\n                \"Delivery\",\n                \"Location\"\n            ]\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">my.typo3.org</span>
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
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Orders</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Subscriptions</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">ELTS plans</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Shop</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Addresses</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Public profile</span></a>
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
                            <li class="breadcrumb-item"><a href="#" title="My TYPO3">My TYPO3</a></li>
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
                            <h1 class="page-intro-title">Addresses</h1>
                                                            <div class="page-intro-actions"><a class="btn btn-primary" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-plus"></use></svg></span></span> Add address</a></div>
                                                                                        <p class="page-intro-summary">Billing, shipping and postal addresses for purchases, certifications and your membership.</p>
                                                    </header>
                    </div>
                </div>
                                                                
            
                        <main class="page-main-content">    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="row g-3">
                            <div class="col-md-6 col-xl-4">
                    <article class="record-card h-100" aria-labelledby="address-1">
                        <header class="record-card-head">
                            <div>
                                <h2 class="h6 mb-1" id="address-1">Office Hamburg</h2>
                                <span class="tag-label" title="Invoice Address">Invoice</span> <span class="tag-label" title="Postal Address">Postal</span>                             </div>
                            <div class="icon-toolbar">
                                <a class="icon-tool" title="Edit Office Hamburg" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit"></use></svg></span></span><span class="visually-hidden">Edit Office Hamburg</span></a>
                                <a class="icon-tool is-danger" title="Delete Office Hamburg" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-delete"></use></svg></span></span><span class="visually-hidden">Delete Office Hamburg</span></a>
                            </div>
                        </header>
                                                <address class="mb-0">
                                                            <strong>Example Agency GmbH</strong><br>                                                            Jane Doe<br>                                                            Beispielweg 12<br>                                                            20095 Hamburg<br>                                                            Germany                                                    </address>
                    </article>
                </div>
                            <div class="col-md-6 col-xl-4">
                    <article class="record-card h-100" aria-labelledby="address-2">
                        <header class="record-card-head">
                            <div>
                                <h2 class="h6 mb-1" id="address-2">Home office</h2>
                                <span class="tag-label" title="Delivery Address">Delivery</span>                             </div>
                            <div class="icon-toolbar">
                                <a class="icon-tool" title="Edit Home office" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit"></use></svg></span></span><span class="visually-hidden">Edit Home office</span></a>
                                <a class="icon-tool is-danger" title="Delete Home office" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-delete"></use></svg></span></span><span class="visually-hidden">Delete Home office</span></a>
                            </div>
                        </header>
                                                <address class="mb-0">
                                                            <strong>Jane Doe</strong><br>                                                            Musterstrasse 3<br>                                                            10115 Berlin<br>                                                            Germany                                                    </address>
                    </article>
                </div>
                            <div class="col-md-6 col-xl-4">
                    <article class="record-card h-100" aria-labelledby="address-3">
                        <header class="record-card-head">
                            <div>
                                <h2 class="h6 mb-1" id="address-3">Warehouse</h2>
                                <span class="tag-label" title="Delivery Address">Delivery</span> <span class="tag-label" title="Location Address">Location</span>                             </div>
                            <div class="icon-toolbar">
                                <a class="icon-tool" title="Edit Warehouse" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-document-edit"></use></svg></span></span><span class="visually-hidden">Edit Warehouse</span></a>
                                <a class="icon-tool is-danger" title="Delete Warehouse" href="#"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-delete"></use></svg></span></span><span class="visually-hidden">Delete Warehouse</span></a>
                            </div>
                        </header>
                                                <address class="mb-0">
                                                            <strong>Example Agency GmbH</strong><br>                                                            Lagerhalle 2<br>                                                            Hafenstrasse 41<br>                                                            28217 Bremen<br>                                                            Germany                                                    </address>
                    </article>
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

export const PublicProfile = {
    name: "Public profile",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">my.typo3.org</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Dashboard</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Orders</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Subscriptions</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">ELTS plans</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Shop</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Addresses</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Public profile</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">    <div id=\"public-profile\" class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"public-profile__container\">\n\n            <div class=\"public-profile__header\">\n                <div class=\"public-profile__header-panel public-profile__header-panel--user\">\n                    <div class=\"public-profile__avatar\">\n                        <img src=\"https://www.gravatar.com/avatar/0cba00ca3da1b283a57287bcceb17e35?s=200&amp;d=mp&amp;r=g\" class=\"avatar\" height=\"200\" width=\"200\">\n                    </div>\n                    <div class=\"public-profile__header-content\">\n                        <h1 class=\"public-profile__title\" title=\"Name\">Jane Doe</h1>\n                        <p class=\"public-profile__subtitle\">Developer Advocate</p>\n                        <div class=\"public-profile__header-meta\">\n                                                            <div class=\"public-profile__header-meta-item\">\n                                    <a class=\"public-profile__header-meta-link\" href=\"https://www.example.com/jane-doe\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        <span class=\"public-profile__header-meta-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe-alt\"></use></svg></span></span></span>\n                                        <span class=\"public-profile__header-meta-link-text\">www.example.com/jane-doe</span>\n                                    </a>\n                                </div>\n                                                        <div class=\"public-profile__header-meta-item\">\n                                <a class=\"public-profile__header-meta-link\" href=\"https://typo3.slack.com/team/U0EXAMPLE\" target=\"_blank\">\n                                    <span class=\"public-profile__header-meta-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-slack\"></use></svg></span></span></span>\n                                    <span class=\"public-profile__header-meta-link-text\">jane.doe</span>\n                                </a>\n                            </div>\n                            <div class=\"public-profile__header-meta-item\">\n                                <a class=\"public-profile__header-meta-link\" href=\"https://discordapp.com/users/100000000000000001\" target=\"_blank\">\n                                    <span class=\"public-profile__header-meta-icon\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-discord\"></use></svg></span></span></span>\n                                    <span class=\"public-profile__header-meta-link-text\">jane.doe</span>\n                                </a>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"public-profile__header-membership\">\n                        <section class=\"public-profile__section public-profile__section--membership\">\n                            <div class=\"public-profile__section-content\">\n                                <div class=\"membership-badge\">\n                                    <img src=\"dist/images/badges/memberships/regular/community.98386aa1.svg\" alt=\"COMMUNITY membership badge\">\n                                </div>\n                            </div>\n                        </section>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"public-profile__layout\">\n                <div class=\"public-profile__content\">\n                    <section class=\"public-profile__section public-profile__section--bio\">\n                        <header class=\"public-profile__section-header\">\n                            <h2 class=\"public-profile__section-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-user\"></use></svg></span></span> Biography</h2>\n                        </header>\n                        <div class=\"public-profile__section-content\">\n                            <p>Jane is Developer Advocate at <strong>Example Agency</strong> and has built websites with <strong>TYPO3</strong> from small business sites to enterprise platforms. Since 2016 she maintains a site package that agencies use as the starting point for their projects, with the goal to show how to build websites efficiently with <strong>TYPO3</strong>.</p>\n                        </div>\n                    </section>\n                    <section class=\"public-profile__section public-profile__section--links\">\n                        <header class=\"public-profile__section-header\">\n                            <h2 class=\"public-profile__section-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-link\"></use></svg></span></span> Links</h2>\n                        </header>\n                        <div class=\"public-profile__section-content\">\n                            <div class=\"public-profile__links\">\n                                                                    <a class=\"public-profile-link\" href=\"https://www.example.com/jane-doe\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe-alt\"></use></svg></span></span>\n                                        <span class=\"public-profile__link-label\">\n                                            www.example.com\n                                        </span>\n                                    </a>\n                                                                    <a class=\"public-profile-link\" href=\"https://x.com/janedoe\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-x\"></use></svg></span></span>\n                                        <span class=\"public-profile__link-label\">\n                                            janedoe\n                                        </span>\n                                    </a>\n                                                                    <a class=\"public-profile-link\" href=\"https://www.instagram.com/janedoe\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                                        <span class=\"public-profile__link-label\">\n                                            janedoe\n                                        </span>\n                                    </a>\n                                                                    <a class=\"public-profile-link\" href=\"https://www.linkedin.com/in/janedoe\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                                        <span class=\"public-profile__link-label\">\n                                            janedoe\n                                        </span>\n                                    </a>\n                                                                    <a class=\"public-profile-link\" href=\"https://github.com/janedoe\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github\"></use></svg></span></span>\n                                        <span class=\"public-profile__link-label\">\n                                            janedoe\n                                        </span>\n                                    </a>\n                                                                    <a class=\"public-profile-link\" href=\"https://www.youtube.com/@janedoe\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                                        <span class=\"public-profile__link-label\">\n                                            janedoe\n                                        </span>\n                                    </a>\n                                                                    <a class=\"public-profile-link\" href=\"https://www.example.org/wishlist/jane-doe\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-globe-alt\"></use></svg></span></span>\n                                        <span class=\"public-profile__link-label\">\n                                            www.example.org\n                                        </span>\n                                    </a>\n                                                            </div>\n                        </div>\n                    </section>\n                </div>\n                <section class=\"public-profile__section public-profile__section--certificates\">\n                    <header class=\"public-profile__section-header\">\n                        <h2 class=\"public-profile__section-title\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-certificate\"></use></svg></span></span> Certifications</h2>\n                    </header>\n                    <div class=\"public-profile__section-content public-profile__certificates-list\">\n                                                                                                                                    <div class=\"public-profile__certification public-profile__certification--active\">\n                                <div class=\"public-profile__certification-icon\">\n                                    <img src=\"dist/images/badges/certifications/tcci.e34f4715.svg\" alt=\"TYPO3 CMS Certified Integrator badge\">\n                                </div>\n                                <div class=\"public-profile__certification-content\">\n                                    <div class=\"public-profile__certification-title\">TYPO3 CMS Certified Integrator</div>\n                                    <div class=\"public-profile__certification-footer\">\n                                        12/03/2025 - 12/03/2028                                    </div>\n                                    <div class=\"public-profile__certification-years\">4 years certified</div>\n                                </div>\n                                <div class=\"public-profile__certification-footer certification-timeline certification-timeline--shared-axis\" aria-label=\"TYPO3 CMS Certified Integrator certification timeline\">\n                                    <div class=\"progress certification-timeline-progress\">\n                                        <span class=\"certification-timeline-today\" style=\"left: 81.7%;\" aria-hidden=\"true\"></span>\n                                                                                                                                                                            <span class=\"progress-bar certification-timeline-bar certification-timeline-bar-certified\" role=\"progressbar\" style=\"left: 0.0000%; width: 42.8627%;\" title=\"Certified: 03/12/21 - 03/12/24\" aria-label=\"Certified period\"></span>\n                                                                                                                                                                            <span class=\"progress-bar certification-timeline-bar certification-timeline-bar-not-certified\" role=\"progressbar\" style=\"left: 42.8627%; width: 14.2745%;\" title=\"Not certified: 03/12/24 - 03/12/25\" aria-label=\"Not certified period\"></span>\n                                                                                                                                                                            <span class=\"progress-bar certification-timeline-bar certification-timeline-bar-certified\" role=\"progressbar\" style=\"left: 57.1373%; width: 42.8627%;\" title=\"Certified: 03/12/25 - 03/12/28\" aria-label=\"Certified period\"></span>\n                                                                            </div>\n                                    <div class=\"certification-timeline-scale\">\n                                        <span>2021</span>\n                                        <span>2028</span>\n                                    </div>\n                                </div>\n                            </div>\n                                                                                                            <div class=\"public-profile__certification\">\n                                <div class=\"public-profile__certification-icon\">\n                                    <img src=\"dist/images/badges/certifications/tcce.6c5eac49.svg\" alt=\"TYPO3 CMS Certified Editor badge\">\n                                </div>\n                                <div class=\"public-profile__certification-content\">\n                                    <div class=\"public-profile__certification-title\">TYPO3 CMS Certified Editor</div>\n                                    <div class=\"public-profile__certification-footer\">\n                                                                            </div>\n                                    <div class=\"public-profile__certification-years\">2 years certified</div>\n                                </div>\n                                <div class=\"public-profile__certification-footer certification-timeline certification-timeline--shared-axis\" aria-label=\"TYPO3 CMS Certified Editor certification timeline\">\n                                    <div class=\"progress certification-timeline-progress\">\n                                        <span class=\"certification-timeline-today\" style=\"left: 100%;\" aria-hidden=\"true\"></span>\n                                                                                                                                                                            <span class=\"progress-bar certification-timeline-bar certification-timeline-bar-certified\" role=\"progressbar\" style=\"left: 0.0000%; width: 45.2012%;\" title=\"Certified: 06/30/22 - 06/29/24\" aria-label=\"Certified period\"></span>\n                                                                                                                                                                            <span class=\"progress-bar certification-timeline-bar certification-timeline-bar-not-certified\" role=\"progressbar\" style=\"left: 45.2012%; width: 54.7988%;\" title=\"Not certified: 06/29/24 - 12/01/26\" aria-label=\"Not certified period\"></span>\n                                                                            </div>\n                                    <div class=\"certification-timeline-scale\">\n                                        <span>2022</span>\n                                        <span>2026</span>\n                                    </div>\n                                </div>\n                            </div>\n                                                <div class=\"certification-timeline-legend\" aria-label=\"Certification timeline legend\">\n                            <span class=\"certification-timeline-legend-item certification-timeline-legend-item--current\">Certified</span>\n                            <span class=\"certification-timeline-legend-item certification-timeline-legend-item--uncertified\">Uncertified</span>\n                            <span class=\"certification-timeline-legend-item certification-timeline-legend-item--today\">Today</span>\n                        </div>\n                    </div>\n                </section>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The public profile of my.typo3.org (/u/{username}): a header with\n # avatar, name, title, the highlighted links and the contact, the\n # membership badge on the right; below the biography and the links, the\n # certifications with their timeline beside them. All data comes from the\n # provider \"example/mytypo3-profile\"; the icon of a link follows from its\n # type, the place of a timeline part from its dates.\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}{{ profile.name }} - Public Profile{% endblock %}\n\n{% set linkIcons = {\n    website: 'actions-globe-alt',\n    other: 'actions-globe-alt',\n    x: 'actions-brand-x',\n    facebook: 'actions-brand-facebook',\n    instagram: 'actions-brand-instagram',\n    mastodon: 'actions-brand-mastodon',\n    youtube: 'actions-brand-youtube',\n    linkedin: 'actions-brand-linkedin',\n    github: 'actions-brand-github',\n    gitlab: 'actions-brand-gitlab',\n} %}\n\n{% block body %}\n    {% frame with { id: 'public-profile' } %}\n        <div class=\"public-profile__container\">\n\n            <div class=\"public-profile__header\">\n                <div class=\"public-profile__header-panel public-profile__header-panel--user\">\n                    <div class=\"public-profile__avatar\">\n                        {{ avatar(profile.email, 200) }}\n                    </div>\n                    <div class=\"public-profile__header-content\">\n                        <h1 class=\"public-profile__title\" title=\"Name\">{{ profile.name }}</h1>\n                        <p class=\"public-profile__subtitle\">{{ profile.title }}</p>\n                        <div class=\"public-profile__header-meta\">\n                            {% for link in links|filter(link => link.highlight) %}\n                                <div class=\"public-profile__header-meta-item\">\n                                    <a class=\"public-profile__header-meta-link\" href=\"{{ link.url }}\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        <span class=\"public-profile__header-meta-icon\">{{ icon(linkIcons[link.type]) }}</span>\n                                        <span class=\"public-profile__header-meta-link-text\">{{ link.value }}</span>\n                                    </a>\n                                </div>\n                            {% endfor %}\n                            <div class=\"public-profile__header-meta-item\">\n                                <a class=\"public-profile__header-meta-link\" href=\"https://typo3.slack.com/team/{{ contact.slack.id }}\" target=\"_blank\">\n                                    <span class=\"public-profile__header-meta-icon\">{{ icon('actions-brand-slack') }}</span>\n                                    <span class=\"public-profile__header-meta-link-text\">{{ contact.slack.name }}</span>\n                                </a>\n                            </div>\n                            <div class=\"public-profile__header-meta-item\">\n                                <a class=\"public-profile__header-meta-link\" href=\"https://discordapp.com/users/{{ contact.discord.id }}\" target=\"_blank\">\n                                    <span class=\"public-profile__header-meta-icon\">{{ icon('actions-brand-discord') }}</span>\n                                    <span class=\"public-profile__header-meta-link-text\">{{ contact.discord.name }}</span>\n                                </a>\n                            </div>\n                        </div>\n                    </div>\n                    <div class=\"public-profile__header-membership\">\n                        <section class=\"public-profile__section public-profile__section--membership\">\n                            <div class=\"public-profile__section-content\">\n                                <div class=\"membership-badge\">\n                                    <img src=\"{{ asset(profile.membership.badge, 'template') }}\" alt=\"{{ profile.membership.label }}\">\n                                </div>\n                            </div>\n                        </section>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"public-profile__layout\">\n                <div class=\"public-profile__content\">\n                    <section class=\"public-profile__section public-profile__section--bio\">\n                        <header class=\"public-profile__section-header\">\n                            <h2 class=\"public-profile__section-title\">{{ icon('actions-user') }} Biography</h2>\n                        </header>\n                        <div class=\"public-profile__section-content\">\n                            {{ profile.bio|raw }}\n                        </div>\n                    </section>\n                    <section class=\"public-profile__section public-profile__section--links\">\n                        <header class=\"public-profile__section-header\">\n                            <h2 class=\"public-profile__section-title\">{{ icon('actions-link') }} Links</h2>\n                        </header>\n                        <div class=\"public-profile__section-content\">\n                            <div class=\"public-profile__links\">\n                                {% for link in links %}\n                                    <a class=\"public-profile-link\" href=\"{{ link.url }}\" rel=\"noopener noreferrer\" target=\"_blank\">\n                                        {{ icon(linkIcons[link.type]) }}\n                                        <span class=\"public-profile__link-label\">\n                                            {{ link.type in ['website', 'mastodon', 'other'] ? link.domain : link.value }}\n                                        </span>\n                                    </a>\n                                {% endfor %}\n                            </div>\n                        </div>\n                    </section>\n                </div>\n                <section class=\"public-profile__section public-profile__section--certificates\">\n                    <header class=\"public-profile__section-header\">\n                        <h2 class=\"public-profile__section-title\">{{ icon('actions-certificate') }} Certifications</h2>\n                    </header>\n                    <div class=\"public-profile__section-content public-profile__certificates-list\">\n                        {% set today = referenceDate|date('U') %}\n                        {% for certificate in certifications %}\n                            {% set historyStart = certificate.history.start|date('U') %}\n                            {% set historyDays = certificate.history.end|date('U') - historyStart %}\n                            <div class=\"public-profile__certification{{ certificate.active ? ' public-profile__certification--active' }}\">\n                                <div class=\"public-profile__certification-icon\">\n                                    <img src=\"{{ asset('bundles/template/images/badges/certifications/' ~ certificate.type ~ '.svg', 'template') }}\" alt=\"{{ certificate.title }} badge\">\n                                </div>\n                                <div class=\"public-profile__certification-content\">\n                                    <div class=\"public-profile__certification-title\">{{ certificate.title }}</div>\n                                    <div class=\"public-profile__certification-footer\">\n                                        {% if certificate.validity %}{{ certificate.validity.start|date('d/m/Y') }} - {{ certificate.validity.end|date('d/m/Y') }}{% endif %}\n                                    </div>\n                                    <div class=\"public-profile__certification-years\">{{ certificate.duration }}</div>\n                                </div>\n                                <div class=\"public-profile__certification-footer certification-timeline certification-timeline--shared-axis\" aria-label=\"{{ certificate.title }} certification timeline\">\n                                    <div class=\"progress certification-timeline-progress\">\n                                        <span class=\"certification-timeline-today\" style=\"left: {{ ((today - historyStart) / historyDays * 100)|round(1) }}%;\" aria-hidden=\"true\"></span>\n                                        {% for period in certificate.periods %}\n                                            {% set left = (period.start|date('U') - historyStart) / historyDays * 100 %}\n                                            {% set width = (period.end|date('U') - period.start|date('U')) / historyDays * 100 %}\n                                            <span\n                                                class=\"progress-bar certification-timeline-bar {{ period.active ? 'certification-timeline-bar-certified' : 'certification-timeline-bar-not-certified' }}\"\n                                                role=\"progressbar\"\n                                                style=\"left: {{ left|number_format(4, '.', '') }}%; width: {{ width|number_format(4, '.', '') }}%;\"\n                                                title=\"{{ period.active ? 'Certified' : 'Not certified' }}: {{ period.start|date('m/d/y') }} - {{ period.end|date('m/d/y') }}\"\n                                                aria-label=\"{{ period.active ? 'Certified' : 'Not certified' }} period\"\n                                            ></span>\n                                        {% endfor %}\n                                    </div>\n                                    <div class=\"certification-timeline-scale\">\n                                        <span>{{ certificate.history.start|date('Y') }}</span>\n                                        <span>{{ certificate.history.end|date('Y') }}</span>\n                                    </div>\n                                </div>\n                            </div>\n                        {% endfor %}\n                        <div class=\"certification-timeline-legend\" aria-label=\"Certification timeline legend\">\n                            <span class=\"certification-timeline-legend-item certification-timeline-legend-item--current\">Certified</span>\n                            <span class=\"certification-timeline-legend-item certification-timeline-legend-item--uncertified\">Uncertified</span>\n                            <span class=\"certification-timeline-legend-item certification-timeline-legend-item--today\">Today</span>\n                        </div>\n                    </div>\n                </section>\n            </div>\n        </div>\n    {% endframe %}\n{% endblock %}", "data": "{\n    \"profile\": {\n        \"username\": \"jane.doe\",\n        \"name\": \"Jane Doe\",\n        \"title\": \"Developer Advocate\",\n        \"email\": \"jane.doe@example.com\",\n        \"bio\": \"<p>Jane is Developer Advocate at <strong>Example Agency</strong> and has built websites with <strong>TYPO3</strong> from small business sites to enterprise platforms. Since 2016 she maintains a site package that agencies use as the starting point for their projects, with the goal to show how to build websites efficiently with <strong>TYPO3</strong>.</p>\",\n        \"membership\": {\n            \"badge\": \"bundles/template/images/badges/memberships/regular/community.svg\",\n            \"label\": \"COMMUNITY membership badge\"\n        }\n    },\n    \"contact\": {\n        \"slack\": {\n            \"id\": \"U0EXAMPLE\",\n            \"name\": \"jane.doe\"\n        },\n        \"discord\": {\n            \"id\": \"100000000000000001\",\n            \"name\": \"jane.doe\"\n        }\n    },\n    \"links\": [\n        {\n            \"type\": \"website\",\n            \"url\": \"https://www.example.com/jane-doe\",\n            \"value\": \"www.example.com/jane-doe\",\n            \"domain\": \"www.example.com\",\n            \"highlight\": true\n        },\n        {\n            \"type\": \"x\",\n            \"url\": \"https://x.com/janedoe\",\n            \"value\": \"janedoe\",\n            \"domain\": \"x.com\",\n            \"highlight\": false\n        },\n        {\n            \"type\": \"instagram\",\n            \"url\": \"https://www.instagram.com/janedoe\",\n            \"value\": \"janedoe\",\n            \"domain\": \"www.instagram.com\",\n            \"highlight\": false\n        },\n        {\n            \"type\": \"linkedin\",\n            \"url\": \"https://www.linkedin.com/in/janedoe\",\n            \"value\": \"janedoe\",\n            \"domain\": \"www.linkedin.com\",\n            \"highlight\": false\n        },\n        {\n            \"type\": \"github\",\n            \"url\": \"https://github.com/janedoe\",\n            \"value\": \"janedoe\",\n            \"domain\": \"github.com\",\n            \"highlight\": false\n        },\n        {\n            \"type\": \"youtube\",\n            \"url\": \"https://www.youtube.com/@janedoe\",\n            \"value\": \"janedoe\",\n            \"domain\": \"www.youtube.com\",\n            \"highlight\": false\n        },\n        {\n            \"type\": \"other\",\n            \"url\": \"https://www.example.org/wishlist/jane-doe\",\n            \"value\": \"www.example.org/wishlist/jane-doe\",\n            \"domain\": \"www.example.org\",\n            \"highlight\": false\n        }\n    ],\n    \"referenceDate\": \"2026-12-01\",\n    \"certifications\": [\n        {\n            \"type\": \"tcci\",\n            \"title\": \"TYPO3 CMS Certified Integrator\",\n            \"active\": true,\n            \"validity\": {\n                \"start\": \"2025-03-12\",\n                \"end\": \"2028-03-12\"\n            },\n            \"duration\": \"4 years certified\",\n            \"history\": {\n                \"start\": \"2021-03-12\",\n                \"end\": \"2028-03-12\"\n            },\n            \"periods\": [\n                {\n                    \"start\": \"2021-03-12\",\n                    \"end\": \"2024-03-12\",\n                    \"active\": true\n                },\n                {\n                    \"start\": \"2024-03-12\",\n                    \"end\": \"2025-03-12\",\n                    \"active\": false\n                },\n                {\n                    \"start\": \"2025-03-12\",\n                    \"end\": \"2028-03-12\",\n                    \"active\": true\n                }\n            ]\n        },\n        {\n            \"type\": \"tcce\",\n            \"title\": \"TYPO3 CMS Certified Editor\",\n            \"active\": false,\n            \"validity\": null,\n            \"duration\": \"2 years certified\",\n            \"history\": {\n                \"start\": \"2022-06-30\",\n                \"end\": \"2026-12-01\"\n            },\n            \"periods\": [\n                {\n                    \"start\": \"2022-06-30\",\n                    \"end\": \"2024-06-29\",\n                    \"active\": true\n                },\n                {\n                    \"start\": \"2024-06-29\",\n                    \"end\": \"2026-12-01\",\n                    \"active\": false\n                }\n            ]\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">my.typo3.org</span>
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
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Orders</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Subscriptions</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">ELTS plans</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Shop</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Addresses</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Public profile</span></a>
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
                                                                                        
            
                        <main class="page-main-content">    <div id="public-profile" class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="public-profile__container">

            <div class="public-profile__header">
                <div class="public-profile__header-panel public-profile__header-panel--user">
                    <div class="public-profile__avatar">
                        <img src="https://www.gravatar.com/avatar/0cba00ca3da1b283a57287bcceb17e35?s=200&amp;d=mp&amp;r=g" class="avatar" height="200" width="200">
                    </div>
                    <div class="public-profile__header-content">
                        <h1 class="public-profile__title" title="Name">Jane Doe</h1>
                        <p class="public-profile__subtitle">Developer Advocate</p>
                        <div class="public-profile__header-meta">
                                                            <div class="public-profile__header-meta-item">
                                    <a class="public-profile__header-meta-link" href="https://www.example.com/jane-doe" rel="noopener noreferrer" target="_blank">
                                        <span class="public-profile__header-meta-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe-alt"></use></svg></span></span></span>
                                        <span class="public-profile__header-meta-link-text">www.example.com/jane-doe</span>
                                    </a>
                                </div>
                                                        <div class="public-profile__header-meta-item">
                                <a class="public-profile__header-meta-link" href="https://typo3.slack.com/team/U0EXAMPLE" target="_blank">
                                    <span class="public-profile__header-meta-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-slack"></use></svg></span></span></span>
                                    <span class="public-profile__header-meta-link-text">jane.doe</span>
                                </a>
                            </div>
                            <div class="public-profile__header-meta-item">
                                <a class="public-profile__header-meta-link" href="https://discordapp.com/users/100000000000000001" target="_blank">
                                    <span class="public-profile__header-meta-icon"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-discord"></use></svg></span></span></span>
                                    <span class="public-profile__header-meta-link-text">jane.doe</span>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="public-profile__header-membership">
                        <section class="public-profile__section public-profile__section--membership">
                            <div class="public-profile__section-content">
                                <div class="membership-badge">
                                    <img src="dist/images/badges/memberships/regular/community.98386aa1.svg" alt="COMMUNITY membership badge">
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <div class="public-profile__layout">
                <div class="public-profile__content">
                    <section class="public-profile__section public-profile__section--bio">
                        <header class="public-profile__section-header">
                            <h2 class="public-profile__section-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-user"></use></svg></span></span> Biography</h2>
                        </header>
                        <div class="public-profile__section-content">
                            <p>Jane is Developer Advocate at <strong>Example Agency</strong> and has built websites with <strong>TYPO3</strong> from small business sites to enterprise platforms. Since 2016 she maintains a site package that agencies use as the starting point for their projects, with the goal to show how to build websites efficiently with <strong>TYPO3</strong>.</p>
                        </div>
                    </section>
                    <section class="public-profile__section public-profile__section--links">
                        <header class="public-profile__section-header">
                            <h2 class="public-profile__section-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-link"></use></svg></span></span> Links</h2>
                        </header>
                        <div class="public-profile__section-content">
                            <div class="public-profile__links">
                                                                    <a class="public-profile-link" href="https://www.example.com/jane-doe" rel="noopener noreferrer" target="_blank">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe-alt"></use></svg></span></span>
                                        <span class="public-profile__link-label">
                                            www.example.com
                                        </span>
                                    </a>
                                                                    <a class="public-profile-link" href="https://x.com/janedoe" rel="noopener noreferrer" target="_blank">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-x"></use></svg></span></span>
                                        <span class="public-profile__link-label">
                                            janedoe
                                        </span>
                                    </a>
                                                                    <a class="public-profile-link" href="https://www.instagram.com/janedoe" rel="noopener noreferrer" target="_blank">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram"></use></svg></span></span>
                                        <span class="public-profile__link-label">
                                            janedoe
                                        </span>
                                    </a>
                                                                    <a class="public-profile-link" href="https://www.linkedin.com/in/janedoe" rel="noopener noreferrer" target="_blank">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin"></use></svg></span></span>
                                        <span class="public-profile__link-label">
                                            janedoe
                                        </span>
                                    </a>
                                                                    <a class="public-profile-link" href="https://github.com/janedoe" rel="noopener noreferrer" target="_blank">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github"></use></svg></span></span>
                                        <span class="public-profile__link-label">
                                            janedoe
                                        </span>
                                    </a>
                                                                    <a class="public-profile-link" href="https://www.youtube.com/@janedoe" rel="noopener noreferrer" target="_blank">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube"></use></svg></span></span>
                                        <span class="public-profile__link-label">
                                            janedoe
                                        </span>
                                    </a>
                                                                    <a class="public-profile-link" href="https://www.example.org/wishlist/jane-doe" rel="noopener noreferrer" target="_blank">
                                        <span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-globe-alt"></use></svg></span></span>
                                        <span class="public-profile__link-label">
                                            www.example.org
                                        </span>
                                    </a>
                                                            </div>
                        </div>
                    </section>
                </div>
                <section class="public-profile__section public-profile__section--certificates">
                    <header class="public-profile__section-header">
                        <h2 class="public-profile__section-title"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-certificate"></use></svg></span></span> Certifications</h2>
                    </header>
                    <div class="public-profile__section-content public-profile__certificates-list">
                                                                                                                                    <div class="public-profile__certification public-profile__certification--active">
                                <div class="public-profile__certification-icon">
                                    <img src="dist/images/badges/certifications/tcci.e34f4715.svg" alt="TYPO3 CMS Certified Integrator badge">
                                </div>
                                <div class="public-profile__certification-content">
                                    <div class="public-profile__certification-title">TYPO3 CMS Certified Integrator</div>
                                    <div class="public-profile__certification-footer">
                                        12/03/2025 - 12/03/2028                                    </div>
                                    <div class="public-profile__certification-years">4 years certified</div>
                                </div>
                                <div class="public-profile__certification-footer certification-timeline certification-timeline--shared-axis" aria-label="TYPO3 CMS Certified Integrator certification timeline">
                                    <div class="progress certification-timeline-progress">
                                        <span class="certification-timeline-today" style="left: 81.7%;" aria-hidden="true"></span>
                                                                                                                                                                            <span class="progress-bar certification-timeline-bar certification-timeline-bar-certified" role="progressbar" style="left: 0.0000%; width: 42.8627%;" title="Certified: 03/12/21 - 03/12/24" aria-label="Certified period"></span>
                                                                                                                                                                            <span class="progress-bar certification-timeline-bar certification-timeline-bar-not-certified" role="progressbar" style="left: 42.8627%; width: 14.2745%;" title="Not certified: 03/12/24 - 03/12/25" aria-label="Not certified period"></span>
                                                                                                                                                                            <span class="progress-bar certification-timeline-bar certification-timeline-bar-certified" role="progressbar" style="left: 57.1373%; width: 42.8627%;" title="Certified: 03/12/25 - 03/12/28" aria-label="Certified period"></span>
                                                                            </div>
                                    <div class="certification-timeline-scale">
                                        <span>2021</span>
                                        <span>2028</span>
                                    </div>
                                </div>
                            </div>
                                                                                                            <div class="public-profile__certification">
                                <div class="public-profile__certification-icon">
                                    <img src="dist/images/badges/certifications/tcce.6c5eac49.svg" alt="TYPO3 CMS Certified Editor badge">
                                </div>
                                <div class="public-profile__certification-content">
                                    <div class="public-profile__certification-title">TYPO3 CMS Certified Editor</div>
                                    <div class="public-profile__certification-footer">
                                                                            </div>
                                    <div class="public-profile__certification-years">2 years certified</div>
                                </div>
                                <div class="public-profile__certification-footer certification-timeline certification-timeline--shared-axis" aria-label="TYPO3 CMS Certified Editor certification timeline">
                                    <div class="progress certification-timeline-progress">
                                        <span class="certification-timeline-today" style="left: 100%;" aria-hidden="true"></span>
                                                                                                                                                                            <span class="progress-bar certification-timeline-bar certification-timeline-bar-certified" role="progressbar" style="left: 0.0000%; width: 45.2012%;" title="Certified: 06/30/22 - 06/29/24" aria-label="Certified period"></span>
                                                                                                                                                                            <span class="progress-bar certification-timeline-bar certification-timeline-bar-not-certified" role="progressbar" style="left: 45.2012%; width: 54.7988%;" title="Not certified: 06/29/24 - 12/01/26" aria-label="Not certified period"></span>
                                                                            </div>
                                    <div class="certification-timeline-scale">
                                        <span>2022</span>
                                        <span>2026</span>
                                    </div>
                                </div>
                            </div>
                                                <div class="certification-timeline-legend" aria-label="Certification timeline legend">
                            <span class="certification-timeline-legend-item certification-timeline-legend-item--current">Certified</span>
                            <span class="certification-timeline-legend-item certification-timeline-legend-item--uncertified">Uncertified</span>
                            <span class="certification-timeline-legend-item certification-timeline-legend-item--today">Today</span>
                        </div>
                    </div>
                </section>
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
