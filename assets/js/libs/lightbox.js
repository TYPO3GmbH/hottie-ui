import PhotoSwipe from 'photoswipe';
import 'photoswipe/style.css';

// a.lightbox opens its image in PhotoSwipe. Links with the same rel ("lightbox-group-<id>") form one
// gallery; data-lightbox-width/-height give the image size, data-lightbox-caption (or -title) the caption.
const item = (link) => ({
    src: link.href,
    width: Number(link.dataset.lightboxWidth) || 0,
    height: Number(link.dataset.lightboxHeight) || 0,
    alt: link.dataset.lightboxAlt || link.querySelector('img')?.alt || '',
    caption: link.dataset.lightboxCaption || link.dataset.lightboxTitle || '',
    msrc: link.querySelector('img')?.currentSrc,
    element: link,
});

const group = (link) => {
    const rel = link.getAttribute('rel');
    return rel ? [...document.querySelectorAll('a.lightbox')].filter((other) => other.getAttribute('rel') === rel) : [link];
};

const open = (link) => {
    const links = group(link);
    const lightbox = new PhotoSwipe({
        dataSource: links.map(item),
        index: links.indexOf(link),
        bgOpacity: 0.9,
        showHideAnimationType: 'fade',
        closeTitle: 'Close',
        zoomTitle: 'Zoom',
        arrowPrevTitle: 'Previous',
        arrowNextTitle: 'Next',
    });
    lightbox.on('uiRegister', () => {
        lightbox.ui.registerElement({
            name: 'caption',
            order: 9,
            isButton: false,
            appendTo: 'root',
            onInit: (element) => {
                lightbox.on('change', () => {
                    element.textContent = lightbox.currSlide.data.caption;
                    element.hidden = !element.textContent;
                });
            },
        });
    });
    // The real size of an image without data-lightbox-width/-height, once it has loaded.
    lightbox.on('contentLoadImage', ({ content }) => {
        if (content.data.width && content.data.height) return;
        content.element.addEventListener('load', () => {
            content.data.width = content.element.naturalWidth;
            content.data.height = content.element.naturalHeight;
            lightbox.refreshSlideContent(content.index);
        }, { once: true });
    });
    lightbox.init();
};

document.addEventListener('click', (event) => {
    const link = event.target.closest('a.lightbox');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    open(link);
});
