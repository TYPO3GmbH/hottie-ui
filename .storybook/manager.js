import { addons } from 'storybook/manager-api';
import theme from './theme.js';

addons.setConfig({
    theme,
    // The sidebar starts closed; only the section of the open page unfolds.
    sidebar: { collapsedRoots: ['foundations', 'components', 'symfony-apps', 'typo3-installation'] },
    // A story on its own keeps the toolbar and the accessibility panel.
    layoutCustomisations: { showToolbar: (state, shown) => (state.viewMode === 'docs' ? false : shown) },
});
