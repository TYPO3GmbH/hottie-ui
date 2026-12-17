// The icons of @typo3/icons a script needs in the markup it builds
const PATHS = {
    close: 'M11.9 5.5 9.4 8l2.5 2.5c.2.2.2.5 0 .7l-.7.7c-.2.2-.5.2-.7 0L8 9.4l-2.5 2.5c-.2.2-.5.2-.7 0l-.7-.7c-.2-.2-.2-.5 0-.7L6.6 8 4.1 5.5c-.2-.2-.2-.5 0-.7l.7-.7c.2-.2.5-.2.7 0L8 6.6l2.5-2.5c.2-.2.5-.2.7 0l.7.7c.2.2.2.5 0 .7',
    'chevron-start': 'M6.414 8 9.95 4.464l-.707-.707L5 8l4.243 4.243.707-.707z',
    'chevron-end': 'M9.586 8 6.05 11.536l.707.707L11 8 6.757 3.757l-.707.707z',
    'chevron-down': 'm4.464 6.05-.707.707L8 11l4.243-4.243-.707-.707L8 9.586z',
    delete: 'M7 5H6v8h1zM10 5H9v8h1zM13 3h-2v-.75C11 1.56 10.44 1 9.75 1h-3.5C5.56 1 5 1.56 5 2.25V3H2.5a.5.5 0 0 0 0 1H3v9.75C3 14.44 3.56 15 4.25 15h7.5c.69 0 1.25-.56 1.25-1.25V4h.5a.5.5 0 0 0 0-1zM6 2.25A.25.25 0 0 1 6.25 2h3.5a.25.25 0 0 1 .25.25V3H6zm6 11.5a.25.25 0 0 1-.25.25h-7.5a.25.25 0 0 1-.25-.25V4h8z',
};

export function iconMarkup(name, className = '') {
    return `<svg${className ? ` class="${className}"` : ''} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="${PATHS[name]}"/></svg>`;
}

/** A round button with a cross, for a chip or a person picked. */
export function removeButton(className, label) {
    const button = Object.assign(document.createElement('button'), { type: 'button', className, title: label, innerHTML: iconMarkup('close') });
    button.setAttribute('aria-label', label);
    return button;
}
