import { asset } from '../helpers.js';

export default {
    title: "TYPO3 installation/Case studies",
    parameters: {
        docs: { description: { component: "The case studies of Hottie: the teasers in a card grid and the head of a case study page with its key facts. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css` and `site.css`." } },
    },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
};

export const Teasers = {
    name: "Teasers",
    render: () => `
<div id="c491" class=" frame frame-default frame-type-tx_casestudies_list frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
<div data-controller="casestudy-filter" data-casestudy-filter-endpoint-value="/case-studies?type=1473337184" data-casestudy-page-type="1473337184">
        <div class="mb-2 d-flex justify-content-end">
            <button id="filter-reset" type="button" class="btn btn-default t3js-filter-reset me-2" data-action="click-&gt;casestudy-filter#reset" data-casestudy-filter-target="resetButton" style="display: none;">
                <div class="btn-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M135.5 169C126.1 159.6 126.1 144.4 135.5 135.1C144.9 125.8 160.1 125.7 169.4 135.1L320.4 286.1L471.4 135.1C480.8 125.7 496 125.7 505.3 135.1C514.6 144.5 514.7 159.7 505.3 169L354.3 320L505.3 471C514.7 480.4 514.7 495.6 505.3 504.9C495.9 514.2 480.7 514.3 471.4 504.9L320.4 353.9L169.4 504.9C160 514.3 144.8 514.3 135.5 504.9C126.2 495.5 126.1 480.3 135.5 471L286.5 320L135.5 169z"></path></svg>
                </div>
                Reset All Filters
            </button>
            <div>
                <input id="filterCollapseCheckbox" type="checkbox" value="1" class="list-filter-checkbox">
                <label for="filterCollapseCheckbox" class="btn btn-default list-filter-toggle" data-bs-toggle="collapse" href="#collapseCaseStudyFilter" role="button" aria-expanded="false" aria-controls="collapseCaseStudyFilter">
                <span class="list-filter-toggle-label list-filter-toggle-label-off">
                    <span class="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M64 152C64 138.7 74.7 128 88 128L552 128C565.3 128 576 138.7 576 152C576 165.3 565.3 176 552 176L88 176C74.7 176 64 165.3 64 152zM160 320C160 306.7 170.7 296 184 296L456 296C469.3 296 480 306.7 480 320C480 333.3 469.3 344 456 344L184 344C170.7 344 160 333.3 160 320zM384 488C384 501.3 373.3 512 360 512L280 512C266.7 512 256 501.3 256 488C256 474.7 266.7 464 280 464L360 464C373.3 464 384 474.7 384 488z"></path></svg>
                    </span>
                    Show Filter
                    <span data-casestudy-filter-target="filterCountShow"></span>
                </span>
                    <span class="list-filter-toggle-label list-filter-toggle-label-on">
                    <span class="btn-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M135.5 169C126.1 159.6 126.1 144.4 135.5 135.1C144.9 125.8 160.1 125.7 169.4 135.1L320.4 286.1L471.4 135.1C480.8 125.7 496 125.7 505.3 135.1C514.6 144.5 514.7 159.7 505.3 169L354.3 320L505.3 471C514.7 480.4 514.7 495.6 505.3 504.9C495.9 514.2 480.7 514.3 471.4 504.9L320.4 353.9L169.4 504.9C160 514.3 144.8 514.3 135.5 504.9C126.2 495.5 126.1 480.3 135.5 471L286.5 320L135.5 169z"></path></svg>
                    </span>
                    Hide Filter
                    <span data-casestudy-filter-target="filterCountHide"></span>
                </span>
                </label>
            </div>
        </div>
    <div class="casestudy-results-wrapper">
        <div class="casestudy-results flex-grow-1">
                    <div class="casestudy-list card-grid" data-grid-columns="4">
<div class="card card-linked casestudy-teaser">
    <div class="card-img-top">
        <img src="${asset('images/placeholder.png')}" loading="lazy" alt="JOKA" class="background">
        <img src="${asset('images/placeholder.png')}" loading="lazy" class="logo" alt="JOKA">
    </div>
    <div class="card-body">
        <h2 class="card-title">
            BRANDUNG Unites JOKA’s B2B and B2C Business on a Central TYPO3 Platform
        </h2>
                <h3 class="card-subtitle">
                     A new TYPO3 platform brings JOKA’s brand presence and product portfolio together, combining ERP-integrated product data with tailored customer journeys.
                </h3>
    </div>
    <div class="card-footer">
        <a href="#" class="card-link" title="JOKA">
            Read more
        </a>
    </div>
</div>
<div class="card card-linked casestudy-teaser">
    <div class="card-img-top">
        <img src="${asset('images/placeholder.png')}" loading="lazy" alt="Arburg" class="background">
        <img src="${asset('images/placeholder.png')}" loading="lazy" class="logo" alt="Arburg">
<div class="casestudy-award-winner-small">
    <svg xmlns="http://www.w3.org/2000/svg" id="Ebene_1" data-name="Ebene 1" viewBox="0 0 86.12 56.11"><defs><style nonce="Z3xBWujbLetDWqKbMK-j7u_9nNH4MsZXU3qSZfwFubK68BYaoxB37A">.cls-1{fill:#f18518}</style></defs><path d="M68.37 42.6c-3.91 2.93-4.68 8.43-2.47 12.06 3.61-2.5 4.88-8.08 2.47-12.06Z" class="cls-1"></path><path d="M78.26 52.16c-4.29-2.28-9.56-.72-11.99 2.86 3.92 2.23 9.43.94 11.99-2.86ZM72.65 47.84c4.28 1.2 8.88-1.05 10.58-5.06-3.64-1.23-8.73.62-10.58 5.06Z" class="cls-1"></path><path d="M72.13 35.87c-3.01 3.46-2.69 8.7.13 11.7 2.82-3 2.94-8.42-.13-11.7ZM74.45 28.7c-2.1 3.73-.77 8.54 2.38 10.68 2.02-3.52.94-8.36-2.38-10.68Z" class="cls-1"></path><path d="M85.92 32.88c-3.82-.37-7.93 2.47-8.69 6.65 3.96.37 7.97-2.61 8.69-6.65ZM86.09 22.32c-3.7.69-6.5 4.31-6.17 8.08 3.22-.46 6.51-3.89 6.17-8.08Z" class="cls-1"></path><path d="M74.9 21.29c-1.04 3.62.96 7.74 4.47 9.13 1.03-3.09-.57-7.56-4.47-9.13ZM80.2 21.9c2.94-.96 5.32-4.66 4.37-8.28-2.76.29-5.45 5.4-4.37 8.28Z" class="cls-1"></path><path d="M74.1 14.47c-.3 3.46 2.3 6.89 5.71 7.47.35-3.23-2.1-6.82-5.71-7.47ZM80.84 4.57c-2.81 1.96-3.54 6.02-1.95 8.66 2.59-1.75 3.64-5.69 1.95-8.66Z" class="cls-1"></path><path d="M78.53 13.37c-.35-2.68-3.21-5.7-6.99-5.45.27 2.61 3.2 5.74 6.99 5.45ZM72.55 0c-.62 2.62 1.01 5.45 3.6 6.25C77.1 3.89 74.82.4 72.55 0ZM17.75 42.6c3.91 2.93 4.68 8.43 2.47 12.06-3.61-2.5-4.88-8.08-2.47-12.06Z" class="cls-1"></path><path d="M7.86 52.16c4.29-2.28 9.56-.72 11.99 2.86-3.92 2.23-9.43.94-11.99-2.86ZM13.47 47.84c-4.28 1.2-8.88-1.05-10.58-5.06 3.64-1.23 8.73.62 10.58 5.06Z" class="cls-1"></path><path d="M13.99 35.87c3.01 3.46 2.69 8.7-.13 11.7-2.82-3-2.94-8.42.13-11.7ZM11.67 28.7c2.1 3.73.77 8.54-2.38 10.68-2.02-3.52-.94-8.36 2.38-10.68Z" class="cls-1"></path><path d="M.19 32.88c3.82-.37 7.93 2.47 8.69 6.65-3.96.37-7.97-2.61-8.69-6.65ZM.02 22.32c3.7.69 6.5 4.31 6.17 8.08-3.22-.47-6.51-3.9-6.17-8.08Z" class="cls-1"></path><path d="M11.22 21.29c1.04 3.62-.96 7.74-4.47 9.13-1.03-3.09.57-7.56 4.47-9.13ZM5.92 21.9c-2.94-.96-5.32-4.66-4.37-8.28 2.76.29 5.45 5.4 4.37 8.28Z" class="cls-1"></path><path d="M12.01 14.47c.3 3.46-2.3 6.89-5.71 7.47-.35-3.23 2.1-6.82 5.71-7.47ZM5.27 4.57c2.81 1.96 3.54 6.02 1.95 8.66-2.59-1.75-3.64-5.69-1.95-8.66Z" class="cls-1"></path><path d="M7.59 13.37c.35-2.68 3.21-5.7 6.99-5.45-.27 2.61-3.2 5.74-6.99 5.45ZM13.57 0c.62 2.62-1.01 5.45-3.6 6.25C9.02 3.89 11.3.4 13.57 0Z" class="cls-1"></path><path fill="#fff" d="M61.82 10.7c-.13-1.29-.77-2.46-1.73-3.21-.88-.69-1.97-.98-3.06-.82-.89.13-1.69.56-2.33 1.17a.8.8 0 0 0-.21-.15s-.09-.04-.16-.06c-.18-.04-.04-.01-.14-.03-4.08-.98-7.87-1.32-11.13-1.34-3.27.01-7.05.36-11.13 1.34l-.14.03c-.06.02-.16.06-.16.06a.8.8 0 0 0-.21.15 4.222 4.222 0 0 0-2.33-1.17c-1.09-.16-2.18.13-3.06.82-.97.75-1.6 1.92-1.73 3.21a4.96 4.96 0 0 0 .88 3.4c.01.02.03.04.05.05h-.01l11.22 16.83c.18.32.27.69.22 1.06-.06.52-.25.94-.52 1.15-.18.14-.39.18-.65.14-.75-.11-1.46-.65-1.47-1.77 0-.44.01-.82-.42-.87-.43-.05-.54.27-.59.7-.18 1.69.67 3.26 2.24 3.5.14.02.28.03.41.03.53 0 1.02-.16 1.44-.48.56-.43.94-1.13 1.09-1.98.33.33.7.62 1.09.87s1.41.89 1.99 1.92c.8 1.43.39 4.7-1.49 4.89-1.11.14-1.95.34-2.35.58-.21.09-.4.31-.44.85-.38 0-.87.37-.87.75v5.98c-.28.03-.59.13-.69.44l-.23.87s-.01.03-.01.04c0 .45 3.52.82 7.86.82s7.86-.37 7.86-.82c0-.01 0-.03-.01-.04l-.23-.87c-.1-.31-.41-.41-.69-.44v-5.98c0-.38-.49-.75-.87-.75-.04-.54-.23-.76-.44-.85-.4-.24-1.24-.44-2.35-.58-1.87-.18-2.29-3.46-1.49-4.89.58-1.03 1.99-1.92 1.99-1.92.39-.25.75-.54 1.09-.87.14.85.52 1.54 1.09 1.98.42.32.91.48 1.44.48.13 0 .27-.01.41-.03 1.57-.24 2.42-1.81 2.24-3.5-.05-.43-.16-.75-.59-.7-.43.05-.41.43-.42.87-.01 1.13-.72 1.66-1.47 1.77-.26.04-.47 0-.65-.14-.27-.21-.46-.63-.52-1.15-.04-.38.04-.75.22-1.06l11.22-16.83h-.01s.03-.04.05-.06c.7-.98 1.01-2.19.88-3.4Zm-35.28 2.59s-.04-.07-.06-.1c-.47-.66-.68-1.49-.6-2.32.09-.86.5-1.63 1.13-2.12.54-.42 1.2-.63 1.85-.5 1.69.33 2.41 1.53 2.58 3.45.05.61-.33 1.47-.84 2.01-.3.32-.76.61-.7.77.09.28.27.43.54.43.14 0 .28-.04.4-.11.52-.31 1-.63 1.37-1.1l3.18 12.85-8.84-13.26ZM42.41 24.7c-1.53 0-3.7-4.65-3.7-6.7 0-.32.07-.58.18-.74.53-.64 2.17-1.15 3.54-1.31-.16.14-.27.3-.27.78 0 1.31 1.64 5.26 2.76 5.26.14 0 .24-.01.37-.05-.98 1.59-2.17 2.76-2.88 2.76Zm3.44-4.19c-.94 0-2.1-2.63-2.1-3.94 0-.6.23-.71.82-.71 1.41 0 2.83.23 2.83 1.04 0 1.64-1.03 3.62-1.55 3.62Zm13.79-7.33s-.04.07-.06.1l-8.84 13.26 3.18-12.85c.36.48.84.8 1.37 1.1.13.07.27.11.4.11.27 0 .45-.15.54-.43.05-.16-.4-.45-.7-.77-.51-.54-.9-1.4-.84-2.01.17-1.92.88-3.12 2.58-3.45.65-.13 1.32.08 1.85.5.63.49 1.04 1.26 1.13 2.12.09.83-.13 1.65-.6 2.32Z"></path></svg>
</div>
    </div>
    <div class="card-body">
        <h2 class="card-title">
            Building an Award-Winning B2B Experience Platform for ARBURG
        </h2>
                <h3 class="card-subtitle">
                    How SNK elevated ARBURG's digital presence with TYPO3 to create a modern, user-centric platform
                </h3>
    </div>
    <div class="card-footer">
        <a href="#" class="card-link" title="Arburg">
            Read more
        </a>
    </div>
</div>
<div class="card card-linked casestudy-teaser">
    <div class="card-img-top">
        <img src="${asset('images/placeholder.png')}" loading="lazy" alt="BLZK" class="background">
        <img src="${asset('images/placeholder.png')}" loading="lazy" class="logo" alt="BLZK">
    </div>
    <div class="card-body">
        <h2 class="card-title">
            BLZK’s Contemporary TYPO3 Portal Keeps Patients and Dentists Informed and Connected
        </h2>
                <h3 class="card-subtitle">
                    Telekom MMS GmbH relaunches a user-friendly, accessible portal for the Bavarian State Chamber of Dentists
                </h3>
    </div>
    <div class="card-footer">
        <a href="#" class="card-link" title="BLZK">
            Read more
        </a>
    </div>
</div>
<div class="card card-linked casestudy-teaser">
    <div class="card-img-top">
        <img src="${asset('images/placeholder.png')}" loading="lazy" alt="ADAC" class="background">
        <img src="${asset('images/placeholder.png')}" loading="lazy" class="logo" alt="ADAC">
    </div>
    <div class="card-body">
        <h2 class="card-title">
            ADAC Ehrenamt’s New Digital Platform for 25,000 Volunteers
        </h2>
                <h3 class="card-subtitle">
                    team neusta partnered with ADAC to create a central hub to support volunteer engagement
                </h3>
    </div>
    <div class="card-footer">
        <a href="#" class="card-link" title="ADAC">
            Read more
        </a>
    </div>
</div>
                    </div>
                            <div class="casestudy-pager-wrapper">
                                <p>
                                        Showing results <strong>1</strong> to <strong>12</strong> of <strong>115</strong> in total
                                </p>
<ul class="pagination" data-controller="casestudy-paging">
        <li class="page-item active">
                    <a data-action="click-&gt;casestudy-paging#loadPage" class="page-link" href="#">1</a>
        </li>
        <li class="page-item">
                    <a data-action="click-&gt;casestudy-paging#loadPage" class="page-link" href="#">2</a>
        </li>
        <li class="page-item">
                    <a data-action="click-&gt;casestudy-paging#loadPage" class="page-link" href="#">3</a>
        </li>
        <li class="page-item">
                    <a data-action="click-&gt;casestudy-paging#loadPage" class="page-link" href="#">4</a>
        </li>
        <li class="page-item">
                    <a data-action="click-&gt;casestudy-paging#loadPage" class="page-link" href="#">5</a>
        </li>
        <li class="page-item">
                    <a data-action="click-&gt;casestudy-paging#loadPage" class="page-link" href="#">6</a>
        </li>
</ul>
                            </div>
        </div>
            <div id="collapseCaseStudyFilter" class="list-filter collapse p-3 casestudies-filter t3js-casestudy-filter">
                <div class="">
                    <form action="#" method="get">
                        <div class="d-flex flex-column gap-2">
                            <h3 class="h5 mb-1">
                                Find case studies that match your interest
                            </h3>
                            <div class="filter-item">
                                <label class="form-label" for="filter-search_term">
                                    Search
                                </label>
                                <input id="filter-search_term" type="text" name="filter[search_term][]" value="" placeholder="Enter keyword, company, or topic" class="form-control form-control-search t3js-search-term" data-action="input-&gt;casestudy-filter#applyFulltext">
                                <br>
                                <div class="form-check">
                                    <input id="filter-award_winner" class="form-check-input" type="checkbox" name="filter[award_winner][]" value="1" data-action="input-&gt;casestudy-filter#applyAwardWinner">
                                    <label class="form-check-label" for="filter-award_winner">
                                        TYPO3 Award Winners
                                    </label>
                                </div>
                            </div>
                                <div class="filter-item">
                                    <label class="form-label" for="filter-employees">
                                        Company Size
                                    </label>
                                    <select id="filter-employees" name="filter[employees]" class="form-multiselect" multiple="multiple" data-action="change-&gt;casestudy-filter#applyFilter" data-id="ss-y7ljqucz" tabindex="-1" aria-hidden="true" style="display: none;">
                                                    <option value="">
                                                    </option>
                                                    <option value="1001+">
                                                                        1001+ (10)
                                                    </option>
                                                    <option value="101-500">
                                                                        101-500 (8)
                                                    </option>
                                                    <option value="0-100">
                                                                        0-100 (5)
                                                    </option>
                                                    <option value="501 - 1000">
                                                                        501 - 1000 (3)
                                                    </option>
                                    </select><div data-id="ss-y7ljqucz" aria-label="Combobox" tabindex="0" class="ss-main form-multiselect" role="combobox" aria-haspopup="listbox" aria-controls="ss-y7ljqucz" aria-expanded="false"><div class="ss-values"><div class="ss-placeholder">Select Value</div></div><div class="ss-deselect ss-hide"><svg viewBox="0 0 100 100"><path d="M10,10 L90,90 M10,90 L90,10"></path></svg></div><svg class="ss-arrow" viewBox="0 0 100 100"><path d="M10,30 L50,70 L90,30"></path></svg></div>
                                </div>
                                <div class="filter-item">
                                    <label class="form-label" for="filter-regions">
                                        Regions
                                    </label>
                                    <select id="filter-regions" name="filter[regions]" class="form-multiselect" multiple="multiple" data-action="change-&gt;casestudy-filter#applyFilter" data-id="ss-w3tdntw2" tabindex="-1" aria-hidden="true" style="display: none;">
                                                    <option value="Central Europe">
                                                                        Central Europe (93)
                                                    </option>
                                                    <option value="Europe">
                                                                        Europe (18)
                                                    </option>
                                                    <option value="Eastern Europe">
                                                                        Eastern Europe (16)
                                                    </option>
                                                    <option value="Asia">
                                                                        Asia (15)
                                                    </option>
                                                    <option value="Northern Europe">
                                                                        Northern Europe (15)
                                                    </option>
                                                    <option value="North America">
                                                                        North America (11)
                                                    </option>
                                                    <option value="Southern Europe">
                                                                        Southern Europe (11)
                                                    </option>
                                                    <option value="Africa">
                                                                        Africa (9)
                                                    </option>
                                                    <option value="Oceania">
                                                                        Oceania (8)
                                                    </option>
                                                    <option value="South America">
                                                                        South America (8)
                                                    </option>
                                                    <option value="Western Europe">
                                                                        Western Europe (5)
                                                    </option>
                                                    <option value="Americas">
                                                                        Americas (4)
                                                    </option>
                                    </select><div data-id="ss-w3tdntw2" aria-label="Combobox" tabindex="0" class="ss-main form-multiselect" role="combobox" aria-haspopup="listbox" aria-controls="ss-w3tdntw2" aria-expanded="false"><div class="ss-values"><div class="ss-placeholder">Select Value</div></div><div class="ss-deselect ss-hide"><svg viewBox="0 0 100 100"><path d="M10,10 L90,90 M10,90 L90,10"></path></svg></div><svg class="ss-arrow" viewBox="0 0 100 100"><path d="M10,30 L50,70 L90,30"></path></svg></div>
                                </div>
                                <div class="filter-item">
                                    <label class="form-label" for="filter-industries">
                                        Industries
                                    </label>
                                    <select id="filter-industries" name="filter[industries]" class="form-multiselect" multiple="multiple" data-action="change-&gt;casestudy-filter#applyFilter" data-id="ss-sjddy2jd" tabindex="-1" aria-hidden="true" style="display: none;">
                                                    <option value="E-Commerce">
                                                                        E-Commerce (22)
                                                    </option>
                                                    <option value="Manufacturing">
                                                                        Manufacturing (22)
                                                    </option>
                                                    <option value="Public Sector">
                                                                        Public Sector (20)
                                                    </option>
                                                    <option value="Healthcare">
                                                                        Healthcare (19)
                                                    </option>
                                                    <option value="Tourism &amp; Culture">
                                                                        Tourism &amp; Culture (15)
                                                    </option>
                                                    <option value="Higher Education">
                                                                        Higher Education (13)
                                                    </option>
                                                    <option value="News, Media &amp; Publishing">
                                                                        News, Media &amp; Publishing (8)
                                                    </option>
                                                    <option value="Finance &amp; Insurance">
                                                                        Finance &amp; Insurance (6)
                                                    </option>
                                                    <option value="Non-Profit">
                                                                        Non-Profit (6)
                                                    </option>
                                                    <option value="Transportation &amp; Logistics">
                                                                        Transportation &amp; Logistics (6)
                                                    </option>
                                                    <option value="Public Utilities">
                                                                        Public Utilities (5)
                                                    </option>
                                                    <option value="Sports &amp; Associations">
                                                                        Sports &amp; Associations (3)
                                                    </option>
                                                    <option value="Consumer Goods">
                                                                        Consumer Goods (2)
                                                    </option>
                                                    <option value="Mobility &amp; Aviation">
                                                                        Mobility &amp; Aviation (2)
                                                    </option>
                                    </select><div data-id="ss-sjddy2jd" aria-label="Combobox" tabindex="0" class="ss-main form-multiselect" role="combobox" aria-haspopup="listbox" aria-controls="ss-sjddy2jd" aria-expanded="false"><div class="ss-values"><div class="ss-placeholder">Select Value</div></div><div class="ss-deselect ss-hide"><svg viewBox="0 0 100 100"><path d="M10,10 L90,90 M10,90 L90,10"></path></svg></div><svg class="ss-arrow" viewBox="0 0 100 100"><path d="M10,30 L50,70 L90,30"></path></svg></div>
                                </div>
                                <div class="filter-item">
                                    <label class="form-label" for="filter-use_case">
                                        Use Case
                                    </label>
                                    <select id="filter-use_case" name="filter[use_case]" class="form-multiselect" multiple="multiple" data-action="change-&gt;casestudy-filter#applyFilter" data-id="ss-n3cbk320" tabindex="-1" aria-hidden="true" style="display: none;">
                                                    <option value="Integrations">
                                                                        Integrations (59)
                                                    </option>
                                                    <option value="Multi-Brand &amp; Multisite">
                                                                        Multi-Brand &amp; Multisite (49)
                                                    </option>
                                                    <option value="Accessibility">
                                                                        Accessibility (48)
                                                    </option>
                                                    <option value="Platform Scalability">
                                                                        Platform Scalability (42)
                                                    </option>
                                                    <option value="Internationalization &amp; Localization">
                                                                        Internationalization &amp; Localization (40)
                                                    </option>
                                                    <option value="Enterprise">
                                                                        Enterprise (39)
                                                    </option>
                                                    <option value="Website Performance, SEO &amp; GEO">
                                                                        Website Performance, SEO &amp; GEO (38)
                                                    </option>
                                                    <option value="Data privacy &amp; GDPR">
                                                                        Data privacy &amp; GDPR (35)
                                                    </option>
                                                    <option value="Process Digitalization &amp; Automation">
                                                                        Process Digitalization &amp; Automation (12)
                                                    </option>
                                                    <option value="DXP">
                                                                        DXP (11)
                                                    </option>
                                                    <option value="Headless CMS">
                                                                        Headless CMS (10)
                                                    </option>
                                                    <option value="Marketing Automation">
                                                                        Marketing Automation (10)
                                                    </option>
                                                    <option value="Personalization">
                                                                        Personalization (3)
                                                    </option>
                                                    <option value="Workflow optimization">
                                                                        Workflow optimization (3)
                                                    </option>
                                                    <option value="DAM &amp; PIM">
                                                                        DAM &amp; PIM (1)
                                                    </option>
                                                    <option value="Intranet &amp; Extranet">
                                                                        Intranet &amp; Extranet (1)
                                                    </option>
                                    </select><div data-id="ss-n3cbk320" aria-label="Combobox" tabindex="0" class="ss-main form-multiselect" role="combobox" aria-haspopup="listbox" aria-controls="ss-n3cbk320" aria-expanded="false"><div class="ss-values"><div class="ss-placeholder">Select Value</div></div><div class="ss-deselect ss-hide"><svg viewBox="0 0 100 100"><path d="M10,10 L90,90 M10,90 L90,10"></path></svg></div><svg class="ss-arrow" viewBox="0 0 100 100"><path d="M10,30 L50,70 L90,30"></path></svg></div>
                                </div>
                                <div class="filter-item">
                                    <label class="form-label" for="filter-project_type">
                                        Project Type
                                    </label>
                                    <select id="filter-project_type" name="filter[project_type]" class="form-multiselect" multiple="multiple" data-action="change-&gt;casestudy-filter#applyFilter" data-id="ss-vbx9ajmb" tabindex="-1" aria-hidden="true" style="display: none;">
                                                    <option value="relaunch">
                                                                        Relaunch (81)
                                                    </option>
                                                    <option value="launch">
                                                                        Launch (24)
                                                    </option>
                                                    <option value="migration">
                                                                        Migration (10)
                                                    </option>
                                    </select><div data-id="ss-vbx9ajmb" aria-label="Combobox" tabindex="0" class="ss-main form-multiselect" role="combobox" aria-haspopup="listbox" aria-controls="ss-vbx9ajmb" aria-expanded="false"><div class="ss-values"><div class="ss-placeholder">Select Value</div></div><div class="ss-deselect ss-hide"><svg viewBox="0 0 100 100"><path d="M10,10 L90,90 M10,90 L90,10"></path></svg></div><svg class="ss-arrow" viewBox="0 0 100 100"><path d="M10,30 L50,70 L90,30"></path></svg></div>
                                </div>
                        </div>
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

export const Header = {
    name: "Header",
    render: () => `
<div id="casestudy-header-5832" class=" frame frame-default frame-type-casestudy-header frame-layout-default frame-size-default frame-height-default frame-background-darker frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
            <div class="row g-4 g-lg-5 align-items-center">
                <div class="col-md-6">
                        <img src="${asset('images/placeholder.png')}" loading="lazy" class="casestudy-logo" alt="Building an Award-Winning B2B Experience Platform for ARBURG">
                    <h1 class="element-header">Building an Award-Winning B2B Experience Platform for ARBURG</h1>
                        <p class="element-subheader h5">How SNK elevated ARBURG's digital presence with TYPO3 to create a modern, user-centric platform</p>
                </div>
                    <div class="col-md-6">
                            <div class="casestudy-award-winner">
                                <svg xmlns="http://www.w3.org/2000/svg" id="Ebene_1" version="1.1" viewBox="0 0 966.465 572.019"><defs><style nonce="XVrEKwNTzhxceODL6VoerHdgd6FaiQeO4IYq7rl7McaxuBeUYJ4g4A">.st0{fill:#ff8700}.st1{isolation:isolate}.st2{fill:#fff}</style></defs><path d="M785.562 434.3c-39.85 29.85-47.72 85.93-25.21 122.92 36.8-25.48 49.73-82.41 25.21-122.92Z" class="st0"></path><path d="M886.322 531.71c-43.78-23.25-97.5-7.36-122.27 29.16 40.01 22.74 96.13 9.55 122.27-29.16ZM829.182 487.72c43.63 12.28 90.58-10.7 107.83-51.56-37.06-12.5-89.05 6.34-107.83 51.56Z" class="st0"></path><path d="M823.812 365.63c-30.72 35.24-27.37 88.64 1.29 119.31 28.72-30.63 29.94-85.85-1.29-119.31ZM847.522 292.56c-21.43 38-7.86 87.04 24.24 108.9 20.63-35.86 9.54-85.18-24.24-108.9Z" class="st0"></path><path d="M964.472 335.21c-38.96-3.72-80.84 25.21-88.57 67.84 40.36 3.72 81.25-26.58 88.57-67.84ZM966.212 227.52c-37.72 7-66.21 43.99-62.89 82.33 32.87-4.7 66.39-39.68 62.89-82.33Z" class="st0"></path><path d="M852.122 217.06c-10.58 36.88 9.79 78.89 45.6 93.04 10.47-31.51-5.86-77.12-45.6-93.04ZM906.152 223.23c30.01-9.81 54.2-47.46 44.52-84.43-28.17 2.97-55.61 55.02-44.52 84.43Z" class="st0"></path><path d="M843.982 147.54c-3.07 35.32 23.45 70.25 58.16 76.13 3.52-32.9-21.45-69.51-58.16-76.13ZM912.702 46.59c-28.68 20-36.09 61.32-19.84 88.28 26.45-17.86 37.06-58.01 19.84-88.28Z" class="st0"></path><path d="M889.092 136.31c-3.57-27.36-32.72-58.09-71.23-55.54 2.73 26.62 32.67 58.56 71.23 55.54ZM828.142 0c-6.29 26.67 10.33 55.52 36.68 63.71 9.71-24.09-13.55-59.67-36.68-63.71ZM180.902 434.3c39.85 29.85 47.72 85.93 25.21 122.92-36.8-25.48-49.73-82.41-25.21-122.92Z" class="st0"></path><path d="M80.142 531.71c43.78-23.25 97.5-7.36 122.27 29.16-40.01 22.74-96.13 9.55-122.27-29.16ZM137.282 487.72c-43.63 12.28-90.58-10.7-107.83-51.56 37.06-12.5 89.05 6.34 107.83 51.56Z" class="st0"></path><path d="M142.652 365.63c30.72 35.24 27.37 88.64-1.29 119.31-28.72-30.63-29.94-85.85 1.29-119.31ZM118.942 292.56c21.43 38 7.86 87.04-24.24 108.9-20.63-35.86-9.54-85.18 24.24-108.9Z" class="st0"></path><path d="M1.992 335.21c38.96-3.72 80.84 25.21 88.57 67.84-40.36 3.72-81.25-26.58-88.57-67.84ZM.252 227.52c37.72 7 66.21 43.99 62.89 82.33-32.87-4.7-66.39-39.68-62.89-82.33Z" class="st0"></path><path d="M114.342 217.06c10.58 36.88-9.79 78.89-45.6 93.04-10.47-31.51 5.86-77.12 45.6-93.04ZM60.312 223.23c-30.01-9.81-54.2-47.46-44.52-84.43 28.17 2.97 55.61 55.02 44.52 84.43Z" class="st0"></path><path d="M122.482 147.54c3.07 35.32-23.45 70.25-58.16 76.13-3.52-32.9 21.45-69.51 58.16-76.13ZM53.762 46.59c28.68 20 36.09 61.32 19.84 88.28-26.45-17.86-37.06-58.01-19.84-88.28Z" class="st0"></path><path d="M77.372 136.31c3.57-27.36 32.72-58.09 71.23-55.54-2.73 26.62-32.67 58.56-71.23 55.54ZM138.322 0c6.29 26.67-10.33 55.52-36.68 63.71-9.71-24.09 13.55-59.67 36.68-63.71Z" class="st0"></path><path d="m205.232 379.406 34.22-109.38h29.69l34.22 109.38h-26.17l-6.71-26.01h-33.39l-6.71 26.01h-25.17.02Zm39.6-55.36-2.69 10.07h23.32l-2.52-10.07c-1.56-5.48-3.08-11.29-4.53-17.44-1.46-6.15-2.91-12.08-4.36-17.78h-.67c-1.34 5.81-2.71 11.77-4.11 17.87s-2.88 11.89-4.45 17.36l.01-.01ZM331.732 379.406l-20.3-109.38h25.33l7.55 51.17c.67 5.7 1.4 11.44 2.18 17.2s1.51 11.55 2.18 17.36h.67c1.11-5.81 2.21-11.6 3.27-17.36s2.15-11.49 3.27-17.2l11.74-51.17h20.97l11.74 51.17c1.11 5.59 2.21 11.27 3.27 17.03s2.16 11.6 3.27 17.53h.67c.78-5.93 1.54-11.74 2.26-17.44s1.48-11.41 2.26-17.11l7.55-51.17h23.66l-19.46 109.38h-31.04l-10.74-49.66c-.89-4.25-1.71-8.53-2.43-12.83-.73-4.3-1.37-8.47-1.93-12.5h-.67c-.67 4.03-1.37 8.19-2.09 12.5-.73 4.3-1.54 8.59-2.43 12.83l-10.23 49.66h-30.54l.02-.01ZM451.182 379.406l34.22-109.38h29.69l34.22 109.38h-26.17l-6.71-26.01h-33.39l-6.71 26.01h-25.17.02Zm39.59-55.36-2.69 10.07h23.32l-2.52-10.07c-1.56-5.48-3.08-11.29-4.53-17.44s-2.91-12.08-4.36-17.78h-.67c-1.34 5.81-2.71 11.77-4.11 17.87-1.4 6.1-2.88 11.89-4.45 17.36l.01-.01ZM567.952 379.406v-109.38h39.42c5.81 0 11.27.56 16.36 1.68 5.09 1.12 9.53 2.99 13.34 5.62 3.8 2.63 6.82 6.12 9.06 10.49 2.24 4.36 3.36 9.79 3.36 16.28 0 8.05-1.76 14.68-5.28 19.88s-8.25 9.09-14.17 11.66l24.83 43.79h-27.68l-20.97-39.43h-13.59v39.43h-24.66l-.02-.02Zm24.66-59.05h12.75c6.49 0 11.44-1.37 14.85-4.11s5.12-6.8 5.12-12.16-1.71-9.11-5.12-11.24c-3.41-2.12-8.36-3.19-14.85-3.19h-12.75v30.7ZM677.502 379.406v-109.38h30.87c8.39 0 15.94 1.07 22.65 3.19 6.71 2.13 12.47 5.4 17.28 9.82 4.81 4.42 8.5 10.04 11.07 16.86 2.57 6.82 3.86 14.93 3.86 24.33s-1.29 17.56-3.86 24.5-6.21 12.66-10.9 17.2c-4.7 4.53-10.32 7.92-16.86 10.15s-13.84 3.36-21.9 3.36h-32.21v-.03Zm24.66-19.96h4.7c4.7 0 8.94-.61 12.75-1.85 3.8-1.23 7.04-3.22 9.73-5.96s4.78-6.35 6.29-10.82c1.51-4.47 2.26-10.01 2.26-16.61s-.75-11.94-2.26-16.36c-1.51-4.42-3.61-7.94-6.29-10.57s-5.93-4.5-9.73-5.62c-3.8-1.11-8.05-1.68-12.75-1.68h-4.7v69.47ZM412.172 184.056v48.16h-6.71v-48.16h-11.88v-5.87h30.49v5.87h-11.9ZM447.512 207.136v25.08h-6.95v-25.08l-13.81-28.94h7.41l10.19 22.46 10.19-22.46h7.02l-14.05 28.94ZM497.842 194.406c0 2.93-.27 5.49-.81 7.68s-1.4 4-2.59 5.44-2.73 2.52-4.63 3.24-4.22 1.08-6.95 1.08h-6.48v20.37h-6.71v-54.02c1.29-.1 2.65-.21 4.09-.31 1.23-.1 2.64-.17 4.2-.19s3.15-.04 4.75-.04c2.93 0 5.38.42 7.33 1.27s3.51 2.03 4.67 3.55 1.97 3.29 2.43 5.32.7 4.23.7 6.6v.01Zm-6.87.54c0-3.86-.53-6.78-1.58-8.76s-2.97-2.97-5.75-2.97c-2.16 0-3.91.08-5.25.23-.77.1-1.44.18-2.01.23v22.54h7.26c1.08 0 2.07-.19 2.97-.58.9-.39 1.67-1.01 2.31-1.89.64-.87 1.15-2.03 1.5-3.47.36-1.44.54-3.21.54-5.32v-.01h.01ZM538.972 204.586c0 4.73-.25 8.87-.73 12.39-.49 3.53-1.34 6.46-2.55 8.8s-2.86 4.09-4.94 5.25c-2.09 1.16-4.72 1.74-7.91 1.74s-5.83-.58-7.91-1.74-3.73-2.9-4.94-5.25c-1.21-2.34-2.06-5.27-2.55-8.8-.49-3.52-.73-7.65-.73-12.39s.24-8.48.73-11.85 1.33-6.18 2.55-8.41c1.21-2.24 2.86-3.91 4.94-5.02 2.09-1.11 4.72-1.66 7.91-1.66s5.83.56 7.91 1.66c2.09 1.11 3.73 2.78 4.94 5.02s2.06 5.04 2.55 8.41.73 7.32.73 11.85Zm-6.86.39c0-4.27-.15-7.79-.46-10.58-.31-2.78-.82-4.99-1.54-6.64-.72-1.64-1.67-2.8-2.86-3.47s-2.65-1.01-4.4-1.01-3.22.34-4.4 1.01c-1.19.67-2.13 1.82-2.86 3.47-.72 1.65-1.23 3.86-1.54 6.64-.31 2.78-.46 6.3-.46 10.58s.15 7.65.46 10.45.82 5.08 1.54 6.83 1.67 3 2.86 3.74c1.18.74 2.65 1.12 4.4 1.12s3.21-.38 4.4-1.12c1.18-.74 2.13-1.99 2.86-3.74.72-1.75 1.23-4.02 1.54-6.83.31-2.8.46-6.29.46-10.45ZM572.772 216.936c0 5.76-1.09 9.84-3.28 12.23s-5.44 3.59-9.76 3.59c-.93 0-1.94-.07-3.05-.19-1.11-.13-2.16-.27-3.17-.42s-1.86-.3-2.59-.42c-.72-.13-1.16-.22-1.31-.27v-5.79c.46.11 1.09.22 1.89.35s1.66.25 2.58.39c.93.13 1.88.25 2.86.35s1.88.15 2.7.15c1.95 0 3.52-.78 4.71-2.35 1.18-1.57 1.78-3.84 1.78-6.83 0-3.6-.42-6.29-1.27-8.07s-2.64-2.66-5.36-2.66h-6.33v-5.63h5.56c1.54 0 2.76-.35 3.67-1.04.9-.7 1.56-1.54 1.96-2.55s.67-2.05.77-3.13c.1-1.08.15-2.01.15-2.78 0-3.08-.48-5.28-1.43-6.6s-2.41-1.96-4.36-1.96c-1.7 0-3.42.15-5.17.46s-3.19.59-4.32.85v-5.63c.21-.05.63-.14 1.27-.27s1.39-.27 2.24-.42 1.78-.3 2.82-.42c1.03-.13 2.03-.19 3.01-.19 2.01 0 3.78.23 5.32.7s2.84 1.27 3.9 2.43 1.86 2.69 2.43 4.59c.56 1.9.85 4.3.85 7.18 0 2.62-.44 4.98-1.31 7.06s-2.39 3.46-4.55 4.13c2.52.36 4.29 1.7 5.28 4.01 1.01 2.31 1.5 5.38 1.5 9.19v-.03l.01-.01Z" class="st2"></path><path d="M507.412 111.736c-1.33.4-2.71.6-4.1.59-12.2 0-30.38-43.05-30.38-57.35 0-5.3 1.24-7.05 3-8.54-15.06 1.76-33.14 7.32-39.05 14.3a14.081 14.081 0 0 0-2.03 8.05c0 22.35 23.87 73.21 40.71 73.21 7.78 0 20.91-12.81 31.72-30.14M499.552 44.926c15.57 0 31.16 2.44 31.16 11.3 0 17.84-11.32 39.44-17.08 39.44-10.3 0-23.11-28.63-23.11-42.95 0-6.54 2.44-7.78 9.05-7.78" class="st0"></path><g class="st1"><g class="st1"><path d="M276.112 424.148h14.28l6.84 39.597c1.32 8.4 2.639 16.8 3.84 25.08h.479c1.68-8.28 3.36-16.8 5.16-25.08l9.6-39.597h12.119l9.6 39.597c1.8 8.16 3.48 16.68 5.28 25.08h.479c1.2-8.4 2.52-16.8 3.72-25.08l6.84-39.597h13.32l-15 78.476h-17.28l-9.72-41.278c-1.319-6.12-2.519-12.12-3.479-18.12h-.48c-1.08 6-2.28 12-3.6 18.12l-9.48 41.278h-16.919l-15.599-78.476ZM379.91 424.148h13.92v78.476h-13.92v-78.476ZM413.75 424.148h14.28l24.479 44.158 8.039 16.679h.48c-.6-8.04-1.8-18-1.8-26.76v-34.077h13.32v78.476h-14.28l-24.479-44.158-8.04-16.68h-.48c.601 8.28 1.8 17.76 1.8 26.52v34.318h-13.32v-78.476ZM492.469 424.148h14.279l24.479 44.158 8.04 16.679h.48c-.6-8.04-1.8-18-1.8-26.76v-34.077h13.32v78.476h-14.28l-24.48-44.158-8.04-16.68h-.479c.6 8.28 1.8 17.76 1.8 26.52v34.318h-13.32v-78.476ZM571.189 424.148h47.277v11.76h-33.358v20.038h28.2v11.76h-28.2v23.158h34.558v11.76H571.19v-78.476ZM635.747 424.148h26.52c16.318 0 28.798 5.76 28.798 23.279 0 11.999-6.24 19.2-15.6 22.438l18.72 32.76h-15.6l-16.919-30.72h-12v30.72h-13.919v-78.477Zm25.079 36.718c10.68 0 16.56-4.56 16.56-13.44 0-9-5.88-12.12-16.56-12.12h-11.16v25.56h11.16Z" class="st2"></path></g></g></svg>
                            </div>
                        <img alt="Building an Award-Winning B2B Experience Platform for ARBURG" class="casestudy-header-image" src="${asset('images/placeholder.png')}" width="720" height="656">
                        <ul class="casestudy-facts list-unstyled">
    <li class="card card-background-dark casestudy-fact">
        <div class="card-body">
            <span class="casestudy-fact-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M576 112C576 103.7 571.7 96 564.7 91.6C557.7 87.2 548.8 86.8 541.4 90.5L416.5 152.1L244 93.4C230.3 88.7 215.3 89.6 202.1 95.7L77.8 154.3C69.4 158.2 64 166.7 64 176L64 528C64 536.2 68.2 543.9 75.1 548.3C82 552.7 90.7 553.2 98.2 549.7L225.5 489.8L392.8 545.6C390.9 542.6 389 539.6 387.2 536.5C377.8 520.9 368.4 503.2 360.9 484.4L256 449.4L256 148.3L384 191.8L384 298.5C397.4 282.9 413.7 269.9 432 260.1L432 198.1L528 150.7L528 240.8C544.8 242.4 560.9 246.4 576 252.5L576 112zM208 146.1L208 445.1L112 490.3L112 191.3L208 146.1zM512 288C445.7 288 392 340.8 392 405.9C392 474.8 456.1 556.3 490.6 595.2C502.2 608.2 521.9 608.2 533.5 595.2C568 556.3 632.1 474.8 632.1 405.9C632.1 340.8 578.4 288 512.1 288zM472 408C472 385.9 489.9 368 512 368C534.1 368 552 385.9 552 408C552 430.1 534.1 448 512 448C489.9 448 472 430.1 472 408z"></path></svg></span>
            <strong class="casestudy-fact-label">Headquarter</strong>
            <span>Germany</span>
        </div>
    </li>
    <li class="card card-background-dark casestudy-fact">
        <div class="card-body">
            <span class="casestudy-fact-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 256C355.3 256 384 227.3 384 192C384 156.7 355.3 128 320 128C284.7 128 256 156.7 256 192C256 227.3 284.7 256 320 256zM320 80C381.9 80 432 130.1 432 192C432 253.9 381.9 304 320 304C258.1 304 208 253.9 208 192C208 130.1 258.1 80 320 80zM296 400C238.6 400 192 446.6 192 504L192 520C192 533.3 181.3 544 168 544C154.7 544 144 533.3 144 520L144 504C144 420.1 212.1 352 296 352L344 352C427.9 352 496 420.1 496 504L496 520C496 533.3 485.3 544 472 544C458.7 544 448 533.3 448 520L448 504C448 446.6 401.4 400 344 400L296 400zM431.4 306.8C443.1 295.5 453 282.4 460.8 268C466.7 270.6 473.2 272 480 272C506.5 272 528 250.5 528 224C528 197.5 506.5 176 480 176L479.2 176C477.6 159.4 473.4 143.6 467.1 128.9C471.3 128.3 475.7 128 480 128C533 128 576 171 576 224C576 277 533 320 480 320C462.3 320 445.7 315.2 431.4 306.8zM160 128C164.4 128 168.7 128.3 172.9 128.9C166.6 143.6 162.4 159.5 160.8 176L160 176C133.5 176 112 197.5 112 224C112 250.5 133.5 272 160 272C166.8 272 173.3 270.6 179.2 268C187 282.4 196.9 295.5 208.6 306.8C194.4 315.2 177.8 320 160 320C107 320 64 277 64 224C64 171 107 128 160 128zM149.3 368C134.2 384.3 121.8 403 112.8 423.6C74.8 439.1 48 476.4 48 520C48 533.3 37.3 544 24 544C10.7 544 0 533.3 0 520C0 436.9 66.6 369.4 149.3 368zM527.2 423.6C518.2 403 505.7 384.2 490.7 368C573.4 369.4 640 436.9 640 520C640 533.3 629.3 544 616 544C602.7 544 592 533.3 592 520C592 476.4 565.2 439.1 527.2 423.6z"></path></svg></span>
            <strong class="casestudy-fact-label">Employees</strong>
            <span>1001+</span>
        </div>
    </li>
    <li class="card card-background-dark casestudy-fact">
        <div class="card-body">
            <span class="casestudy-fact-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M323.4 112.7L494.8 192L323.4 271.2C321.3 272.2 318.8 272.2 316.7 271.2L145.2 192L316.6 112.7C318.7 111.7 321.2 111.7 323.3 112.7zM343.5 69.2C328.6 62.3 311.4 62.3 296.5 69.2L77.9 170.2C69.4 174.1 64 182.6 64 192C64 201.4 69.4 209.9 77.9 213.8L296.5 314.8C311.4 321.7 328.6 321.7 343.5 314.8L562.1 213.8C570.6 209.9 576 201.4 576 192C576 182.6 570.6 174.1 562.1 170.2L343.5 69.2zM112.1 282.4L77.9 298.2C69.4 302.1 64 310.6 64 320C64 329.4 69.4 337.9 77.9 341.8L296.5 442.8C311.4 449.7 328.6 449.7 343.5 442.8L562.1 341.8C570.6 337.9 576 329.4 576 320C576 310.6 570.6 302.1 562.1 298.2L528 282.4L470.8 308.8L494.9 319.9L323.5 399.1C321.4 400.1 318.9 400.1 316.8 399.1L145.2 320L169.3 308.9L112.1 282.4zM77.9 426.2C69.4 430.1 64 438.6 64 448C64 457.4 69.4 465.9 77.9 469.8L296.5 570.8C311.4 577.7 328.6 577.7 343.5 570.8L562.1 469.8C570.6 465.9 576 457.4 576 448C576 438.6 570.6 430.1 562.1 426.2L528 410.4L470.8 436.8L494.9 447.9L323.5 527.1C321.4 528.1 318.9 528.1 316.8 527.1L145.4 447.9L169.5 436.8L112.3 410.4L78.2 426.2z"></path></svg></span>
            <strong class="casestudy-fact-label">Project Type</strong>
            <span>Relaunch</span>
        </div>
    </li>
    <li class="card card-background-dark casestudy-fact">
        <div class="card-body">
            <span class="casestudy-fact-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M528 320C528 205.1 434.9 112 320 112C205.1 112 112 205.1 112 320C112 434.9 205.1 528 320 528C434.9 528 528 434.9 528 320zM64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320zM320 416C373 416 416 373 416 320C416 267 373 224 320 224C267 224 224 267 224 320C224 373 267 416 320 416zM320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320C176 240.5 240.5 176 320 176zM288 320C288 302.3 302.3 288 320 288C337.7 288 352 302.3 352 320C352 337.7 337.7 352 320 352C302.3 352 288 337.7 288 320z"></path></svg></span>
            <strong class="casestudy-fact-label">Project Focus</strong>
            <span>User Centric Design</span>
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
`,
};
