import { fragment } from '../helpers.js';

export default {
    title: "Components/Carousel",
    parameters: { docs: { description: { component: "The Bootstrap carousel: `.carousel` with `.carousel-item`s, indicators and previous/next controls. app.js loads its script where a `.carousel` is." } } },
};

const slide = (text, tone, active = false) => `
        <div class="carousel-item${active ? ' active' : ''}">
            <div class="d-flex align-items-center justify-content-center bg-${tone} text-white" style="height: 16rem;"><span class="h3 m-0">${text}</span></div>
        </div>`;

export const Default = {
    name: "Carousel",
    render: () => fragment(`
<div id="carousel-demo" class="carousel slide" data-bs-ride="false">
    <div class="carousel-indicators">
        <button type="button" data-bs-target="#carousel-demo" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carousel-demo" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carousel-demo" data-bs-slide-to="2" aria-label="Slide 3"></button>
    </div>
    <div class="carousel-inner">${slide('TYPO3 v14 LTS', 'primary', true)}${slide('Extension Repository', 'secondary')}${slide('Certification', 'dark')}
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#carousel-demo" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button>
    <button class="carousel-control-next" type="button" data-bs-target="#carousel-demo" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span></button>
</div>`),
};

const quote = (no, text, author, active = false) => `
        <div class="item${active ? ' active' : ''} carousel-item carousel-item-layout-white carousel-item-type-header" aria-current="${active}" data-itemno="${no}" role="group" aria-roledescription="slide">
            <div class="carousel-content">
                <div class="carousel-content-inner">
                    <div class="carousel-text-inner">
                        <h3 class="carousel-header awesome none">${text}</h3>
                        <h4 class="carousel-subheader awesome none">${author}</h4>
                    </div>
                </div>
            </div>
        </div>`;

const jury = [
    ['“Slick design with a creative use of typography and video – all while still maintaining accessibility.”', '- Matthew Garrepy'],
    ['“Many fitting and playful details. Consistently well designed with good ideas!”', '- Julia Furtmann and Kai Hoffmann'],
];

export const ContentCarousel = {
    name: "Content page: Carousel",
    parameters: { docs: { description: { story: "The carousel content element of Hottie: slides of a fixed height with the text in the middle, round dots and thin arrows in a band below. The indicators carry each slide's text for screen readers." } } },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
    render: () => `
<div id="c14787" class=" frame frame-default frame-type-carousel frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
    <div class="frame-group-container"><div class="frame-group-inner"><div class="frame-container frame-container-default"><div class="frame-inner">
        <div class="frame-header"><h2 class="element-header text-center"><span>Impressions From the Jury</span></h2></div>
        <div class="content-main">
<div id="carousel-14787" class="carousel carousel-fade slide" data-bs-wrap="true" data-bs-ride="false" data-bs-interval="5000" role="region" aria-roledescription="carousel">
    <div class="carousel-indicators">
        ${jury.map(([text], no) => `<button type="button" data-bs-target="#carousel-14787" data-bs-slide-to="${no}" class="${no ? '' : 'active'}" aria-current="${!no}" aria-label="Go to slide: ${text}"><span>${text}</span></button>`).join('')}
    </div>
    <div class="carousel-inner">${jury.map(([text, author], no) => quote(no, text, author, !no)).join('')}
    </div>
    <button data-bs-slide="prev" data-bs-target="#carousel-14787" type="button" class="carousel-control carousel-control-prev"><span class="carousel-control-icon carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button>
    <button data-bs-slide="next" data-bs-target="#carousel-14787" type="button" class="carousel-control carousel-control-next"><span class="carousel-control-icon carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span></button>
</div>
        </div>
    </div></div></div></div>
</div>`,
};
