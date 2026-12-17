import { useEffect, useRef, useState } from 'react';
import { toId } from 'storybook/internal/csf';
import { loadManifest } from '../stories/helpers.js';
import { loadApp } from './script.js';

const modules = import.meta.glob('../stories/components/*.stories.js', { eager: true });
export const components = Object.values(modules)
    .map(({ default: meta, __namedExportsOrder: [first], ...stories }) => ({ title: meta.title, name: meta.title.split('/').pop(), story: stories[first] }))
    .sort((a, b) => a.name.localeCompare(b.name));

// Laid out for the width of a page: shown smaller, with more room.
const wide = ['Blog', 'Case studies', 'DataTable', 'Events', 'Form layout', 'Kanban board', 'Members', 'News', 'Partners', 'People', 'Record card', 'Scrolling highlights'];

// The first story of the component itself, scaled down, so a preview cannot differ from it.
const Preview = ({ name, story }) => {
    const ref = useRef(null);
    useEffect(() => {
        const observer = new IntersectionObserver(
            async ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                await loadManifest();
                const node = story.render(story.args ?? {}, {});
                ref.current?.replaceChildren(typeof node === 'string' ? document.createRange().createContextualFragment(node) : node);
                loadApp();
            },
            { rootMargin: '400px' },
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [story]);
    return (
        <div className={`hui-preview${wide.includes(name) ? ' is-wide' : ''}`} aria-hidden="true" inert>
            <div className="hui-preview-inner" ref={ref} />
        </div>
    );
};

export const Gallery = ({ only, search = false }) => {
    const [query, setQuery] = useState('');
    const list = only ? only.map((name) => components.find((component) => component.name === name)) : components;
    const found = list.filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase()));
    return (
        <>
            {search && (
                <div className="hui-search">
                    <label className="visually-hidden" htmlFor="hui-search">Find a component</label>
                    <input id="hui-search" type="search" className="form-control" placeholder="Find a component" value={query} onChange={(event) => setQuery(event.target.value)} />
                    <span role="status">{found.length} of {list.length}</span>
                </div>
            )}
            <ul className="hui-gallery">
                {found.map(({ title, name, story }) => (
                    <li key={title}>
                        <Preview name={name} story={story} />
                        <a href={`./?path=/docs/${toId(title, 'docs')}`} target="_top">{name}</a>
                    </li>
                ))}
            </ul>
        </>
    );
};
