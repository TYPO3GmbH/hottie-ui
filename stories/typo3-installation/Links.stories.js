import { asset, icon } from '../helpers.js';

export default {
    title: "TYPO3 installation/Links & lists",
    parameters: {
        docs: {
            description: {
                component: 'The link and list styles editors pick in the rich text editor of Hottie, and the lists of the subpage menu and of file downloads. From `site.css`; the demos sit in `.type-fluid` as the content of Hottie does.',
            },
        },
    },
    decorators: [(story) => `<div class="type-fluid">${story()}</div>`],
};

export const Links = {
    name: 'Links with an icon',
    parameters: { docs: { description: { story: '`.link-arrow`, `.link-chevron`, `.link-external` and `.link-mail` put a 1em icon after the link in its text colour, joined to the last word so a wrapped label keeps it.' } } },
    render: () => `
<p><a href="#" class="link-arrow">Get to know us</a></p>
<p><a href="#" class="link-chevron"><strong>Learn how to get connected</strong></a></p>
<p><a href="https://extensions.typo3.org/extension/deepltranslate_core" target="_blank" class="link-external" rel="noreferrer"><strong>DeepL Extension</strong></a></p>
<p><a href="mailto:info@typo3.com" class="link-mail">Get in touch to participate with your association at T3CON!</a></p>
`,
};

export const Lists = {
    name: 'Lists with an icon',
    parameters: { docs: { description: { story: '`ul.list-chevron`, `ul.list-warning` and `ul.list-ban` in the box of `ul.list-check`. The chevron takes the link colour of the frame (`--frame-link-color`).' } } },
    render: () => `
<ul class="list-chevron">
    <li><span><strong>Attend</strong> an event</span></li>
    <li><span><strong>Give a talk</strong> or tutorial</span></li>
    <li><span><strong>Organize</strong> an event</span></li>
</ul>
<ul class="list-warning">
    <li>Security vulnerabilities</li>
    <li>Browser compatibility problems</li>
    <li>Legal compliance issues</li>
</ul>
<ul class="list-ban">
    <li>No security updates</li>
    <li>No bug fixes</li>
    <li>No support for new PHP versions</li>
</ul>
`,
};

export const Subpages = {
    name: 'Subpage menu',
    parameters: { docs: { description: { story: 'The content element menu_subpages: `ul.list-chevron.menu-subpages`, its links medium.' } } },
    render: () => `
<ul class="list-chevron menu-subpages">
    <li><a href="#" title="Austria">Austria</a></li>
    <li><a href="#" title="Austria - Tirol">Austria - Tirol</a></li>
    <li><a href="#" title="Rwanda">Rwanda</a></li>
    <li><a href="#" title="Ukraine">Ukraine</a></li>
</ul>
`,
};

export const Uploads = {
    name: 'File downloads',
    parameters: { docs: { description: { story: 'The content element uploads as a `.list-group` with `.filelink-list`: one row per file with a download icon in the link colour; size and description stand small below the name.' } } },
    render: () => `
<ul class="list-group filelink-list">
    <li class="list-group-item filelink-item">
        ${icon('actions-download')}
        <div class="filelink-body">
            <a href="#" title="GA_2019.pdf">GA_2019.pdf</a>
        </div>
    </li>
    <li class="list-group-item filelink-item">
        ${icon('actions-download')}
        <div class="filelink-body">
            <a href="#" title="Protocol_GA_2019.pdf">Protocol_GA_2019.pdf</a>
        </div>
    </li>
    <li class="list-group-item filelink-item">
        ${icon('actions-download')}
        <div class="filelink-body">
            <a href="#" title="Voting_authorization_2019.pdf">Voting_authorization_2019.pdf</a>
        </div>
    </li>
</ul>
`,
};
