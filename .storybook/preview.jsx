import { Description, Stories, Title } from '@storybook/addon-docs/blocks';
import { loadManifest } from '../stories/helpers.js';

// A docs page lists each story once, not the first one twice.
const page = () => (
    <>
        <Title />
        <Description />
        <Stories title="" includePrimary />
    </>
);

export default {
    // The manifest maps the names of dist/ to their hashed files, for icons and images.
    loaders: [async () => ({ manifest: await loadManifest() })],
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        options: { storySort: { order: ['Introduction', 'Foundations', 'Content'] } },
        docs: { page, source: { type: 'dynamic', language: 'html' } },
    },
};
