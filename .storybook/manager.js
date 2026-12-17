import { addons } from 'storybook/manager-api';
import theme from './theme.js';

addons.setConfig({
    theme,
    // A story on its own keeps the toolbar and the accessibility panel.
    layoutCustomisations: { showToolbar: (state, shown) => (state.viewMode === 'docs' ? false : shown) },
});
