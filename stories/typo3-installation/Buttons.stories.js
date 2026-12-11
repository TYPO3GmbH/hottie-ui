import { asset, icon } from '../helpers.js';

export default {
    title: "TYPO3 installation/Buttons & icon group",
    parameters: {
        docs: {
            description: {
                component: 'The button groups of the content element buttons and the content element icongroup. From `site.css`; the demos sit in `.type-fluid` as the content of Hottie does.',
            },
        },
    },
    decorators: [(story) => `<div class="type-fluid">${story()}</div>`],
};

export const Horizontal = {
    name: 'Buttons in a row',
    parameters: { docs: { description: { story: '`.buttons-group.buttons-horizontal`, here centred.' } } },
    render: () => `
<div class="buttons-group buttons-horizontal buttons-center">
    <a href="#" title="Products &amp; Services" class="btn btn-primary"><span class="btn-text">Products &amp; Services</span></a>
    <a href="#" title="Learn More About TYPO3" class="btn btn-default"><span class="btn-text">Learn More About TYPO3</span></a>
</div>
`,
};

export const Vertical = {
    name: 'Buttons in a column',
    parameters: { docs: { description: { story: '`.buttons-group.buttons-vertical.buttons-block` with an icon in front.' } } },
    render: () => `
<div class="buttons-group buttons-vertical buttons-block" style="max-width: 18rem">
    <a href="#" title="Discover TYPO3 Suite" class="btn btn-primary"><span class="btn-icon">${icon('actions-chevron-end')}</span><span class="btn-text">Discover TYPO3 Suite</span></a>
    <a href="#" title="Find a Partner for Suite Access" class="btn btn-default"><span class="btn-icon">${icon('actions-chevron-end')}</span><span class="btn-text">Find a Partner for Suite Access</span></a>
</div>
`,
};

export const Icongroup = {
    name: 'Icon group',
    parameters: { docs: { description: { story: '`.icongroup` with the colours and sizes editors pick per item.' } } },
    render: () => `
<div class="icongroup icongroup-align-left icongroup-columns-2 icongroup-iconposition-left-center">
    <div class="icongroup-item">
        <div class="icongroup-item-icon icongroup-item-icon-color-blue icongroup-item-icon-size-small">
            ${icon('actions-globe')}
        </div>
        <div class="icongroup-item-text">
            <h2 class="icongroup-item-text-header"><a href="#" title="Website">Website</a></h2>
        </div>
    </div>
    <div class="icongroup-item">
        <div class="icongroup-item-icon icongroup-item-icon-color-red icongroup-item-icon-size-small">
            ${icon('actions-envelope')}
        </div>
        <div class="icongroup-item-text">
            <h2 class="icongroup-item-text-header"><a href="#" title="Newsletter">Newsletter</a></h2>
        </div>
    </div>
    <div class="icongroup-item">
        <div class="icongroup-item-icon icongroup-item-icon-color-violet icongroup-item-icon-size-medium">
            ${icon('actions-link')}
        </div>
        <div class="icongroup-item-text">
            <h2 class="icongroup-item-text-header"><a href="#" title="Links">Links</a></h2>
        </div>
    </div>
    <div class="icongroup-item">
        <div class="icongroup-item-icon icongroup-item-icon-size-large">
            ${icon('actions-link')}
        </div>
        <div class="icongroup-item-text">
            <h2 class="icongroup-item-text-header"><a href="#" title="Without a colour">Without a colour</a></h2>
        </div>
    </div>
</div>
`,
};
