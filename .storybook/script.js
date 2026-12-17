export const script = (src, attributes = {}) =>
    new Promise((resolve) => {
        const element = Object.assign(document.createElement('script'), { src, ...attributes });
        element.onload = element.onerror = resolve;
        document.head.append(element);
    });

let app;
export const loadApp = () => (app ??= script('dist/app.js'));
