import { asset } from '../helpers.js';

export default {
    title: "Components/Text & media",
    parameters: {
        docs: { description: { component: "Text & media, the one element for text, image, gallery and video; a video waits behind the consent message. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css`." } },
    },
    decorators: [(story) => `<main class="page-main editorial">${story()}</main>`],
};

export const TextAndImage = {
    name: "Text and image",
    render: () => `
<div id="c10281" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-dark frame-space-before-none frame-space-after-none frame-has-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
    <div class="frame-backgroundimage-container">
        <div id="frame-backgroundimage-c10281" class="frame-backgroundimage frame-backgroundimage-behaviour-pattern">
        </div>
    </div>
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-2_right">
            <div class="col-md-4 columns-narrow">
        <div id="c10268" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-gallery textmedia-gallery-1">
                <figure class="textmedia-figure">
                    <img src="${asset('images/placeholder.png')}" width="274" height="168" loading="lazy" alt="">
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
            <div class="col-md-8">
        <div id="c10270" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="textmedia textmedia-left textmedia-center">
        <div class="textmedia-text">
        <div class="frame-header">
            <h2 class="element-header  ">
                <span>Impress new clients. Boost your old ones.</span>
            </h2>
        </div>
            <p>Speed and quality are top priorities for your clients. They can't afford to be slowed down by security issues, complicated editing systems, or limited features. TYPO3's agency-friendly ecosystem comes with clearcut service agreements, commercial support, and decoupled architecture that gives you full control over design.<strong> Delight clients across industries as you deliver more impactful projects.</strong></p>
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
`,
};

