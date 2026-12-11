import { asset, icon } from '../helpers.js';

export default {
    title: 'Foundations/Icons',
    parameters: {
        docs: {
            description: {
                component:
                    'The TYPO3 icons (`@typo3/icons`) as sprites in `dist/icons/`. Symfony renders them with `{{ icon(\'actions-link\') }}`, TYPO3 with `<core:icon identifier="actions-link" />`; both give this markup. The icon takes the text color and the size of its box.',
            },
        },
    },
    argTypes: { size: { control: 'select', options: ['auto', 'small', 'medium', 'large', 'mega'] } },
    args: { size: 'medium' },
};

export const Single = {
    args: { identifier: 'actions-link' },
    render: ({ identifier, size }) => icon(identifier).replace('icon-size-auto', 'icon-size-' + size),
};

export const All = {
    parameters: { docs: { source: { code: null } } },
    loaders: [async () => ({ index: await (await fetch(asset('icons/icons.json'))).json() })],
    render: (args, { loaded: { index } }) => {
        return `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(11rem, 1fr)); gap:var(--space-2)">${Object.keys(index.icons)
            .map((id) => `<div class="d-flex align-items-center gap-2 small text-break" title="${id}">${icon(id)}<span>${id}</span></div>`)
            .join('')}</div>`;
    },
};
