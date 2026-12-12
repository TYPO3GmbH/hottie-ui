#!/usr/bin/env node
// Cuts dist/split.css, app.css with a marker before each part, into files a consumer can pick:
//
//   css/tokens.css             every custom property on :root, the Unified UI's tokens
//   css/webfont.css            Source Sans 3 and Source Code Pro
//   css/base.css               Bootstrap, the icons, the code highlighting: what every page needs
//   css/components/<name>.css  one per module or vendor component of assets/css/app.scss
//
// Load tokens.css, webfont.css and base.css first, then the components in the order of app.scss. app.css stays
// the whole: the parts together hold exactly its rules, which this script checks.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';

const dist = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'dist');
const split = postcss.parse(readFileSync(join(dist, 'split.css'), 'utf8'));
const marker = /^! hottie-split (?:(?:components|modules)\/_?)?([\w-]+)$/;

const parts = new Map([['base', []]]);
const tokens = [];
let current = 'base';
split.each((node) => {
    const match = node.type === 'comment' ? node.text.trim().match(marker) : null;
    if (match) {
        current = match[1];
        if (!parts.has(current)) parts.set(current, []);
        return;
    }
    if (node.type === 'comment') return;
    if (node.type === 'rule' && node.selector === ':root') tokens.push(node);
    else parts.get(current).push(node);
});

// The URLs point from dist/ to fonts/ and images/; the parts sit one or two folders deeper.
const rebase = (css, prefix) => css.replace(/url\((?!["']?(?:data:|https?:|\/|#))(["']?)/g, `url($1${prefix}`);
const write = (file, nodes, prefix) => {
    mkdirSync(dirname(join(dist, file)), { recursive: true });
    writeFileSync(join(dist, file), rebase(nodes.map((node) => node.toString()).join(''), prefix));
};

rmSync(join(dist, 'css'), { recursive: true, force: true });
write('css/tokens.css', tokens, '../');
write('css/webfont.css', parts.get('webfont'), '../');
write('css/base.css', parts.get('base'), '../');
for (const [name, nodes] of parts) {
    if (!['base', 'webfont'].includes(name) && nodes.length) write(`css/components/${name}.css`, nodes, '../../');
}

// The parts hold the rules of app.css: the same rules, in the same order but for the tokens.
const rules = (root) => {
    const list = [];
    root.each((node) => {
        if (node.type !== 'comment') list.push(node.toString());
    });
    return list;
};
const whole = rules(postcss.parse(readFileSync(join(dist, 'app.css'), 'utf8')));
const together = [...tokens, ...[...parts.values()].flat()].map((node) => node.toString());
const sorted = (list) => [...list].sort().join('\n');
if (sorted(whole) !== sorted(together)) {
    console.error('css/ does not hold the rules of app.css: the split build differs from app.css.');
    process.exit(1);
}

// split.css was only the source of the parts.
rmSync(join(dist, 'split.css'));
for (const name of ['manifest.json', 'entrypoints.json']) {
    const data = JSON.parse(readFileSync(join(dist, name), 'utf8'));
    delete data['split.css'];
    delete data.entrypoints?.split;
    writeFileSync(join(dist, name), JSON.stringify(data, null, 2));
}
console.log(`css/: tokens, webfont, base and ${parts.size - 2} components (${tokens.length} :root rules).`);
