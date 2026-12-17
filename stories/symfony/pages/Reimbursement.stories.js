import { fragment } from '../../helpers.js';

export default {
    title: "Symfony apps/Pages/Reimbursement",
    parameters: {
        layout: 'fullscreen',
        docs: { description: { component: "Whole pages of Reimbursement as the application builds them from the components, with made-up data." }, story: { inline: false, iframeHeight: 900 } },
    },
};

export const MyReimbursements = {
    name: "My reimbursements",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Reimbursement</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">My reimbursements</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Request reimbursement</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Reimbursement detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Payment methods</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Purpose</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                            <h1 class=\"h4\">My Reimbursements</h1>\n                \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    \n            \n                        <main class=\"page-main-content\">\n            <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                    <div class=\"card\" id=\"reimbursements-awaiting-review\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Reimbursements awaiting your review</h3>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Reimbursement</th>\n                            <th>Amount</th>\n                            <th>Submitted by</th>\n                            <th>Submitted at</th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                                                    <tr data-id=\"1187\">\n                                <th data-type=\"title\">\n                                    <a title=\"View: Travel to the Content Team sprint in Berlin\" href=\"#\">\n                                        <strong>#1187</strong> Travel to the Content Team sprint in Berlin\n                                    </a>\n                                </th>\n                                <td>EUR 412.80</td>\n                                <td>Mira Svensson</td>\n                                <td>    <span data-processor=\"localdatetime\" data-value=\"2026-11-27T09:13:00+00:00\">\n        11/27/26, 09:13\n    </span>\n</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-eye\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"View PDF\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View PDF</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr data-id=\"1192\">\n                                <th data-type=\"title\">\n                                    <a title=\"View: Hotel for the Content Team sprint\" href=\"#\">\n                                        <strong>#1192</strong> Hotel for the Content Team sprint\n                                    </a>\n                                </th>\n                                <td>EUR 598.00</td>\n                                <td>Lukas Berger</td>\n                                <td>    <span data-processor=\"localdatetime\" data-value=\"2026-11-29T18:40:00+00:00\">\n        11/29/26, 18:40\n    </span>\n</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-eye\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"View PDF\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View PDF</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                </tbody>\n                    </table>\n                </div>\n            </div>\n        \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    \n            <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                    <div class=\"card\" id=\"reimbursements-rewards\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>You have contribution rewards that you can redeem</h3>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Name</th>\n                            <th>Amount</th>\n                            <th>Budget / Purpose</th>\n                            <th>Valid until</th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                                                    <tr>\n                                <th data-type=\"title\">\n                                    <a title=\"View: Documentation rewrite of the Form Framework\" href=\"#\">Documentation rewrite of the Form Framework</a>\n                                </th>\n                                <td>EUR 500.00</td>\n                                <td>Content Team &gt; Contribution rewards 2026</td>\n                                <td>    <span data-processor=\"localdatetime\" data-value=\"2026-12-31T23:59:00+00:00\">\n        12/31/26, 23:59\n    </span>\n</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"Redeem\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-money-bill\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Redeem</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                </tbody>\n                    </table>\n                </div>\n            </div>\n        \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n    \n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card\" id=\"reimbursements\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <form name=\"reimbursement_filter\" method=\"post\" action=\"#\">\n                            <div class=\"form-inline\">\n                                <div class=\"form-group\">\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"reimbursement_filter_includePaid\" name=\"reimbursement_filter[includePaid]\" value=\"1\">\n                                        <label class=\"form-check-label\" for=\"reimbursement_filter_includePaid\">Show paid</label>\n                                    </div>\n                                </div>\n                                <div class=\"form-group\">\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"reimbursement_filter_includeDeclined\" name=\"reimbursement_filter[includeDeclined]\" value=\"1\">\n                                        <label class=\"form-check-label\" for=\"reimbursement_filter_includeDeclined\">Show declined</label>\n                                    </div>\n                                </div>\n                                <button type=\"submit\" id=\"reimbursement_filter_submit\" name=\"reimbursement_filter[submit]\" class=\"btn-secondary btn\">Apply</button>\n                            </div>\n                        </form>\n                    </div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                            <span class=\"btn-text\">Request Reimbursement</span>\n                        </a>\n                    </div>\n                </div>\n            </div>\n                            <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Reimbursement</th>\n                            <th>State</th>\n                            <th>Amount</th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                                                    <tr data-id=\"1201\">\n                                <th data-type=\"title\">\n                                    <a title=\"View: Train tickets to the TYPO3 Developer Days\" href=\"#\">Train tickets to the TYPO3 Developer Days</a>\n                                </th>\n                                <th>\n                                                                            <span class=\"badge badge-primary\">Submitted</span>\n                                                                    </th>\n                                <td>EUR 238.40</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-eye\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                                                            <a class=\"datatable-action\" title=\"View PDF\" href=\"#\" target=\"_blank\">\n                                            <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">View PDF</span>\n                                        </a>\n                                                                    </td>\n                            </tr>\n                                                    <tr data-id=\"1174\">\n                                <th data-type=\"title\">\n                                    <a title=\"View: Content Team sprint in Berlin\" href=\"#\">Content Team sprint in Berlin</a>\n                                </th>\n                                <th>\n                                                                            <span class=\"badge badge-warning\">Draft</span>\n                                                                    </th>\n                                <td>EUR 655.10</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-eye\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                                                    </td>\n                            </tr>\n                                                    <tr data-id=\"1150\">\n                                <th data-type=\"title\">\n                                    <a title=\"View: Meetup catering October\" href=\"#\">Meetup catering October</a>\n                                </th>\n                                <th>\n                                                                            <span class=\"badge badge-success\">Approved</span>\n                                                                    </th>\n                                <td>EUR 186.25</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-eye\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                                                            <a class=\"datatable-action\" title=\"View PDF\" href=\"#\" target=\"_blank\">\n                                            <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">View PDF</span>\n                                        </a>\n                                                                    </td>\n                            </tr>\n                                                </tbody>\n                    </table>\n                </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The dashboard of the Reimbursement Tool for a budget owner: cards with\n # datatables for the reimbursements to review, the contribution rewards to\n # redeem and the own reimbursements with a filter and a state badge. All\n # data comes from the provider \"example/reimbursement-dashboard\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}My Reimbursements{% endblock %}\n{% block headline %}My Reimbursements{% endblock %}\n{% block body %}\n\n    {% if reimbursementsToApprove|length > 0 %}\n        {% frame %}\n            <div class=\"card\" id=\"reimbursements-awaiting-review\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Reimbursements awaiting your review</h3>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Reimbursement</th>\n                            <th>Amount</th>\n                            <th>Submitted by</th>\n                            <th>Submitted at</th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                        {% for reimbursement in reimbursementsToApprove %}\n                            <tr data-id=\"{{ reimbursement.id }}\">\n                                <th data-type=\"title\">\n                                    <a title=\"View: {{ reimbursement.description }}\" href=\"#\">\n                                        <strong>#{{ reimbursement.id }}</strong> {{ reimbursement.description }}\n                                    </a>\n                                </th>\n                                <td>EUR {{ reimbursement.amount|number_format(2) }}</td>\n                                <td>{{ reimbursement.submittedBy }}</td>\n                                <td>{{ localdatetime(date(reimbursement.submittedAt)) }}</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-eye\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"View PDF\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View PDF</span>\n                                    </a>\n                                </td>\n                            </tr>\n                        {% endfor %}\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n        {% endframe %}\n    {% endif %}\n\n    {% if rewards|length > 0 %}\n        {% frame %}\n            <div class=\"card\" id=\"reimbursements-rewards\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>You have contribution rewards that you can redeem</h3>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Name</th>\n                            <th>Amount</th>\n                            <th>Budget / Purpose</th>\n                            <th>Valid until</th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                        {% for reward in rewards %}\n                            <tr>\n                                <th data-type=\"title\">\n                                    <a title=\"View: {{ reward.name }}\" href=\"#\">{{ reward.name }}</a>\n                                </th>\n                                <td>EUR {{ reward.amount|number_format(2) }}</td>\n                                <td>{{ reward.budget }} > {{ reward.purpose }}</td>\n                                <td>{{ localdatetime(date(reward.validUntil)) }}</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"Redeem\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-money-bill\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Redeem</span>\n                                    </a>\n                                </td>\n                            </tr>\n                        {% endfor %}\n                        </tbody>\n                    </table>\n                </div>\n            </div>\n        {% endframe %}\n    {% endif %}\n\n    {% frame %}\n        <div class=\"card\" id=\"reimbursements\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <form name=\"reimbursement_filter\" method=\"post\" action=\"#\">\n                            <div class=\"form-inline\">\n                                <div class=\"form-group\">\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"reimbursement_filter_includePaid\" name=\"reimbursement_filter[includePaid]\" value=\"1\" />\n                                        <label class=\"form-check-label\" for=\"reimbursement_filter_includePaid\">Show paid</label>\n                                    </div>\n                                </div>\n                                <div class=\"form-group\">\n                                    <div class=\"form-check\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" id=\"reimbursement_filter_includeDeclined\" name=\"reimbursement_filter[includeDeclined]\" value=\"1\" />\n                                        <label class=\"form-check-label\" for=\"reimbursement_filter_includeDeclined\">Show declined</label>\n                                    </div>\n                                </div>\n                                <button type=\"submit\" id=\"reimbursement_filter_submit\" name=\"reimbursement_filter[submit]\" class=\"btn-secondary btn\">Apply</button>\n                            </div>\n                        </form>\n                    </div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                            <span class=\"btn-text\">Request Reimbursement</span>\n                        </a>\n                    </div>\n                </div>\n            </div>\n            {% if reimbursements|length == 0 %}\n                <div class=\"card-body\">\n                    <p class=\"text-center\">You currently have no reimbursement requests.</p>\n                </div>\n            {% else %}\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Reimbursement</th>\n                            <th>State</th>\n                            <th>Amount</th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                        {% for reimbursement in reimbursements %}\n                            <tr data-id=\"{{ reimbursement.id }}\">\n                                <th data-type=\"title\">\n                                    <a title=\"View: {{ reimbursement.description }}\" href=\"#\">{{ reimbursement.description }}</a>\n                                </th>\n                                <th>\n                                    {% if reimbursement.status == 0 %}\n                                        <span class=\"badge badge-warning\">Draft</span>\n                                    {% elseif reimbursement.status == 1 %}\n                                        <span class=\"badge badge-primary\">Submitted</span>\n                                    {% elseif reimbursement.status == 2 %}\n                                        <span class=\"badge badge-success\">Approved</span>\n                                    {% elseif reimbursement.status == 3 %}\n                                        <span class=\"badge badge-success\">Paid</span>\n                                    {% elseif reimbursement.status == 4 %}\n                                        <span class=\"badge badge-danger\">Declined</span>\n                                    {% endif %}\n                                </th>\n                                <td>EUR {{ reimbursement.amount|number_format(2) }}</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-eye\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                    {% if reimbursement.status != 0 %}\n                                        <a class=\"datatable-action\" title=\"View PDF\" href=\"#\" target=\"_blank\">\n                                            <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">View PDF</span>\n                                        </a>\n                                    {% endif %}\n                                </td>\n                            </tr>\n                        {% endfor %}\n                        </tbody>\n                    </table>\n                </div>\n            {% endif %}\n        </div>\n    {% endframe %}\n\n{% endblock %}", "data": "{\n    \"reimbursementsToApprove\": [\n        {\n            \"id\": 1187,\n            \"description\": \"Travel to the Content Team sprint in Berlin\",\n            \"amount\": 412.8,\n            \"submittedBy\": \"Mira Svensson\",\n            \"submittedAt\": \"2026-11-27 09:13\"\n        },\n        {\n            \"id\": 1192,\n            \"description\": \"Hotel for the Content Team sprint\",\n            \"amount\": 598,\n            \"submittedBy\": \"Lukas Berger\",\n            \"submittedAt\": \"2026-11-29 18:40\"\n        }\n    ],\n    \"rewards\": [\n        {\n            \"name\": \"Documentation rewrite of the Form Framework\",\n            \"amount\": 500,\n            \"budget\": \"Content Team\",\n            \"purpose\": \"Contribution rewards 2026\",\n            \"validUntil\": \"2026-12-31 23:59\"\n        }\n    ],\n    \"reimbursements\": [\n        {\n            \"id\": 1201,\n            \"description\": \"Train tickets to the TYPO3 Developer Days\",\n            \"status\": 1,\n            \"amount\": 238.4\n        },\n        {\n            \"id\": 1174,\n            \"description\": \"Content Team sprint in Berlin\",\n            \"status\": 0,\n            \"amount\": 655.1\n        },\n        {\n            \"id\": 1150,\n            \"description\": \"Meetup catering October\",\n            \"status\": 2,\n            \"amount\": 186.25\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Reimbursement</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">My reimbursements</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Request reimbursement</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Reimbursement detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Payment methods</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Purpose</span></a>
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
                                                                <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                            <h1 class="h4">My Reimbursements</h1>
                
                </div>
            </div>
        </div>
    </div>
</div>
                                                    
            
                        <main class="page-main-content">
            <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                    <div class="card" id="reimbursements-awaiting-review">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Reimbursements awaiting your review</h3>
                        </div>
                    </div>
                </div>
                <div class="datatable">
                    <table class="datatable-table">
                        <thead>
                        <tr>
                            <th>Reimbursement</th>
                            <th>Amount</th>
                            <th>Submitted by</th>
                            <th>Submitted at</th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                                                    <tr data-id="1187">
                                <th data-type="title">
                                    <a title="View: Travel to the Content Team sprint in Berlin" href="#">
                                        <strong>#1187</strong> Travel to the Content Team sprint in Berlin
                                    </a>
                                </th>
                                <td>EUR 412.80</td>
                                <td>Mira Svensson</td>
                                <td>    <span data-processor="localdatetime" data-value="2026-11-27T09:13:00+00:00">
        11/27/26, 09:13
    </span>
</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="View" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-eye"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                    </a>
                                    <a class="datatable-action" title="View PDF" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-file-pdf"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View PDF</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr data-id="1192">
                                <th data-type="title">
                                    <a title="View: Hotel for the Content Team sprint" href="#">
                                        <strong>#1192</strong> Hotel for the Content Team sprint
                                    </a>
                                </th>
                                <td>EUR 598.00</td>
                                <td>Lukas Berger</td>
                                <td>    <span data-processor="localdatetime" data-value="2026-11-29T18:40:00+00:00">
        11/29/26, 18:40
    </span>
</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="View" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-eye"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                    </a>
                                    <a class="datatable-action" title="View PDF" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-file-pdf"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View PDF</span>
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
    
            <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                    <div class="card" id="reimbursements-rewards">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>You have contribution rewards that you can redeem</h3>
                        </div>
                    </div>
                </div>
                <div class="datatable">
                    <table class="datatable-table">
                        <thead>
                        <tr>
                            <th>Name</th>
                            <th>Amount</th>
                            <th>Budget / Purpose</th>
                            <th>Valid until</th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                                                    <tr>
                                <th data-type="title">
                                    <a title="View: Documentation rewrite of the Form Framework" href="#">Documentation rewrite of the Form Framework</a>
                                </th>
                                <td>EUR 500.00</td>
                                <td>Content Team &gt; Contribution rewards 2026</td>
                                <td>    <span data-processor="localdatetime" data-value="2026-12-31T23:59:00+00:00">
        12/31/26, 23:59
    </span>
</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="Redeem" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-money-bill"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Redeem</span>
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
    
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card" id="reimbursements">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-title">
                        <form name="reimbursement_filter" method="post" action="#">
                            <div class="form-inline">
                                <div class="form-group">
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="reimbursement_filter_includePaid" name="reimbursement_filter[includePaid]" value="1">
                                        <label class="form-check-label" for="reimbursement_filter_includePaid">Show paid</label>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <div class="form-check">
                                        <input class="form-check-input" type="checkbox" id="reimbursement_filter_includeDeclined" name="reimbursement_filter[includeDeclined]" value="1">
                                        <label class="form-check-label" for="reimbursement_filter_includeDeclined">Show declined</label>
                                    </div>
                                </div>
                                <button type="submit" id="reimbursement_filter_submit" name="reimbursement_filter[submit]" class="btn-secondary btn">Apply</button>
                            </div>
                        </form>
                    </div>
                    <div class="card-header-actions">
                        <a href="#" class="btn btn-sm btn-secondary">
                            <span class="btn-icon"><i class="fa fa-plus"></i></span>
                            <span class="btn-text">Request Reimbursement</span>
                        </a>
                    </div>
                </div>
            </div>
                            <div class="datatable">
                    <table class="datatable-table">
                        <thead>
                        <tr>
                            <th>Reimbursement</th>
                            <th>State</th>
                            <th>Amount</th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                                                    <tr data-id="1201">
                                <th data-type="title">
                                    <a title="View: Train tickets to the TYPO3 Developer Days" href="#">Train tickets to the TYPO3 Developer Days</a>
                                </th>
                                <th>
                                                                            <span class="badge badge-primary">Submitted</span>
                                                                    </th>
                                <td>EUR 238.40</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="View" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-eye"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                    </a>
                                                                            <a class="datatable-action" title="View PDF" href="#" target="_blank">
                                            <span class="datatable-action-icon"><i class="fa fa-file-pdf"></i></span>
                                            <span class="datatable-action-label datatable-visually-hidden">View PDF</span>
                                        </a>
                                                                    </td>
                            </tr>
                                                    <tr data-id="1174">
                                <th data-type="title">
                                    <a title="View: Content Team sprint in Berlin" href="#">Content Team sprint in Berlin</a>
                                </th>
                                <th>
                                                                            <span class="badge badge-warning">Draft</span>
                                                                    </th>
                                <td>EUR 655.10</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="View" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-eye"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                    </a>
                                                                    </td>
                            </tr>
                                                    <tr data-id="1150">
                                <th data-type="title">
                                    <a title="View: Meetup catering October" href="#">Meetup catering October</a>
                                </th>
                                <th>
                                                                            <span class="badge badge-success">Approved</span>
                                                                    </th>
                                <td>EUR 186.25</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="View" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-eye"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                    </a>
                                                                            <a class="datatable-action" title="View PDF" href="#" target="_blank">
                                            <span class="datatable-action-icon"><i class="fa fa-file-pdf"></i></span>
                                            <span class="datatable-action-label datatable-visually-hidden">View PDF</span>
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

export const RequestReimbursement = {
    name: "Request reimbursement",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Reimbursement</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My reimbursements</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Request reimbursement</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Reimbursement detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Payment methods</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Purpose</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                            <h1 class=\"h4\">Request reimbursement</h1>\n                \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    \n            \n                        <main class=\"page-main-content\">\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Helpful Links</h3>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                    <tr>\n                        <td>\n                            <a href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">\n                                Create a reimbursement (contributor)\n                            </a>\n                        </td>\n                    </tr>\n                    <tr>\n                        <td>\n                            <a href=\"#\">\n                                Contact Budget Owner\n                            </a>\n                        </td>\n                    </tr>\n                    </tbody>\n                </table>\n            </div>\n        </div>\n\n        <div class=\"row\">\n                            <div class=\"col\">\n                    <div class=\"card\">\n                        <div class=\"card-header\">\n                            <div class=\"card-header-bar\">\n                                <div class=\"card-header-title\">\n                                    <h3>Regular Reimbursement</h3>\n                                </div>\n                            </div>\n                        </div>\n                        <div class=\"card-body\">\n                            <p>Hand in expenses you paid in advance.</p>\n                        </div>\n                        <div class=\"card-footer\">\n                            <a class=\"btn btn-primary float-end\" href=\"#\">\n                                Create\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                            <div class=\"col\">\n                    <div class=\"card\">\n                        <div class=\"card-header\">\n                            <div class=\"card-header-bar\">\n                                <div class=\"card-header-title\">\n                                    <h3>Direct Reimbursement</h3>\n                                </div>\n                            </div>\n                        </div>\n                        <div class=\"card-body\">\n                            <p>Hand in expenses that need to be paid by the backoffice directly.</p>\n                        </div>\n                        <div class=\"card-footer\">\n                            <a class=\"btn btn-primary float-end\" href=\"#\">\n                                Create\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                    </div>\n\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The start of a new reimbursement in the Reimbursement Tool: a card of\n # helpful links and a card per type of reimbursement with a description\n # and a create button. All data comes from the provider\n # \"example/reimbursement-create\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Request reimbursement{% endblock %}\n{% block headline %}Request reimbursement{% endblock %}\n{% block body %}\n\n    {% frame %}\n        <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Helpful Links</h3>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                    <tr>\n                        <td>\n                            <a href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">\n                                Create a reimbursement (contributor)\n                            </a>\n                        </td>\n                    </tr>\n                    <tr>\n                        <td>\n                            <a href=\"#\">\n                                Contact Budget Owner\n                            </a>\n                        </td>\n                    </tr>\n                    </tbody>\n                </table>\n            </div>\n        </div>\n\n        <div class=\"row\">\n            {% for type, option in options %}\n                <div class=\"col\">\n                    <div class=\"card\">\n                        <div class=\"card-header\">\n                            <div class=\"card-header-bar\">\n                                <div class=\"card-header-title\">\n                                    <h3>{{ option.label }}</h3>\n                                </div>\n                            </div>\n                        </div>\n                        <div class=\"card-body\">\n                            <p>{{ option.description }}</p>\n                        </div>\n                        <div class=\"card-footer\">\n                            <a class=\"btn btn-primary float-end\" href=\"#\">\n                                Create\n                            </a>\n                        </div>\n                    </div>\n                </div>\n            {% endfor %}\n        </div>\n\n    {% endframe %}\n\n{% endblock %}", "data": "{\n    \"options\": {\n        \"reimbursement\": {\n            \"label\": \"Regular Reimbursement\",\n            \"description\": \"Hand in expenses you paid in advance.\"\n        },\n        \"direct_reimbursement\": {\n            \"label\": \"Direct Reimbursement\",\n            \"description\": \"Hand in expenses that need to be paid by the backoffice directly.\"\n        }\n    }\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Reimbursement</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My reimbursements</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Request reimbursement</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Reimbursement detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Payment methods</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Purpose</span></a>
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
                                                                <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                            <h1 class="h4">Request reimbursement</h1>
                
                </div>
            </div>
        </div>
    </div>
</div>
                                                    
            
                        <main class="page-main-content">
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-title">
                        <h3>Helpful Links</h3>
                    </div>
                </div>
            </div>
            <div class="datatable">
                <table class="datatable-table">
                    <tbody>
                    <tr>
                        <td>
                            <a href="#" target="_blank" rel="noopener noreferrer">
                                Create a reimbursement (contributor)
                            </a>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <a href="#">
                                Contact Budget Owner
                            </a>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="row">
                            <div class="col">
                    <div class="card">
                        <div class="card-header">
                            <div class="card-header-bar">
                                <div class="card-header-title">
                                    <h3>Regular Reimbursement</h3>
                                </div>
                            </div>
                        </div>
                        <div class="card-body">
                            <p>Hand in expenses you paid in advance.</p>
                        </div>
                        <div class="card-footer">
                            <a class="btn btn-primary float-end" href="#">
                                Create
                            </a>
                        </div>
                    </div>
                </div>
                            <div class="col">
                    <div class="card">
                        <div class="card-header">
                            <div class="card-header-bar">
                                <div class="card-header-title">
                                    <h3>Direct Reimbursement</h3>
                                </div>
                            </div>
                        </div>
                        <div class="card-body">
                            <p>Hand in expenses that need to be paid by the backoffice directly.</p>
                        </div>
                        <div class="card-footer">
                            <a class="btn btn-primary float-end" href="#">
                                Create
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

export const ReimbursementDetail = {
    name: "Reimbursement detail",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Reimbursement</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My reimbursements</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Request reimbursement</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Reimbursement detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Payment methods</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Purpose</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                            <h1 class=\"h4\">Reimbursement #1174</h1>\n                \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    \n            \n                        <main class=\"page-main-content\">\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                            <div class=\"alert alert-warning\">\n                <div class=\"float-end\">\n                    <small>Lukas Berger\n                        on     <span data-processor=\"localdatetime\" data-value=\"2026-11-27T09:13:00+00:00\">\n        11/27/26, 09:13\n    </span>\n</small>\n                </div>\n                                    <strong>Reimbursement return for re-review</strong><br>\n                                The budget owner has returned this reimbursement to you for re-review with the reason: The receipt of the hotel is missing.\n            </div>\n                            <div class=\"alert alert-info\">\n                <strong>Notice for Budget #12 Content Team</strong><br>\n                Only travel and accommodation costs of the sprint participants are covered. Please hand in your reimbursement within four weeks after the sprint.\n            </div>\n                <div class=\"card\" id=\"reimbursement-information\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\"></div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-primary\">\n                            Send to budget owner\n                        </a>\n                        <a href=\"#\" class=\"btn btn-secondary\">\n                            Edit\n                        </a>\n                        <a href=\"#\" class=\"btn btn-danger\">\n                            Delete\n                        </a>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                    <tr>\n                        <th>Status</th>\n                        <td>\n                            <span class=\"badge badge-warning\">Draft</span>\n                        </td>\n                    </tr>\n                    <tr>\n                        <th>Description</th>\n                        <td>Content Team sprint in Berlin</td>\n                    </tr>\n                    <tr>\n                        <th>Budget</th>\n                        <td>#12 Content Team</td>\n                    </tr>\n                    <tr>\n                        <th>Purpose</th>\n                        <td>Sprint Berlin</td>\n                    </tr>\n                    <tr>\n                        <th>\n                            To be paid to\n                        </th>\n                        <td>Jane Doe</td>\n                    </tr>\n                    <tr>\n                        <th>Payment via</th>\n                        <td>Bank transfer (IBAN)</td>\n                    </tr>\n                    <tr>\n                        <th>IBAN</th>\n                        <td>DE89370400440532013000</td>\n                    </tr>\n                    <tr>\n                        <th>BIC</th>\n                        <td>COBADEFFXXX</td>\n                    </tr>\n                    <tr>\n                        <th>Address</th>\n                        <td>Jane Doe<br>\nMusterstraße 12<br>\n10115 Berlin<br>\nGermany</td>\n                    </tr>\n                    </tbody><tbody>\n                </tbody></table>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <h3>Expenses</h3>\n        <div class=\"card\" id=\"reimbursement-expenses\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-success\">\n                            Add receipt\n                        </a>\n                        <a href=\"#\" class=\"btn btn-success\">\n                            Add driven kilometers\n                        </a>\n                    </div>\n                </div>\n            </div>\n                            <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th scope=\"col\" colspan=\"2\">Name</th>\n                            <th scope=\"col\">Amount</th>\n                            <th scope=\"col\">Amount in Euro</th>\n                            <th scope=\"col\"></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                                                    <tr data-id=\"3301\">\n                                <th data-type=\"icon\">\n                                                                            <i class=\"fa fa-receipt\" title=\"This is a receipt expense\"></i>\n                                                                    </th>\n                                <th data-type=\"title\">Train Düsseldorf – Berlin</th>\n                                <td>\n                                                                            EUR 129.90\n                                                                    </td>\n                                <td>EUR 129.90</td>\n                                <td>    <span data-processor=\"localdate\" data-value=\"2026-11-18T00:00:00+00:00\">\n        11/18/26\n    </span>\n</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View receipt\" href=\"#\" target=\"_blank\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Update\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-edit\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Update</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-trash\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr data-id=\"3302\">\n                                <th data-type=\"icon\">\n                                                                            <i class=\"fa fa-receipt\" title=\"This is a receipt expense\"></i>\n                                                                    </th>\n                                <th data-type=\"title\">Hotel Berlin</th>\n                                <td>\n                                                                            EUR 387.00\n                                                                    </td>\n                                <td>EUR 387.00</td>\n                                <td>    <span data-processor=\"localdate\" data-value=\"2026-11-21T00:00:00+00:00\">\n        11/21/26\n    </span>\n</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View receipt\" href=\"#\" target=\"_blank\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Update\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-edit\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Update</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-trash\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr data-id=\"3303\">\n                                <th data-type=\"icon\">\n                                                                            <i class=\"fa fa-car\" title=\"This is a kilometer expense\"></i>\n                                                                    </th>\n                                <th data-type=\"title\">Drive to the train station</th>\n                                <td>\n                                                                            46 km\n                                                                    </td>\n                                <td>EUR 13.80</td>\n                                <td>    <span data-processor=\"localdate\" data-value=\"2026-11-18T00:00:00+00:00\">\n        11/18/26\n    </span>\n</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View receipt\" href=\"#\" target=\"_blank\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Update\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-edit\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Update</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-trash\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr data-id=\"3304\">\n                                <th data-type=\"icon\">\n                                                                            <i class=\"fa fa-receipt\" title=\"This is a receipt expense\"></i>\n                                                                    </th>\n                                <th data-type=\"title\">Co-working day pass</th>\n                                <td>\n                                                                            CHF 118.00\n                                                                    </td>\n                                <td>EUR 124.40</td>\n                                <td>    <span data-processor=\"localdate\" data-value=\"2026-11-20T00:00:00+00:00\">\n        11/20/26\n    </span>\n</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View receipt\" href=\"#\" target=\"_blank\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Update\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-edit\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Update</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-trash\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                <tr>\n                            <td colspan=\"3\"><strong>Total</strong></td>\n                            <td><strong>EUR 655.10 *</strong></td>\n                            <td></td>\n                            <td></td>\n                        </tr>\n                        </tbody>\n                    </table>\n                </div>\n                <div class=\"card-footer\">\n                    <small>\n                        * Currency conversion done according to the currency rates on the date of expense with the\n                        <a href=\"https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html\" target=\"_blank\" rel=\"noopener nofollow\">European Central Bank</a>.\n                    </small>\n                </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <section class=\"timeline\" id=\"reimbursement-history\" aria-labelledby=\"reimbursement-history-title\">\n            <header class=\"timeline-header\">\n                <h2 class=\"detail-section-title\" id=\"reimbursement-history-title\">History <span class=\"detail-count\">4</span></h2>\n            </header>\n            <ol class=\"timeline-list\">\n                <li class=\"timeline-entry\">\n                    <span class=\"timeline-icon timeline-icon-warning\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-triangle\"></use></svg></span></span></span>\n                    <div class=\"timeline-body\">\n                        <p class=\"timeline-line\">\n                            <strong class=\"timeline-name\">Reimbursement return for re-review</strong>\n                            <span class=\"timeline-event\">by Lukas Berger</span>\n                            <time class=\"timeline-time\" datetime=\"2026-11-27T09:13:00+00:00\"><span data-processor=\"localdatetime\" data-value=\"2026-11-27T09:13:00+00:00\">11/27/26, 09:13</span></time>\n                        </p>\n                        <p class=\"timeline-text\">The budget owner has returned this reimbursement to you for re-review with the reason: The receipt of the hotel is missing.</p>\n                    </div>\n                </li>\n                <li class=\"timeline-entry\">\n                    <span class=\"timeline-icon timeline-icon-success\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-check\"></use></svg></span></span></span>\n                    <div class=\"timeline-body\">\n                        <p class=\"timeline-line\">\n                            <strong class=\"timeline-name\">Reimbursement submitted</strong>\n                            <span class=\"timeline-event\">by Jane Doe</span>\n                            <time class=\"timeline-time\" datetime=\"2026-11-25T17:02:00+00:00\"><span data-processor=\"localdatetime\" data-value=\"2026-11-25T17:02:00+00:00\">11/25/26, 17:02</span></time>\n                        </p>\n                        <p class=\"timeline-text\">This reimbursement was submitted by the owner</p>\n                    </div>\n                </li>\n                <li class=\"timeline-entry\">\n                    <span class=\"timeline-icon timeline-icon-info\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-info\"></use></svg></span></span></span>\n                    <div class=\"timeline-body\">\n                        <p class=\"timeline-line\">\n                            <strong class=\"timeline-name\">Expense added</strong>\n                            <span class=\"timeline-event\">by Jane Doe</span>\n                            <time class=\"timeline-time\" datetime=\"2026-11-25T16:58:00+00:00\"><span data-processor=\"localdatetime\" data-value=\"2026-11-25T16:58:00+00:00\">11/25/26, 16:58</span></time>\n                        </p>\n                        <p class=\"timeline-text\">The expense \"Co-working day pass\" was added</p>\n                    </div>\n                </li>\n                <li class=\"timeline-entry\">\n                    <span class=\"timeline-icon timeline-icon-info\" aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-info\"></use></svg></span></span></span>\n                    <div class=\"timeline-body\">\n                        <p class=\"timeline-line\">\n                            <strong class=\"timeline-name\">Reimbursement created</strong>\n                            <span class=\"timeline-event\">by Jane Doe</span>\n                            <time class=\"timeline-time\" datetime=\"2026-11-24T08:55:00+00:00\"><span data-processor=\"localdatetime\" data-value=\"2026-11-24T08:55:00+00:00\">11/24/26, 08:55</span></time>\n                        </p>\n                        <p class=\"timeline-text\">The reimbursement was created</p>\n                    </div>\n                </li>\n            </ol>\n        </section>\n    </div>\n</div>\n\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # A reimbursement in the Reimbursement Tool as its owner sees it after the\n # budget owner returned it: the last entry of the history as an alert, the\n # notice of the budget, a card with the actions and the details, the\n # expenses with their total and the history as a message list. All data\n # comes from the provider \"example/reimbursement-view\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Reimbursement #{{ reimbursement.id }}{% endblock %}\n{% block headline %}Reimbursement #{{ reimbursement.id }}{% endblock %}\n{% block body %}\n\n    {% frame %}\n        {% if reimbursement.comments|length > 0 %}\n            <div class=\"alert alert-{{ reimbursement.comments|first.type }}\">\n                <div class=\"float-end\">\n                    <small>{{ reimbursement.comments|first.user }}\n                        on {{ localdatetime(date(reimbursement.comments|first.createdAt)) }}</small>\n                </div>\n                {% if reimbursement.comments|first.title is not null %}\n                    <strong>{{ reimbursement.comments|first.title }}</strong><br>\n                {% endif %}\n                {{ reimbursement.comments|first.text }}\n            </div>\n        {% endif %}\n        {% if reimbursement.budgetConditions != null %}\n            <div class=\"alert alert-info\">\n                <strong>Notice for Budget {{ reimbursement.budget }}</strong><br>\n                {{ reimbursement.budgetConditions }}\n            </div>\n        {% endif %}\n        <div class=\"card\" id=\"reimbursement-information\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\"></div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-primary\">\n                            Send to budget owner\n                        </a>\n                        <a href=\"#\" class=\"btn btn-secondary\">\n                            Edit\n                        </a>\n                        <a href=\"#\" class=\"btn btn-danger\">\n                            Delete\n                        </a>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                    <tr>\n                        <th>Status</th>\n                        <td>\n                            <span class=\"badge badge-warning\">Draft</span>\n                        </td>\n                    </tr>\n                    <tr>\n                        <th>Description</th>\n                        <td>{{ reimbursement.description }}</td>\n                    </tr>\n                    <tr>\n                        <th>Budget</th>\n                        <td>{{ reimbursement.budget }}</td>\n                    </tr>\n                    <tr>\n                        <th>Purpose</th>\n                        <td>{{ reimbursement.purpose }}</td>\n                    </tr>\n                    <tr>\n                        <th>\n                            To be paid to\n                        </th>\n                        <td>{{ reimbursement.ownerRealName }}</td>\n                    </tr>\n                    <tr>\n                        <th>Payment via</th>\n                        <td>{{ reimbursement.paymentMethod.typeString }}</td>\n                    </tr>\n                    <tr>\n                        <th>IBAN</th>\n                        <td>{{ reimbursement.paymentMethod.iban }}</td>\n                    </tr>\n                    <tr>\n                        <th>BIC</th>\n                        <td>{{ reimbursement.paymentMethod.bic }}</td>\n                    </tr>\n                    <tr>\n                        <th>Address</th>\n                        <td>{{ reimbursement.address|nl2br }}</td>\n                    </tr>\n                    <tbody>\n                </table>\n            </div>\n        </div>\n    {% endframe %}\n\n    {% frame %}\n        <h3>Expenses</h3>\n        <div class=\"card\" id=\"reimbursement-expenses\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-success\">\n                            Add receipt\n                        </a>\n                        <a href=\"#\" class=\"btn btn-success\">\n                            Add driven kilometers\n                        </a>\n                    </div>\n                </div>\n            </div>\n            {% if reimbursement.expenses|length == 0 %}\n                <div class=\"card-body\">\n                    <p class=\"text-center\">You have not added any expenses yet.</p>\n                </div>\n            {% else %}\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th scope=\"col\" colspan=\"2\">Name</th>\n                            <th scope=\"col\">Amount</th>\n                            <th scope=\"col\">Amount in Euro</th>\n                            <th scope=\"col\"></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                        {% for expense in reimbursement.expenses %}\n                            <tr data-id=\"{{ expense.id }}\">\n                                <th data-type=\"icon\">\n                                    {% if expense.kiloMeters is not null %}\n                                        <i class=\"fa fa-car\" title=\"This is a kilometer expense\"></i>\n                                    {% else %}\n                                        <i class=\"fa fa-receipt\" title=\"This is a receipt expense\"></i>\n                                    {% endif %}\n                                </th>\n                                <th data-type=\"title\">{{ expense.name }}</th>\n                                <td>\n                                    {% if expense.kiloMeters is not null %}\n                                        {{ expense.kiloMeters }} km\n                                    {% else %}\n                                        {{ expense.currency }} {{ expense.amount|number_format(2) }}\n                                    {% endif %}\n                                </td>\n                                <td>EUR {{ expense.amountInEuro|number_format(2) }}</td>\n                                <td>{{ localdate(date(expense.expenseDate)) }}</td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"View receipt\" href=\"#\" target=\"_blank\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Update\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-edit\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Update</span>\n                                    </a>\n                                    <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                        <span class=\"datatable-action-icon\"><i class=\"fa fa-trash\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                    </a>\n                                </td>\n                            </tr>\n                        {% endfor %}\n                        <tr>\n                            <td colspan=\"3\"><strong>Total</strong></td>\n                            <td><strong>EUR {{ reimbursement.total|number_format(2) }} *</strong></td>\n                            <td></td>\n                            <td></td>\n                        </tr>\n                        </tbody>\n                    </table>\n                </div>\n                <div class=\"card-footer\">\n                    <small>\n                        * Currency conversion done according to the currency rates on the date of expense with the\n                        <a href=\"https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html\" target=\"_blank\" rel=\"noopener nofollow\">European Central Bank</a>.\n                    </small>\n                </div>\n            {% endif %}\n        </div>\n    {% endframe %}\n\n    {% frame %}\n        <section class=\"detail-section timeline\" id=\"reimbursement-history\" aria-labelledby=\"reimbursement-history-title\">\n            <header class=\"timeline-header\">\n                <h2 class=\"detail-section-title\" id=\"reimbursement-history-title\">History <span class=\"detail-count\">{{ reimbursement.comments|length }}</span></h2>\n            </header>\n            {% if reimbursement.comments|length == 0 %}\n                <p class=\"detail-empty\">Nothing has happened yet.</p>\n            {% else %}\n                <ol class=\"timeline-list\">\n                    {% for comment in reimbursement.comments %}\n                        <li class=\"timeline-entry\">\n                            <span class=\"timeline-icon timeline-icon-{{ comment.type }}\" aria-hidden=\"true\">{{ icon({ success: 'actions-check', warning: 'actions-exclamation-triangle', danger: 'actions-close' }[comment.type] ?? 'actions-info') }}</span>\n                            <div class=\"timeline-body\">\n                                <p class=\"timeline-line\">\n                                    {% if comment.title is not null %}\n                                        <strong class=\"timeline-name\">{{ comment.title }}</strong>\n                                    {% endif %}\n                                    <span class=\"timeline-event\">by {{ comment.user }}</span>\n                                    <time class=\"timeline-time\" datetime=\"{{ comment.createdAt|date('c') }}\">{{ localdatetime(comment.createdAt) }}</time>\n                                </p>\n                                {% if comment.title is not null and comment.text is not empty %}\n                                    <p class=\"timeline-text\">{{ comment.text }}</p>\n                                {% endif %}\n                            </div>\n                        </li>\n                    {% endfor %}\n                </ol>\n            {% endif %}\n        </section>\n    {% endframe %}\n\n{% endblock %}", "data": "{\n    \"reimbursement\": {\n        \"id\": 1174,\n        \"description\": \"Content Team sprint in Berlin\",\n        \"budget\": \"#12 Content Team\",\n        \"budgetConditions\": \"Only travel and accommodation costs of the sprint participants are covered. Please hand in your reimbursement within four weeks after the sprint.\",\n        \"purpose\": \"Sprint Berlin\",\n        \"ownerRealName\": \"Jane Doe\",\n        \"paymentMethod\": {\n            \"typeString\": \"Bank transfer (IBAN)\",\n            \"iban\": \"DE89370400440532013000\",\n            \"bic\": \"COBADEFFXXX\"\n        },\n        \"address\": \"Jane Doe\\nMusterstraße 12\\n10115 Berlin\\nGermany\",\n        \"expenses\": [\n            {\n                \"id\": 3301,\n                \"name\": \"Train Düsseldorf – Berlin\",\n                \"kiloMeters\": null,\n                \"currency\": \"EUR\",\n                \"amount\": 129.9,\n                \"amountInEuro\": 129.9,\n                \"expenseDate\": \"2026-11-18\"\n            },\n            {\n                \"id\": 3302,\n                \"name\": \"Hotel Berlin\",\n                \"kiloMeters\": null,\n                \"currency\": \"EUR\",\n                \"amount\": 387,\n                \"amountInEuro\": 387,\n                \"expenseDate\": \"2026-11-21\"\n            },\n            {\n                \"id\": 3303,\n                \"name\": \"Drive to the train station\",\n                \"kiloMeters\": 46,\n                \"currency\": \"EUR\",\n                \"amount\": 13.8,\n                \"amountInEuro\": 13.8,\n                \"expenseDate\": \"2026-11-18\"\n            },\n            {\n                \"id\": 3304,\n                \"name\": \"Co-working day pass\",\n                \"kiloMeters\": null,\n                \"currency\": \"CHF\",\n                \"amount\": 118,\n                \"amountInEuro\": 124.4,\n                \"expenseDate\": \"2026-11-20\"\n            }\n        ],\n        \"total\": 655.1,\n        \"comments\": [\n            {\n                \"type\": \"warning\",\n                \"createdAt\": \"2026-11-27 09:13\",\n                \"user\": \"Lukas Berger\",\n                \"title\": \"Reimbursement return for re-review\",\n                \"text\": \"The budget owner has returned this reimbursement to you for re-review with the reason: The receipt of the hotel is missing.\"\n            },\n            {\n                \"type\": \"success\",\n                \"createdAt\": \"2026-11-25 17:02\",\n                \"user\": \"Jane Doe\",\n                \"title\": \"Reimbursement submitted\",\n                \"text\": \"This reimbursement was submitted by the owner\"\n            },\n            {\n                \"type\": \"info\",\n                \"createdAt\": \"2026-11-25 16:58\",\n                \"user\": \"Jane Doe\",\n                \"title\": \"Expense added\",\n                \"text\": \"The expense \\\"Co-working day pass\\\" was added\"\n            },\n            {\n                \"type\": \"info\",\n                \"createdAt\": \"2026-11-24 08:55\",\n                \"user\": \"Jane Doe\",\n                \"title\": \"Reimbursement created\",\n                \"text\": \"The reimbursement was created\"\n            }\n        ]\n    }\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Reimbursement</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My reimbursements</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Request reimbursement</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Reimbursement detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Payment methods</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Purpose</span></a>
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
                                                                <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                            <h1 class="h4">Reimbursement #1174</h1>
                
                </div>
            </div>
        </div>
    </div>
</div>
                                                    
            
                        <main class="page-main-content">
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                            <div class="alert alert-warning">
                <div class="float-end">
                    <small>Lukas Berger
                        on     <span data-processor="localdatetime" data-value="2026-11-27T09:13:00+00:00">
        11/27/26, 09:13
    </span>
</small>
                </div>
                                    <strong>Reimbursement return for re-review</strong><br>
                                The budget owner has returned this reimbursement to you for re-review with the reason: The receipt of the hotel is missing.
            </div>
                            <div class="alert alert-info">
                <strong>Notice for Budget #12 Content Team</strong><br>
                Only travel and accommodation costs of the sprint participants are covered. Please hand in your reimbursement within four weeks after the sprint.
            </div>
                <div class="card" id="reimbursement-information">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-title"></div>
                    <div class="card-header-actions">
                        <a href="#" class="btn btn-primary">
                            Send to budget owner
                        </a>
                        <a href="#" class="btn btn-secondary">
                            Edit
                        </a>
                        <a href="#" class="btn btn-danger">
                            Delete
                        </a>
                    </div>
                </div>
            </div>
            <div class="datatable">
                <table class="datatable-table">
                    <tbody>
                    <tr>
                        <th>Status</th>
                        <td>
                            <span class="badge badge-warning">Draft</span>
                        </td>
                    </tr>
                    <tr>
                        <th>Description</th>
                        <td>Content Team sprint in Berlin</td>
                    </tr>
                    <tr>
                        <th>Budget</th>
                        <td>#12 Content Team</td>
                    </tr>
                    <tr>
                        <th>Purpose</th>
                        <td>Sprint Berlin</td>
                    </tr>
                    <tr>
                        <th>
                            To be paid to
                        </th>
                        <td>Jane Doe</td>
                    </tr>
                    <tr>
                        <th>Payment via</th>
                        <td>Bank transfer (IBAN)</td>
                    </tr>
                    <tr>
                        <th>IBAN</th>
                        <td>DE89370400440532013000</td>
                    </tr>
                    <tr>
                        <th>BIC</th>
                        <td>COBADEFFXXX</td>
                    </tr>
                    <tr>
                        <th>Address</th>
                        <td>Jane Doe<br>
Musterstraße 12<br>
10115 Berlin<br>
Germany</td>
                    </tr>
                    </tbody><tbody>
                </tbody></table>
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
                                                <h3>Expenses</h3>
        <div class="card" id="reimbursement-expenses">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-actions">
                        <a href="#" class="btn btn-success">
                            Add receipt
                        </a>
                        <a href="#" class="btn btn-success">
                            Add driven kilometers
                        </a>
                    </div>
                </div>
            </div>
                            <div class="datatable">
                    <table class="datatable-table">
                        <thead>
                        <tr>
                            <th scope="col" colspan="2">Name</th>
                            <th scope="col">Amount</th>
                            <th scope="col">Amount in Euro</th>
                            <th scope="col"></th>
                        </tr>
                        </thead>
                        <tbody>
                                                    <tr data-id="3301">
                                <th data-type="icon">
                                                                            <i class="fa fa-receipt" title="This is a receipt expense"></i>
                                                                    </th>
                                <th data-type="title">Train Düsseldorf – Berlin</th>
                                <td>
                                                                            EUR 129.90
                                                                    </td>
                                <td>EUR 129.90</td>
                                <td>    <span data-processor="localdate" data-value="2026-11-18T00:00:00+00:00">
        11/18/26
    </span>
</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="View receipt" href="#" target="_blank">
                                        <span class="datatable-action-icon"><i class="fa fa-file-pdf"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                    </a>
                                    <a class="datatable-action" title="Update" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-edit"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Update</span>
                                    </a>
                                    <a class="datatable-action" title="Delete" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-trash"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Delete</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr data-id="3302">
                                <th data-type="icon">
                                                                            <i class="fa fa-receipt" title="This is a receipt expense"></i>
                                                                    </th>
                                <th data-type="title">Hotel Berlin</th>
                                <td>
                                                                            EUR 387.00
                                                                    </td>
                                <td>EUR 387.00</td>
                                <td>    <span data-processor="localdate" data-value="2026-11-21T00:00:00+00:00">
        11/21/26
    </span>
</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="View receipt" href="#" target="_blank">
                                        <span class="datatable-action-icon"><i class="fa fa-file-pdf"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                    </a>
                                    <a class="datatable-action" title="Update" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-edit"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Update</span>
                                    </a>
                                    <a class="datatable-action" title="Delete" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-trash"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Delete</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr data-id="3303">
                                <th data-type="icon">
                                                                            <i class="fa fa-car" title="This is a kilometer expense"></i>
                                                                    </th>
                                <th data-type="title">Drive to the train station</th>
                                <td>
                                                                            46 km
                                                                    </td>
                                <td>EUR 13.80</td>
                                <td>    <span data-processor="localdate" data-value="2026-11-18T00:00:00+00:00">
        11/18/26
    </span>
</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="View receipt" href="#" target="_blank">
                                        <span class="datatable-action-icon"><i class="fa fa-file-pdf"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                    </a>
                                    <a class="datatable-action" title="Update" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-edit"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Update</span>
                                    </a>
                                    <a class="datatable-action" title="Delete" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-trash"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Delete</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr data-id="3304">
                                <th data-type="icon">
                                                                            <i class="fa fa-receipt" title="This is a receipt expense"></i>
                                                                    </th>
                                <th data-type="title">Co-working day pass</th>
                                <td>
                                                                            CHF 118.00
                                                                    </td>
                                <td>EUR 124.40</td>
                                <td>    <span data-processor="localdate" data-value="2026-11-20T00:00:00+00:00">
        11/20/26
    </span>
</td>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="View receipt" href="#" target="_blank">
                                        <span class="datatable-action-icon"><i class="fa fa-file-pdf"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">View</span>
                                    </a>
                                    <a class="datatable-action" title="Update" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-edit"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Update</span>
                                    </a>
                                    <a class="datatable-action" title="Delete" href="#">
                                        <span class="datatable-action-icon"><i class="fa fa-trash"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Delete</span>
                                    </a>
                                </td>
                            </tr>
                                                <tr>
                            <td colspan="3"><strong>Total</strong></td>
                            <td><strong>EUR 655.10 *</strong></td>
                            <td></td>
                            <td></td>
                        </tr>
                        </tbody>
                    </table>
                </div>
                <div class="card-footer">
                    <small>
                        * Currency conversion done according to the currency rates on the date of expense with the
                        <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" target="_blank" rel="noopener nofollow">European Central Bank</a>.
                    </small>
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
                                                <section class="timeline" id="reimbursement-history" aria-labelledby="reimbursement-history-title">
            <header class="timeline-header">
                <h2 class="detail-section-title" id="reimbursement-history-title">History <span class="detail-count">4</span></h2>
            </header>
            <ol class="timeline-list">
                <li class="timeline-entry">
                    <span class="timeline-icon timeline-icon-warning" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-exclamation-triangle"></use></svg></span></span></span>
                    <div class="timeline-body">
                        <p class="timeline-line">
                            <strong class="timeline-name">Reimbursement return for re-review</strong>
                            <span class="timeline-event">by Lukas Berger</span>
                            <time class="timeline-time" datetime="2026-11-27T09:13:00+00:00"><span data-processor="localdatetime" data-value="2026-11-27T09:13:00+00:00">11/27/26, 09:13</span></time>
                        </p>
                        <p class="timeline-text">The budget owner has returned this reimbursement to you for re-review with the reason: The receipt of the hotel is missing.</p>
                    </div>
                </li>
                <li class="timeline-entry">
                    <span class="timeline-icon timeline-icon-success" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-check"></use></svg></span></span></span>
                    <div class="timeline-body">
                        <p class="timeline-line">
                            <strong class="timeline-name">Reimbursement submitted</strong>
                            <span class="timeline-event">by Jane Doe</span>
                            <time class="timeline-time" datetime="2026-11-25T17:02:00+00:00"><span data-processor="localdatetime" data-value="2026-11-25T17:02:00+00:00">11/25/26, 17:02</span></time>
                        </p>
                        <p class="timeline-text">This reimbursement was submitted by the owner</p>
                    </div>
                </li>
                <li class="timeline-entry">
                    <span class="timeline-icon timeline-icon-info" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-info"></use></svg></span></span></span>
                    <div class="timeline-body">
                        <p class="timeline-line">
                            <strong class="timeline-name">Expense added</strong>
                            <span class="timeline-event">by Jane Doe</span>
                            <time class="timeline-time" datetime="2026-11-25T16:58:00+00:00"><span data-processor="localdatetime" data-value="2026-11-25T16:58:00+00:00">11/25/26, 16:58</span></time>
                        </p>
                        <p class="timeline-text">The expense "Co-working day pass" was added</p>
                    </div>
                </li>
                <li class="timeline-entry">
                    <span class="timeline-icon timeline-icon-info" aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-info"></use></svg></span></span></span>
                    <div class="timeline-body">
                        <p class="timeline-line">
                            <strong class="timeline-name">Reimbursement created</strong>
                            <span class="timeline-event">by Jane Doe</span>
                            <time class="timeline-time" datetime="2026-11-24T08:55:00+00:00"><span data-processor="localdatetime" data-value="2026-11-24T08:55:00+00:00">11/24/26, 08:55</span></time>
                        </p>
                        <p class="timeline-text">The reimbursement was created</p>
                    </div>
                </li>
            </ol>
        </section>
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

export const PaymentMethods = {
    name: "Payment methods",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Reimbursement</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My reimbursements</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Request reimbursement</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Reimbursement detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Payment methods</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Purpose</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                            <h1 class=\"h4\">Payment Methods</h1>\n                \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    \n            \n                        <main class=\"page-main-content\">\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Payment methods</h3>\n                    </div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                            Add payment method\n                        </a>\n                    </div>\n                </div>\n            </div>\n                            <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Type</th>\n                            <th>Data</th>\n                            <th></th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                                                    <tr data-id=\"41\">\n                                <th>Bank transfer (IBAN)</th>\n                                <td>\n                                                                            DE89370400440532013000\n                                                                    </td>\n                                <td>\n                                                                            <span class=\"badge badge-success\">Preferred payment method</span>\n                                                                    </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                                                    </td>\n                            </tr>\n                                                    <tr data-id=\"57\">\n                                <th>Paypal</th>\n                                <td>\n                                                                            jane.doe@example.com\n                                                                    </td>\n                                <td>\n                                                                    </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                                                            <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><i class=\"fa fa-trash\"></i></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                        </a>\n                                                                    </td>\n                            </tr>\n                                                    <tr data-id=\"63\">\n                                <th>Custom payment method</th>\n                                <td>\n                                                                            Equity Bank Kenya, 0180293746512, Jane Doe\n                                                                    </td>\n                                <td>\n                                                                    </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                                                            <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><i class=\"fa fa-trash\"></i></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                        </a>\n                                                                    </td>\n                            </tr>\n                                                </tbody>\n                    </table>\n                </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The payment methods of a user in the Reimbursement Tool: a card with an\n # action in its header and a datatable with the type, the data, the\n # preferred method as a badge and a delete action. All data comes from the\n # provider \"example/reimbursement-payment-methods\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Payment Methods{% endblock %}\n{% block headline %}Payment Methods{% endblock %}\n{% block body %}\n\n    {% frame %}\n        <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Payment methods</h3>\n                    </div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                            Add payment method\n                        </a>\n                    </div>\n                </div>\n            </div>\n            {% if paymentMethods|length == 0 %}\n                <div class=\"card-body\">\n                    <p class=\"text-center\">There are currently no payment methods.</p>\n                </div>\n            {% else %}\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Type</th>\n                            <th>Data</th>\n                            <th></th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                        {% for method in paymentMethods %}\n                            <tr data-id=\"{{ method.id }}\">\n                                <th>{{ method.typeString }}</th>\n                                <td>\n                                    {% if method.type == 1 %}\n                                        {{ method.iban }}\n                                    {% elseif method.type == 2 %}\n                                        {{ method.paypalEmail }}\n                                    {% elseif method.type == 3 %}\n                                        {{ method.bankName }}, {{ method.accountNumber }}, {{ method.accountHolder }}\n                                    {% endif %}\n                                </td>\n                                <td>\n                                    {% if method.prefered %}\n                                        <span class=\"badge badge-success\">Preferred payment method</span>\n                                    {% endif %}\n                                </td>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    {% if not method.prefered %}\n                                        <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                            <span class=\"datatable-action-icon\"><i class=\"fa fa-trash\"></i></span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                        </a>\n                                    {% endif %}\n                                </td>\n                            </tr>\n                        {% endfor %}\n                        </tbody>\n                    </table>\n                </div>\n            {% endif %}\n        </div>\n    {% endframe %}\n\n{% endblock %}", "data": "{\n    \"paymentMethods\": [\n        {\n            \"id\": 41,\n            \"type\": 1,\n            \"typeString\": \"Bank transfer (IBAN)\",\n            \"iban\": \"DE89370400440532013000\",\n            \"prefered\": true\n        },\n        {\n            \"id\": 57,\n            \"type\": 2,\n            \"typeString\": \"Paypal\",\n            \"paypalEmail\": \"jane.doe@example.com\",\n            \"prefered\": false\n        },\n        {\n            \"id\": 63,\n            \"type\": 3,\n            \"typeString\": \"Custom payment method\",\n            \"bankName\": \"Equity Bank Kenya\",\n            \"accountNumber\": \"0180293746512\",\n            \"accountHolder\": \"Jane Doe\",\n            \"prefered\": false\n        }\n    ]\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Reimbursement</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My reimbursements</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Request reimbursement</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Reimbursement detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Payment methods</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Purpose</span></a>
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
                                                                <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                            <h1 class="h4">Payment Methods</h1>
                
                </div>
            </div>
        </div>
    </div>
</div>
                                                    
            
                        <main class="page-main-content">
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-title">
                        <h3>Payment methods</h3>
                    </div>
                    <div class="card-header-actions">
                        <a href="#" class="btn btn-sm btn-secondary">
                            Add payment method
                        </a>
                    </div>
                </div>
            </div>
                            <div class="datatable">
                    <table class="datatable-table">
                        <thead>
                        <tr>
                            <th>Type</th>
                            <th>Data</th>
                            <th></th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                                                    <tr data-id="41">
                                <th>Bank transfer (IBAN)</th>
                                <td>
                                                                            DE89370400440532013000
                                                                    </td>
                                <td>
                                                                            <span class="badge badge-success">Preferred payment method</span>
                                                                    </td>
                                <td data-type="actions" data-label="Actions">
                                                                    </td>
                            </tr>
                                                    <tr data-id="57">
                                <th>Paypal</th>
                                <td>
                                                                            jane.doe@example.com
                                                                    </td>
                                <td>
                                                                    </td>
                                <td data-type="actions" data-label="Actions">
                                                                            <a class="datatable-action" title="Delete" href="#">
                                            <span class="datatable-action-icon"><i class="fa fa-trash"></i></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Delete</span>
                                        </a>
                                                                    </td>
                            </tr>
                                                    <tr data-id="63">
                                <th>Custom payment method</th>
                                <td>
                                                                            Equity Bank Kenya, 0180293746512, Jane Doe
                                                                    </td>
                                <td>
                                                                    </td>
                                <td data-type="actions" data-label="Actions">
                                                                            <a class="datatable-action" title="Delete" href="#">
                                            <span class="datatable-action-icon"><i class="fa fa-trash"></i></span>
                                            <span class="datatable-action-label datatable-visually-hidden">Delete</span>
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

export const BudgetList = {
    name: "Budget list",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Reimbursement</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My reimbursements</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Request reimbursement</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Reimbursement detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Payment methods</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Budget list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Purpose</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                            <h1 class=\"h4\">Budget List</h1>\n                \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    \n            \n                        <main class=\"page-main-content\">    \n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"row mb-3\">\n            <div class=\"col\">\n                <h1>Budgets</h1>\n            </div>\n                            <div class=\"col-auto\">\n                    <div class=\"dropdown\">\n                        <button id=\"btnGroupYear\" type=\"button\" class=\"btn btn-primary\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n                            <span class=\"btn-text\">Budget year: 2026</span>\n                            <span class=\"btn-icon\"><i class=\"fa fa-angle-down\"></i></span>\n                        </button>\n                        <ul class=\"dropdown-menu\" aria-labelledby=\"btnGroupYear\">\n                                                            <li><a href=\"#\" class=\"dropdown-item \">2027</a></li>\n                                                            <li><a href=\"#\" class=\"dropdown-item active\">2026</a></li>\n                                                            <li><a href=\"#\" class=\"dropdown-item \">2025</a></li>\n                                                            <li><a href=\"#\" class=\"dropdown-item \">2024</a></li>\n                                                    </ul>\n                    </div>\n                </div>\n                    </div>\n        <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Report of the year 2026</h3>\n                    </div>\n                </div>\n            </div>\n            <div class=\"card-body\">\n                <canvas id=\"year-graph\" year=\"2026\" style=\"height: 100%; min-height: 300px; max-height: 350px;\"></canvas>\n            </div>\n        </div>\n        <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Budgets of 2026</h3>\n                    </div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                            <span class=\"btn-text\">Create Budget</span>\n                        </a>\n                        <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-copy\"></i></span>\n                            <span class=\"btn-text\">Copy Budgets</span>\n                        </a>\n                        <a href=\"#\" target=\"_blank\" title=\"Download 2026 list\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                            <span class=\"btn-text\">PDF</span>\n                        </a>\n                        <a href=\"#\" target=\"_blank\" title=\"Download 2026 list\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-file-csv\"></i></span>\n                            <span class=\"btn-text\">CSV</span>\n                        </a>\n                    </div>\n                </div>\n            </div>\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <form name=\"budget_filter\" method=\"get\" action=\"#\">\n                        <div class=\"form-inline mb-3\">\n                            <div class=\"col\">\n                                <div class=\"form-group\">\n                                    <input type=\"search\" id=\"budget_filter_search\" name=\"budget_filter[search]\" placeholder=\"Budget number or name\" class=\"form-control\">\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_lateReports\" name=\"budget_filter[lateReports]\" class=\"form-select\">\n                                        <option value=\"0\">Has late reports?</option>\n                                        <option value=\"1\">Yes</option>\n                                        <option value=\"2\">No</option>\n                                    </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_budgetOwner\" name=\"budget_filter[budgetOwner]\" class=\"form-select\">\n                                        <option value=\"\">Budget owner</option>\n                                                                                    <option>Jane Doe</option>\n                                                                                    <option>Lukas Berger</option>\n                                                                                    <option>Mira Svensson</option>\n                                                                                    <option>Tomás Rojas</option>\n                                                                            </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_organization\" name=\"budget_filter[organization]\" class=\"form-select\">\n                                        <option value=\"\">Organization</option>\n                                                                                    <option>TYPO3 Association</option>\n                                                                                    <option>TYPO3 GmbH</option>\n                                                                            </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_budgetAgreement\" name=\"budget_filter[budgetAgreement]\" class=\"form-select\">\n                                        <option value=\"0\">Signed budget agreement</option>\n                                        <option value=\"1\">Yes</option>\n                                        <option value=\"2\">No</option>\n                                    </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_activeBudget\" name=\"budget_filter[activeBudget]\" class=\"form-select\">\n                                        <option value=\"\">Budget activation</option>\n                                        <option value=\"1\">Active budget</option>\n                                        <option value=\"0\">Inactive budget</option>\n                                    </select>\n                                </div>\n                            </div>\n                        </div>\n\n                        <div class=\"form-inline\">\n                            <div class=\"col\">\n                                <div class=\"form-group\">\n                                    <button type=\"submit\" id=\"budget_filter_trigger\" name=\"budget_filter[trigger]\" class=\"btn-secondary btn\">Search</button>\n                                </div>\n                                <div class=\"form-group\">\n                                    <a class=\"btn btn-secondary\" href=\"#\">Reset filters</a>\n                                </div>\n                            </div>\n                        </div>\n                    </form>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                    <tr>\n                        <th>Number <a href=\"#\" title=\"sort by Number in ascending order\" class=\"datatable-sorting sortable\">\n        <span class=\"datatable-sorting-icon\"></span>\n        <span class=\"datatable-sorting-label datatable-visually-hidden\">sort by Number in ascending order</span>\n    </a> Name <a href=\"#\" title=\"sort by Name in ascending order\" class=\"datatable-sorting sortable\">\n        <span class=\"datatable-sorting-icon\"></span>\n        <span class=\"datatable-sorting-label datatable-visually-hidden\">sort by Name in ascending order</span>\n    </a></th>\n                        <th>Reports</th>\n                        <th data-type=\"number\">Budget <a href=\"#\" title=\"sort by Budget in ascending order\" class=\"datatable-sorting sortable\">\n        <span class=\"datatable-sorting-icon\"></span>\n        <span class=\"datatable-sorting-label datatable-visually-hidden\">sort by Budget in ascending order</span>\n    </a></th>\n                        <th data-type=\"number\">\n                            Allocated <a href=\"#\" title=\"sort by Allocated in ascending order\" class=\"datatable-sorting sortable\">\n        <span class=\"datatable-sorting-icon\"></span>\n        <span class=\"datatable-sorting-label datatable-visually-hidden\">sort by Allocated in ascending order</span>\n    </a><br>\n                            Spent <a href=\"#\" title=\"sort by Spent in ascending order\" class=\"datatable-sorting sortable\">\n        <span class=\"datatable-sorting-icon\"></span>\n        <span class=\"datatable-sorting-label datatable-visually-hidden\">sort by Spent in ascending order</span>\n    </a>\n                        </th>\n                        <th data-type=\"number\">Spent % <a href=\"#\" title=\"sort by Spent % in ascending order\" class=\"datatable-sorting sortable\">\n        <span class=\"datatable-sorting-icon\"></span>\n        <span class=\"datatable-sorting-label datatable-visually-hidden\">sort by Spent % in ascending order</span>\n    </a></th>\n                    </tr>\n                    </thead>\n                    <tbody>\n                                            <tr data-id=\"3\" data-href=\"#\">\n                            <th data-type=\"title\">\n                                <a title=\"View\" href=\"#\">\n                                    <strong>#3</strong> Core Development\n                                </a>\n                                                                    <br>\n                                    <small>Tomás Rojas</small>\n                                                            </th>\n                            <td>\n                                                                                                        <span class=\"fa fa-check text-success\" title=\"Report 01/01/26 / 06/30/26\"></span>\n                                                                                                        <span class=\"fa fa-minus\" title=\"Report 07/01/26 / 12/31/26\"></span>\n                                                            </td>\n                            <td data-type=\"number\">€ 60,000.00</td>\n                                                            <td data-type=\"number\">\n                                    <span title=\"Allocated funds\">€ 54,000.00</span><br>\n                                    <span title=\"Spent funds\">€ 41,250.00</span>\n                                </td>\n                                <td data-type=\"number\">\n                                        <div class=\"progress position-relative\">\n        <div class=\"progress-text \">\n            <div class=\"progress-text-inner\">76.39%</div>\n        </div>\n        <div class=\"progress-bar bg-success\" role=\"progressbar\" style=\"width: 76.39%\" aria-valuenow=\"76.39\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n        </div>\n    </div>\n\n                                </td>\n                                                    </tr>\n                                            <tr data-id=\"12\" data-href=\"#\">\n                            <th data-type=\"title\">\n                                <a title=\"View\" href=\"#\">\n                                    <strong>#12</strong> Content Team\n                                </a>\n                                                                    <br>\n                                    <small>Jane Doe, Lukas Berger</small>\n                                                            </th>\n                            <td>\n                                                                                                        <span class=\"fa fa-check\" title=\"Report 01/01/26 / 06/30/26\"></span>\n                                                                                                        <span class=\"fa fa-minus\" title=\"Report 07/01/26 / 12/31/26\"></span>\n                                                            </td>\n                            <td data-type=\"number\">€ 15,000.00</td>\n                                                            <td data-type=\"number\">\n                                    <span title=\"Allocated funds\">€ 12,500.00</span><br>\n                                    <span title=\"Spent funds\">€ 11,520.75</span>\n                                </td>\n                                <td data-type=\"number\">\n                                        <div class=\"progress position-relative\">\n        <div class=\"progress-text \">\n            <div class=\"progress-text-inner\">92.17%</div>\n        </div>\n        <div class=\"progress-bar bg-warning\" role=\"progressbar\" style=\"width: 92.17%\" aria-valuenow=\"92.17\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n        </div>\n    </div>\n\n                                </td>\n                                                    </tr>\n                                            <tr data-id=\"17\" data-href=\"#\">\n                            <th data-type=\"title\">\n                                <a title=\"View\" href=\"#\">\n                                    <strong>#17</strong> Events and Meetups\n                                </a>\n                                                                    <br>\n                                    <small>Mira Svensson</small>\n                                                            </th>\n                            <td>\n                                                                                                        <span class=\"fa fa-minus\" title=\"Report 01/01/26 / 06/30/26\"></span>\n                                                            </td>\n                            <td data-type=\"number\">€ 8,000.00</td>\n                                                            <td data-type=\"number\">\n                                    <span title=\"Allocated funds\">€ 8,000.00</span><br>\n                                    <span title=\"Spent funds\">€ 8,640.20</span>\n                                </td>\n                                <td data-type=\"number\">\n                                        <div class=\"progress position-relative\">\n        <div class=\"progress-text text-white\">\n            <div class=\"progress-text-inner\">108.00%</div>\n        </div>\n        <div class=\"progress-bar bg-danger\" role=\"progressbar\" style=\"width: 100.00%\" aria-valuenow=\"108.00\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n        </div>\n    </div>\n\n                                </td>\n                                                    </tr>\n                                            <tr data-id=\"21\" data-href=\"#\">\n                            <th data-type=\"title\">\n                                <a title=\"View\" href=\"#\">\n                                    <strong>#21</strong> Accessibility Initiative\n                                </a>\n                                                            </th>\n                            <td>\n                                                            </td>\n                            <td data-type=\"number\">€ 5,000.00</td>\n                                                            <td colspan=\"2\">\n                                    <a href=\"#\" class=\"datatable-action\" title=\"Create first purpose\">\n                                        <span class=\"datatable-action-icon text-warning\"><i class=\"fas fa-exclamation-triangle\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Create first purpose</span>\n                                    </a>\n                                </td>\n                                                    </tr>\n                                        <tr class=\"datatable-severity-typo3-orange\">\n                        <td><strong>Total</strong></td>\n                        <td></td>\n                        <td data-type=\"number\"><strong>€ 88,000.00</strong></td>\n                        <td data-type=\"number\">\n                            <strong>€ 74,500.00</strong><br>\n                            <strong>€ 61,410.95</strong>\n                        </td>\n                        <td data-type=\"number\">\n                                <div class=\"progress position-relative\">\n        <div class=\"progress-text \">\n            <div class=\"progress-text-inner\"><strong>82.43%</strong></div>\n        </div>\n        <div class=\"progress-bar bg-success\" role=\"progressbar\" style=\"width: 82.43%\" aria-valuenow=\"82.43\" aria-valuemin=\"0\" aria-valuemax=\"100\">\n        </div>\n    </div>\n\n                        </td>\n                    </tr>\n                    </tbody>\n                </table>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # The budgets of a year in the Reimbursement Tool as an admin sees them: a\n # year dropdown, the report of the year, a card with actions and filters\n # and a datatable with the state of the reports, the funds and a progress\n # bar of the spent funds. All data comes from the provider\n # \"example/reimbursement-budgets\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Budget{% endblock %}\n{% block headline %}Budget List{% endblock %}\n\n{% macro sort(title) %}\n    {%- set linkTitle = 'sort by ' ~ title ~ ' in ascending order' -%}\n    <a href=\"#\" title=\"{{ linkTitle }}\" class=\"datatable-sorting sortable\">\n        <span class=\"datatable-sorting-icon\"></span>\n        <span class=\"datatable-sorting-label datatable-visually-hidden\">{{ linkTitle }}</span>\n    </a>\n{%- endmacro %}\n\n{% macro spent(percentage, strong = false) %}\n    <div class=\"progress position-relative\">\n        <div class=\"progress-text {% if percentage >= 100 %}text-white{% endif %}\">\n            <div class=\"progress-text-inner\">{% if strong %}<strong>{% endif %}{{ percentage|number_format(2) }}%{% if strong %}</strong>{% endif %}</div>\n        </div>\n        <div\n            class=\"progress-bar {% if percentage > 100 %}bg-danger{% elseif percentage >= 90 %}bg-warning{% else %}bg-success{% endif %}\"\n            role=\"progressbar\"\n            style=\"width: {{ min(percentage, 100)|number_format(2) }}%\"\n            aria-valuenow=\"{{ percentage|number_format(2) }}\"\n            aria-valuemin=\"0\"\n            aria-valuemax=\"100\">\n        </div>\n    </div>\n{% endmacro %}\n\n{% block body %}\n    {% import _self as ui %}\n\n    {% frame with { innerWidth: 'default' } %}\n        <div class=\"row mb-3\">\n            <div class=\"col\">\n                <h1>Budgets</h1>\n            </div>\n            {% if years|length > 1 %}\n                <div class=\"col-auto\">\n                    <div class=\"dropdown\">\n                        <button id=\"btnGroupYear\" type=\"button\" class=\"btn btn-primary\" data-bs-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">\n                            <span class=\"btn-text\">Budget year: {{ currentYear }}</span>\n                            <span class=\"btn-icon\"><i class=\"fa fa-angle-down\"></i></span>\n                        </button>\n                        <ul class=\"dropdown-menu\" aria-labelledby=\"btnGroupYear\">\n                            {% for year in years %}\n                                <li><a href=\"#\" class=\"dropdown-item {% if year == currentYear %}active{% endif %}\">{{ year }}</a></li>\n                            {% endfor %}\n                        </ul>\n                    </div>\n                </div>\n            {% endif %}\n        </div>\n        <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Report of the year {{ currentYear }}</h3>\n                    </div>\n                </div>\n            </div>\n            <div class=\"card-body\">\n                <canvas id=\"year-graph\" year=\"{{ currentYear }}\" style=\"height: 100%; min-height: 300px; max-height: 350px;\"></canvas>\n            </div>\n        </div>\n        <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Budgets of {{ currentYear }}</h3>\n                    </div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                            <span class=\"btn-text\">Create Budget</span>\n                        </a>\n                        <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-copy\"></i></span>\n                            <span class=\"btn-text\">Copy Budgets</span>\n                        </a>\n                        <a href=\"#\" target=\"_blank\" title=\"Download {{ currentYear }} list\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-file-pdf\"></i></span>\n                            <span class=\"btn-text\">PDF</span>\n                        </a>\n                        <a href=\"#\" target=\"_blank\" title=\"Download {{ currentYear }} list\" class=\"btn btn-sm btn-secondary\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-file-csv\"></i></span>\n                            <span class=\"btn-text\">CSV</span>\n                        </a>\n                    </div>\n                </div>\n            </div>\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <form name=\"budget_filter\" method=\"get\" action=\"#\">\n                        <div class=\"form-inline mb-3\">\n                            <div class=\"col\">\n                                <div class=\"form-group\">\n                                    <input type=\"search\" id=\"budget_filter_search\" name=\"budget_filter[search]\" placeholder=\"Budget number or name\" class=\"form-control\" />\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_lateReports\" name=\"budget_filter[lateReports]\" class=\"form-select\">\n                                        <option value=\"0\">Has late reports?</option>\n                                        <option value=\"1\">Yes</option>\n                                        <option value=\"2\">No</option>\n                                    </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_budgetOwner\" name=\"budget_filter[budgetOwner]\" class=\"form-select\">\n                                        <option value=\"\">Budget owner</option>\n                                        {% for owner in budgetOwners %}\n                                            <option>{{ owner }}</option>\n                                        {% endfor %}\n                                    </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_organization\" name=\"budget_filter[organization]\" class=\"form-select\">\n                                        <option value=\"\">Organization</option>\n                                        {% for organization in organizations %}\n                                            <option>{{ organization }}</option>\n                                        {% endfor %}\n                                    </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_budgetAgreement\" name=\"budget_filter[budgetAgreement]\" class=\"form-select\">\n                                        <option value=\"0\">Signed budget agreement</option>\n                                        <option value=\"1\">Yes</option>\n                                        <option value=\"2\">No</option>\n                                    </select>\n                                </div>\n                                <div class=\"form-group\">\n                                    <select id=\"budget_filter_activeBudget\" name=\"budget_filter[activeBudget]\" class=\"form-select\">\n                                        <option value=\"\">Budget activation</option>\n                                        <option value=\"1\">Active budget</option>\n                                        <option value=\"0\">Inactive budget</option>\n                                    </select>\n                                </div>\n                            </div>\n                        </div>\n\n                        <div class=\"form-inline\">\n                            <div class=\"col\">\n                                <div class=\"form-group\">\n                                    <button type=\"submit\" id=\"budget_filter_trigger\" name=\"budget_filter[trigger]\" class=\"btn-secondary btn\">Search</button>\n                                </div>\n                                <div class=\"form-group\">\n                                    <a class=\"btn btn-secondary\" href=\"#\">Reset filters</a>\n                                </div>\n                            </div>\n                        </div>\n                    </form>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <thead>\n                    <tr>\n                        <th>Number {{ ui.sort('Number') }} Name {{ ui.sort('Name') }}</th>\n                        <th>Reports</th>\n                        <th data-type=\"number\">Budget {{ ui.sort('Budget') }}</th>\n                        <th data-type=\"number\">\n                            Allocated {{ ui.sort('Allocated') }}<br>\n                            Spent {{ ui.sort('Spent') }}\n                        </th>\n                        <th data-type=\"number\">Spent % {{ ui.sort('Spent %') }}</th>\n                    </tr>\n                    </thead>\n                    <tbody>\n                    {% for budget in budgets %}\n                        <tr data-id=\"{{ budget.id }}\" data-href=\"#\">\n                            <th data-type=\"title\">\n                                <a title=\"View\" href=\"#\">\n                                    <strong>#{{ budget.number }}</strong> {{ budget.name }}\n                                </a>\n                                {% if budget.owners|length > 0 %}\n                                    <br>\n                                    <small>{{ budget.owners|join(', ') }}</small>\n                                {% endif %}\n                            </th>\n                            <td>\n                                {% for report in budget.reports %}\n                                    {% set reportClass = {approved: 'fa fa-check text-success', uploaded: 'fa fa-check', open: 'fa fa-minus'}[report.state] %}\n                                    <span\n                                        class=\"{{ reportClass }}\"\n                                        title=\"Report {{ report.periodStart|date('m/d/y') }} / {{ report.periodEnd|date('m/d/y') }}\"\n                                    ></span>\n                                {% endfor %}\n                            </td>\n                            <td data-type=\"number\">€ {{ budget.budget|number_format(2) }}</td>\n                            {% if budget.allocated > 0 %}\n                                <td data-type=\"number\">\n                                    <span title=\"Allocated funds\">€ {{ budget.allocated|number_format(2) }}</span><br>\n                                    <span title=\"Spent funds\">€ {{ budget.spent|number_format(2) }}</span>\n                                </td>\n                                <td data-type=\"number\">\n                                    {{ ui.spent(budget.spentPercentage) }}\n                                </td>\n                            {% else %}\n                                <td colspan=\"2\">\n                                    <a href=\"#\" class=\"datatable-action\" title=\"Create first purpose\">\n                                        <span class=\"datatable-action-icon text-warning\"><i class=\"fas fa-exclamation-triangle\"></i></span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Create first purpose</span>\n                                    </a>\n                                </td>\n                            {% endif %}\n                        </tr>\n                    {% endfor %}\n                    <tr class=\"datatable-severity-typo3-orange\">\n                        <td><strong>Total</strong></td>\n                        <td></td>\n                        <td data-type=\"number\"><strong>€ {{ total.budget|number_format(2) }}</strong></td>\n                        <td data-type=\"number\">\n                            <strong>€ {{ total.allocated|number_format(2) }}</strong><br>\n                            <strong>€ {{ total.spent|number_format(2) }}</strong>\n                        </td>\n                        <td data-type=\"number\">\n                            {{ ui.spent(total.spentPercentage, true) }}\n                        </td>\n                    </tr>\n                    </tbody>\n                </table>\n            </div>\n        </div>\n    {% endframe %}\n\n{% endblock %}", "data": "{\n    \"currentYear\": 2026,\n    \"years\": [\n        2027,\n        2026,\n        2025,\n        2024\n    ],\n    \"budgetOwners\": [\n        \"Jane Doe\",\n        \"Lukas Berger\",\n        \"Mira Svensson\",\n        \"Tomás Rojas\"\n    ],\n    \"organizations\": [\n        \"TYPO3 Association\",\n        \"TYPO3 GmbH\"\n    ],\n    \"budgets\": [\n        {\n            \"id\": 3,\n            \"number\": 3,\n            \"name\": \"Core Development\",\n            \"owners\": [\n                \"Tomás Rojas\"\n            ],\n            \"reports\": [\n                {\n                    \"state\": \"approved\",\n                    \"periodStart\": \"2026-01-01\",\n                    \"periodEnd\": \"2026-06-30\"\n                },\n                {\n                    \"state\": \"open\",\n                    \"periodStart\": \"2026-07-01\",\n                    \"periodEnd\": \"2026-12-31\"\n                }\n            ],\n            \"budget\": 60000,\n            \"allocated\": 54000,\n            \"spent\": 41250,\n            \"spentPercentage\": 76.39\n        },\n        {\n            \"id\": 12,\n            \"number\": 12,\n            \"name\": \"Content Team\",\n            \"owners\": [\n                \"Jane Doe\",\n                \"Lukas Berger\"\n            ],\n            \"reports\": [\n                {\n                    \"state\": \"uploaded\",\n                    \"periodStart\": \"2026-01-01\",\n                    \"periodEnd\": \"2026-06-30\"\n                },\n                {\n                    \"state\": \"open\",\n                    \"periodStart\": \"2026-07-01\",\n                    \"periodEnd\": \"2026-12-31\"\n                }\n            ],\n            \"budget\": 15000,\n            \"allocated\": 12500,\n            \"spent\": 11520.75,\n            \"spentPercentage\": 92.17\n        },\n        {\n            \"id\": 17,\n            \"number\": 17,\n            \"name\": \"Events and Meetups\",\n            \"owners\": [\n                \"Mira Svensson\"\n            ],\n            \"reports\": [\n                {\n                    \"state\": \"open\",\n                    \"periodStart\": \"2026-01-01\",\n                    \"periodEnd\": \"2026-06-30\"\n                }\n            ],\n            \"budget\": 8000,\n            \"allocated\": 8000,\n            \"spent\": 8640.2,\n            \"spentPercentage\": 108\n        },\n        {\n            \"id\": 21,\n            \"number\": 21,\n            \"name\": \"Accessibility Initiative\",\n            \"owners\": [],\n            \"reports\": [],\n            \"budget\": 5000,\n            \"allocated\": 0,\n            \"spent\": 0,\n            \"spentPercentage\": 0\n        }\n    ],\n    \"total\": {\n        \"budget\": 88000,\n        \"allocated\": 74500,\n        \"spent\": 61410.95,\n        \"spentPercentage\": 82.43\n    }\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Reimbursement</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My reimbursements</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Request reimbursement</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Reimbursement detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Payment methods</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Budget list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Purpose</span></a>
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
                                                                <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                            <h1 class="h4">Budget List</h1>
                
                </div>
            </div>
        </div>
    </div>
</div>
                                                    
            
                        <main class="page-main-content">    
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="row mb-3">
            <div class="col">
                <h1>Budgets</h1>
            </div>
                            <div class="col-auto">
                    <div class="dropdown">
                        <button id="btnGroupYear" type="button" class="btn btn-primary" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <span class="btn-text">Budget year: 2026</span>
                            <span class="btn-icon"><i class="fa fa-angle-down"></i></span>
                        </button>
                        <ul class="dropdown-menu" aria-labelledby="btnGroupYear">
                                                            <li><a href="#" class="dropdown-item ">2027</a></li>
                                                            <li><a href="#" class="dropdown-item active">2026</a></li>
                                                            <li><a href="#" class="dropdown-item ">2025</a></li>
                                                            <li><a href="#" class="dropdown-item ">2024</a></li>
                                                    </ul>
                    </div>
                </div>
                    </div>
        <div class="card" style="min-width: calc(100% - 40px);">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-title">
                        <h3>Report of the year 2026</h3>
                    </div>
                </div>
            </div>
            <div class="card-body">
                <canvas id="year-graph" year="2026" style="height: 100%; min-height: 300px; max-height: 350px;"></canvas>
            </div>
        </div>
        <div class="card">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-title">
                        <h3>Budgets of 2026</h3>
                    </div>
                    <div class="card-header-actions">
                        <a href="#" class="btn btn-sm btn-secondary">
                            <span class="btn-icon"><i class="fa fa-plus"></i></span>
                            <span class="btn-text">Create Budget</span>
                        </a>
                        <a href="#" class="btn btn-sm btn-secondary">
                            <span class="btn-icon"><i class="fa fa-copy"></i></span>
                            <span class="btn-text">Copy Budgets</span>
                        </a>
                        <a href="#" target="_blank" title="Download 2026 list" class="btn btn-sm btn-secondary">
                            <span class="btn-icon"><i class="fa fa-file-pdf"></i></span>
                            <span class="btn-text">PDF</span>
                        </a>
                        <a href="#" target="_blank" title="Download 2026 list" class="btn btn-sm btn-secondary">
                            <span class="btn-icon"><i class="fa fa-file-csv"></i></span>
                            <span class="btn-text">CSV</span>
                        </a>
                    </div>
                </div>
            </div>
            <div class="card-header">
                <div class="card-header-bar">
                    <form name="budget_filter" method="get" action="#">
                        <div class="form-inline mb-3">
                            <div class="col">
                                <div class="form-group">
                                    <input type="search" id="budget_filter_search" name="budget_filter[search]" placeholder="Budget number or name" class="form-control">
                                </div>
                                <div class="form-group">
                                    <select id="budget_filter_lateReports" name="budget_filter[lateReports]" class="form-select">
                                        <option value="0">Has late reports?</option>
                                        <option value="1">Yes</option>
                                        <option value="2">No</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <select id="budget_filter_budgetOwner" name="budget_filter[budgetOwner]" class="form-select">
                                        <option value="">Budget owner</option>
                                                                                    <option>Jane Doe</option>
                                                                                    <option>Lukas Berger</option>
                                                                                    <option>Mira Svensson</option>
                                                                                    <option>Tomás Rojas</option>
                                                                            </select>
                                </div>
                                <div class="form-group">
                                    <select id="budget_filter_organization" name="budget_filter[organization]" class="form-select">
                                        <option value="">Organization</option>
                                                                                    <option>TYPO3 Association</option>
                                                                                    <option>TYPO3 GmbH</option>
                                                                            </select>
                                </div>
                                <div class="form-group">
                                    <select id="budget_filter_budgetAgreement" name="budget_filter[budgetAgreement]" class="form-select">
                                        <option value="0">Signed budget agreement</option>
                                        <option value="1">Yes</option>
                                        <option value="2">No</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <select id="budget_filter_activeBudget" name="budget_filter[activeBudget]" class="form-select">
                                        <option value="">Budget activation</option>
                                        <option value="1">Active budget</option>
                                        <option value="0">Inactive budget</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div class="form-inline">
                            <div class="col">
                                <div class="form-group">
                                    <button type="submit" id="budget_filter_trigger" name="budget_filter[trigger]" class="btn-secondary btn">Search</button>
                                </div>
                                <div class="form-group">
                                    <a class="btn btn-secondary" href="#">Reset filters</a>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <div class="datatable">
                <table class="datatable-table">
                    <thead>
                    <tr>
                        <th>Number <a href="#" title="sort by Number in ascending order" class="datatable-sorting sortable">
        <span class="datatable-sorting-icon"></span>
        <span class="datatable-sorting-label datatable-visually-hidden">sort by Number in ascending order</span>
    </a> Name <a href="#" title="sort by Name in ascending order" class="datatable-sorting sortable">
        <span class="datatable-sorting-icon"></span>
        <span class="datatable-sorting-label datatable-visually-hidden">sort by Name in ascending order</span>
    </a></th>
                        <th>Reports</th>
                        <th data-type="number">Budget <a href="#" title="sort by Budget in ascending order" class="datatable-sorting sortable">
        <span class="datatable-sorting-icon"></span>
        <span class="datatable-sorting-label datatable-visually-hidden">sort by Budget in ascending order</span>
    </a></th>
                        <th data-type="number">
                            Allocated <a href="#" title="sort by Allocated in ascending order" class="datatable-sorting sortable">
        <span class="datatable-sorting-icon"></span>
        <span class="datatable-sorting-label datatable-visually-hidden">sort by Allocated in ascending order</span>
    </a><br>
                            Spent <a href="#" title="sort by Spent in ascending order" class="datatable-sorting sortable">
        <span class="datatable-sorting-icon"></span>
        <span class="datatable-sorting-label datatable-visually-hidden">sort by Spent in ascending order</span>
    </a>
                        </th>
                        <th data-type="number">Spent % <a href="#" title="sort by Spent % in ascending order" class="datatable-sorting sortable">
        <span class="datatable-sorting-icon"></span>
        <span class="datatable-sorting-label datatable-visually-hidden">sort by Spent % in ascending order</span>
    </a></th>
                    </tr>
                    </thead>
                    <tbody>
                                            <tr data-id="3" data-href="#">
                            <th data-type="title">
                                <a title="View" href="#">
                                    <strong>#3</strong> Core Development
                                </a>
                                                                    <br>
                                    <small>Tomás Rojas</small>
                                                            </th>
                            <td>
                                                                                                        <span class="fa fa-check text-success" title="Report 01/01/26 / 06/30/26"></span>
                                                                                                        <span class="fa fa-minus" title="Report 07/01/26 / 12/31/26"></span>
                                                            </td>
                            <td data-type="number">€ 60,000.00</td>
                                                            <td data-type="number">
                                    <span title="Allocated funds">€ 54,000.00</span><br>
                                    <span title="Spent funds">€ 41,250.00</span>
                                </td>
                                <td data-type="number">
                                        <div class="progress position-relative">
        <div class="progress-text ">
            <div class="progress-text-inner">76.39%</div>
        </div>
        <div class="progress-bar bg-success" role="progressbar" style="width: 76.39%" aria-valuenow="76.39" aria-valuemin="0" aria-valuemax="100">
        </div>
    </div>

                                </td>
                                                    </tr>
                                            <tr data-id="12" data-href="#">
                            <th data-type="title">
                                <a title="View" href="#">
                                    <strong>#12</strong> Content Team
                                </a>
                                                                    <br>
                                    <small>Jane Doe, Lukas Berger</small>
                                                            </th>
                            <td>
                                                                                                        <span class="fa fa-check" title="Report 01/01/26 / 06/30/26"></span>
                                                                                                        <span class="fa fa-minus" title="Report 07/01/26 / 12/31/26"></span>
                                                            </td>
                            <td data-type="number">€ 15,000.00</td>
                                                            <td data-type="number">
                                    <span title="Allocated funds">€ 12,500.00</span><br>
                                    <span title="Spent funds">€ 11,520.75</span>
                                </td>
                                <td data-type="number">
                                        <div class="progress position-relative">
        <div class="progress-text ">
            <div class="progress-text-inner">92.17%</div>
        </div>
        <div class="progress-bar bg-warning" role="progressbar" style="width: 92.17%" aria-valuenow="92.17" aria-valuemin="0" aria-valuemax="100">
        </div>
    </div>

                                </td>
                                                    </tr>
                                            <tr data-id="17" data-href="#">
                            <th data-type="title">
                                <a title="View" href="#">
                                    <strong>#17</strong> Events and Meetups
                                </a>
                                                                    <br>
                                    <small>Mira Svensson</small>
                                                            </th>
                            <td>
                                                                                                        <span class="fa fa-minus" title="Report 01/01/26 / 06/30/26"></span>
                                                            </td>
                            <td data-type="number">€ 8,000.00</td>
                                                            <td data-type="number">
                                    <span title="Allocated funds">€ 8,000.00</span><br>
                                    <span title="Spent funds">€ 8,640.20</span>
                                </td>
                                <td data-type="number">
                                        <div class="progress position-relative">
        <div class="progress-text text-white">
            <div class="progress-text-inner">108.00%</div>
        </div>
        <div class="progress-bar bg-danger" role="progressbar" style="width: 100.00%" aria-valuenow="108.00" aria-valuemin="0" aria-valuemax="100">
        </div>
    </div>

                                </td>
                                                    </tr>
                                            <tr data-id="21" data-href="#">
                            <th data-type="title">
                                <a title="View" href="#">
                                    <strong>#21</strong> Accessibility Initiative
                                </a>
                                                            </th>
                            <td>
                                                            </td>
                            <td data-type="number">€ 5,000.00</td>
                                                            <td colspan="2">
                                    <a href="#" class="datatable-action" title="Create first purpose">
                                        <span class="datatable-action-icon text-warning"><i class="fas fa-exclamation-triangle"></i></span>
                                        <span class="datatable-action-label datatable-visually-hidden">Create first purpose</span>
                                    </a>
                                </td>
                                                    </tr>
                                        <tr class="datatable-severity-typo3-orange">
                        <td><strong>Total</strong></td>
                        <td></td>
                        <td data-type="number"><strong>€ 88,000.00</strong></td>
                        <td data-type="number">
                            <strong>€ 74,500.00</strong><br>
                            <strong>€ 61,410.95</strong>
                        </td>
                        <td data-type="number">
                                <div class="progress position-relative">
        <div class="progress-text ">
            <div class="progress-text-inner"><strong>82.43%</strong></div>
        </div>
        <div class="progress-bar bg-success" role="progressbar" style="width: 82.43%" aria-valuenow="82.43" aria-valuemin="0" aria-valuemax="100">
        </div>
    </div>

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

export const BudgetDetail = {
    name: "Budget detail",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Reimbursement</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My reimbursements</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Request reimbursement</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Reimbursement detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Payment methods</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Budget detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Purpose</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                                        \n            \n                        <main class=\"page-main-content\">\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"row\">\n            <div class=\"col\">\n                <h1 class=\"mb-0 pt-1\">#12\n                    <span>Content Team</span>\n                </h1>\n            </div>\n            <div class=\"col-auto\">\n                <a class=\"btn btn-lg btn-outline-light\" title=\"Update\" href=\"#\">\n                    <span class=\"btn-icon\">\n                        <i class=\"fa fa-cog\"></i>\n                    </span>\n                </a>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                        <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Helpful Links</h3>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                        <tr>\n                            <td>\n                                <a href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Managing a budget (budget owner)</a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <td>\n                                <a href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Creating, managing and supervising a budget</a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <td>\n                                For all budget-related issues and questions, please write to <a href=\"mailto:budget@typo3.org\">budget@typo3.org</a>, not to the individual responsible persons.\n                            </td>\n                        </tr>\n                    </tbody>\n                </table>\n            </div>\n        </div>\n        <div class=\"card-deck card-deck-dashboard\">\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Report</h3>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"card-body\">\n                    <canvas id=\"budget-graph\" budget=\"12\" style=\"height: 100%; min-height: 300px; max-height: 350px;\"></canvas>\n                </div>\n            </div>\n            <div class=\"card\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Budget and transaction details</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a class=\"datatable-action\" title=\"Show Transactions\" href=\"#\">\n                                <span class=\"datatable-action-icon\">\n                                    <i class=\"fa fa-eye\"></i>\n                                </span>\n                                <span class=\"datatable-action-label datatable-visually-hidden\">Show Transactions</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <tbody><tr>\n                            <th height=\"54\">Budget agreement</th>\n                            <td data-type=\"number\">\n                                                                    <a href=\"#\" target=\"_blank\">View</a>\n                                                            </td>\n                        </tr>\n                        <tr>\n                            <th height=\"54\">Total budget</th>\n                            <td data-type=\"number\">€15,000.00</td>\n                        </tr>\n                        <tr>\n                            <th height=\"54\">Allocated funds</th>\n                            <td data-type=\"number\">€12,500.00</td>\n                        </tr>\n                        <tr>\n                            <th height=\"54\">Spent funds</th>\n                            <td data-type=\"number\">€11,520.75</td>\n                        </tr>\n                    </tbody></table>\n                </div>\n            </div>\n            <div class=\"card\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Reimbursements</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a class=\"datatable-action\" title=\"Show Reimbursements\" href=\"#\">\n                                <span class=\"datatable-action-icon\">\n                                    <i class=\"fa fa-eye\"></i>\n                                </span>\n                                <span class=\"datatable-action-label datatable-visually-hidden\">Show Reimbursements</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <tbody><tr>\n                            <th>\n                                <span class=\"badge badge-primary\">Open</span>\n                            </th>\n                            <td>2</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show open Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show open Reimbursements</span>\n                                </a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <th>\n                                <span class=\"badge badge-success\">Approved</span>\n                            </th>\n                            <td>1</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show approved Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show approved Reimbursements</span>\n                                </a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <th>\n                                <span class=\"badge badge-success\">Reimbursed</span>\n                            </th>\n                            <td>14</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show reimbursed Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show reimbursed Reimbursements</span>\n                                </a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <th>\n                                <span class=\"badge badge-danger\">Declined</span>\n                            </th>\n                            <td>1</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show declined Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show declined Reimbursements</span>\n                                </a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <th>\n                                <span class=\"badge badge-primary\">Contribution rewards</span>\n                            </th>\n                            <td>3</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show declined Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show contribution rewards</span>\n                                </a>\n                            </td>\n                        </tr>\n                    </tbody></table>\n                </div>\n            </div>\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Purposes</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Create purpose</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                                <tr>\n                                    <th>Purpose</th>\n                                    <th>Expiration Date</th>\n                                    <th>Estimated Cost</th>\n                                    <th>Actual Cost</th>\n                                    <th></th>\n                                </tr>\n                            </thead>\n                            <tbody>\n                                                                    <tr data-id=\"81\">\n                                        <th data-type=\"title\">Sprint Berlin</th>\n                                        <td>    <span data-processor=\"localdate\" data-value=\"2026-12-31T00:00:00+00:00\">\n        12/31/26\n    </span>\n</td>\n                                        <td data-type=\"number\">€\n                                            4,000.00</td>\n                                        <td data-type=\"number\">€\n                                            2,615.40</td>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-eye\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                </a>\n                                                <a class=\"datatable-action\" title=\"Update\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-edit\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Update</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                                                    <tr data-id=\"82\">\n                                        <th data-type=\"title\">Documentation workshops</th>\n                                        <td>    <span data-processor=\"localdate\" data-value=\"2026-12-31T00:00:00+00:00\">\n        12/31/26\n    </span>\n</td>\n                                        <td data-type=\"number\">€\n                                            3,500.00</td>\n                                        <td data-type=\"number\">€\n                                            3,480.00</td>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-eye\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                </a>\n                                                <a class=\"datatable-action\" title=\"Update\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-edit\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Update</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                                                    <tr data-id=\"83\">\n                                        <th data-type=\"title\">Contribution rewards 2026</th>\n                                        <td>    <span data-processor=\"localdate\" data-value=\"2026-12-31T00:00:00+00:00\">\n        12/31/26\n    </span>\n</td>\n                                        <td data-type=\"number\">€\n                                            5,000.00</td>\n                                        <td data-type=\"number\">€\n                                            5,425.35</td>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-eye\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                </a>\n                                                <a class=\"datatable-action\" title=\"Update\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-edit\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Update</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                                            </tbody>\n                        </table>\n                    </div>\n                            </div>\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Budget Owners</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Add a budget owner</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                                <tr>\n                                    <th>Name</th>\n                                    <th>Username</th>\n                                    <th></th>\n                                </tr>\n                            </thead>\n                            <tbody>\n                                                                    <tr>\n                                        <th data-type=\"title\">Jane Doe</th>\n                                        <th data-type=\"title\">jdoe</th>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                                                                <a class=\"datatable-action\" title=\"Remove\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-trash\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Remove</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                                                    <tr>\n                                        <th data-type=\"title\">Lukas Berger</th>\n                                        <th data-type=\"title\">lberger</th>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                                                                <a class=\"datatable-action\" title=\"Remove\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-trash\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Remove</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                                            </tbody>\n                        </table>\n                    </div>\n                            </div>\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Responsible Board Members</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Add a board member</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                                <tr>\n                                    <th>Name</th>\n                                    <th>Username</th>\n                                    <th></th>\n                                </tr>\n                            </thead>\n                            <tbody>\n                                                                    <tr>\n                                        <th data-type=\"title\">Mira Svensson</th>\n                                        <th data-type=\"title\">msvensson</th>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                <a class=\"datatable-action\" title=\"Remove\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-trash\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Remove</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                                            </tbody>\n                        </table>\n                    </div>\n                            </div>\n\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Reports and deadlines</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Create reporting deadline</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                            <tr>\n                                <th>Period</th>\n                                <th>Deadline</th>\n                                <th>Uploaded by</th>\n                                <th>Uploaded at</th>\n                                <th>Approved</th>\n                                <th></th>\n                            </tr>\n                            </thead>\n                            <tbody>\n                                                            <tr data-id=\"211\">\n                                    <th data-type=\"title\">    <span data-processor=\"localdate\" data-value=\"2026-01-01T00:00:00+00:00\">\n        01/01/26\n    </span>\n /     <span data-processor=\"localdate\" data-value=\"2026-06-30T00:00:00+00:00\">\n        06/30/26\n    </span>\n</th>\n                                    <td data-type=\"title\">    <span data-processor=\"localdate\" data-value=\"2026-07-31T00:00:00+00:00\">\n        07/31/26\n    </span>\n</td>\n                                    <td>Jane Doe</td>\n                                    <td>    <span data-processor=\"localdatetime\" data-value=\"2026-07-28T14:20:00+00:00\">\n        07/28/26, 14:20\n    </span>\n</td>\n                                    <td>\n                                                                                    <span class=\"badge badge-danger\">No</span>\n                                                                            </td>\n                                    <td data-type=\"actions\" data-label=\"Actions\">\n                                                                                <a class=\"datatable-action\" title=\"View\" href=\"#\" target=\"_blank\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-link\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">View Public Report</span>\n                                        </a>\n                                                                                                                        <a class=\"datatable-action\" title=\"View\" href=\"#\" target=\"_blank\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-file-pdf\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                        </a>\n                                                                                                                        <a class=\"datatable-action\" title=\"Approve\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-check\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Approve</span>\n                                        </a>\n                                                                                                                        <a class=\"datatable-action\" title=\"Upload\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-upload\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Upload</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-trash\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                        </a>\n                                                                            </td>\n                                </tr>\n                                                            <tr data-id=\"212\">\n                                    <th data-type=\"title\">    <span data-processor=\"localdate\" data-value=\"2026-07-01T00:00:00+00:00\">\n        07/01/26\n    </span>\n /     <span data-processor=\"localdate\" data-value=\"2026-12-31T00:00:00+00:00\">\n        12/31/26\n    </span>\n</th>\n                                    <td data-type=\"title\">    <span data-processor=\"localdate\" data-value=\"2027-01-31T00:00:00+00:00\">\n        01/31/27\n    </span>\n</td>\n                                    <td></td>\n                                    <td></td>\n                                    <td>\n                                                                                    <span class=\"badge badge-danger\">No</span>\n                                                                            </td>\n                                    <td data-type=\"actions\" data-label=\"Actions\">\n                                                                                                                                                                                                        <a class=\"datatable-action\" title=\"Upload\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-upload\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Upload</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-trash\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                        </a>\n                                                                            </td>\n                                </tr>\n                                                        </tbody>\n                        </table>\n                    </div>\n                            </div>\n\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Documents</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Create document</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                                <tr>\n                                    <th>Name</th>\n                                    <th>Uploaded by</th>\n                                    <th>Uploaded at</th>\n                                    <th></th>\n                                </tr>\n                            </thead>\n                            <tbody>\n                                                                    <tr data-id=\"9\">\n                                        <th data-type=\"title\">Sprint planning Berlin</th>\n                                        <td>Lukas Berger</td>\n                                        <td>    <span data-processor=\"localdatetime\" data-value=\"2026-09-02T10:05:00+00:00\">\n        09/02/26, 10:05\n    </span>\n</td>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                <a class=\"datatable-action\" title=\"View\" href=\"#\" target=\"_blank\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-file-pdf\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                </a>\n                                                <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-trash\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                                            </tbody>\n                        </table>\n                    </div>\n                            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"row justify-content-between\">\n            <div class=\"col-auto\">\n                <a href=\"#\" class=\"btn btn-outline-secondary\">\n                    <span class=\"btn-icon\">\n                        <i class=\"fas fa-arrow-left\"></i>\n                    </span>\n                    <span class=\"btn-text\">Back to Overview</span>\n                </a>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # One budget in the Reimbursement Tool as an admin sees it: a band with the\n # number, the name and the settings, helpful links, the report, the funds,\n # the number of reimbursements per state and cards with datatables for\n # purposes, owners, board members, reports and documents. All data comes\n # from the provider \"example/reimbursement-budget\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Budget: #{{ budget.number }} {{ budget.name }} ({{ budget.year }}){% endblock %}\n{% block body %}\n\n    {% frame with { color: 'primary' } %}\n        <div class=\"row\">\n            <div class=\"col\">\n                <h1 class=\"mb-0 pt-1\">#{{ budget.number }}\n                    <span>{{ budget.name }}</span>\n                </h1>\n            </div>\n            <div class=\"col-auto\">\n                <a class=\"btn btn-lg btn-outline-light\" title=\"Update\" href=\"#\">\n                    <span class=\"btn-icon\">\n                        <i class=\"fa fa-cog\"></i>\n                    </span>\n                </a>\n            </div>\n        </div>\n    {% endframe %}\n\n    {% frame %}\n        {% if budget.owners|length == 0 %}\n            <div class=\"alert alert-warning mt--3\">\n                This budget does not have any budget owners yet, please\n                <a href=\"#\">add one</a>.\n            </div>\n        {% endif %}\n        {% if budget.purposes|length == 0 %}\n            <div class=\"alert alert-warning\">\n                This budget does not have any purposes yet.<br>\n                People will <strong>not</strong>  be able to create any reimbursement for this budget until there is at least one purpose.<br>\n                Please <a href=\"#\">create at least one purpose</a>.\n            </div>\n        {% endif %}\n        {% if not budget.active %}\n            <div class=\"alert alert-warning\">\n                This budget has not been activated yet by a board member.\n            </div>\n            {% if not budget.hasAgreement %}\n                <div class=\"alert alert-warning\">\n                    The budget agreement for this budget still needs to be signed and uploaded by the budget owner.<br>\n                    You can download the budget agreement <a href=\"#\" target=\"_blank\">here</a>, and upload the signed version <a href=\"#\">here</a>.\n                </div>\n            {% endif %}\n        {% endif %}\n        <div class=\"card\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Helpful Links</h3>\n                    </div>\n                </div>\n            </div>\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                        <tr>\n                            <td>\n                                <a href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Managing a budget (budget owner)</a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <td>\n                                <a href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Creating, managing and supervising a budget</a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <td>\n                                For all budget-related issues and questions, please write to <a href=\"mailto:budget@typo3.org\">budget@typo3.org</a>, not to the individual responsible persons.\n                            </td>\n                        </tr>\n                    </tbody>\n                </table>\n            </div>\n        </div>\n        <div class=\"card-deck card-deck-dashboard\">\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Report</h3>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"card-body\">\n                    <canvas id=\"budget-graph\" budget=\"{{ budget.id }}\" style=\"height: 100%; min-height: 300px; max-height: 350px;\"></canvas>\n                </div>\n            </div>\n            <div class=\"card\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Budget and transaction details</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a class=\"datatable-action\" title=\"Show Transactions\" href=\"#\">\n                                <span class=\"datatable-action-icon\">\n                                    <i class=\"fa fa-eye\"></i>\n                                </span>\n                                <span class=\"datatable-action-label datatable-visually-hidden\">Show Transactions</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <tr>\n                            <th height=\"54\">Budget agreement</th>\n                            <td data-type=\"number\">\n                                {% if not budget.hasAgreement %}\n                                    Not yet available\n                                {% else %}\n                                    <a href=\"#\" target=\"_blank\">View</a>\n                                {% endif %}\n                            </td>\n                        </tr>\n                        <tr>\n                            <th height=\"54\">Total budget</th>\n                            <td data-type=\"number\">€{{ budget.budget|number_format(2) }}</td>\n                        </tr>\n                        <tr>\n                            <th height=\"54\">Allocated funds</th>\n                            <td data-type=\"number\">€{{ budget.allocated|number_format(2) }}</td>\n                        </tr>\n                        <tr>\n                            <th height=\"54\">Spent funds</th>\n                            <td data-type=\"number\">€{{ budget.spent > 0 ? budget.spent|number_format(2) : 0|number_format(2) }}</td>\n                        </tr>\n                    </table>\n                </div>\n            </div>\n            <div class=\"card\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Reimbursements</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a class=\"datatable-action\" title=\"Show Reimbursements\" href=\"#\">\n                                <span class=\"datatable-action-icon\">\n                                    <i class=\"fa fa-eye\"></i>\n                                </span>\n                                <span class=\"datatable-action-label datatable-visually-hidden\">Show Reimbursements</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <tr>\n                            <th>\n                                <span class=\"badge badge-primary\">Open</span>\n                            </th>\n                            <td>{{ budget.reimbursements.open }}</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show open Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show open Reimbursements</span>\n                                </a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <th>\n                                <span class=\"badge badge-success\">Approved</span>\n                            </th>\n                            <td>{{ budget.reimbursements.approved }}</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show approved Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show approved Reimbursements</span>\n                                </a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <th>\n                                <span class=\"badge badge-success\">Reimbursed</span>\n                            </th>\n                            <td>{{ budget.reimbursements.reimbursed }}</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show reimbursed Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show reimbursed Reimbursements</span>\n                                </a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <th>\n                                <span class=\"badge badge-danger\">Declined</span>\n                            </th>\n                            <td>{{ budget.reimbursements.declined }}</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show declined Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show declined Reimbursements</span>\n                                </a>\n                            </td>\n                        </tr>\n                        <tr>\n                            <th>\n                                <span class=\"badge badge-primary\">Contribution rewards</span>\n                            </th>\n                            <td>{{ budget.contributionRewards }}</td>\n                            <td data-type=\"actions\" data-label=\"Actions\">\n                                <a class=\"datatable-action\" title=\"Show declined Reimbursements\" href=\"#\">\n                                    <span class=\"datatable-action-icon\">\n                                        <i class=\"fa fa-eye\"></i>\n                                    </span>\n                                    <span class=\"datatable-action-label datatable-visually-hidden\">Show contribution rewards</span>\n                                </a>\n                            </td>\n                        </tr>\n                    </table>\n                </div>\n            </div>\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Purposes</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Create purpose</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                {% if budget.purposes|length == 0 %}\n                    <div class=\"card-body\">\n                        <p class=\"text-center\">This budget does not have any purposes yet.</p>\n                    </div>\n                {% else %}\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                                <tr>\n                                    <th>Purpose</th>\n                                    <th>Expiration Date</th>\n                                    <th>Estimated Cost</th>\n                                    <th>Actual Cost</th>\n                                    <th></th>\n                                </tr>\n                            </thead>\n                            <tbody>\n                                {% for purpose in budget.purposes %}\n                                    <tr data-id=\"{{ purpose.id }}\">\n                                        <th data-type=\"title\">{{ purpose.name }}</th>\n                                        <td>{{ localdate(date(purpose.date)) }}</td>\n                                        <td data-type=\"number\">€\n                                            {{ purpose.estimatedCost|number_format(2) }}</td>\n                                        <td data-type=\"number\">€\n                                            {{ purpose.actualCost|number_format(2) }}</td>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                <a class=\"datatable-action\" title=\"View\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-eye\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                </a>\n                                                <a class=\"datatable-action\" title=\"Update\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-edit\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Update</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                {% endfor %}\n                            </tbody>\n                        </table>\n                    </div>\n                {% endif %}\n            </div>\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Budget Owners</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Add a budget owner</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                {% if budget.owners|length == 0 %}\n                    <div class=\"card-body\">\n                        <p class=\"text-center\">This budget does not have any owners yet.</p>\n                    </div>\n                {% else %}\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                                <tr>\n                                    <th>Name</th>\n                                    <th>Username</th>\n                                    <th></th>\n                                </tr>\n                            </thead>\n                            <tbody>\n                                {% for username, realname in budget.owners %}\n                                    <tr>\n                                        <th data-type=\"title\">{{ realname }}</th>\n                                        <th data-type=\"title\">{{ username }}</th>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                {% if not budget.active and not budget.hasAgreement %}\n                                                    <a class=\"datatable-action\" title=\"Send budget agreement\" href=\"#\">\n                                                        <span class=\"datatable-action-icon\">\n                                                            <i class=\"fa fa-envelope-open-text\"></i>\n                                                        </span>\n                                                        <span class=\"datatable-action-label datatable-visually-hidden\">Send budget agreement</span>\n                                                    </a>\n                                                {% endif %}\n                                                <a class=\"datatable-action\" title=\"Remove\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-trash\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Remove</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                {% endfor %}\n                            </tbody>\n                        </table>\n                    </div>\n                {% endif %}\n            </div>\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Responsible Board Members</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Add a board member</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                {% if budget.responsibleBoardMembers|length == 0 %}\n                    <div class=\"card-body\">\n                        <p class=\"text-center\">This budget does not have any responsible board members yet.</p>\n                    </div>\n                {% else %}\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                                <tr>\n                                    <th>Name</th>\n                                    <th>Username</th>\n                                    <th></th>\n                                </tr>\n                            </thead>\n                            <tbody>\n                                {% for username, realname in budget.responsibleBoardMembers %}\n                                    <tr>\n                                        <th data-type=\"title\">{{ realname }}</th>\n                                        <th data-type=\"title\">{{ username }}</th>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                <a class=\"datatable-action\" title=\"Remove\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-trash\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Remove</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                {% endfor %}\n                            </tbody>\n                        </table>\n                    </div>\n                {% endif %}\n            </div>\n\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Reports and deadlines</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Create reporting deadline</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                {% if budget.reports|length == 0 %}\n                    <div class=\"card-body\">\n                        <p class=\"text-center\">This budget does not have any reports yet.</p>\n                    </div>\n                {% else %}\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                            <tr>\n                                <th>Period</th>\n                                <th>Deadline</th>\n                                <th>Uploaded by</th>\n                                <th>Uploaded at</th>\n                                <th>Approved</th>\n                                <th></th>\n                            </tr>\n                            </thead>\n                            <tbody>\n                            {% for report in budget.reports %}\n                                <tr data-id=\"{{ report.id }}\">\n                                    <th data-type=\"title\">{{ localdate(date(report.periodStart)) }} / {{ localdate(date(report.periodEnd)) }}</th>\n                                    <td data-type=\"title\">{{ localdate(date(report.handInDate)) }}</td>\n                                    <td>{{ report.uploadedBy }}</td>\n                                    <td>{{ report.uploadedAt ? localdatetime(date(report.uploadedAt)) }}</td>\n                                    <td>\n                                        {% if report.approved %}\n                                            <span class=\"badge badge-success\">Yes</span>\n                                        {% else %}\n                                            <span class=\"badge badge-danger\">No</span>\n                                        {% endif %}\n                                    </td>\n                                    <td data-type=\"actions\" data-label=\"Actions\">\n                                        {% if report.publicReportUrl %}\n                                        <a class=\"datatable-action\" title=\"View\" href=\"#\" target=\"_blank\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-link\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">View Public Report</span>\n                                        </a>\n                                        {% endif %}\n                                        {% if report.hasFile %}\n                                        <a class=\"datatable-action\" title=\"View\" href=\"#\" target=\"_blank\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-file-pdf\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                        </a>\n                                        {% endif %}\n                                        {% if not report.approved and (report.hasFile or report.publicReportUrl) %}\n                                        <a class=\"datatable-action\" title=\"Approve\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-check\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Approve</span>\n                                        </a>\n                                        {% endif %}\n                                        {% if not report.approved %}\n                                        <a class=\"datatable-action\" title=\"Upload\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-upload\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Upload</span>\n                                        </a>\n                                        <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                            <span class=\"datatable-action-icon\">\n                                                <i class=\"fa fa-trash\"></i>\n                                            </span>\n                                            <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                        </a>\n                                        {% endif %}\n                                    </td>\n                                </tr>\n                            {% endfor %}\n                            </tbody>\n                        </table>\n                    </div>\n                {% endif %}\n            </div>\n\n            <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Documents</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a href=\"#\" class=\"btn btn-sm btn-secondary\">\n                                <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                                <span class=\"btn-text\">Create document</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                {% if budget.documents|length == 0 %}\n                    <div class=\"card-body\">\n                        <p class=\"text-center\">This budget does not have any documents yet.</p>\n                    </div>\n                {% else %}\n                    <div class=\"datatable\">\n                        <table class=\"datatable-table\">\n                            <thead>\n                                <tr>\n                                    <th>Name</th>\n                                    <th>Uploaded by</th>\n                                    <th>Uploaded at</th>\n                                    <th></th>\n                                </tr>\n                            </thead>\n                            <tbody>\n                                {% for document in budget.documents %}\n                                    <tr data-id=\"{{ document.id }}\">\n                                        <th data-type=\"title\">{{ document.name }}</th>\n                                        <td>{{ document.uploadedBy }}</td>\n                                        <td>{{ localdatetime(date(document.uploadedAt)) }}</td>\n                                        <td data-type=\"actions\" data-label=\"Actions\">\n                                                <a class=\"datatable-action\" title=\"View\" href=\"#\" target=\"_blank\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-file-pdf\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">View</span>\n                                                </a>\n                                                <a class=\"datatable-action\" title=\"Delete\" href=\"#\">\n                                                    <span class=\"datatable-action-icon\">\n                                                        <i class=\"fa fa-trash\"></i>\n                                                    </span>\n                                                    <span class=\"datatable-action-label datatable-visually-hidden\">Delete</span>\n                                                </a>\n                                        </td>\n                                    </tr>\n                                {% endfor %}\n                            </tbody>\n                        </table>\n                    </div>\n                {% endif %}\n            </div>\n        </div>\n    {% endframe %}\n\n    {% frame %}\n        <div class=\"row justify-content-between\">\n            <div class=\"col-auto\">\n                <a href=\"#\" class=\"btn btn-outline-secondary\">\n                    <span class=\"btn-icon\">\n                        <i class=\"fas fa-arrow-left\"></i>\n                    </span>\n                    <span class=\"btn-text\">Back to Overview</span>\n                </a>\n            </div>\n        </div>\n    {% endframe %}\n\n{% endblock %}", "data": "{\n    \"budget\": {\n        \"id\": 12,\n        \"number\": 12,\n        \"name\": \"Content Team\",\n        \"year\": 2026,\n        \"active\": true,\n        \"hasAgreement\": true,\n        \"budget\": 15000,\n        \"allocated\": 12500,\n        \"spent\": 11520.75,\n        \"reimbursements\": {\n            \"open\": 2,\n            \"approved\": 1,\n            \"reimbursed\": 14,\n            \"declined\": 1\n        },\n        \"contributionRewards\": 3,\n        \"purposes\": [\n            {\n                \"id\": 81,\n                \"name\": \"Sprint Berlin\",\n                \"date\": \"2026-12-31\",\n                \"estimatedCost\": 4000,\n                \"actualCost\": 2615.4\n            },\n            {\n                \"id\": 82,\n                \"name\": \"Documentation workshops\",\n                \"date\": \"2026-12-31\",\n                \"estimatedCost\": 3500,\n                \"actualCost\": 3480\n            },\n            {\n                \"id\": 83,\n                \"name\": \"Contribution rewards 2026\",\n                \"date\": \"2026-12-31\",\n                \"estimatedCost\": 5000,\n                \"actualCost\": 5425.35\n            }\n        ],\n        \"owners\": {\n            \"jdoe\": \"Jane Doe\",\n            \"lberger\": \"Lukas Berger\"\n        },\n        \"responsibleBoardMembers\": {\n            \"msvensson\": \"Mira Svensson\"\n        },\n        \"reports\": [\n            {\n                \"id\": 211,\n                \"periodStart\": \"2026-01-01\",\n                \"periodEnd\": \"2026-06-30\",\n                \"handInDate\": \"2026-07-31\",\n                \"uploadedBy\": \"Jane Doe\",\n                \"uploadedAt\": \"2026-07-28 14:20\",\n                \"approved\": false,\n                \"publicReportUrl\": \"https://typo3.org/article/content-team-report-h1-2026\",\n                \"hasFile\": true\n            },\n            {\n                \"id\": 212,\n                \"periodStart\": \"2026-07-01\",\n                \"periodEnd\": \"2026-12-31\",\n                \"handInDate\": \"2027-01-31\",\n                \"uploadedBy\": null,\n                \"uploadedAt\": null,\n                \"approved\": false,\n                \"publicReportUrl\": null,\n                \"hasFile\": false\n            }\n        ],\n        \"documents\": [\n            {\n                \"id\": 9,\n                \"name\": \"Sprint planning Berlin\",\n                \"uploadedBy\": \"Lukas Berger\",\n                \"uploadedAt\": \"2026-09-02 10:05\"\n            }\n        ]\n    }\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Reimbursement</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My reimbursements</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Request reimbursement</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Reimbursement detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Payment methods</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Budget detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Purpose</span></a>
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
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="row">
            <div class="col">
                <h1 class="mb-0 pt-1">#12
                    <span>Content Team</span>
                </h1>
            </div>
            <div class="col-auto">
                <a class="btn btn-lg btn-outline-light" title="Update" href="#">
                    <span class="btn-icon">
                        <i class="fa fa-cog"></i>
                    </span>
                </a>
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
                                                                        <div class="card">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-title">
                        <h3>Helpful Links</h3>
                    </div>
                </div>
            </div>
            <div class="datatable">
                <table class="datatable-table">
                    <tbody>
                        <tr>
                            <td>
                                <a href="#" target="_blank" rel="noopener noreferrer">Managing a budget (budget owner)</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <a href="#" target="_blank" rel="noopener noreferrer">Creating, managing and supervising a budget</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                For all budget-related issues and questions, please write to <a href="mailto:budget@typo3.org">budget@typo3.org</a>, not to the individual responsible persons.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <div class="card-deck card-deck-dashboard">
            <div class="card" style="min-width: calc(100% - 40px);">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Report</h3>
                        </div>
                    </div>
                </div>
                <div class="card-body">
                    <canvas id="budget-graph" budget="12" style="height: 100%; min-height: 300px; max-height: 350px;"></canvas>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Budget and transaction details</h3>
                        </div>
                        <div class="card-header-actions">
                            <a class="datatable-action" title="Show Transactions" href="#">
                                <span class="datatable-action-icon">
                                    <i class="fa fa-eye"></i>
                                </span>
                                <span class="datatable-action-label datatable-visually-hidden">Show Transactions</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div class="datatable">
                    <table class="datatable-table">
                        <tbody><tr>
                            <th height="54">Budget agreement</th>
                            <td data-type="number">
                                                                    <a href="#" target="_blank">View</a>
                                                            </td>
                        </tr>
                        <tr>
                            <th height="54">Total budget</th>
                            <td data-type="number">€15,000.00</td>
                        </tr>
                        <tr>
                            <th height="54">Allocated funds</th>
                            <td data-type="number">€12,500.00</td>
                        </tr>
                        <tr>
                            <th height="54">Spent funds</th>
                            <td data-type="number">€11,520.75</td>
                        </tr>
                    </tbody></table>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Reimbursements</h3>
                        </div>
                        <div class="card-header-actions">
                            <a class="datatable-action" title="Show Reimbursements" href="#">
                                <span class="datatable-action-icon">
                                    <i class="fa fa-eye"></i>
                                </span>
                                <span class="datatable-action-label datatable-visually-hidden">Show Reimbursements</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div class="datatable">
                    <table class="datatable-table">
                        <tbody><tr>
                            <th>
                                <span class="badge badge-primary">Open</span>
                            </th>
                            <td>2</td>
                            <td data-type="actions" data-label="Actions">
                                <a class="datatable-action" title="Show open Reimbursements" href="#">
                                    <span class="datatable-action-icon">
                                        <i class="fa fa-eye"></i>
                                    </span>
                                    <span class="datatable-action-label datatable-visually-hidden">Show open Reimbursements</span>
                                </a>
                            </td>
                        </tr>
                        <tr>
                            <th>
                                <span class="badge badge-success">Approved</span>
                            </th>
                            <td>1</td>
                            <td data-type="actions" data-label="Actions">
                                <a class="datatable-action" title="Show approved Reimbursements" href="#">
                                    <span class="datatable-action-icon">
                                        <i class="fa fa-eye"></i>
                                    </span>
                                    <span class="datatable-action-label datatable-visually-hidden">Show approved Reimbursements</span>
                                </a>
                            </td>
                        </tr>
                        <tr>
                            <th>
                                <span class="badge badge-success">Reimbursed</span>
                            </th>
                            <td>14</td>
                            <td data-type="actions" data-label="Actions">
                                <a class="datatable-action" title="Show reimbursed Reimbursements" href="#">
                                    <span class="datatable-action-icon">
                                        <i class="fa fa-eye"></i>
                                    </span>
                                    <span class="datatable-action-label datatable-visually-hidden">Show reimbursed Reimbursements</span>
                                </a>
                            </td>
                        </tr>
                        <tr>
                            <th>
                                <span class="badge badge-danger">Declined</span>
                            </th>
                            <td>1</td>
                            <td data-type="actions" data-label="Actions">
                                <a class="datatable-action" title="Show declined Reimbursements" href="#">
                                    <span class="datatable-action-icon">
                                        <i class="fa fa-eye"></i>
                                    </span>
                                    <span class="datatable-action-label datatable-visually-hidden">Show declined Reimbursements</span>
                                </a>
                            </td>
                        </tr>
                        <tr>
                            <th>
                                <span class="badge badge-primary">Contribution rewards</span>
                            </th>
                            <td>3</td>
                            <td data-type="actions" data-label="Actions">
                                <a class="datatable-action" title="Show declined Reimbursements" href="#">
                                    <span class="datatable-action-icon">
                                        <i class="fa fa-eye"></i>
                                    </span>
                                    <span class="datatable-action-label datatable-visually-hidden">Show contribution rewards</span>
                                </a>
                            </td>
                        </tr>
                    </tbody></table>
                </div>
            </div>
            <div class="card" style="min-width: calc(100% - 40px);">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Purposes</h3>
                        </div>
                        <div class="card-header-actions">
                            <a href="#" class="btn btn-sm btn-secondary">
                                <span class="btn-icon"><i class="fa fa-plus"></i></span>
                                <span class="btn-text">Create purpose</span>
                            </a>
                        </div>
                    </div>
                </div>
                                    <div class="datatable">
                        <table class="datatable-table">
                            <thead>
                                <tr>
                                    <th>Purpose</th>
                                    <th>Expiration Date</th>
                                    <th>Estimated Cost</th>
                                    <th>Actual Cost</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                                                    <tr data-id="81">
                                        <th data-type="title">Sprint Berlin</th>
                                        <td>    <span data-processor="localdate" data-value="2026-12-31T00:00:00+00:00">
        12/31/26
    </span>
</td>
                                        <td data-type="number">€
                                            4,000.00</td>
                                        <td data-type="number">€
                                            2,615.40</td>
                                        <td data-type="actions" data-label="Actions">
                                                <a class="datatable-action" title="View" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-eye"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                </a>
                                                <a class="datatable-action" title="Update" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-edit"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">Update</span>
                                                </a>
                                        </td>
                                    </tr>
                                                                    <tr data-id="82">
                                        <th data-type="title">Documentation workshops</th>
                                        <td>    <span data-processor="localdate" data-value="2026-12-31T00:00:00+00:00">
        12/31/26
    </span>
</td>
                                        <td data-type="number">€
                                            3,500.00</td>
                                        <td data-type="number">€
                                            3,480.00</td>
                                        <td data-type="actions" data-label="Actions">
                                                <a class="datatable-action" title="View" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-eye"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                </a>
                                                <a class="datatable-action" title="Update" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-edit"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">Update</span>
                                                </a>
                                        </td>
                                    </tr>
                                                                    <tr data-id="83">
                                        <th data-type="title">Contribution rewards 2026</th>
                                        <td>    <span data-processor="localdate" data-value="2026-12-31T00:00:00+00:00">
        12/31/26
    </span>
</td>
                                        <td data-type="number">€
                                            5,000.00</td>
                                        <td data-type="number">€
                                            5,425.35</td>
                                        <td data-type="actions" data-label="Actions">
                                                <a class="datatable-action" title="View" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-eye"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                </a>
                                                <a class="datatable-action" title="Update" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-edit"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">Update</span>
                                                </a>
                                        </td>
                                    </tr>
                                                            </tbody>
                        </table>
                    </div>
                            </div>
            <div class="card" style="min-width: calc(100% - 40px);">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Budget Owners</h3>
                        </div>
                        <div class="card-header-actions">
                            <a href="#" class="btn btn-sm btn-secondary">
                                <span class="btn-icon"><i class="fa fa-plus"></i></span>
                                <span class="btn-text">Add a budget owner</span>
                            </a>
                        </div>
                    </div>
                </div>
                                    <div class="datatable">
                        <table class="datatable-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Username</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                                                    <tr>
                                        <th data-type="title">Jane Doe</th>
                                        <th data-type="title">jdoe</th>
                                        <td data-type="actions" data-label="Actions">
                                                                                                <a class="datatable-action" title="Remove" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-trash"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">Remove</span>
                                                </a>
                                        </td>
                                    </tr>
                                                                    <tr>
                                        <th data-type="title">Lukas Berger</th>
                                        <th data-type="title">lberger</th>
                                        <td data-type="actions" data-label="Actions">
                                                                                                <a class="datatable-action" title="Remove" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-trash"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">Remove</span>
                                                </a>
                                        </td>
                                    </tr>
                                                            </tbody>
                        </table>
                    </div>
                            </div>
            <div class="card" style="min-width: calc(100% - 40px);">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Responsible Board Members</h3>
                        </div>
                        <div class="card-header-actions">
                            <a href="#" class="btn btn-sm btn-secondary">
                                <span class="btn-icon"><i class="fa fa-plus"></i></span>
                                <span class="btn-text">Add a board member</span>
                            </a>
                        </div>
                    </div>
                </div>
                                    <div class="datatable">
                        <table class="datatable-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Username</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                                                    <tr>
                                        <th data-type="title">Mira Svensson</th>
                                        <th data-type="title">msvensson</th>
                                        <td data-type="actions" data-label="Actions">
                                                <a class="datatable-action" title="Remove" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-trash"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">Remove</span>
                                                </a>
                                        </td>
                                    </tr>
                                                            </tbody>
                        </table>
                    </div>
                            </div>

            <div class="card" style="min-width: calc(100% - 40px);">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Reports and deadlines</h3>
                        </div>
                        <div class="card-header-actions">
                            <a href="#" class="btn btn-sm btn-secondary">
                                <span class="btn-icon"><i class="fa fa-plus"></i></span>
                                <span class="btn-text">Create reporting deadline</span>
                            </a>
                        </div>
                    </div>
                </div>
                                    <div class="datatable">
                        <table class="datatable-table">
                            <thead>
                            <tr>
                                <th>Period</th>
                                <th>Deadline</th>
                                <th>Uploaded by</th>
                                <th>Uploaded at</th>
                                <th>Approved</th>
                                <th></th>
                            </tr>
                            </thead>
                            <tbody>
                                                            <tr data-id="211">
                                    <th data-type="title">    <span data-processor="localdate" data-value="2026-01-01T00:00:00+00:00">
        01/01/26
    </span>
 /     <span data-processor="localdate" data-value="2026-06-30T00:00:00+00:00">
        06/30/26
    </span>
</th>
                                    <td data-type="title">    <span data-processor="localdate" data-value="2026-07-31T00:00:00+00:00">
        07/31/26
    </span>
</td>
                                    <td>Jane Doe</td>
                                    <td>    <span data-processor="localdatetime" data-value="2026-07-28T14:20:00+00:00">
        07/28/26, 14:20
    </span>
</td>
                                    <td>
                                                                                    <span class="badge badge-danger">No</span>
                                                                            </td>
                                    <td data-type="actions" data-label="Actions">
                                                                                <a class="datatable-action" title="View" href="#" target="_blank">
                                            <span class="datatable-action-icon">
                                                <i class="fa fa-link"></i>
                                            </span>
                                            <span class="datatable-action-label datatable-visually-hidden">View Public Report</span>
                                        </a>
                                                                                                                        <a class="datatable-action" title="View" href="#" target="_blank">
                                            <span class="datatable-action-icon">
                                                <i class="fa fa-file-pdf"></i>
                                            </span>
                                            <span class="datatable-action-label datatable-visually-hidden">View</span>
                                        </a>
                                                                                                                        <a class="datatable-action" title="Approve" href="#">
                                            <span class="datatable-action-icon">
                                                <i class="fa fa-check"></i>
                                            </span>
                                            <span class="datatable-action-label datatable-visually-hidden">Approve</span>
                                        </a>
                                                                                                                        <a class="datatable-action" title="Upload" href="#">
                                            <span class="datatable-action-icon">
                                                <i class="fa fa-upload"></i>
                                            </span>
                                            <span class="datatable-action-label datatable-visually-hidden">Upload</span>
                                        </a>
                                        <a class="datatable-action" title="Delete" href="#">
                                            <span class="datatable-action-icon">
                                                <i class="fa fa-trash"></i>
                                            </span>
                                            <span class="datatable-action-label datatable-visually-hidden">Delete</span>
                                        </a>
                                                                            </td>
                                </tr>
                                                            <tr data-id="212">
                                    <th data-type="title">    <span data-processor="localdate" data-value="2026-07-01T00:00:00+00:00">
        07/01/26
    </span>
 /     <span data-processor="localdate" data-value="2026-12-31T00:00:00+00:00">
        12/31/26
    </span>
</th>
                                    <td data-type="title">    <span data-processor="localdate" data-value="2027-01-31T00:00:00+00:00">
        01/31/27
    </span>
</td>
                                    <td></td>
                                    <td></td>
                                    <td>
                                                                                    <span class="badge badge-danger">No</span>
                                                                            </td>
                                    <td data-type="actions" data-label="Actions">
                                                                                                                                                                                                        <a class="datatable-action" title="Upload" href="#">
                                            <span class="datatable-action-icon">
                                                <i class="fa fa-upload"></i>
                                            </span>
                                            <span class="datatable-action-label datatable-visually-hidden">Upload</span>
                                        </a>
                                        <a class="datatable-action" title="Delete" href="#">
                                            <span class="datatable-action-icon">
                                                <i class="fa fa-trash"></i>
                                            </span>
                                            <span class="datatable-action-label datatable-visually-hidden">Delete</span>
                                        </a>
                                                                            </td>
                                </tr>
                                                        </tbody>
                        </table>
                    </div>
                            </div>

            <div class="card" style="min-width: calc(100% - 40px);">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Documents</h3>
                        </div>
                        <div class="card-header-actions">
                            <a href="#" class="btn btn-sm btn-secondary">
                                <span class="btn-icon"><i class="fa fa-plus"></i></span>
                                <span class="btn-text">Create document</span>
                            </a>
                        </div>
                    </div>
                </div>
                                    <div class="datatable">
                        <table class="datatable-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Uploaded by</th>
                                    <th>Uploaded at</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                                                    <tr data-id="9">
                                        <th data-type="title">Sprint planning Berlin</th>
                                        <td>Lukas Berger</td>
                                        <td>    <span data-processor="localdatetime" data-value="2026-09-02T10:05:00+00:00">
        09/02/26, 10:05
    </span>
</td>
                                        <td data-type="actions" data-label="Actions">
                                                <a class="datatable-action" title="View" href="#" target="_blank">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-file-pdf"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">View</span>
                                                </a>
                                                <a class="datatable-action" title="Delete" href="#">
                                                    <span class="datatable-action-icon">
                                                        <i class="fa fa-trash"></i>
                                                    </span>
                                                    <span class="datatable-action-label datatable-visually-hidden">Delete</span>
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

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="row justify-content-between">
            <div class="col-auto">
                <a href="#" class="btn btn-outline-secondary">
                    <span class="btn-icon">
                        <i class="fas fa-arrow-left"></i>
                    </span>
                    <span class="btn-text">Back to Overview</span>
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

export const Purpose = {
    name: "Purpose",
    parameters: {"docs": {"source": {"code": "<div class=\"page-wrapper page-background-lighter\">\n        <header class=\"page-header\">\n            <typo3-universe>\n                <!-- Fallback to consume the defined space on loading and no component support -->\n                <div style=\"display: block; height: 44px; background-color: #313131;\"></div>\n            </typo3-universe>\n            <nav class=\"navbar navbar-mainnavigation navbar-light bg-white navbar-breakpoint-lg\" role=\"banner\">\n                <div class=\"container\">\n                    <a class=\"navbar-brand\" href=\"#\">\n                        <span class=\"navbar-brand-text\">\n                            <img src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"TYPO3\" class=\"navbar-brand-logo\"> <span class=\"navbar-brand-name\">Reimbursement</span>\n                        </span>\n                    </a>\n                    <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#mainnavigation\" aria-controls=\"mainnavigation\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n                        <span class=\"navbar-toggler-icon\"></span>\n                    </button>\n                    <div class=\"collapse navbar-collapse\" id=\"mainnavigation\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">My reimbursements</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Request reimbursement</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Reimbursement detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Payment methods</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget list</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link\"><span class=\"nav-item-label\">Budget detail</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                                <li class=\"nav-item\">\n                                                                                                                                                                                                    <a href=\"#\" class=\"nav-link active\" aria-current=\"page\"><span class=\"nav-item-label\">Purpose</span></a>\n                                                                                                                                                                                                </li>\n                                                                                                                                                                                            </ul>\n    \n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                                            <li class=\"nav-item nav-item-search\">\n                                                                                                                <a href=\"#\" class=\"nav-link js-search-dialog-toggle\" title=\"Search\" aria-controls=\"search-dialog\" aria-expanded=\"false\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-search\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Search</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                                            <li class=\"nav-item dropdown dropdown-hover\">\n                                                                                                                                                <a href=\"#\" class=\"nav-link dropdown-toggle\" aria-expanded=\"false\">\n            \n            \n                    <span class=\"nav-item-label\">Jane Doe</span>\n    \n            \n                </a>\n\n                                                                                                                                                                                                        <div class=\"dropdown-menu\">\n                                                                                                                                                                                                                                                                                                                        <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-cog\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Settings</span>\n    \n            \n                </a>\n\n                            \n            \n                                                                                                                                                                                                                        <div class=\"dropdown-divider\"></div>\n            \n                            \n            \n                                                                                                                                                                                                                                                                                <a href=\"#\" class=\"dropdown-item\">\n            \n                                        <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-logout\"></use></svg></span></span>\n            \n                    <span class=\"nav-item-label\">Sign out</span>\n    \n            \n                </a>\n\n                            \n            \n                    \n        </div>\n    \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                                        <template class=\"navbar-more-template\">\n                        <li class=\"nav-item dropdown navbar-more\">\n                            <button type=\"button\" class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" aria-expanded=\"false\">\n                                <span aria-hidden=\"true\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-menu-alternative-horizontal\"></use></svg></span></span></span>\n                                <span class=\"nav-item-label\">More</span>\n                            </button>\n                            <div class=\"dropdown-menu\"></div>\n                        </li>\n                    </template>\n                </div>\n            </nav>\n            \n                                     \n    \n                    </header>\n\n        <div class=\"page-main\">\n                                                    <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-after frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                                                                                                <nav class=\"breadcrumb-nav\" aria-label=\"Breadcrumb\">\n        <ol class=\"breadcrumb breadcrumb-trail\">\n                            <li class=\"breadcrumb-item\"><a href=\"#\" title=\"Home\">Home</a></li>\n                                                            <li class=\"breadcrumb-item active\" aria-current=\"page\">Examples</li>\n                                    </ol>\n    </nav>\n\n                                    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                                <div class=\"frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                            <h1 class=\"h4\">Purpose: Sprint Berlin on Budget: #12 Content Team</h1>\n                \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                                                    \n            \n                        <main class=\"page-main-content\">    \n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card-deck card-deck-dashboard\">\n            <div class=\"card\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Report</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a class=\"datatable-action\" href=\"#\" title=\"Show Transactions\">\n                                <span class=\"datatable-action-icon\">\n                                    <i class=\"fa fa-eye\"></i>\n                                </span>\n                                <span class=\"datatable-action-label datatable-visually-hidden\">Show Transactions</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"card-body\">\n                    <canvas id=\"purpose-graph\" purpose=\"81\" style=\"height: 100%; min-height: 300px; max-height: 350px;\"></canvas>\n                </div>\n            </div>\n            <div class=\"card\">\n                <div class=\"card-header\">\n                    <h3>Reimbursements</h3>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                            <tbody><tr>\n        <th><span class=\"badge badge-primary\">Open</span></th>\n        <td>2</td>\n        <td data-type=\"actions\" data-label=\"Actions\">\n            <a class=\"datatable-action\" title=\"Show open Reimbursements\" href=\"#\">\n                <span class=\"datatable-action-icon\">\n                    <i class=\"fa fa-eye\"></i>\n                </span>\n                <span class=\"datatable-action-label datatable-visually-hidden\">Show open Reimbursements</span>\n            </a>\n        </td>\n    </tr>\n\n                            <tr>\n        <th><span class=\"badge badge-success\">Approved</span></th>\n        <td>1</td>\n        <td data-type=\"actions\" data-label=\"Actions\">\n            <a class=\"datatable-action\" title=\"Show approved Reimbursements\" href=\"#\">\n                <span class=\"datatable-action-icon\">\n                    <i class=\"fa fa-eye\"></i>\n                </span>\n                <span class=\"datatable-action-label datatable-visually-hidden\">Show approved Reimbursements</span>\n            </a>\n        </td>\n    </tr>\n\n                            <tr>\n        <th><span class=\"badge badge-success\">Reimbursed</span></th>\n        <td>5</td>\n        <td data-type=\"actions\" data-label=\"Actions\">\n            <a class=\"datatable-action\" title=\"Show reimbursed Reimbursements\" href=\"#\">\n                <span class=\"datatable-action-icon\">\n                    <i class=\"fa fa-eye\"></i>\n                </span>\n                <span class=\"datatable-action-label datatable-visually-hidden\">Show reimbursed Reimbursements</span>\n            </a>\n        </td>\n    </tr>\n\n                            <tr>\n        <th><span class=\"badge badge-danger\">Declined</span></th>\n        <td>0</td>\n        <td data-type=\"actions\" data-label=\"Actions\">\n            <a class=\"datatable-action\" title=\"Show declined Reimbursements\" href=\"#\">\n                <span class=\"datatable-action-icon\">\n                    <i class=\"fa fa-eye\"></i>\n                </span>\n                <span class=\"datatable-action-label datatable-visually-hidden\">Show declined Reimbursements</span>\n            </a>\n        </td>\n    </tr>\n\n                    </tbody></table>\n                </div>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card\">\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                    <tr>\n                        <th data-type=\"title\"><strong>Initial purpose funds</strong></th>\n                        <td data-type=\"number\">€ 4,000.00</td>\n                    </tr>\n                    <tr>\n                        <td><strong>Sum of transactions</strong></td>\n                        <td data-type=\"number\">€ -2,615.40</td>\n                    </tr>\n                    <tr>\n                        <td><strong>Current balance</strong></td>\n                        <td data-type=\"number\">€ 1,384.60</td>\n                    </tr>\n                    </tbody>\n                </table>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Purpose limited to specific users</h3>\n                    </div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-success\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                            <span class=\"btn-text\">Add a user</span>\n                        </a>\n                    </div>\n                </div>\n            </div>\n                            <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Name</th>\n                            <th>Username</th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                                                    <tr>\n                                <th data-type=\"title\">Jane Doe</th>\n                                <th data-type=\"title\">jdoe</th>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"Remove\" href=\"#\">\n                                        <span class=\"datatable-action-icon\">\n                                            <i class=\"fa fa-trash\"></i>\n                                        </span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Remove</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">Lukas Berger</th>\n                                <th data-type=\"title\">lberger</th>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"Remove\" href=\"#\">\n                                        <span class=\"datatable-action-icon\">\n                                            <i class=\"fa fa-trash\"></i>\n                                        </span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Remove</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                    <tr>\n                                <th data-type=\"title\">Mira Svensson</th>\n                                <th data-type=\"title\">msvensson</th>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"Remove\" href=\"#\">\n                                        <span class=\"datatable-action-icon\">\n                                            <i class=\"fa fa-trash\"></i>\n                                        </span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Remove</span>\n                                    </a>\n                                </td>\n                            </tr>\n                                                </tbody>\n                    </table>\n                </div>\n                    </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                <div class=\"row justify-content-between\">\n            <div class=\"col-auto\">\n                <a href=\"#\" class=\"btn btn-outline-secondary\">\n                    <span class=\"btn-icon\"><i class=\"fas fa-arrow-left\"></i></span>\n                    <span class=\"btn-text\">Back to Budget</span>\n                </a>\n            </div>\n        </div>\n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n</main>\n                    </div>\n\n        <footer class=\"page-footer\">\n                    <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-lighter frame-no-backgroundimage frame-ruler-before frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                \n        \n    \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n                <div class=\"frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none\">\n    <div class=\"frame-group-container frame-group-container-default\">\n        <div class=\"frame-group-inner\">\n                        <div class=\"frame-container frame-container-default\">\n                <div class=\"frame-inner\">\n                                                        <ul class=\"page-footer-social\">\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.facebook.com/typo3\" title=\"Follow us on Facebook\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-facebook\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.instagram.com/typo3_official\" title=\"Follow us on Instagram\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-instagram\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://www.linkedin.com/company/typo3-gmbh\" title=\"Follow us on LinkedIn\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-linkedin\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://youtube.com/typo3\" title=\"Follow us on YouTube\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-youtube\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://bsky.app/profile/typo3.com\" title=\"Follow us on BlueSky\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-bluesky\"></use></svg></span></span>\n                        </a>\n                    </li>\n                    <li>\n                        <a class=\"page-footer-social-link\" href=\"https://typo3.social/@typo3\" title=\"Follow us on Mastodon\">\n                            <span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-mastodon\"></use></svg></span></span>\n                        </a>\n                    </li>\n                </ul>\n                <div class=\"page-footer-meta\">\n                    <div class=\"page-footer-copyright\">\n                        <span>© 2026 <a href=\"https://typo3.com\" target=\"_blank\">TYPO3 GmbH</a>.</span>\n                    </div>\n                    <div class=\"page-footer-menu\">\n                                                                                                                                                            <ul class=\"navbar-nav\">\n                                                                                                                                                                                    <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/privacy-policy\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Privacy Policy</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://typo3.com/legal-notice\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Legal Notice</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                                                                                                                                                        <li class=\"nav-item\">\n                                                                                                                        <a href=\"https://support.typo3.com\" class=\"nav-link\">\n            \n            \n                    <span class=\"nav-item-label\">Feedback</span>\n    \n            \n                </a>\n\n                            \n                    </li>\n            \n                    \n        </ul>\n    \n                    </div>\n                </div>\n            \n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n        </footer>\n    </div>", "language": "html"}}, "hottie": {"page": true, "twig": "{#\n # One purpose of a budget in the Reimbursement Tool: the report, the number\n # of reimbursements per state, the funds and a card with the users the\n # purpose is limited to. All data comes from the provider\n # \"example/reimbursement-purpose\".\n #}\n{% extends '@Template/styleguide/example/layout.html.twig' %}\n{% block title %}Purpose: {{ purpose.name }} on Budget: #{{ purpose.budget.number }} {{ purpose.budget.name }}{% endblock %}\n{% block headline %}Purpose: {{ purpose.name }} on Budget: #{{ purpose.budget.number }} {{ purpose.budget.name }}{% endblock %}\n\n{% macro count(badge, label, value, title) %}\n    <tr>\n        <th><span class=\"badge {{ badge }}\">{{ label }}</span></th>\n        <td>{{ value }}</td>\n        <td data-type=\"actions\" data-label=\"Actions\">\n            <a class=\"datatable-action\" title=\"{{ title }}\" href=\"#\">\n                <span class=\"datatable-action-icon\">\n                    <i class=\"fa fa-eye\"></i>\n                </span>\n                <span class=\"datatable-action-label datatable-visually-hidden\">{{ title }}</span>\n            </a>\n        </td>\n    </tr>\n{% endmacro %}\n\n{% block body %}\n    {% import _self as ui %}\n\n    {% frame %}\n        <div class=\"card-deck card-deck-dashboard\">\n            <div class=\"card\">\n                <div class=\"card-header\">\n                    <div class=\"card-header-bar\">\n                        <div class=\"card-header-title\">\n                            <h3>Report</h3>\n                        </div>\n                        <div class=\"card-header-actions\">\n                            <a class=\"datatable-action\" href=\"#\" title=\"Show Transactions\">\n                                <span class=\"datatable-action-icon\">\n                                    <i class=\"fa fa-eye\"></i>\n                                </span>\n                                <span class=\"datatable-action-label datatable-visually-hidden\">Show Transactions</span>\n                            </a>\n                        </div>\n                    </div>\n                </div>\n                <div class=\"card-body\">\n                    <canvas id=\"purpose-graph\" purpose=\"{{ purpose.id }}\" style=\"height: 100%; min-height: 300px; max-height: 350px;\"></canvas>\n                </div>\n            </div>\n            <div class=\"card\">\n                <div class=\"card-header\">\n                    <h3>Reimbursements</h3>\n                </div>\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        {{ ui.count('badge-primary', 'Open', purpose.reimbursements.open, 'Show open Reimbursements') }}\n                        {{ ui.count('badge-success', 'Approved', purpose.reimbursements.approved, 'Show approved Reimbursements') }}\n                        {{ ui.count('badge-success', 'Reimbursed', purpose.reimbursements.reimbursed, 'Show reimbursed Reimbursements') }}\n                        {{ ui.count('badge-danger', 'Declined', purpose.reimbursements.declined, 'Show declined Reimbursements') }}\n                    </table>\n                </div>\n            </div>\n        </div>\n    {% endframe %}\n\n    {% frame %}\n        <div class=\"card\">\n            <div class=\"datatable\">\n                <table class=\"datatable-table\">\n                    <tbody>\n                    <tr>\n                        <th data-type=\"title\"><strong>Initial purpose funds</strong></th>\n                        <td data-type=\"number\">€ {{ purpose.estimatedCost|number_format(2) }}</td>\n                    </tr>\n                    <tr>\n                        <td><strong>Sum of transactions</strong></td>\n                        <td data-type=\"number\">€ {{ purpose.transactions|number_format(2) }}</td>\n                    </tr>\n                    <tr>\n                        <td><strong>Current balance</strong></td>\n                        <td data-type=\"number\">€ {{ (purpose.estimatedCost + purpose.transactions)|number_format(2) }}</td>\n                    </tr>\n                    </tbody>\n                </table>\n            </div>\n        </div>\n    {% endframe %}\n\n    {% frame %}\n        <div class=\"card\" style=\"min-width: calc(100% - 40px);\">\n            <div class=\"card-header\">\n                <div class=\"card-header-bar\">\n                    <div class=\"card-header-title\">\n                        <h3>Purpose limited to specific users</h3>\n                    </div>\n                    <div class=\"card-header-actions\">\n                        <a href=\"#\" class=\"btn btn-success\">\n                            <span class=\"btn-icon\"><i class=\"fa fa-plus\"></i></span>\n                            <span class=\"btn-text\">Add a user</span>\n                        </a>\n                    </div>\n                </div>\n            </div>\n            {% if purpose.users|length == 0 %}\n                <div class=\"card-body\">\n                    <p class=\"text-center\">This purpose is not limited to certain users. Anyone can submit reimbursements on this purpose.</p>\n                </div>\n            {% else %}\n                <div class=\"datatable\">\n                    <table class=\"datatable-table\">\n                        <thead>\n                        <tr>\n                            <th>Name</th>\n                            <th>Username</th>\n                            <th></th>\n                        </tr>\n                        </thead>\n                        <tbody>\n                        {% for username, realname in purpose.users %}\n                            <tr>\n                                <th data-type=\"title\">{{ realname }}</th>\n                                <th data-type=\"title\">{{ username }}</th>\n                                <td data-type=\"actions\" data-label=\"Actions\">\n                                    <a class=\"datatable-action\" title=\"Remove\" href=\"#\">\n                                        <span class=\"datatable-action-icon\">\n                                            <i class=\"fa fa-trash\"></i>\n                                        </span>\n                                        <span class=\"datatable-action-label datatable-visually-hidden\">Remove</span>\n                                    </a>\n                                </td>\n                            </tr>\n                        {% endfor %}\n                        </tbody>\n                    </table>\n                </div>\n            {% endif %}\n        </div>\n    {% endframe %}\n\n    {% frame %}\n        <div class=\"row justify-content-between\">\n            <div class=\"col-auto\">\n                <a href=\"#\" class=\"btn btn-outline-secondary\">\n                    <span class=\"btn-icon\"><i class=\"fas fa-arrow-left\"></i></span>\n                    <span class=\"btn-text\">Back to Budget</span>\n                </a>\n            </div>\n        </div>\n    {% endframe %}\n\n{% endblock %}", "data": "{\n    \"purpose\": {\n        \"id\": 81,\n        \"name\": \"Sprint Berlin\",\n        \"budget\": {\n            \"id\": 12,\n            \"number\": 12,\n            \"name\": \"Content Team\"\n        },\n        \"reimbursements\": {\n            \"open\": 2,\n            \"approved\": 1,\n            \"reimbursed\": 5,\n            \"declined\": 0\n        },\n        \"estimatedCost\": 4000,\n        \"transactions\": -2615.4,\n        \"users\": {\n            \"jdoe\": \"Jane Doe\",\n            \"lberger\": \"Lukas Berger\",\n            \"msvensson\": \"Mira Svensson\"\n        }\n    }\n}"}},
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
                            <img src="dist/images/typo3-soul.64e3dbba.svg" alt="TYPO3" class="navbar-brand-logo"> <span class="navbar-brand-name">Reimbursement</span>
                        </span>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="mainnavigation">
                                                                                                                                                            <ul class="navbar-nav">
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">My reimbursements</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Request reimbursement</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Reimbursement detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Payment methods</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget list</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link"><span class="nav-item-label">Budget detail</span></a>
                                                                                                                                                                                                </li>
                                                                                                                                                                                                <li class="nav-item">
                                                                                                                                                                                                    <a href="#" class="nav-link active" aria-current="page"><span class="nav-item-label">Purpose</span></a>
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
                                                                <div class="frame frame-layout-default frame-size-small frame-height-auto frame-background-primary frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                            <h1 class="h4">Purpose: Sprint Berlin on Budget: #12 Content Team</h1>
                
                </div>
            </div>
        </div>
    </div>
</div>
                                                    
            
                        <main class="page-main-content">    
    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card-deck card-deck-dashboard">
            <div class="card">
                <div class="card-header">
                    <div class="card-header-bar">
                        <div class="card-header-title">
                            <h3>Report</h3>
                        </div>
                        <div class="card-header-actions">
                            <a class="datatable-action" href="#" title="Show Transactions">
                                <span class="datatable-action-icon">
                                    <i class="fa fa-eye"></i>
                                </span>
                                <span class="datatable-action-label datatable-visually-hidden">Show Transactions</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div class="card-body">
                    <canvas id="purpose-graph" purpose="81" style="height: 100%; min-height: 300px; max-height: 350px;"></canvas>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <h3>Reimbursements</h3>
                </div>
                <div class="datatable">
                    <table class="datatable-table">
                            <tbody><tr>
        <th><span class="badge badge-primary">Open</span></th>
        <td>2</td>
        <td data-type="actions" data-label="Actions">
            <a class="datatable-action" title="Show open Reimbursements" href="#">
                <span class="datatable-action-icon">
                    <i class="fa fa-eye"></i>
                </span>
                <span class="datatable-action-label datatable-visually-hidden">Show open Reimbursements</span>
            </a>
        </td>
    </tr>

                            <tr>
        <th><span class="badge badge-success">Approved</span></th>
        <td>1</td>
        <td data-type="actions" data-label="Actions">
            <a class="datatable-action" title="Show approved Reimbursements" href="#">
                <span class="datatable-action-icon">
                    <i class="fa fa-eye"></i>
                </span>
                <span class="datatable-action-label datatable-visually-hidden">Show approved Reimbursements</span>
            </a>
        </td>
    </tr>

                            <tr>
        <th><span class="badge badge-success">Reimbursed</span></th>
        <td>5</td>
        <td data-type="actions" data-label="Actions">
            <a class="datatable-action" title="Show reimbursed Reimbursements" href="#">
                <span class="datatable-action-icon">
                    <i class="fa fa-eye"></i>
                </span>
                <span class="datatable-action-label datatable-visually-hidden">Show reimbursed Reimbursements</span>
            </a>
        </td>
    </tr>

                            <tr>
        <th><span class="badge badge-danger">Declined</span></th>
        <td>0</td>
        <td data-type="actions" data-label="Actions">
            <a class="datatable-action" title="Show declined Reimbursements" href="#">
                <span class="datatable-action-icon">
                    <i class="fa fa-eye"></i>
                </span>
                <span class="datatable-action-label datatable-visually-hidden">Show declined Reimbursements</span>
            </a>
        </td>
    </tr>

                    </tbody></table>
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
                                                <div class="card">
            <div class="datatable">
                <table class="datatable-table">
                    <tbody>
                    <tr>
                        <th data-type="title"><strong>Initial purpose funds</strong></th>
                        <td data-type="number">€ 4,000.00</td>
                    </tr>
                    <tr>
                        <td><strong>Sum of transactions</strong></td>
                        <td data-type="number">€ -2,615.40</td>
                    </tr>
                    <tr>
                        <td><strong>Current balance</strong></td>
                        <td data-type="number">€ 1,384.60</td>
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

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="card" style="min-width: calc(100% - 40px);">
            <div class="card-header">
                <div class="card-header-bar">
                    <div class="card-header-title">
                        <h3>Purpose limited to specific users</h3>
                    </div>
                    <div class="card-header-actions">
                        <a href="#" class="btn btn-success">
                            <span class="btn-icon"><i class="fa fa-plus"></i></span>
                            <span class="btn-text">Add a user</span>
                        </a>
                    </div>
                </div>
            </div>
                            <div class="datatable">
                    <table class="datatable-table">
                        <thead>
                        <tr>
                            <th>Name</th>
                            <th>Username</th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                                                    <tr>
                                <th data-type="title">Jane Doe</th>
                                <th data-type="title">jdoe</th>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="Remove" href="#">
                                        <span class="datatable-action-icon">
                                            <i class="fa fa-trash"></i>
                                        </span>
                                        <span class="datatable-action-label datatable-visually-hidden">Remove</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">Lukas Berger</th>
                                <th data-type="title">lberger</th>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="Remove" href="#">
                                        <span class="datatable-action-icon">
                                            <i class="fa fa-trash"></i>
                                        </span>
                                        <span class="datatable-action-label datatable-visually-hidden">Remove</span>
                                    </a>
                                </td>
                            </tr>
                                                    <tr>
                                <th data-type="title">Mira Svensson</th>
                                <th data-type="title">msvensson</th>
                                <td data-type="actions" data-label="Actions">
                                    <a class="datatable-action" title="Remove" href="#">
                                        <span class="datatable-action-icon">
                                            <i class="fa fa-trash"></i>
                                        </span>
                                        <span class="datatable-action-label datatable-visually-hidden">Remove</span>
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

    <div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-default frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
                        <div class="frame-container frame-container-default">
                <div class="frame-inner">
                                                <div class="row justify-content-between">
            <div class="col-auto">
                <a href="#" class="btn btn-outline-secondary">
                    <span class="btn-icon"><i class="fas fa-arrow-left"></i></span>
                    <span class="btn-text">Back to Budget</span>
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
