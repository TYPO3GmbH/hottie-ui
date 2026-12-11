import { asset } from '../helpers.js';

export default {
    title: "TYPO3 installation/Scrolling highlights",
    parameters: {
        docs: { description: { component: "The scrolling highlights of the analytics site: cards that change the image beside them while the page scrolls. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css` and `site.css`." } },
    },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
};

export const ScrollingHighlights = {
    name: "Scrolling highlights",
    render: () => `
<div id="c24509" class=" frame frame-default frame-type-scrolling_highlights frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h2 class="element-header  ">
                <span>Website and Visitor Insights, the TYPO3 Way</span>
            </h2>
        </div>
        <div class="content-main">
        <div class="scrolling-highlights" data-scrolling-highlights="" style="--scrolling-highlights-item-count: 5; --scrolling-highlights-visual-height: 327px;">
            <div class="scrolling-highlights__stage">
                <div class="scrolling-highlights__track" aria-hidden="true">
                    <span class="scrolling-highlights__progress" data-scrolling-highlights-progress="" style="transform: translateY(0%);"></span>
                </div>
                <div class="scrolling-highlights__content">
                    <div class="scrolling-highlights__items">
                            <article class="scrolling-highlights__item is-active" data-scrolling-highlights-item="" data-index="0">
                                <h3 class="scrolling-highlights__title">Complete Website Statistics</h3>
                                    <div class="scrolling-highlights__text">
                                        <p>Measure traffic, content performance, visitor acquisition, and engagement.</p>
                                    </div>
                            </article>
                            <article class="scrolling-highlights__item" data-scrolling-highlights-item="" data-index="1">
                                <h3 class="scrolling-highlights__title">Visitor Behavior Analytics</h3>
                                    <div class="scrolling-highlights__text">
                                        <p>Analyze visitor journeys through session recordings, heatmaps, event tracking, and conversion funnels.</p>
                                    </div>
                            </article>
                            <article class="scrolling-highlights__item" data-scrolling-highlights-item="" data-index="2">
                                <h3 class="scrolling-highlights__title">Clear Reporting and Insights</h3>
                                    <div class="scrolling-highlights__text">
                                        <p>Turn analytics data into reports, dashboards, and visualizations that make website performance easier to understand and communicate.</p>
                                    </div>
                            </article>
                            <article class="scrolling-highlights__item" data-scrolling-highlights-item="" data-index="3">
                                <h3 class="scrolling-highlights__title">Integration and Extensibility</h3>
                                    <div class="scrolling-highlights__text">
                                        <p>Access analytics data through APIs and integrate with existing reporting and business systems.</p>
                                    </div>
                            </article>
                            <article class="scrolling-highlights__item" data-scrolling-highlights-item="" data-index="4">
                                <h3 class="scrolling-highlights__title">Multi-Team Access</h3>
                                    <div class="scrolling-highlights__text">
                                        <p>Provide a shared analytics environment for editors, marketers, developers, and business stakeholders.</p>
                                    </div>
                            </article>
                    </div>
                    <div class="scrolling-highlights__visuals">
                            <figure class="scrolling-highlights__visual is-active" data-scrolling-highlights-visual="" data-index="0">
                                        <img loading="lazy" class="scrolling-highlights__image" src="${asset('images/placeholder.png')}" width="653" height="420" alt="">
                            </figure>
                            <figure class="scrolling-highlights__visual" data-scrolling-highlights-visual="" data-index="1">
                                        <img loading="lazy" class="scrolling-highlights__image" src="${asset('images/placeholder.png')}" width="653" height="420" alt="">
                            </figure>
                            <figure class="scrolling-highlights__visual" data-scrolling-highlights-visual="" data-index="2">
                                        <img loading="lazy" class="scrolling-highlights__image" src="${asset('images/placeholder.png')}" width="653" height="548" alt="">
                            </figure>
                            <figure class="scrolling-highlights__visual" data-scrolling-highlights-visual="" data-index="3">
                                        <img loading="lazy" class="scrolling-highlights__image" src="${asset('images/placeholder.png')}" width="653" height="419" alt="">
                            </figure>
                            <figure class="scrolling-highlights__visual" data-scrolling-highlights-visual="" data-index="4">
                                        <img loading="lazy" class="scrolling-highlights__image" src="${asset('images/placeholder.png')}" width="653" height="420" alt="">
                            </figure>
                    </div>
                </div>
            </div>
            <div class="scrolling-highlights__cards">
                    <article class="scrolling-highlights__card">
                            <img loading="lazy" class="scrolling-highlights__card-image" src="${asset('images/placeholder.png')}" width="653" height="420" alt="">
                        <h3 class="scrolling-highlights__card-title">Complete Website Statistics</h3>
                            <div class="scrolling-highlights__card-text">
                                <p>Measure traffic, content performance, visitor acquisition, and engagement.</p>
                            </div>
                    </article>
                    <article class="scrolling-highlights__card">
                            <img loading="lazy" class="scrolling-highlights__card-image" src="${asset('images/placeholder.png')}" width="653" height="420" alt="">
                        <h3 class="scrolling-highlights__card-title">Visitor Behavior Analytics</h3>
                            <div class="scrolling-highlights__card-text">
                                <p>Analyze visitor journeys through session recordings, heatmaps, event tracking, and conversion funnels.</p>
                            </div>
                    </article>
                    <article class="scrolling-highlights__card">
                            <img loading="lazy" class="scrolling-highlights__card-image" src="${asset('images/placeholder.png')}" width="653" height="548" alt="">
                        <h3 class="scrolling-highlights__card-title">Clear Reporting and Insights</h3>
                            <div class="scrolling-highlights__card-text">
                                <p>Turn analytics data into reports, dashboards, and visualizations that make website performance easier to understand and communicate.</p>
                            </div>
                    </article>
                    <article class="scrolling-highlights__card">
                            <img loading="lazy" class="scrolling-highlights__card-image" src="${asset('images/placeholder.png')}" width="653" height="419" alt="">
                        <h3 class="scrolling-highlights__card-title">Integration and Extensibility</h3>
                            <div class="scrolling-highlights__card-text">
                                <p>Access analytics data through APIs and integrate with existing reporting and business systems.</p>
                            </div>
                    </article>
                    <article class="scrolling-highlights__card">
                            <img loading="lazy" class="scrolling-highlights__card-image" src="${asset('images/placeholder.png')}" width="653" height="420" alt="">
                        <h3 class="scrolling-highlights__card-title">Multi-Team Access</h3>
                            <div class="scrolling-highlights__card-text">
                                <p>Provide a shared analytics environment for editors, marketers, developers, and business stakeholders.</p>
                            </div>
                    </article>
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
