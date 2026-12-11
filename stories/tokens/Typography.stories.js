import { tokens, tokenTable } from '../helpers.js';

const isSize = (t) => /^--text-(\d|[0-9]*x|sm|base|md|lg|h\d)/.test(t.name);

export default {
    title: 'Foundations/Design tokens/Typography',
    parameters: {
        docs: {
            description: {
                component:
                    'Source Sans 3 for text, Source Code Pro for code, both shipped in `webfont.css`. Headlines take smaller steps on a phone. Content of site-typo3 sits in `.type-fluid`, which scales sizes and spacing with the screen. Source: `assets/css/modules/_token.scss`.',
            },
            source: { code: null },
        },
    },
};

export const Sizes = {
    render: () => tokenTable(tokens(['--text-']).filter(isSize), (t) => `<span style="font-size:var(${t.name}); line-height:var(--leading-tight)">TYPO3 Content</span>`),
};

export const Weights = {
    render: () => tokenTable(tokens(['--weight-']), (t) => `<span style="font-size:var(--text-xl); font-weight:var(${t.name})">TYPO3 Content</span>`),
};

export const LineHeights = {
    name: 'Line heights',
    render: () =>
        tokenTable(tokens(['--leading']), (t) => `<p class="mb-0" style="line-height:var(${t.name}); max-width:16rem; background:var(--surface-2)">A paragraph that wraps over two lines at least.</p>`),
};

export const Families = {
    render: () => tokenTable(tokens(['--font', '--tracking']), (t) => (t.name.startsWith('--font') ? `<span style="font-family:var(${t.name}); font-size:var(--text-lg)">TYPO3 Content 0123</span>` : `<span style="letter-spacing:var(${t.name}); text-transform:uppercase; font-size:var(--text-xs); font-weight:var(--weight-semibold)">Label</span>`)),
};

export const Headings = {
    parameters: { docs: { description: { story: 'The headline elements, as in an application and inside `.type-fluid` as in site-typo3.' } } },
    render: () => {
        const set = [1, 2, 3, 4, 5, 6].map((n) => `<h${n}>Heading ${n}</h${n}>`).join('');
        return `<div class="row"><div class="col-md-6"><p class="text-muted">Application</p>${set}</div><div class="col-md-6 type-fluid"><p class="text-muted">.type-fluid</p>${set}</div></div>`;
    },
};
