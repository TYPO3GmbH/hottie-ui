/**
 * The tooltip of the charts: the text of "data-tip" of the bar, the hour or the day under the pointer, a line break
 * starts a new line. One element for the page, see css/modules/_chart.scss; it moves to the other side of the
 * pointer at the edges of the window.
 */
const OFFSET = 12;
let tooltip = null;

function hide() {
    if (tooltip) {
        tooltip.hidden = true;
    }
}

function show(event) {
    const target = event.target.closest?.('[data-tip]');
    if (!target) {
        hide();
        return;
    }
    if (!tooltip) {
        tooltip = Object.assign(document.createElement('div'), { className: 'chart-tooltip' });
        tooltip.setAttribute('role', 'tooltip');
        document.body.append(tooltip);
    }
    tooltip.textContent = target.dataset.tip;
    tooltip.hidden = false;
    const { width, height } = tooltip.getBoundingClientRect();
    const left = event.clientX + OFFSET + width > window.innerWidth ? event.clientX - OFFSET - width : event.clientX + OFFSET;
    const top = event.clientY - OFFSET - height < 0 ? event.clientY + OFFSET : event.clientY - OFFSET - height;
    tooltip.style.left = `${Math.max(4, left)}px`;
    tooltip.style.top = `${Math.max(4, top)}px`;
}

document.addEventListener('pointermove', show, { passive: true });
document.documentElement.addEventListener('pointerleave', hide);
window.addEventListener('scroll', hide, { passive: true });
