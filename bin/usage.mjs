#!/usr/bin/env node
// Scans the consumers for the components of hottie-ui and writes where they are used to
// stories/usage.json, which the Storybook shows on the page of each component. The consumers are
// folders beside this repository; run it on the host:
//
//   node bin/usage.mjs [<folder of the consumers>]
//
// usage/signatures.json names, per component, the classes of hottie-ui ("bundle"), the classes a
// consumer wrote for the same thing itself ("own") and patterns for what is not a class (a Twig
// call, a token). Taken from the usage search of t3g/symfony-template-bundle.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const base = resolve(process.argv[2] ?? join(root, '..'));
const signatures = JSON.parse(readFileSync(join(root, 'usage/signatures.json'), 'utf8'));

// Where each consumer keeps its markup. Hottie: the TYPO3 packages of site-typo3 on the branch of
// the switch; the old theme (typo3_site_package, t3org_layout) is left out, hottie_theme replaces it.
const symfony = { templates: ['.twig'], src: ['.php'], assets: ['.ts', '.tsx', '.js', '.jsx', '.vue'] };
const consumers = {
    Forger: { folder: 'site-forger', directories: symfony },
    'my.typo3.org': { folder: 'site-my-typo3-org', directories: symfony },
    Exam: { folder: 'site-exam', directories: symfony },
    'get.typo3.org': { folder: 'get.typo3.org', directories: symfony },
    Reimbursement: { folder: 'site-reimbursement-tool', directories: symfony },
    ELTS: { folder: 'site-elts', directories: symfony },
    Intercept: { folder: 'site-intercept', directories: symfony },
    Hottie: { folder: 'site-typo3-migration', directories: { packages: ['.html', '.js'] }, skip: ['/typo3_site_package/', '/t3org_layout/', '/Public/Contrib/', '.min.js'] },
};

const files = (folder, directories, skip = []) => {
    const found = [];
    const walk = (path, suffixes) => {
        for (const name of readdirSync(path)) {
            const file = join(path, name);
            if (name === 'node_modules' || name.startsWith('.')) continue;
            if (statSync(file).isDirectory()) walk(file, suffixes);
            else if (suffixes.some((suffix) => name.endsWith(suffix)) && !name.endsWith('.d.ts') && !skip.some((part) => file.includes(part))) found.push(file);
        }
    };
    for (const [directory, suffixes] of Object.entries(directories)) {
        if (existsSync(join(folder, directory))) walk(join(folder, directory), suffixes);
    }
    return found.sort();
};

// The class names a file writes: class attributes, class variables and options, classList calls
// and the selectors it queries. Twig, Fluid and template literal interpolations count as gaps,
// their string literals as classes.
const interpolation = /{{.*?}}|{%.*?%}|\$\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/gs;
const literal = /'([^'\n]*)'|"([^"\n]*)"|`([^`$]*)`/g;
const classes = (code) => {
    const values = [];
    const strings = (text) => [...text.matchAll(literal)].forEach((m) => values.push((m[1] ?? '') + (m[2] ?? '') + (m[3] ?? '')));
    const add = (value) => {
        (value.match(interpolation) ?? []).forEach(strings);
        values.push(value.replace(interpolation, ' '));
    };
    for (const m of code.matchAll(/\bclass\s*=\s*(?:"((?:[^"{$]|{{.*?}}|{%.*?%}|\$\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}|[{$])*)"|'([^']*)')/gs)) add((m[1] ?? '') + (m[2] ?? ''));
    for (const m of code.matchAll(/[\w$]*class\w*['"]?\s*(?:=>|=|:)\s*(?:'([^'\n]*)'|"([^"\n]*)"|`([^`]*)`|\[([^\]]*)\])/gi)) {
        if (m[4]) strings(m[4]);
        else add((m[1] ?? '') + (m[2] ?? '') + (m[3] ?? ''));
    }
    for (const m of code.matchAll(/(?:classList\s*\.\s*(?:add|remove|toggle|replace|contains)|html_classes|classMap)\s*\(((?:[^()]|\([^()]*\))*)\)/g)) strings(m[1]);
    for (const m of code.matchAll(/(?:querySelector(?:All)?|closest|matches)\s*\(\s*(?:'([^']*)'|"([^"]*)"|`([^`]*)`)/g)) {
        values.push([...((m[1] ?? '') + (m[2] ?? '') + (m[3] ?? '')).matchAll(/\.(-?[A-Za-z_][\w-]*)/g)].map((s) => s[1]).join(' '));
    }
    return new Set(values.flatMap((value) => value.split(/\s+/)).filter((name) => /^-?[A-Za-z_][\w-]*$/.test(name)));
};

const pattern = (source) => new RegExp(source.slice(1, source.lastIndexOf('/')), source.slice(source.lastIndexOf('/') + 1));

const components = {};
const scanned = [];
for (const [consumer, { folder, directories, skip }] of Object.entries(consumers)) {
    const path = join(base, folder);
    if (!existsSync(path)) {
        console.error(`Skipped ${consumer}: ${path} not found`);
        continue;
    }
    scanned.push(consumer);
    for (const file of files(path, directories, skip)) {
        const code = readFileSync(file, 'utf8');
        const names = classes(code);
        for (const [key, signature] of Object.entries(signatures)) {
            const bundle = (signature.bundle ?? []).filter((name) => names.has(name));
            for (const source of signature.patterns ?? []) {
                const match = code.match(pattern(source));
                if (match) bundle.push(match[0].trim());
            }
            const own = (signature.own ?? []).filter((name) => names.has(name));
            if (!bundle.length && !own.length) continue;
            ((components[signature.story] ??= {})[consumer] ??= []).push({ file: relative(path, file), via: bundle.length ? 'hottie-ui' : 'own', matches: [...new Set([...bundle, ...own])] });
        }
    }
}

writeFileSync(join(root, 'stories/usage.json'), `${JSON.stringify({ consumers: scanned, components }, null, 4)}\n`);
for (const [story, perConsumer] of Object.entries(components).sort()) {
    console.log(story.padEnd(48), Object.entries(perConsumer).map(([consumer, found]) => `${consumer} ${found.filter((f) => f.via === 'hottie-ui').length}/${found.filter((f) => f.via === 'own').length}`).join(', '));
}
console.log(`${Object.keys(components).length} of ${Object.keys(signatures).length} components are used (hottie-ui/own files).`);
