import { DateTime } from 'luxon';

// [data-processor] shows the ISO date in data-value in the reader's locale.
const formats = {
    localdate: { month: '2-digit', day: '2-digit', year: '2-digit' },
    localdatetime: { month: '2-digit', day: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false },
};

document.querySelectorAll('[data-processor]').forEach((element) => {
    const date = DateTime.fromISO(element.dataset.value);
    const processor = element.dataset.processor;
    if (formats[processor]) {
        element.textContent = date.toLocaleString(formats[processor]);
    } else if (processor === 'relativetime') {
        const options = {};
        if (typeof element.dataset.units === 'string') {
            options.unit = element.dataset.units.split(',');
        }
        element.textContent = date.toRelative(options);
    }
});