export const VideoConsent = {
    name: "Video consent",
    render: () => `
<div id="c14058" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-option-shadow frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-2">
            <div class="col-md-6">
        <div id="c14057" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h2 class="element-header  ">
                <span>Governance &amp; Quality at Scale</span>
            </h2>
            <h3 class="element-subheader  ">
                <span>Control and Clarity — No Matter How Much Content You Produce</span>
            </h3>
        </div>
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-text">
            <p>Teams are expected to publish faster, maintain higher accuracy, and cover more channels with fewer resources. At the same time, regulations and internal compliance requirements continue to grow. TYPO3 provides the guardrails.</p>
        </div>
        </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id="c14056" class=" frame frame-default frame-type-icon_group frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="icongroup icongroup-align-center icongroup-columns-1 icongroup-iconposition-left-top">
                <div class="icongroup-item">
                        <div class="icongroup-item-icon icongroup-item-icon-color- icongroup-item-icon-size-small">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M32 64A64 64 0 1 1 160 64 64 64 0 1 1 32 64zM64 208c-8.8 0-16 7.2-16 16l0 64c0 8.8 7.2 16 16 16l26.2 0 69.8 69.8 0 114.2c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-136-32 0 0 136c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-144.6C12.9 332.4 0 311.7 0 288l0-64c0-35.3 28.7-64 64-64l64 0c3.2 0 6.4 .2 9.5 .7L90.2 208 64 208zM352 488l0-114.2 69.8-69.8 26.2 0c8.8 0 16-7.2 16-16l0-64c0-8.8-7.2-16-16-16l-26.2 0-47.3-47.3c3.1-.5 6.3-.7 9.5-.7l64 0c35.3 0 64 28.7 64 64l0 64c0 23.7-12.9 44.4-32 55.4L480 488c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-136-32 0 0 136c0 13.3-10.7 24-24 24s-24-10.7-24-24zm0-424a64 64 0 1 1 128 0 64 64 0 1 1 -128 0zM295 183c9.4-9.4 24.6-9.4 33.9 0l56 56c9.4 9.4 9.4 24.6 0 33.9l-56 56c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l15-15-108.1 0 15 15c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-56-56c-9.4-9.4-9.4-24.6 0-33.9l56-56c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-15 15 108.1 0-15-15c-9.4-9.4-9.4-24.6 0-33.9z"></path></svg>
                        </div>
                    <div class="icongroup-item-text">
                        <h2 class="icongroup-item-text-header">
            <a href="#" title="Customisable workflows and approval processes support organisational structures.">
                                Customisable workflows and approval processes support organisational structures.
            </a>
                        </h2>
                    </div>
                </div>
                <div class="icongroup-item">
                        <div class="icongroup-item-icon icongroup-item-icon-color- icongroup-item-icon-size-small">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M208 486.6c6 6 14.1 9.4 22.6 9.4L416 496c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32l-185.4 0c-8.5 0-16.6 3.4-22.6 9.4l-43.3 43.3c-6.2 6.2-6.2 16.4 0 22.6L208 486.6zM221.3 80l16-16 162.7 0 0 32-162.7 0-16-16zm0 176l16-16 226.7 0 0 32-226.7 0-16-16zm0 176l16-16 162.7 0 0 32-162.7 0-16-16zM208 25.4L164.7 68.7c-6.2 6.2-6.2 16.4 0 22.6L208 134.6c6 6 14.1 9.4 22.6 9.4L416 144c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32L230.6 16c-8.5 0-16.6 3.4-22.6 9.4zM230.6 192c-8.5 0-16.6 3.4-22.6 9.4l-43.3 43.3c-6.2 6.2-6.2 16.4 0 22.6L208 310.6c6 6 14.1 9.4 22.6 9.4L480 320c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32l-249.4 0zM64 48a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0 176a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM96 432a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"></path></svg>
                        </div>
                    <div class="icongroup-item-text">
                        <h2 class="icongroup-item-text-header">
            <a href="#" target="_blank" rel="noreferrer" title="Versioning, logs, and rollback ensure long-term traceability.">
                                Versioning, logs, and rollback ensure long-term traceability.
            </a>
                        </h2>
                    </div>
                </div>
                <div class="icongroup-item">
                        <div class="icongroup-item-icon icongroup-item-icon-color- icongroup-item-icon-size-small">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" class="" width="16" height="16" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M304 128a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zM96 128a128 128 0 1 1 256 0 128 128 0 1 1 -256 0zM48 480l0 8c0 13.3-10.7 24-24 24S0 501.3 0 488l0-8c0-97.2 78.8-176 176-176l96 0c22.6 0 44.2 4.3 64 12l0 12.4c-9.5 8.5-17.3 18.8-22.8 30.4-12.9-4.4-26.8-6.8-41.2-6.8l-96 0c-70.7 0-128 57.3-128 128zM496 304.1c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 47.9 64 0 0-47.9zM352 400c0-20.9 13.4-38.7 32-45.3l0-50.6c0-44.2 35.8-80 80-80s80 35.8 80 80l0 50.6c18.6 6.6 32 24.4 32 45.3l0 96c0 26.5-21.5 48-48 48l-128 0c-26.5 0-48-21.5-48-48l0-96z"></path></svg>
                        </div>
                    <div class="icongroup-item-text">
                        <h2 class="icongroup-item-text-header">
            <a href="#" title="Granular permissions protect sensitive areas and define clear responsibilities.">
                                Granular permissions protect sensitive areas and define clear responsibilities.
            </a>
                        </h2>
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
            <div class="col-md-6">
        <div id="c14071" class=" frame frame-default frame-type-media frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
            <div class="card card-background-stone"><div class="card-body">
        <div class="frame-header">
            <h3 class="element-header  ">
                <span>How to Manage Content in TYPO3</span>
            </h3>
        </div>
        <div class="content-main">
    <div class="gallery-row">
            <div class="gallery-item gallery-item-size-1">
<figure class="video">
    <div class="embed">
        <div class="youtube-placeholder">
            <div class="video-wrapper ratio ratio-16x9 d-none" data-uc="YouTube Video">
            </div>
    <div class="consent-message">
        <span class="h3">Consent Required</span>
        <p>To load this YouTube Video content, associated cookies must be accepted.</p>
        <button class="btn btn-primary consent-button" type="button" data-uc="YouTube Video">
            Accept and load
        </button>
    </div>
        </div>
    </div>
</figure>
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

export const Caption = {
    name: "Caption",
    parameters: { docs: { description: { story: "A `figcaption` below the image: gray on a light background, on a dark or colored one in the color of the text." } } },
    render: () => ['white', 'darker', 'blue'].map((color) => `
<div class="card card-background-${color}">
    <div class="card-body">
        <figure class="textmedia-figure">
            <img src="${asset('images/placeholder.png')}" width="250" height="250" loading="lazy" alt="">
            <figcaption>Visual recap of the session by Anja von Klitzing from Dialogstifter.</figcaption>
        </figure>
    </div>
</div>
`).join(''),
};
