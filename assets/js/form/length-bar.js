import { onPage } from '../libs/on-page';

/**
 * A thin bar below a field that fills up to its maxlength and turns red when nothing more fits. For every such field
 * in an element with data-length-bars, for example the <main> of an application.
 */
onPage('[data-length-bars] [maxlength]', (field) => {
    const bar = Object.assign(document.createElement('div'), { className: 'progress-bar' });
    const track = Object.assign(document.createElement('div'), { className: 'progress form-length-bar' });
    track.setAttribute('aria-hidden', 'true');
    track.append(bar);
    field.parentElement.append(track);
    const update = () => {
        const share = Math.min(field.value.length / field.maxLength, 1);
        bar.style.width = `${share * 100}%`;
        bar.classList.toggle('bg-danger', share >= 1);
    };
    field.addEventListener('input', update);
    update();
});
