// Every story of the running Storybook: no uncaught error, no script of dist/ missing, each component
// of assets/js/app.js does its job. Options: --filter <story id part>, --url <storybook>.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const option = (name, fallback) => {
    const index = process.argv.indexOf(`--${name}`);
    return index > -1 ? process.argv[index + 1] : fallback;
};
const base = option('url', 'http://localhost:6006').replace(/\/$/, '');
const filter = option('filter', '');

const source = readFileSync(new URL('../assets/js/app.js', import.meta.url), 'utf8');
const selectors = [...source.matchAll(/^\s*\['(.+?)', \(\) => import\('(.+?)'\)\],$/gm)].map(([, selector, module]) => ({ selector, module }));

const wait = (page, ms) => page.waitForTimeout(ms);
const story = (id) => `${base}/iframe.html?id=${id}&viewMode=story`;

// What each component does, on a story that has it. Each returns an error text, or nothing.
const checks = {
    'foundations-icons--font-awesome': async (page) => {
        const missing = await page.locator('i[class*="fa-"]').evaluateAll((icons) =>
            icons.filter((i) => getComputedStyle(i, '::before').maskImage === 'none').map((i) => i.className),
        );
        if (missing.length) return `no icon for ${missing.join(', ')}`;
    },
    'components-accordion--default': async (page) => {
        const toggle = page.locator('[data-bs-toggle="collapse"]').first();
        const target = await toggle.evaluate((element) => element.dataset.bsTarget || element.getAttribute('href'));
        await toggle.click();
        await wait(page, 500);
        if (!(await page.locator(target).evaluate((element) => element.classList.contains('show')))) return 'the panel did not open';
    },
    'components-accordion--content-accordion': async (page) => {
        await page.setViewportSize({ width: 800, height: 400 });
        const toggle = page.locator('.accordion [data-bs-toggle="collapse"]').first();
        await toggle.click();
        await wait(page, 600);
        const heading = toggle.locator('xpath=ancestor-or-self::*[following-sibling::*[contains(@class, "collapse")]][1]');
        await page.evaluate(() => window.scrollBy(0, 600));
        await wait(page, 200);
        if ((await heading.evaluate((element) => element.getBoundingClientRect().top)) >= 0) return 'the check could not scroll the heading out of view';
        await page.locator('.accordion .collapse.show').first().evaluate((element) => element.dispatchEvent(new Event('shown.bs.collapse', { bubbles: true })));
        await wait(page, 900);
        const top = await heading.evaluate((element) => element.getBoundingClientRect().top);
        if (top < -1 || top > 50) return `an opened item did not scroll back to its heading (top ${Math.round(top)})`;
    },
    'components-carousel--content-carousel': async (page) => {
        await page.locator('.carousel-control-next').click();
        await wait(page, 900);
        const active = await page.evaluate(() => [...document.querySelectorAll('.carousel-item')].findIndex((item) => item.classList.contains('active')));
        if (active !== 1) return 'the arrow did not page to the next slide';
        if ((await page.locator('.carousel-indicators span').first().boundingBox()).width > 1) return 'the text of an indicator is visible';
    },
    'components-dropdown--menu': async (page) => {
        await page.locator('[data-bs-toggle="dropdown"]').first().click();
        if (!(await page.locator('.dropdown-menu.show').count())) return 'the menu did not open';
    },
    'components-dialog--modal': async (page) => {
        await page.locator('[data-bs-toggle="modal"]').first().click();
        await wait(page, 500);
        if (!(await page.locator('.modal.show').count())) return 'the dialog did not open';
        await page.locator('.modal.show [data-bs-dismiss="modal"]').first().click();
        await wait(page, 500);
        if (await page.locator('.modal.show').count()) return 'the dialog did not close';
    },
    'components-alert--dismissible': async (page) => {
        const count = await page.locator('.alert').count();
        await page.locator('[data-bs-dismiss="alert"]').first().click();
        await wait(page, 500);
        if ((await page.locator('.alert').count()) !== count - 1) return 'the alert stayed';
    },
    'components-form--datepicker': async (page) => {
        if (!(await page.locator('.flatpickr-calendar').count())) return 'no calendar was built';
    },
    'components-form--choices': async (page) => {
        if (!(await page.locator('.choices').count())) return 'no choices field was built';
    },
    'components-form--taginput': async (page) => {
        if (!(await page.locator('.tagify').count())) return 'no tag input was built';
    },
    'components-code-box--highlight': async (page) => {
        if (!(await page.locator('code .token').count())) return 'the code was not highlighted';
    },
    'components-code-box--command': async (page) => {
        await page.evaluate(() => { navigator.clipboard.writeText = async (text) => { window.copied = text; }; });
        await page.locator('[data-copy-code]').first().click();
        await wait(page, 300);
        if (!(await page.evaluate(() => window.copied))) return 'nothing was copied';
    },
    'components-code-block--folded': async (page) => {
        const lines = page.locator('.code-fold');
        if (await lines.isVisible()) return 'the lines are not folded';
        await page.evaluate(() => { navigator.clipboard.writeText = async (text) => { window.copied = text; }; });
        await page.locator('[data-copy-code]').click();
        await wait(page, 300);
        if (!(await page.evaluate(() => window.copied))?.includes('strict_types')) return 'the copy lacks the folded lines';
        await page.locator('.code-fold-toggle').click();
        if (!(await lines.isVisible())) return 'the lines did not open';
        await page.locator('[data-code-unfold]').click();
        if (await lines.isVisible()) return 'the lines did not fold again';
    },
    'components-navigation-tree--default': async (page) => {
        const toggle = page.locator('.nav-tree-toggle[aria-expanded="false"]').first();
        const list = page.locator('.nav-tree-list .nav-tree-list').first();
        if (await list.isVisible()) return 'a closed list is visible';
        await toggle.click();
        if (!(await list.isVisible())) return 'the list did not open';
    },
    'components-file-tree--default': async (page) => {
        const list = page.locator('.file-tree-list .file-tree-list').first();
        await page.locator('.file-tree-toggle').first().click();
        if (await list.isVisible()) return 'the list did not close';
    },
    'components-skip-links--default': async (page) => {
        const top = () => page.locator('.skip-links').evaluate((element) => element.getBoundingClientRect().top);
        if ((await top()) >= 0) return 'the links are visible without the focus';
        await page.keyboard.press('Tab');
        if ((await top()) < 0) return 'the first Tab did not show the links';
        await page.keyboard.press('Enter');
        await page.keyboard.press('Tab');
        if ((await page.evaluate(() => document.activeElement.textContent)) !== 'A link in the content') return 'the focus did not go on in the content';
    },
    'components-kanban-board--move': async (page) => {
        if (!(await page.locator('[data-kanban-move-url][draggable="true"]').count())) return 'the cards cannot be moved';
    },
    'components-search-field--suggest': async (page) => {
        const input = page.locator('[data-search-suggest] input').first();
        await input.fill('back');
        await wait(page, 500);
        if (!(await page.locator('.search-field-option').count())) return 'no suggestions';
        await input.press('ArrowDown');
        await input.press('Enter');
        if (!(await input.inputValue()).startsWith('Backend')) return 'the pick was not taken';
    },
    'components-details-menu--links': async (page) => {
        const menu = page.locator('details.details-menu').first();
        await menu.locator('summary').click();
        await page.mouse.click(5, 300);
        if (await menu.evaluate((element) => element.open)) return 'a click outside did not close it';
    },
    'components-contents--layout': async (page) => {
        const links = page.locator('.toc[data-toc-spy] a.toc-link');
        await links.nth(1).click();
        await wait(page, 500);
        if ((await links.nth(1).getAttribute('aria-current')) !== 'true') return 'the link was not marked';
    },
    'components-file-upload--avatar': async (page) => {
        const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==', 'base64');
        await page.locator('[data-file-upload] input[type="file"]').first().setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: png });
        await wait(page, 300);
        if (!(await page.locator('[data-file-upload] .file-upload-image[src^="blob:"]').count())) return 'no preview';
    },
    'components-form--collection': async (page) => {
        const count = await page.locator('[data-entry-action="remove"]').count();
        await page.locator('[data-entry-action="remove"]').first().click();
        if ((await page.locator('[data-entry-action="remove"]').count()) !== count - 1) return 'the entry stayed';
    },
    'components-day-picker--default': async (page) => {
        if (!(await page.locator('[data-daypicker] [data-day]').count())) return 'no days were built';
    },
    'symfony-apps-pages-reimbursement--my-reimbursements': async (page) => {
        const raw = await page.locator('[data-processor]').first().evaluate((element) => element.textContent.trim() === element.dataset.value);
        if (raw) return 'the dates were not converted';
    },
    'symfony-apps-pages-forger--dashboard': async (page) => {
        await page.setViewportSize({ width: 1280, height: 900 });
        const item = page.locator('li.dropdown-hover').first();
        await item.hover();
        if (!(await item.evaluate((element) => element.classList.contains('show')))) return 'the menu did not open under the mouse';
        await page.mouse.move(5, 600);
        if (await item.evaluate((element) => element.classList.contains('show'))) return 'the menu did not close';
    },
    'components-tabs--tabs': async (page) => {
        await page.locator('#tabs-history-tab').click();
        await wait(page, 400);
        if (!(await page.locator('#tabs-history').evaluate((element) => element.classList.contains('active')))) return 'the tab did not show its pane';
    },
    'components-carousel--default': async (page) => {
        await page.locator('.carousel-control-next').click();
        await wait(page, 900);
        if (!(await page.locator('.carousel-item').nth(1).evaluate((element) => element.classList.contains('active')))) return 'the carousel did not move on';
    },
    'components-offcanvas--default': async (page) => {
        await page.locator('[data-bs-toggle="offcanvas"]').click();
        await wait(page, 500);
        if (!(await page.locator('.offcanvas').evaluate((element) => element.classList.contains('show')))) return 'the offcanvas did not open';
    },
    'components-button--toggle-button': async (page) => {
        const button = page.locator('[data-bs-toggle="button"]').first();
        await button.click();
        if ((await button.getAttribute('aria-pressed')) !== 'true') return 'the toggle button did not switch';
    },
    'components-scrollspy--default': async (page) => {
        await page.locator('[data-bs-spy="scroll"]').evaluate((element) => { element.scrollTop = element.querySelector('#scrollspy-merge').offsetTop; });
        await wait(page, 600);
        if (!(await page.locator('#scrollspy-nav [href="#scrollspy-merge"]').evaluate((element) => element.classList.contains('active')))) return 'scrollspy did not mark the section in view';
    },
    'components-popover--default': async (page) => {
        await page.locator('[data-bs-toggle="popover"]').first().click();
        await wait(page, 300);
        if (!(await page.locator('.popover').count())) return 'the popover did not open';
    },
    'components-alert--page-alerts': async (page) => {
        await page.locator('.alert-success .alert-message').hover();
        await wait(page, 6000);
        if (!(await page.locator('.alert-success').count())) return 'the success alert closed itself under the pointer';
        await page.mouse.move(5, 600);
        await wait(page, 6000);
        if (await page.locator('.alert-success').count()) return 'the success alert did not close itself';
        for (const severity of ['info', 'warning', 'danger']) {
            if (!(await page.locator(`.alert-${severity}`).count())) return `the ${severity} alert closed itself`;
        }
    },
    'components-lightbox--gallery': async (page) => {
        await page.locator('a.lightbox').first().click();
        const lightbox = page.locator('.pswp');
        try { await lightbox.waitFor({ state: 'visible', timeout: 3000 }); } catch { return 'a click on a.lightbox did not open the lightbox'; }
        await wait(page, 500);
        if (!(await page.locator('.pswp__counter').innerText()).includes('1 / 2')) return 'the two links of one rel are not one gallery';
        if (!(await page.locator('.pswp__caption').innerText()).includes('editor')) return 'the lightbox does not show the caption';
        await page.keyboard.press('ArrowRight');
        await wait(page, 800);
        if (!(await page.locator('.pswp__caption').innerText()).includes('Admins')) return 'the arrow key did not page to the next image';
        await page.keyboard.press('Escape');
        try { await lightbox.waitFor({ state: 'detached', timeout: 3000 }); } catch { return 'Escape did not close the lightbox'; }
    },
    'components-expander--short': async (page) => {
        if (!(await page.locator('.expander-checkbox').isChecked())) return 'a short text did not open its expander';
    },
    // Markup a script adds later: its component loads then.
    'components-dialog--search': async (page) => {
        await page.evaluate(() => {
            const dialog = document.querySelector('dialog');
            dialog.id ||= 'search-dialog';
            const toggle = Object.assign(document.createElement('a'), { href: '#', className: 'js-search-dialog-toggle', textContent: 'Search' });
            toggle.setAttribute('aria-controls', dialog.id);
            const popover = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Info' });
            popover.dataset.bsToggle = 'popover';
            popover.dataset.bsContent = 'Hello';
            document.body.prepend(toggle, popover);
        });
        await wait(page, 800);
        await page.locator('.js-search-dialog-toggle').click();
        if (!(await page.locator('dialog').evaluate((element) => element.open))) return 'the added search toggle did not open its dialog';
        await page.evaluate(() => document.querySelector('dialog').close());
        await page.locator('[data-bs-toggle="popover"]').click();
        await wait(page, 300);
        if (!(await page.locator('.popover').count())) return 'the added popover did not open';
    },
};

