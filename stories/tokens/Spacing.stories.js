import { tokens, tokenTable } from '../helpers.js';

export default {
    title: 'Foundations/Design tokens/Spacing & shape',
    parameters: {
        docs: {
            description: { component: 'The breakpoints, spaces for paddings, margins and gaps, the radii, the shadows from a card (1) to a dialog (4), the panel every card and tile is built from, and the durations of transitions.' },
            source: { code: null },
        },
    },
};

export const Breakpoints = {
    parameters: { docs: { description: { story: 'Where the layout steps, with the width of a container from there: `sm` 540px, `md` 720px, `lg` 960px, `xl` 1140px, `xxl` 1320px, `3xl` 1440px. As Bootstrap, plus `3xl` as on Hottie. Every breakpoint has its classes, e.g. `col-xxl-6`, `d-3xl-none`.' } } },
    render: () => tokenTable(tokens(['--bs-breakpoint-']), (t) => `<span style="display:block; height:var(--space-4); width:${t.name.endsWith('-xs') ? '2px' : `calc(var(${t.name}) / 8)`}; background:var(--active)"></span>`),
};

export const Space = {
    render: () => tokenTable(tokens(['--space-']), (t) => `<span style="display:block; height:var(--space-4); width:var(${t.name}); background:var(--active)"></span>`),
};

export const Radius = {
    render: () => tokenTable(tokens(['--radius-', '--pill-radius']), (t) => `<span style="display:block; width:5rem; height:3rem; border:2px solid var(--line-strong); border-radius:var(${t.name})"></span>`),
};

export const Elevation = {
    render: () => tokenTable(tokens(['--elev-']), (t) => `<span style="display:block; width:8rem; height:4rem; margin:var(--space-4); background:var(--surface); border-radius:var(--radius-lg); box-shadow:var(${t.name})"></span>`),
};

export const Panel = {
    parameters: { docs: { description: { story: 'The ground, border, radius and shadow of every panel: cards, tiles, filters (mixin `panel()`).' } } },
    render: () => tokenTable(tokens(['--panel-']), () => '<span class="card d-block p-3">Panel</span>'),
};

export const Motion = {
    render: () => tokenTable(tokens(['--duration']), (t) => `<span class="btn btn-default" style="transition-duration:var(${t.name})">Hover me</span>`),
};
