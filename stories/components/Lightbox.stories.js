import { asset } from '../helpers.js';

export default {
    title: "Components/Lightbox",
    parameters: {
        docs: { description: { component: "An image link `a.lightbox` opens the image large, as live on Hottie with \"Click to enlarge\". Links with the same `rel` (`lightbox-group-<element uid>`) page through as one gallery; `data-lightbox-width`/`-height` give the size of the large image and `data-lightbox-caption` its caption. The controls sit in a bar below the image; its eye button hides them and gives the image the whole window. `lightbox-icon` on the link puts a magnifying glass on the image, for pages where only some images open. app.js loads PhotoSwipe only where such a link is." } },
    },
    decorators: [(story) => `<main class="page-main editorial"><div class="container py-4">${story()}</div></main>`],
};

const link = (group, caption, alt, classes = 'lightbox') => `
                <figure class="textmedia-figure">
                    <a class="${classes}" rel="${group}" href="${asset('images/placeholder.png')}" data-lightbox-width="250" data-lightbox-height="250" data-lightbox-alt="${alt}" data-lightbox-caption="${caption}">
                        <img src="${asset('images/placeholder.png')}" width="250" height="250" loading="lazy" alt="${alt}">
                    </a>
                    ${caption ? `<figcaption class="caption">${caption}</figcaption>` : ''}
                </figure>`;

export const Gallery = {
    name: "Gallery of two",
    parameters: { hottie: { fluid: "Text & media with \"Click to enlarge\": hottie_theme's Textmedia template" } },
    render: () => `
        <div class="textmedia textmedia-above">
        <div class="textmedia-gallery textmedia-gallery-2">
            ${link('lightbox-group-1', 'TYPO3 modules can be tailored to match any editor’s needs and skills.', 'Editor view of the backend')}
            ${link('lightbox-group-1', 'Admins can access the full range of TYPO3 functionalities at any time.', 'Admin view of the backend')}
        </div>
        </div>`,
};

export const Single = {
    name: "Single image without caption",
    render: () => `
        <div class="textmedia textmedia-above">
        <div class="textmedia-gallery textmedia-gallery-1">
            ${link('lightbox-group-2', '', 'Photograph of Kasper Skårhøj')}
        </div>
        </div>`,
};

export const Icon = {
    name: "Image with icon",
    render: () => `
        <div class="textmedia textmedia-above">
        <div class="textmedia-gallery textmedia-gallery-1">
            ${link('lightbox-group-3', '', 'Photograph of Kasper Skårhøj', 'lightbox lightbox-icon')}
        </div>
        </div>`,
};
