// Shared by the stories: assets by their name in dist/, icons as the consumers render them, and the
// tokens of the Unified UI as app.css declares them at :root.
let manifest;

export async function loadManifest() {
    manifest ??= await (await fetch('dist/manifest.json')).json();
    return manifest;
}

export const asset = (name) => 'dist/' + (manifest?.[name] ?? name);

// The markup of icon() in the bundle; site-typo3 renders the same box around its SVG.
export const icon = (id) =>
    `<span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="${asset('icons/sprites/' + id.split('-')[0] + '.svg')}#${id}"></use></svg></span></span>`;

// Every custom property declared at :root outside media queries, in source order, with the value
// as written (it may refer to another token) and as computed.
export function tokens(prefixes) {
    const found = new Map();
    for (const sheet of document.styleSheets) {
        let rules;
        try {
            rules = sheet.cssRules;
        } catch {
            continue;
        }
        for (const rule of rules) {
            if (!(rule instanceof CSSStyleRule) || !rule.selectorText.split(',').some((s) => s.trim() === ':root')) continue;
            for (const name of rule.style) {
                if (name.startsWith('--') && prefixes.some((p) => name.startsWith(p)) && !found.has(name)) {
                    found.set(name, rule.style.getPropertyValue(name).trim());
                }
            }
        }
    }
    const computed = getComputedStyle(document.documentElement);
    return [...found].map(([name, declared]) => ({ name, declared, value: computed.getPropertyValue(name).trim() }));
}

// A table of tokens with a preview cell rendered by sample(token).
export function tokenTable(list, sample, { sampleLabel = 'Preview' } = {}) {
    const rows = list
        .map(
            (t) => `<tr>
                <td style="width: 40%">${sample(t)}</td>
                <td><code>${t.name}</code></td>
                <td class="text-muted">${t.declared === t.value ? t.value : `${t.declared}<br><small>${t.value}</small>`}</td>
            </tr>`,
        )
        .join('');
    return `<table class="table align-middle"><thead><tr><th>${sampleLabel}</th><th>Token</th><th>Value</th></tr></thead><tbody>${rows}</tbody></table>`;
}

// Markup as nodes, so an inline <script> of a demo runs as it does on a page.
export const fragment = (html) => document.createRange().createContextualFragment(html);
