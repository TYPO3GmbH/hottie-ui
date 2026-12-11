import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
    theme: create({ base: 'light', brandTitle: 'hottie-ui', brandUrl: 'https://github.com/TYPO3GmbH/hottie-ui', fontBase: '"Source Sans 3", system-ui, sans-serif', colorSecondary: '#f49700' }),
});
