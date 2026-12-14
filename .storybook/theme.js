import { create } from 'storybook/theming';

// The Storybook's own look from the tokens of app.css: Source Sans 3, the soul's orange, the
// Unified UI's text, line and surface colours.
export default create({
    base: 'light',
    // HTML, so the name takes Source Sans 3 from the page; an SVG image could not load the font.
    brandTitle: '<span style="display:inline-flex;align-items:center;gap:10px;font:900 24px/1 \'Source Sans 3\',\'Source Sans 3 Variable\',sans-serif;letter-spacing:-.045em;color:#1a1a1a"><img src="brand/hottie-ui.svg" alt="" width="32" height="32"><span>hottie<span style="color:#ed6d05">ui</span></span></span>',
    brandUrl: 'https://github.com/TYPO3GmbH/hottie-ui',
    brandTarget: '_self',
    fontBase: '"Source Sans 3", "Source Sans 3 Variable", "Source Sans Pro", sans-serif',
    fontCode: '"Source Code Pro", "Source Code Pro Variable", monospace',
    colorPrimary: '#ed6d05',
    colorSecondary: '#ed6d05',
    appBg: '#f2f2f2',
    appContentBg: '#ffffff',
    appPreviewBg: '#ffffff',
    appBorderColor: '#e6e6e6',
    appBorderRadius: 8,
    textColor: '#1a1a1a',
    textMutedColor: '#4d4d4d',
    barTextColor: '#4d4d4d',
    barSelectedColor: '#ed6d05',
    barHoverColor: '#ed6d05',
    barBg: '#ffffff',
    inputBg: '#ffffff',
    inputBorder: '#e6e6e6',
    inputTextColor: '#1a1a1a',
    inputBorderRadius: 6,
});
