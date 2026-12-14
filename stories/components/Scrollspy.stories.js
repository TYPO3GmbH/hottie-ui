import { fragment } from '../helpers.js';

export default {
    title: "Components/Scrollspy",
    parameters: { docs: { description: { component: "Bootstrap scrollspy: an element with `data-bs-spy=\"scroll\"` marks the link of the section in view in the `.nav` named by `data-bs-target`. app.js loads its script where the markup is." } } },
};

const section = (id, title) => `
        <h4 id="${id}">${title}</h4>
        <p>TYPO3 is an open source content management system. Everybody can report an issue, review a change or write a patch, and the core team merges what passes the review.</p>
        <p>A change starts as an issue in the Forge. The patch is pushed to Gerrit, where at least one other contributor reviews it before it is merged.</p>`;

export const Default = {
    name: "Scrollspy",
    render: () => fragment(`
<div class="row">
    <div class="col-4">
        <nav id="scrollspy-nav" class="nav nav-pills flex-column">
            <a class="nav-link" href="#scrollspy-report">Report</a>
            <a class="nav-link" href="#scrollspy-review">Review</a>
            <a class="nav-link" href="#scrollspy-merge">Merge</a>
        </nav>
    </div>
    <div class="col-8">
        <div data-bs-spy="scroll" data-bs-target="#scrollspy-nav" data-bs-smooth-scroll="true" class="overflow-auto" style="height: 14rem; position: relative;" tabindex="0">${section('scrollspy-report', 'Report')}${section('scrollspy-review', 'Review')}${section('scrollspy-merge', 'Merge')}
            <div style="height: 10rem;"></div>
        </div>
    </div>
</div>`),
};
