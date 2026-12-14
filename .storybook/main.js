// Storybook of hottie-ui: every story renders the markup the consumers render, styled by dist/.

import remarkGfm from 'remark-gfm';

// Docs pages list the stories of a file in the order they are written: a module namespace sorts
// its exports, so each stories file names its order (CSF __namedExportsOrder).
const exportOrder = {
    name: 'hottie-export-order',
    transform(code, id) {
        if (!id.endsWith('.stories.js') || code.includes('__namedExportsOrder')) return null;
        const names = [...code.matchAll(/^export const (\w+)/gm)].map((m) => m[1]);
        return `${code}\nexport const __namedExportsOrder = ${JSON.stringify(names)};\n`;
    },
};

export default {
    framework: '@storybook/html-vite',
    stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
    // remark-gfm: MDX renders Markdown tables only with it.
    addons: [
        { name: '@storybook/addon-docs', options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } } },
        '@storybook/addon-a11y',
    ],
    staticDirs: [
        { from: '../dist', to: '/dist' },
        { from: './brand', to: '/brand' },
        // The manager UI's own fonts: app.css would restyle the manager.
        { from: '../node_modules/@fontsource-variable/source-sans-3', to: '/fonts/source-sans-3' },
        { from: '../node_modules/@fontsource-variable/source-code-pro', to: '/fonts/source-code-pro' },
    ],
    // The sidebar: the shared parts first, then what only one consumer uses.
    storySorts: [{ order: ["Introduction", "Status", "Foundations", ["Design tokens", ["Colors", "Typography", "Spacing & shape", "Color swatches", "Tokens in use"], "Icons"], "Components", ["Accordion", "Account summary", "Action banner", "Activity feed", "Aggregation", "Alert", "Avatar", "Badge", "Bar rows", "Board card", "Breadcrumb", "Button", "Card", "Carousel", "Certification & membership badges", "Certification tile", "Change list", "Change size", "Chart palette & tooltip", "Chip", "Chip select", "Choice card", "Code box", "Code name", "Column chart", "Content section", "Contents", "Dashboard", "DataTable", "Day picker", "Detail page", "Details menu", "Dialog", "Dropdown", "Empty state", "Expander", "Fact list", "File upload", "Form", "Form layout", "Frame", "Guide", "Heading", "Icon picker", "Icon toolbar", "Identity & rank", "Info card", "Kanban board", "Link tile", "Live toggle", "Log view", "Meter", "Navigation", "Notice", "Offcanvas", "Panel card", "Person search", "Popover", "Pricing", "Progress", "Record card", "Row list", "Scrollspy", "Search field", "Show more", "Stat tile", "Status", "Step list", "Steps", "Switch to", "Table", "Tabs", "Tag label", "Text", "Timeline", "Timer", "Title field", "Toast", "Toggle", "Trend & sparkline", "User", "View tabs", "Widget grid"], "Symfony apps", ["Twig functions", "Pages", ["Forger", "my.typo3.org", "Exam", "get.typo3.org", "Reimbursement"], "PDF GmbH", "PDF Assoc"], "TYPO3 installation", ["Page layout", "Columns & frames", "Text & media", "Buttons & icon group", "Cards", "Links & lists", "Quote & code", "Accordion & FAQ", "Forms", "Blog", "News", "Events", "Case studies", "Partners", "Members", "People", "Scrolling highlights"]] }],
    core: { disableTelemetry: true },
    viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), exportOrder] }),
};
