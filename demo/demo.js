// The demo pages of site/: fills in the hashed asset paths from dist/manifest.json, renders the
// icons as the consumers do and shows the markup of each demo below it.
const pages = [
    ['index.html', 'Overview'],
    ['links.html', 'Links & lists'],
    ['quote.html', 'Quote & code'],
    ['buttons.html', 'Buttons & icon group'],
    ['cards.html', 'Cards'],
];

const nav = document.querySelector('[data-demo-nav]');
const current = location.pathname.split('/').pop() || 'index.html';
nav.innerHTML = pages
    .map(([href, label]) => `<a class="btn btn-sm ${href === current ? 'btn-primary' : 'btn-default'}" href="${href}">${label}</a>`)
    .join(' ');

const manifest = await (await fetch('../dist/manifest.json')).json();
const asset = (key) => '../dist/' + manifest[key];

// The markup of icon() in the bundle; site-typo3 renders the same box around its SVG.
document.querySelectorAll('[data-icon]').forEach((el) => {
    const id = el.dataset.icon;
    const sprite = asset('icons/sprites/' + id.split('-')[0] + '.svg');
    el.outerHTML = `<span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="${sprite}#${id}"></use></svg></span></span>`;
});
document.querySelectorAll('img[data-asset]').forEach((img) => {
    img.src = asset(img.dataset.asset);
});

document.querySelectorAll('.styleguide-demo-preview').forEach((preview) => {
    const lines = preview.innerHTML.replace(/^\n+|\s+$/g, '').split('\n');
    const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    const details = document.createElement('details');
    details.className = 'styleguide-demo-code';
    details.innerHTML = '<summary class="styleguide-demo-code-toggle">Show markup</summary><pre><code></code></pre>';
    details.querySelector('code').textContent = lines.map((l) => l.slice(indent)).join('\n');
    preview.after(details);
});
