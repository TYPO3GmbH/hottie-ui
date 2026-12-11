import { Canvas, Description, Heading, Source, Title, useOf } from '@storybook/addon-docs/blocks';
import { loadManifest } from '../stories/helpers.js';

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
                    <summary>Twig</summary>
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

const page = () => {
    const { csfFile } = useOf('meta', ['meta']);
    return (
        <>
            <Title />
            <Description />
            {Object.values(csfFile.stories).map((story) => (
                <Story key={story.id} story={story} />
            ))}
        </>
    );
};

// app.js binds its components once, on page load: load it after the first stories rendered, and
// tell the modules that wait for DOMContentLoaded. A story with JavaScript sits in its own frame on
// the docs page (parameters.docs.story.inline false), so it is rendered before app.js runs.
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

let app;
const withApp = (story) => {
    const node = story();
    if (!app) fitFrame();
    app ??= new Promise((resolve) =>
        setTimeout(() => {
            const script = document.createElement('script');
            script.src = 'dist/app.js';
            script.onload = () => {
                document.dispatchEvent(new Event('DOMContentLoaded'));
                resolve();
            };
            document.head.append(script);
        }, 300),
    );
    return node;
};

export default {
    loaders: [async () => ({ manifest: await loadManifest() })],
    decorators: [withApp],
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        options: { storySort: { order: ["Introduction", ["Foundations", ["Design tokens", ["Colors", "Typography", "Spacing & shape"], "Icons", "Text", "Heading", "Colors", "Tokens", "Frame", "Content section"]], "Navigation", ["Navigation", "Breadcrumb", "Contents", "View tabs", "Steps", "Dropdown", "Toggle", "Details menu"], "Actions & forms", ["Button", "Icon toolbar", "Form", "Form layout", "Title field", "Chip", "Chip select", "File upload", "Icon picker", "Day picker", "Person search", "Search field", "Dialog", "Live toggle", "Choice card", "Switch to"], "Feedback", ["Alert", "Badge", "Change size", "Timer", "Status", "Tag label", "Progress", "Meter", "Empty state", "Toast", "Notice", "Step list"], "Cards", ["Card", "Detail page", "Info card", "Board card", "Record card", "Link tile", "Action banner", "Certification tile", "Certification & membership badges", "Account summary", "Stat tile", "Pricing", "Dashboard", "Guide", "Panel card", "Widget grid"], "Lists & data", ["Row list", "Timeline", "Change list", "Table", "DataTable", "Fact list", "Code name", "Code box", "Log view", "Aggregation", "Accordion", "Show more", "User", "Avatar", "Kanban board", "Activity feed", "Identity & rank"], "Charts", ["Chart palette & tooltip", "Trend & sparkline", "Bar rows", "Column chart"], "Content", "Symfony", ["Twig functions", "PDF GmbH", "PDF Assoc"]] } },
        docs: { page, source: { type: 'dynamic', language: 'html' } },
    },
};
