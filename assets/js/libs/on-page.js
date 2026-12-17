/**
 * Runs init once for every element that matches: those on the page, and those a script adds later.
 */
export function onPage(selector, init) {
    const known = new WeakSet();
    const start = (root) => {
        const found = [...root.querySelectorAll(selector)];
        if (root instanceof Element && root.matches(selector)) {
            found.unshift(root);
        }
        for (const element of found) {
            if (!known.has(element)) {
                known.add(element);
                init(element);
            }
        }
    };
    const run = () => {
        start(document);
        new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                mutation.addedNodes.forEach((node) => node instanceof Element && node.isConnected && start(node));
            }
        }).observe(document.documentElement, { childList: true, subtree: true });
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
}
