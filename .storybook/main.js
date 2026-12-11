// Storybook of hottie-ui: every story renders the markup the consumers render, styled by dist/.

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
    addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
    staticDirs: [{ from: '../dist', to: '/dist' }],
    core: { disableTelemetry: true },
    viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), exportOrder] }),
};
