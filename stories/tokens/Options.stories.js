import { Navbar } from '../typo3-installation/PageLayout.stories.js';

// What a page switches on for itself with a class; everything else is the same everywhere and lives
// with its token or component. Each story shows the page without and with the option.
export default {
    title: 'Foundations/Options',
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Everything is the same for every app and site. Two things a page switches on for itself with a class: `.editorial` for the look of editorial content, and the variant of the main menu.',
            },
        },
    },
};

const pair = (a, b, labels) => `
<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(22rem, 1fr)); gap:2rem; align-items:start">
    <div><p class="badge text-bg-secondary mb-3">${labels[0]}</p>${a}</div>
    <div><p class="badge text-bg-primary mb-3">${labels[1]}</p>${b}</div>
</div>`;

const text = 'TYPO3 is an enterprise content management system with a long term support for every major version.';

const editorial = `
<h1>Heading 1</h1>
<h2>Our services</h2>
<p class="h3-light">From the people who build TYPO3</p>
<p>${text}</p>
<div class="row g-4 columns columns-2">
    ${[1, 2].map((n) => `<div class="col-md-6"><div class="frame"><div class="frame-inner"><div class="card card-background-light"><div class="card-body"><h3 class="card-title">Card ${n}</h3><p class="mb-0">${text}</p></div></div></div></div></div>`).join('')}
</div>`;

export const Editorial = {
    name: 'Editorial',
    parameters: { docs: { description: { story: 'An option: `.editorial` on the content area gives the look of editorial content, as on Hottie. Type grows with the window (h1 26px to 45px, body 16px to 18px, headings weight 500), the gaps of Columns grow from 20px on a phone to 40px, and the cards frames make get 24px to 45px of room. Hottie sets it on its content; any page of an app may. Without it a page keeps the fixed sizes of app pages. Resize the window to see it grow.' } } },
    render: () => pair(`<div>${editorial}</div>`, `<div class="editorial">${editorial}</div>`, ['Without .editorial (app pages)', 'With .editorial (Hottie, as live)']),
};

// The same Hottie menu as hottie_theme renders it for each site setting (Navigation/Main.html):
// dropdown-hover and dropdown-click get a plain dropdown of the items, flyout keeps its panel.
const navbar = (type) => {
    const host = document.createElement('div');
    host.innerHTML = Navbar.render();
    const nav = host.querySelector('nav.navbar');
    nav.classList.replace('navbar-flyout', `navbar-${type}`);
    if (type !== 'flyout') {
        nav.querySelectorAll('li.nav-flyout').forEach((item) => {
            const links = [...item.querySelectorAll('.flyout-items .flyout-item')]
                .map((link) => `<a href="#" class="dropdown-item"><span class="nav-item-label">${link.querySelector('.flyout-item-title').textContent}</span></a>`)
                .join('');
            item.querySelector('.flyout-menu').outerHTML = `<div class="dropdown-menu"><div class="dropdown-menu-items">${links}</div></div>`;
            item.classList.remove('nav-flyout');
            if (type === 'dropdown-hover') {
                item.classList.add('dropdown-hover');
                item.querySelector('.nav-dropdown-toggle').remove();
            }
        });
    }
    return nav.outerHTML;
};

export const MainMenu = {
    name: 'Main menu',
    parameters: { layout: 'fullscreen', docs: { description: { story: 'An option: the same menu three ways. Hover: `li.dropdown-hover` opens under the mouse (the Symfony apps). Click: `.navbar-dropdown-click` opens with the arrow beside an item. Flyout: `.navbar-flyout`, a full width panel opened with the arrow (Hottie, as live). hottie_theme picks one per site setting `hottieTheme.mainNavigation.type`.' } } },
    render: () => `
<div class="d-grid gap-5 py-4">
    <section><p class="badge text-bg-secondary ms-3">Hover</p>${navbar('dropdown-hover')}</section>
    <section><p class="badge text-bg-secondary ms-3">Click with arrows</p>${navbar('dropdown-click')}</section>
    <section><p class="badge text-bg-primary ms-3">Flyout</p>${navbar('flyout')}</section>
</div>`,
};
