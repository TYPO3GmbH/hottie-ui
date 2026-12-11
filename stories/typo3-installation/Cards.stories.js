import { asset, icon } from '../helpers.js';

export default {
    title: "TYPO3 installation/Cards",
    parameters: {
        docs: {
            description: {
                component: 'The linked cards of the card menus of Hottie. From `site.css`; the demos sit in `.type-fluid` as the content of Hottie does.',
            },
        },
    },
    decorators: [(story) => `<div class="type-fluid">${story()}</div>`],
};

export const Grid = {
    name: 'Card grid',
    parameters: { docs: { description: { story: '`.card-grid` with three `.card-linked`: the whole card is the link of its footer.' } } },
    render: () => `
<div class="card-grid" data-grid-columns="3">
    <div class="card card-linked">
        <div class="card-img-top">
            <img loading="lazy" src=\"${asset('images/placeholder.png')}\" width="346" height="195" alt="">
        </div>
        <div class="card-body">
            <h2 class="card-title">TYPO3 Suite</h2>
            <h3 class="card-subtitle">Early Access to What’s Next</h3>
            <p class="card-text">TYPO3 Suite is a commercial repository with early access to selected TYPO3 features and extensions, for TYPO3 Solution and Technology Partners.</p>
        </div>
        <div class="card-footer">
            <a href="#" class="card-link" title="TYPO3 Suite">Read more</a>
        </div>
    </div>
    <div class="card card-linked">
        <div class="card-img-top">
            <img loading="lazy" src=\"${asset('images/placeholder.png')}\" width="346" height="195" alt="">
        </div>
        <div class="card-body">
            <h2 class="card-title">TYPO3 Analytics</h2>
            <h3 class="card-subtitle">Cookieless Tracking Extension</h3>
            <p class="card-text">TYPO3 Analytics is a cookieless, privacy-first analytics extension for TYPO3.</p>
        </div>
        <div class="card-footer">
            <a href="#" class="card-link" title="TYPO3 Analytics">Read more</a>
        </div>
    </div>
    <div class="card card-linked">
        <div class="card-img-top">
            <img loading="lazy" src=\"${asset('images/placeholder.png')}\" width="346" height="195" alt="">
        </div>
        <div class="card-body">
            <h2 class="card-title">Extended Long Term Support</h2>
            <h3 class="card-subtitle">Stay Secure Beyond Upgrades</h3>
            <p class="card-text">Get up to four years of extended official support for your TYPO3 instance.</p>
        </div>
        <div class="card-footer">
            <a href="#" class="card-link" title="Extended Long Term Support">Read more</a>
        </div>
    </div>
</div>
`,
};
