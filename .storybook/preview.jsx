import { useContext, useEffect, useState } from 'react';
import { Description, DocsContext, Story, useOf } from '@storybook/addon-docs/blocks';
import '../assets/js/libs/prism-manual.js';
import Prism from 'prismjs';
import 'prismjs/components/prism-markup-templating';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-twig';
import { loadApp, script } from './script.js';
import './docs.css';
import { icon, loadManifest } from '../stories/helpers.js';
import theme from './theme.js';
import open from '../stories/status.json';
import usage from '../stories/usage.json';

const highlight = (code, language) => Prism.highlight(code, Prism.languages[language], language);

// What the story renders, for the stories that do not name their source.
const rendered = async (story) => {
    await loadManifest();
    const node = story.originalStoryFn(story.initialArgs, story);
    if (typeof node === 'string') return node;
    const box = document.createElement('div');
    box.append(node);
    return box.innerHTML;
};

const dedent = (code) => {
    const lines = code.replace(/^\s*\n|\s+$/g, '').split('\n');
    const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => line.search(/\S/)));
    return lines.map((line) => line.slice(indent)).join('\n');
};

const Code = ({ story }) => {
    const { twig, data } = story.parameters?.hottie ?? {};
    const named = story.parameters?.docs?.source?.code;
    const [html, setHtml] = useState();
    const [active, setActive] = useState('HTML');
    useEffect(() => {
        (named === undefined ? rendered(story) : loadManifest().then(() => named)).then(setHtml);
    }, [story, named]);
    const codes = [['HTML', html, 'markup'], ['Twig', twig, 'twig'], ['Data', data, 'json']].filter(([, code]) => code);
    if (html === undefined || !codes.length) return null;
    const [label, code, language] = codes.find(([name]) => name === active) ?? codes[0];
    return (
        <figure className="code-block">
            <figcaption className="code-block-head">
                <div className="toggle-group toggle-group-sm" role="group" aria-label={`Code of ${story.name}`}>
                    {codes.map(([name]) => (
                        <button key={name} type="button" className="toggle-item" aria-pressed={name === label} onClick={() => setActive(name)}>{name}</button>
                    ))}
                </div>
                <button key={label} type="button" className="code-copy-button" data-copy-code dangerouslySetInnerHTML={{ __html: `${icon('actions-clipboard')}<span>Copy</span>` }} />
            </figcaption>
            <pre key={`${label}-code`} tabIndex={0}><code dangerouslySetInnerHTML={{ __html: highlight(dedent(code), language) }} /></pre>
        </figure>
    );
};

// docs-story keeps the headings of a story out of the list "On this page".
const Section = ({ story }) => (
    <section>
        <h2 id={story.id}>{story.name}</h2>
        <Description of={story.moduleExport} />
        <div className="hui-canvas">
            <div className="hui-canvas-stage docs-story">
                <Story of={story.moduleExport} />
            </div>
            <Code story={story} />
        </div>
    </section>
);

// The open items of stories/status.json that belong to this page, as on the Status page.
const Open = ({ title }) => {
    const items = open.filter((item) => item.story === title);
    if (!items.length) return null;
    return (
        <div className="alert alert-warning">
            <strong>Open</strong>
            <ul className="mb-0">
                {items.map((item, index) => (
                    <li key={index}>
                        {item.type}: {item.name ? `${item.name}: ` : ''}{item.title}
                    </li>
                ))}
            </ul>
        </div>
    );
};

// Where the consumers use the component, from stories/usage.json (node bin/usage.mjs). Files that
// still build the same thing with own classes do not count as use.
const Usage = ({ title }) => {
    const [active, setActive] = useState(null);
    const perConsumer = Object.entries(usage.components[title] ?? {})
        .map(([consumer, found]) => [consumer, found.filter((file) => file.via === 'hottie-ui')])
        .filter(([, found]) => found.length);
    if (!title.startsWith('Components/')) return null;
    if (!perConsumer.length) return <p className="hui-usage text-muted">Not used yet.</p>;
    const files = perConsumer.find(([consumer]) => consumer === active)?.[1];
    return (
        <div className="hui-usage">
            <span className="text-muted">Files that use it</span>
            <ul>
                {perConsumer.map(([consumer, found]) => (
                    <li key={consumer}>
                        <button type="button" className="chip" aria-expanded={consumer === active} onClick={() => setActive(consumer === active ? null : consumer)}>
                            {consumer} {found.length}
                        </button>
                    </li>
                ))}
            </ul>
            {files && (
                <div className="hui-files">
                    <ul>{files.map(({ file }) => <li key={file}><code>{file}</code></li>)}</ul>
                </div>
            )}
        </div>
    );
};

const page = () => {
    const { csfFile } = useOf('meta', ['meta']);
    const stories = useContext(DocsContext).componentStoriesFromCSFFile(csfFile);
    const { title } = csfFile.meta;
    const path = title.split('/');
    return (
        <div className="sb-unstyled hui-doc">
            <div className="page-intro">
                <p className="page-intro-eyebrow">{path.slice(0, -1).join(' / ')}</p>
                <h1 className="page-intro-title">{path.at(-1)}</h1>
                <div className="page-intro-summary"><Description /></div>
            </div>
            <Usage title={title} />
            <Open title={title} />
            {stories.map((story) => (
                <Section key={story.id} story={story} />
            ))}
        </div>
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
let app;
const withApp = (story, { parameters }) => {
    const node = story();
    if (!app) fitFrame();
    app ??= loadApp()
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
