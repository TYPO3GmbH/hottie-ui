import { useContext } from 'react';
import { Canvas, Description, DocsContext, Heading, Source, Title, useOf } from '@storybook/addon-docs/blocks';
import { loadManifest } from '../stories/helpers.js';
import theme from './theme.js';
import open from '../stories/status.json';
import usage from '../stories/usage.json';

// A docs page: each story once, with its HTML in the canvas and, where a consumer renders it with
// a template, the Twig call and its data below.
const Story = ({ story }) => {
    const { twig, data } = story.parameters?.hottie ?? {};
    return (
        <div className="sb-hottie-story">
            <Heading>{story.name}</Heading>
            <Description of={story.moduleExport} />
            <Canvas of={story.moduleExport} />
            {twig && (
                <details className="sb-hottie-code">
                    <summary>Twig (Symfony bundle)</summary>
                    <Source code={twig} language="twig" dark={false} />
                </details>
            )}
            {data && (
                <details className="sb-hottie-code">
                    <summary>Data</summary>
                    <Source code={data} language="json" dark={false} />
                </details>
            )}
        </div>
    );
};

// The open items of stories/status.json that belong to this page, as on the Status page.
const Open = ({ title }) => {
    const items = open.filter((item) => item.story === title);
    if (!items.length) return null;
    return (
        <div className="sb-hottie-open">
            <strong>Open</strong>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>
                        {item.type}: {item.name ? `${item.name}: ` : ''}{item.title}
                    </li>
                ))}
            </ul>
        </div>
    );
};

// Where the consumers use the component, from stories/usage.json (node bin/usage.mjs): per consumer
// the files with the classes of hottie-ui and those that still build the same thing themselves.
const Usage = ({ title }) => {
    const perConsumer = usage.components[title];
    if (!perConsumer) return <p className="sb-hottie-usage">Used by none of {usage.consumers.join(', ')}.</p>;
    return (
        <details className="sb-hottie-usage">
            <summary>
                Used by{' '}
                {Object.entries(perConsumer)
                    .map(([consumer, found]) => `${consumer} (${found.length})`)
                    .join(', ')}
            </summary>
            {Object.entries(perConsumer).map(([consumer, found]) => (
                <div key={consumer}>
                    <strong>{consumer}</strong>
                    <ul>
                        {found.map((file) => (
                            <li key={file.file}>
                                <code>{file.file}</code> {file.via === 'own' ? '(own classes: ' : '('}
                                {file.matches.join(', ')})
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </details>
    );
};

const page = () => {
    const { csfFile } = useOf('meta', ['meta']);
    const stories = useContext(DocsContext).componentStoriesFromCSFFile(csfFile);
    return (
        <>
            <Title />
            <Description />
            <Usage title={csfFile.meta.title} />
            <Open title={csfFile.meta.title} />
            {stories.map((story) => (
                <Story key={story.id} story={story} />
            ))}
        </>
    );
};

// app.js loads once, as on a page with defer: it loads each component's script when its markup is
// there, also for markup rendered after it. A story with JavaScript sits in its own frame on the docs
// page (parameters.docs.story.inline false).
// In its frame on a docs page, a story sets the height of the frame to its own.
const fitFrame = () => {
    const frame = window.frameElement;
    if (!frame?.closest('.sbdocs')) return;
    const root = document.getElementById('storybook-root');
    const padding = parseFloat(getComputedStyle(document.body).paddingTop) + parseFloat(getComputedStyle(document.body).paddingBottom);
    new ResizeObserver(() => {
        const height = Math.ceil(root.getBoundingClientRect().height + padding) + 'px';
        frame.style.height = height;
        frame.parentElement.style.height = height;
    }).observe(root);
};

// A whole page also takes the fitting of the navbar and the TYPO3 universe bar, as the bundle's
// layout loads them.
const script = (src, attributes = {}) =>
    new Promise((resolve) => {
        const element = Object.assign(document.createElement('script'), { src, ...attributes });
        element.onload = element.onerror = resolve;
        document.head.append(element);
    });

let app;
const withApp = (story, { parameters }) => {
    const node = story();
    if (!app) fitFrame();
    app ??= script('dist/app.js')
        .then(() => parameters.hottie?.page && script('dist/navbar.js'))
        .then(() => parameters.hottie?.page && script('https://cdn.typo3.com/typo3infrastructure/universe/dist/typo3-universe.js', { type: 'module' }));
    return node;
};

export default {
    loaders: [async () => ({ manifest: await loadManifest() })],
    decorators: [withApp],
    // One entry per component in the sidebar that opens its docs page, as in bk2k UI: the stories
    // stay on that page (and in index.json for the tests), only not as entries of their own.
    tags: ['autodocs', '!dev'],
    parameters: {
        layout: 'padded',
        docs: { page, theme, toc: { headingSelector: 'h2', title: 'On this page' }, source: { type: 'dynamic', language: 'html' } },
    },
};
