import { asset } from '../helpers.js';

export default {
    title: "TYPO3 installation/Columns & frames",
    parameters: {
        docs: { description: { component: "The Columns element of hottie_theme with its frames and frame options: coloured elements become cards, galleries of logos keep one height. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css` and `site.css`." } },
    },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
};

export const ColumnsWithCards = {
    name: "Columns with cards",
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

export const LogoGallery = {
    name: "Logo gallery",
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
