// Storybook of hottie-ui: every story renders the markup the consumers render, styled by dist/.
export default {
    framework: '@storybook/html-vite',
    stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
    addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
    staticDirs: [{ from: '../dist', to: '/dist' }],
    core: { disableTelemetry: true },
};
