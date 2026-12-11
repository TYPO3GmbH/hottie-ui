import { tokens, tokenTable } from '../helpers.js';

const swatch = (t) => `<span style="display:block; height:2.5rem; border-radius:var(--radius-md); border:1px solid var(--line-overlay); background:var(${t.name})"></span>`;

export default {
    title: 'Foundations/Design tokens/Colors',
    parameters: {
        docs: {
            description: {
                component:
                    'The color tokens of the Unified UI, read from `app.css` as it is built. Use a token where a class does not fit; set `--active` at `:root` to change every highlight. Source: `assets/css/modules/_color.scss`.',
            },
            source: { code: null },
        },
    },
};

export const Roles = {
    name: 'Roles',
    parameters: { docs: { description: { story: 'What a color is for: text from strong to faint (4.5:1), links, the grounds of cards and insets, lines, and the highlight with its shades.' } } },
    render: () => tokenTable(tokens(['--text', '--link', '--surface', '--line', '--active', '--on-active', '--checked', '--selection', '--focus-color']).filter((t) => !/^--text-(\d|[0-9]*x|sm|base|md|lg|h\d)/.test(t.name)), swatch),
};

export const Backgrounds = {
    parameters: { docs: { description: { story: 'Every background with its text and its link: `--color-<name>`, `-text`, `-link`, always used together. The frame backgrounds and the cards on them take these.' } } },
    render: () => {
        const names = tokens(['--color-']).map((t) => t.name).filter((n) => !/-(text|link)$/.test(n));
        return `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(14rem, 1fr)); gap:var(--space-4)">${names
            .map(
                (n) => `<div style="background:var(${n}); color:var(${n}-text); border:1px solid var(--line-overlay); border-radius:var(--radius-lg); padding:var(--space-5)">
                    <strong>${n.slice(8)}</strong><br>Text on it <a href="#" style="color:var(${n}-link)">and a link</a><br><code style="color:inherit; opacity:.8">${n}</code>
                </div>`,
            )
            .join('')}</div>`;
    },
};

export const Tones = {
    parameters: { docs: { description: { story: 'The tones of tinted elements such as a status pill: `--tone-<name>` and `--tone-<name>-text`.' } } },
    render: () =>
        `<div class="d-flex flex-wrap gap-2">${tokens(['--tone-'])
            .filter((t) => !t.name.endsWith('-text'))
            .map((t) => `<span style="background:var(${t.name}); color:var(${t.name}-text); border-radius:var(--pill-radius); padding:var(--space-1) var(--space-3); font-weight:var(--pill-weight)">${t.name}</span>`)
            .join('')}</div>`,
};

export const Charts = {
    parameters: { docs: { description: { story: 'The series of a chart, in this order, and the sequential steps for one measure.' } } },
    render: () => tokenTable(tokens(['--chart-']), swatch),
};
