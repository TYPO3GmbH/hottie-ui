import { asset } from '../helpers.js';

export default {
    title: "TYPO3 installation/Partners",
    parameters: {
        docs: { description: { component: "The partner lists and the head of a partner page (EXT:partner): dark cards with the logo in a white box. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css` and `site.css`." } },
    },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
};

export const PartnerCards = {
    name: "Partner cards",
    render: () => `
<div id="c10901" class=" frame frame-default frame-type-partner_list frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h2 class="element-header  ">
                <span>TYPO3 Consultant Partners</span>
            </h2>
        </div>
        <div class="content-main">
<div class="partner-list">
            <div class="partner-list-results">
            <div class="partner-list-results-views">
                <div class="partner-list-results-list">
                    <div class="partner-grid">
    <div class="card card-linked card-background-darker partner-card">
            <div class="card-img-top partner-card-logo">
                <img alt="eCentral GmbH" loading="lazy" src="${asset('images/placeholder.png')}" width="440" height="440">
            </div>
        <div class="card-body">
            <h2 class="card-title">
                <a href="#">
                    eCentral GmbH
                </a>
            </h2>
                <p class="partner-card-location">
                    Marburg, Germany
                </p>
                <p class="partner-card-types">
                        CONSULTANT PARTNER
                </p>
        </div>
            <div class="card-footer">
                <a class="btn btn-default card-link" href="#">
                    Partner profile
                </a>
            </div>
    </div>
    <div class="card card-linked card-background-darker partner-card">
            <div class="card-img-top partner-card-logo">
                <img alt="Flowd GmbH" loading="lazy" src="${asset('images/placeholder.png')}" width="440" height="127">
            </div>
        <div class="card-body">
            <h2 class="card-title">
                <a href="#">
                    Flowd GmbH
                </a>
            </h2>
                <p class="partner-card-location">
                    Butzbach, Germany
                </p>
                <p class="partner-card-types">
                        CONSULTANT PARTNER
                </p>
                <p class="partner-card-abstract">
                        Quality, security and long-term thinking instead of quick effects. You talk directly to the developers and architects who build and run your system, for fast feedback and decisions made on solid technical ground. TYPO3 Silver Member, certified, and active in the Core and its…
                </p>
        </div>
            <div class="card-footer">
                <a class="btn btn-default card-link" href="#">
                    Partner profile
                </a>
            </div>
    </div>
    <div class="card card-linked card-background-darker partner-card">
            <div class="card-img-top partner-card-logo">
                <img alt="plus B GmbH" loading="lazy" src="${asset('images/placeholder.png')}" width="440" height="196">
            </div>
        <div class="card-body">
            <h2 class="card-title">
                <a href="#">
                    plus B GmbH
                </a>
            </h2>
                <p class="partner-card-location">
                    Berlin, Germany
                </p>
                <p class="partner-card-types">
                        CONSULTANT PARTNER
                </p>
                <p class="partner-card-abstract">
                        We are a digital service provider from Berlin. Our clients include agencies, medium-sized companies, NGOs and public institutions who value us for our ability to advise, program and successfully implement projects. Together, we find creative and reliable answers to the…
                </p>
        </div>
            <div class="card-footer">
                <a class="btn btn-default card-link" href="#">
                    Partner profile
                </a>
            </div>
    </div>
    <div class="card card-linked card-background-darker partner-card">
            <div class="card-img-top partner-card-logo">
                <img alt="W-Seils" loading="lazy" src="${asset('images/placeholder.png')}" width="440" height="178">
            </div>
        <div class="card-body">
            <h2 class="card-title">
                <a href="#">
                    W-Seils
                </a>
            </h2>
                <p class="partner-card-location">
                    Nantes, France
                </p>
                <p class="partner-card-types">
                        CONSULTANT PARTNER
                </p>
                <p class="partner-card-abstract">
                        20 ans d’expérience.  Nous accompagnons vos projets numériques, de la réflexion à l'amélioration continue. Vous bénéficiez de plateformes performantes, accessibles à tous et conçues pour rester efficaces pendant de nombreuses années.
                </p>
        </div>
            <div class="card-footer">
                <a class="btn btn-default card-link" href="#">
                    Partner profile
                </a>
            </div>
    </div>
    <div class="card card-linked card-background-darker partner-card">
            <div class="card-img-top partner-card-logo">
                <img alt="Plexus Tech" loading="lazy" src="${asset('images/placeholder.png')}" width="440" height="185">
            </div>
        <div class="card-body">
            <h2 class="card-title">
                <a href="#">
                    Plexus Tech
                </a>
            </h2>
                <p class="partner-card-location">
                    Santiago de Compostela, Spain
                </p>
                <p class="partner-card-types">
                        CONSULTANT PARTNER
                </p>
                <p class="partner-card-abstract">
                        Plexus Tech is a technology consultancy specialized in the design and development of end-to-end digital solutions. We support our clients throughout the entire lifecycle of their projects, from defining the user experience (UX/UI) and digital strategy through to development,…
                </p>
        </div>
            <div class="card-footer">
                <a class="btn btn-default card-link" href="#">
                    Partner profile
                </a>
            </div>
    </div>
    <div class="card card-linked card-background-darker partner-card">
            <div class="card-img-top partner-card-logo">
                <img alt="Digital Zombies Kft." loading="lazy" src="${asset('images/placeholder.png')}" width="440" height="231">
            </div>
        <div class="card-body">
            <h2 class="card-title">
                <a href="#">
                    Digital Zombies Kft.
                </a>
            </h2>
                <p class="partner-card-location">
                    Budapest, Hungary
                </p>
                <p class="partner-card-types">
                        CONSULTANT PARTNER
                </p>
                <p class="partner-card-abstract">
                        We are Hungary's top experts in TYPO3. Our mission is clear: empower agencies and freelancers. We're not just consultants and developers; we're your partners in creating more value for your customers.
                </p>
        </div>
            <div class="card-footer">
                <a class="btn btn-default card-link" href="#">
                    Partner profile
                </a>
            </div>
    </div>
                    </div>
                        <div class="partner-list-pagination">
                        </div>
                </div>
                    <div class="partner-list-results-maps d-none">
        <div class="map-placeholder">
            <div class="map-wrapper d-none" data-uc="Google Maps">
                        <div id="partner-map" class="partner-map partner-map--list" data-label-profile="View Profile" data-label-website="Website" data-label-close="Close map popup"></div>
                    <button type="button" class="partner-map-reset btn btn-white" data-partner-map-reset="">
                        Reset Map
                    </button>
            </div>
            <div class="consent-message">
                <span class="h3">Consent Required</span>
                <p>To load this Google Maps content, associated cookies must be accepted.</p>
                <button class="btn btn-primary consent-button" type="button" data-uc="Google Maps">
                    Accept and load
                </button>
            </div>
        </div>
                    </div>
<div id="collapsePartnerFilter" class="list-filter p-3 collapse">
    <form class="row gy-2 gx-3 align-items-end" id="filter-form" data-ajax-url="/partners/consultant-partners?type=1748893541" data-list-url="/partners/consultant-partners" data-items-per-page="12" action="#" method="get">
<div>
<input type="hidden" name="tx_partner_ajaxlist[__referrer][@extension]" value="Partner">
<input type="hidden" name="tx_partner_ajaxlist[__referrer][@controller]" value="Partner">
<input type="hidden" name="tx_partner_ajaxlist[__referrer][@action]" value="list">
<input type="hidden" name="tx_partner_ajaxlist[__referrer][arguments]" value="YTowOnt985d86173105a308d3d28044fa7be42927b98f5ac">
<input type="hidden" name="tx_partner_ajaxlist[__referrer][@request]" value="{&quot;@extension&quot;:&quot;Partner&quot;,&quot;@controller&quot;:&quot;Partner&quot;,&quot;@action&quot;:&quot;list&quot;}cea543ce64f5338d97a64a595bac71f48b9efbdf">
<input type="hidden" name="tx_partner_ajaxlist[__trustedProperties]" value="{&quot;filter&quot;:{&quot;country&quot;:1,&quot;administrativeArea&quot;:1,&quot;locality&quot;:1,&quot;partnerTypes&quot;:[1,1,1],&quot;membership&quot;:[1,1,1,1],&quot;industries&quot;:[1,1,1,1,1,1,1,1,1,1,1,1,1,1],&quot;caseStudyProjectTypes&quot;:[1,1,1,1],&quot;certifications&quot;:1},&quot;itemsPerPage&quot;:1,&quot;anchor&quot;:1}10c361ea3e989a1428b51a444535d0519d8aa78c">
</div>
        <h3 class="h5 mb-1">
            Find the perfect TYPO3 Partner for your project
        </h3>
        <div class="filter-geo d-flex flex-column gap-2">
            <div class="filter-country">
                <label class="form-label" for="filter[country]">
                    Country
                </label>
                <select class="form-select" name="tx_partner_ajaxlist[filter][country]"><option value="">- please choose -</option>
<option value="AT">Austria</option><option value="CH">Switzerland</option><option value="DE">Germany</option><option value="ES">Spain</option><option value="FR">France</option><option value="HU">Hungary</option><option value="NL">Netherlands</option><option value="PL">Poland</option><option value="RO">Romania</option><option value="US">United States</option></select>
            </div>
            <div class="filter-administrative-area d-none">
                <label class="form-label" for="filter[administrativeArea]">
                    Administrative Area
                </label>
                <select class="form-select" name="tx_partner_ajaxlist[filter][administrativeArea]"><option value="">- please choose -</option>
                </select>
            </div>
            <div class="filter-locality d-none">
                <label class="form-label" for="filter[locality]">
                    City
                </label>
                <select class="form-select" name="tx_partner_ajaxlist[filter][locality]"><option value="">- please choose -</option>
                </select>
            </div>
        </div>
        <div class="filter-partner-types">
            <label class="form-label" for="filter[partnerTypes]">
                Partner Types
            </label>
            <input type="hidden" name="tx_partner_ajaxlist[filter][partnerTypes]" value=""><select class="form-select" multiple="multiple" name="tx_partner_ajaxlist[filter][partnerTypes][]"><option value="">- please choose -</option>
<option value="SOLUTION">Solution</option>
<option value="TECHNOLOGY">Technology</option>
<option value="CONSULTANT" selected="selected">Consultant</option>
</select>
        </div>
        <div class="filter-membership">
            <label class="form-label" for="filter[membership]">
                Membership
            </label>
            <input type="hidden" name="tx_partner_ajaxlist[filter][membership]" value=""><select class="form-select" multiple="multiple" name="tx_partner_ajaxlist[filter][membership][]"><option value="">- please choose -</option>
<option value="PLATINUM">Platinum</option>
<option value="GOLD">Gold</option>
<option value="SILVER">Silver</option>
<option value="BRONZE">Bronze</option>
</select>
        </div>
        <div class="filter-case-studies">
            <label class="form-label" for="filter[industries]">
                Industry Focus
            </label>
            <input type="hidden" name="tx_partner_ajaxlist[filter][industries]" value=""><select class="form-select" multiple="multiple" name="tx_partner_ajaxlist[filter][industries][]"><option value="">- please choose -</option>
<option value="Consumer Goods">Consumer Goods</option>
<option value="E-Commerce">E-Commerce</option>
<option value="Finance &amp; Insurance">Finance &amp; Insurance</option>
<option value="Healthcare">Healthcare</option>
<option value="Higher Education">Higher Education</option>
<option value="Manufacturing">Manufacturing</option>
<option value="Mobility &amp; Aviation">Mobility &amp; Aviation</option>
<option value="News, Media &amp; Publishing">News, Media &amp; Publishing</option>
<option value="Non-Profit">Non-Profit</option>
<option value="Public Sector">Public Sector</option>
<option value="Public Utilities">Public Utilities</option>
<option value="Sports &amp; Associations">Sports &amp; Associations</option>
<option value="Tourism &amp; Culture">Tourism &amp; Culture</option>
<option value="Transportation &amp; Logistics">Transportation &amp; Logistics</option>
</select>
        </div>
            <div class="filter-project-types">
                <label class="form-label" for="filter[caseStudyProjectTypes]">
                    Project Type
                </label>
                <input type="hidden" name="tx_partner_ajaxlist[filter][caseStudyProjectTypes]" value=""><select class="form-select" multiple="multiple" name="tx_partner_ajaxlist[filter][caseStudyProjectTypes][]"><option value="">- please choose -</option>
                        <option value="launch">Launch</option>
                        <option value="relaunch">Relaunch</option>
                        <option value="migration">Migration</option>
                </select>
            </div>
        <div class="filter-certifications">
            <label class="form-label" for="filter[certifications]">
                Certifications
            </label>
            <select class="form-select" name="tx_partner_ajaxlist[filter][certifications]"><option value="">- please choose -</option>
<option value="1">1+</option>
<option value="5">5+</option>
<option value="10">10+</option>
<option value="15">15+</option>
</select>
        </div>
        <input type="hidden" name="tx_partner_ajaxlist[itemsPerPage]" value="12">
        <input type="hidden" name="tx_partner_ajaxlist[anchor]" value="c10901">
    </form>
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

export const PartnerHeader = {
    name: "Partner header",
    render: () => `
<div id="partner-intro2-partner-0a75f50d-2871-4b56-8259-5ef5b3fde461" class=" frame frame-default frame-type-default frame-layout-default frame-size-default frame-height-default frame-background-dark frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
            <div class="partner-credentials">
                    <ul class="partner-certificates list-unstyled">
    <li class="partner-certificate">
        <img loading="lazy" src="${asset('images/placeholder.png')}" alt="TYPO3 CMS Certified Editor" title="TYPO3 CMS Certified Editor" width="74" height="100">
        <span>7× <strong>Editor</strong> (TCCE)</span>
    </li>
    <li class="partner-certificate">
        <img loading="lazy" src="${asset('images/placeholder.png')}" alt="TYPO3 CMS Certified Integrator" title="TYPO3 CMS Certified Integrator" width="74" height="100">
        <span>4× <strong>Integrator</strong> (TCCI)</span>
    </li>
    <li class="partner-certificate">
        <img loading="lazy" src="${asset('images/placeholder.png')}" alt="TYPO3 CMS Certified Developer" title="TYPO3 CMS Certified Developer" width="74" height="100">
        <span>7× <strong>Developer</strong> (TCCD)</span>
    </li>
    <li class="partner-certificate">
        <img loading="lazy" src="${asset('images/placeholder.png')}" alt="TYPO3 CMS Certified Consultant" title="TYPO3 CMS Certified Consultant" width="74" height="100">
        <span>10× <strong>Consultant</strong> (TCCC)</span>
    </li>
                    </ul>
                    <div class="partner-membership">
                        <img loading="lazy" src="${asset('images/placeholder.png')}" alt="TYPO3 Association Gold Member">
                    </div>
            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
`,
};
