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

const button = (name, icon, title, order, onClick, onInit) => ({
    name, title, order, onClick, onInit, isButton: true, className: `pswp__button--${name}`, html: `<i class="fa-solid ${icon}" aria-hidden="true"></i>`,
});

const label = (element, icon, title) => {
    element.firstChild.className = `fa-solid ${icon}`;
    element.title = title;
    element.setAttribute('aria-label', title);
};

const open = (link) => {
    const links = group(link);
    const probe = document.createElement('div');
    probe.className = 'lightbox-caption-probe';
    document.body.append(probe);
    let hidden = false;

    // The image keeps clear of the bar and its caption, and takes the whole window while they are hidden.
    const paddingFn = (viewport, data) => {
        if (hidden) return { top: 0, right: 0, bottom: 0, left: 0 };
        probe.textContent = data.caption;
        const side = viewport.x < 768 ? 0 : 24;
        return { top: side, right: side, bottom: (lightbox.topBar?.offsetHeight || 72) + (data.caption ? probe.offsetHeight : 0), left: side };
    };

    const lightbox = new PhotoSwipe({
        dataSource: links.map(item),
        index: links.indexOf(link),
        bgOpacity: 1,
        showHideAnimationType: 'fade',
        paddingFn,
        tapAction: () => toggleControls(),
        arrowPrev: false,
        arrowNext: false,
        zoom: false,
        close: false,
    });

    const toggleControls = () => {
        hidden = !hidden;
        lightbox.element.classList.toggle('pswp--controls-hidden', hidden);
        label(lightbox.topBar.querySelector('.pswp__button--controls'), hidden ? 'fa-eye' : 'fa-eye-slash', hidden ? 'Show controls' : 'Hide controls');
        lightbox.updateSize(true);
    };

    lightbox.on('uiRegister', () => {
        const zoomState = (element) => () => {
            const slide = lightbox.currSlide;
            const zoomed = slide.currZoomLevel > slide.zoomLevels.initial;
            // Not disabled: the focus would be lost on paging to an image that fits.
            element.setAttribute('aria-disabled', String(!slide.isZoomable() || slide.zoomLevels.secondary === slide.zoomLevels.initial));
            label(element, zoomed ? 'fa-magnifying-glass-minus' : 'fa-magnifying-glass-plus', zoomed ? 'Zoom out' : 'Zoom in');
        };
        [
            button('prev', 'fa-chevron-left', 'Previous', 1, 'prev'),
            button('next', 'fa-chevron-right', 'Next', 6, 'next'),
            button('magnify', 'fa-magnifying-glass-plus', 'Zoom in', 10, (event, element) => element.getAttribute('aria-disabled') === 'true' || lightbox.toggleZoom(), (element) => {
                lightbox.on('change', zoomState(element));
                lightbox.on('zoomPanUpdate', zoomState(element));
            }),
            button('controls', 'fa-eye-slash', 'Hide controls', 11, toggleControls),
            button('exit', 'fa-xmark', 'Close', 20, 'close'),
        ].forEach((element) => lightbox.ui.registerElement(element));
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
    // Tells screen readers which image is shown, PhotoSwipe itself stays silent.
    const status = Object.assign(document.createElement('div'), { className: 'visually-hidden', role: 'status' });
    const announce = () => {
        const { alt, caption } = lightbox.currSlide.data;
        const position = links.length > 1 ? `Image ${lightbox.currIndex + 1} of ${links.length}` : 'Image';
        status.textContent = [position, alt, caption === alt ? '' : caption].filter(Boolean).join(', ');
    };
    lightbox.on('afterInit', () => {
        lightbox.element.setAttribute('aria-modal', 'true');
        lightbox.element.setAttribute('aria-label', 'Image viewer');
        lightbox.element.append(status);
    });
    lightbox.on('openingAnimationEnd', () => {
        announce();
        lightbox.on('change', announce);
    });
    lightbox.on('destroy', () => probe.remove());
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