const browser = await chromium.launch();
const index = await (await fetch(`${base}/index.json`)).json();
const ids = Object.values(index.entries).filter((entry) => entry.type === 'story' && entry.id.includes(filter)).map((entry) => entry.id);
const found = new Set();
const failures = [];

const run = async (id) => {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('requestfailed', (request) => request.url().includes('/dist/') && errors.push(`${request.url()} failed`));
    page.on('response', (response) => response.url().includes('/dist/') && response.status() >= 400 && errors.push(`${response.url()} ${response.status()}`));
    try {
        await page.goto(story(id), { waitUntil: 'networkidle' });
        await wait(page, 300);
        for (const { selector } of selectors) {
            if (await page.locator(selector).count()) found.add(selector);
        }
        const error = await checks[id]?.(page);
        if (error) errors.push(error);
    } catch (error) {
        errors.push(error.message.split('\n')[0]);
    }
    await page.close();
    if (errors.length) failures.push({ id, errors });
    process.stdout.write(errors.length ? 'x' : '.');
};

const queue = [...ids];
await Promise.all(Array.from({ length: 4 }, async () => {
    while (queue.length) await run(queue.shift());
}));
await browser.close();

const missingChecks = Object.keys(checks).filter((id) => !ids.includes(id) && !filter);
const uncovered = selectors.filter(({ selector }) => !found.has(selector) && !filter);
console.log(`\n${ids.length} stories, ${Object.keys(checks).filter((id) => ids.includes(id)).length} with a check of their component`);
uncovered.forEach(({ selector, module }) => console.log(`no story has the markup of ${module} (${selector})`));
missingChecks.forEach((id) => console.log(`the check of ${id} has no story any more`));
failures.forEach(({ id, errors }) => console.log(`\n${id}\n  ${errors.join('\n  ')}`));
process.exit(failures.length || missingChecks.length ? 1 : 0);
