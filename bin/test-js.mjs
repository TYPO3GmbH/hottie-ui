// Every story of the running Storybook: no uncaught error, no script of dist/ missing, each component
// of assets/js/app.js does its job, and nothing needs styles that hottie-ui does not have. Options: --filter <story id part>, --url <storybook>.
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
        if ((await page.locator('[data-copy-status]').textContent()) !== 'Copied') return 'screen readers do not hear that it was copied';
    },
    'components-code-block--folded': async (page) => {
        const lines = page.locator('.code-fold');
        if (await lines.isVisible()) return 'the lines are not folded';
        await page.evaluate(() => { navigator.clipboard.writeText = async (text) => { window.copied = text; }; });
        await page.locator('.code-block pre').evaluate((pre) => pre.prepend('$ '));
        await page.locator('[data-copy-code]').click();
        await wait(page, 300);
        if (!(await page.evaluate(() => window.copied))?.includes('strict_types')) return 'the copy lacks the folded lines';
        if ((await page.evaluate(() => window.copied)).startsWith('$ ')) return 'more than the code was copied';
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
    'components-person-search--filter': async (page) => {
        // The same search with an endpoint that answers late, on a page with search words
        const asked = [];
        await page.route('**/people?*', async (route) => {
            asked.push(new URL(route.request().url()).searchParams.toString());
            await new Promise((resolve) => setTimeout(resolve, 400));
            await route.fulfill({ json: [{ name: 'Benni Mack', key: 'benni' }, { name: 'Sybille Peters', key: 'sybille' }, { name: 'Ben', key: 'ben' }] });
        });
        const input = page.locator('[data-search-suggest] input');
        const checked = (key) => page.locator(`input[name="filters[owner][${key}]"]`).evaluate((element) => element.type === 'hidden' || element.checked);
        await input.fill('ben');
        await wait(page, 300);
        if ((await page.locator('.search-field-option.is-selected').allTextContents()).join().includes('Benni Mack') === false) return 'the person checked is not marked';
        await input.fill('syb');
        await input.press('Enter');
        await wait(page, 100);
        if (!(await checked('sybille'))) return 'the pick did not check the box';
        await input.fill('lina');
        await input.press('Enter');
        await wait(page, 100);
        if (!(await checked('lina'))) return 'the pick did not add the filter';

        await page.addInitScript(() => {
            new MutationObserver(() => {
                const field = document.querySelector('[data-search-suggest][data-items]');
                if (!field) return;
                field.removeAttribute('data-items');
                Object.assign(field.dataset, { url: '/people', keep: 'query searchClosed' });
            }).observe(document, { childList: true, subtree: true });
        });
        await page.goto(`${page.url()}&query=cache`, { waitUntil: 'networkidle' });
        await wait(page, 300);
        await input.fill('ben');
        await input.press('Enter');
        if (await input.evaluate((element) => element.value !== 'ben')) return 'Enter did not wait for the answer';
        await wait(page, 700);
        if (asked.join() !== 'term=ben&query=cache') return `the endpoint was asked for ${asked.join()}`;
        if (!(await checked('ben'))) return 'Enter before the answer did not pick the exact match';
    },
    'components-person-search--picker': async (page) => {
        const value = page.locator('[data-person-picker-value]');
        if (await value.isVisible()) return 'the field of the keys is visible';
        const input = page.locator('.search-field-input');
        await input.fill('ben');
        await wait(page, 300);
        await input.press('Enter');
        if ((await value.inputValue()) !== 'lina, benni') return `the field has ${await value.inputValue()}`;
        if ((await input.inputValue()) !== '') return 'the search was not emptied';
        await page.locator('.person-picked-remove').first().click();
        if ((await value.inputValue()) !== 'benni') return 'the person was not removed';
    },
    'components-person-search--submit': async (page) => {
        const input = page.locator('.search-field-input');
        await input.fill('syb');
        await wait(page, 300);
        if (!(await page.locator('.search-field-option').innerText()).includes('sybille')) return 'the key is missing';
        await Promise.all([page.waitForURL(/person=sybille/), page.locator('.search-field-option').click()]);
    },
    'components-search-field--preview-script': async (page) => {
        const address = page.url();
        const input = page.locator('.search-dialog-input');
        await input.fill('cache');
        await wait(page, 300);
        if ((await page.locator('.search-field-option .search-field-option-icon svg').count()) !== 2) return 'the previews have no icons';
        await page.locator('.search-field-option').first().click({ force: true });
        if ((await input.inputValue()) !== 'cache') return 'a disabled result was picked';
        await input.press('ArrowDown');
        await Promise.all([page.waitForURL(/type=change&item=815/), input.press('Enter')]);
        await page.goto(address, { waitUntil: 'networkidle' });
        await wait(page, 300);
        await input.fill('4712');
        await wait(page, 300);
        if (!(await page.locator('.search-dialog-message').innerText()).endsWith('Paste a number to pin it.')) return 'the hint is missing';
        await Promise.all([page.waitForURL(/type=issue&item=4712/), input.press('Enter')]);
    },
    'components-case-studies--teasers': async (page) => {
        await page.locator('.list-filter-toggle').click();
        await wait(page, 600);
        const fields = page.locator('.list-filter .chip-select');
        if ((await fields.count()) !== 5) return 'the selects of the filter are no chip selects';
        await fields.first().locator('input').pressSequentially('1001');
        await page.keyboard.press('Enter');
        if ((await page.locator('#filter-employees').evaluate((select) => select.value)) !== '1001+') return 'the filter did not pick a value';
        await page.locator('.list-filter form').evaluate((form) => form.reset());
        await wait(page, 100);
        if (await fields.first().locator('.chip-select-chip').count()) return 'a reset left a chip';
    },
    'components-chip-select--script': async (page) => {
        const values = () => page.locator('select').evaluate((select) => [...select.selectedOptions].map((option) => option.value).join());
        const input = page.locator('.chip-select-field');
        await page.locator('label').click();
        await input.pressSequentially('fr');
        await input.press('Enter');
        if ((await values()) !== 'Backend,DataHandler,Frontend') return `picked ${await values()}`;
        await input.press('Backspace');
        await page.locator('.chip-select-remove').first().click();
        if ((await values()) !== 'DataHandler') return `left ${await values()}`;
    },
    'components-icon-picker--picker': async (page) => {
        await page.locator('.icon-picker-search').fill('rock');
        if ((await page.locator('.icon-picker-option:visible').count()) !== 1) return 'the search did not filter the icons';
        await page.locator('.icon-picker-option:visible').click();
        if ((await page.locator('.icon-picker-preview').innerText()).trim() !== 'actions-rocket') return 'the preview did not follow';
    },
    'components-title-field--in-form': async (page) => {
        const input = page.locator('.title-field-input');
        const text = page.locator('.title-field-text');
        await page.locator('.title-field-edit').click();
        await input.fill('');
        await input.press('Enter');
        if (!(await input.isVisible())) return 'an empty name closed the field';
        await input.press('Escape');
        if ((await text.innerText()) !== 'Sprint 2026-48') return 'Escape did not bring the old name back';
        await page.locator('.title-field-edit').click();
        await input.fill('Sprint 49');
        await input.press('Enter');
        if ((await text.innerText()) !== 'Sprint 49' || (await input.isVisible())) return 'Enter did not take the name';
    },
    'components-title-field--rename': async (page) => {
        let fails = false;
        const sent = [];
        await page.route('**/rename', (route) => {
            sent.push(route.request().postData());
            return fails ? route.fulfill({ status: 422, json: { error: 'The name is taken.' } }) : route.fulfill({ json: { name: 'Sprint 49' } });
        });
        const text = page.locator('.title-field-text');
        const rename = async (name) => {
            await text.click();
            await page.locator('.title-field-input').fill(name);
            await page.locator('.title-field-input').press('Enter');
            await wait(page, 300);
        };
        await rename('Sprint 49');
        if ((await text.innerText()) !== 'Sprint 49' || sent.join() !== 'name=Sprint+49&_token=token') return `sent ${sent.join(' | ')}`;
        fails = true;
        await rename('Sprint 50');
        if ((await text.innerText()) !== 'Sprint 49' || (await text.getAttribute('title')) !== 'The name is taken.') return 'a failed name did not go back';
    },
    'components-dialog--confirm-script': async (page) => {
        const address = page.url();
        const dialog = page.locator('dialog.confirm-dialog');
        await page.locator('form button').first().click();
        if (page.url().includes('#deleted') || !(await dialog.isVisible())) return 'the form was sent without a question';
        await page.keyboard.press('Escape');
        if (await dialog.isVisible() || page.url().includes('#deleted')) return 'Escape did not stop it';
        await page.locator('form button').first().click();
        await Promise.all([page.waitForURL(/#deleted/), dialog.locator('.btn-danger').click()]);
        await page.goto(address, { waitUntil: 'networkidle' });
        await wait(page, 300);
        let sent = null;
        await page.route('**/delete', (route) => { sent = route.request().postData(); return route.fulfill({ body: 'ok' }); });
        await page.locator('a[data-confirm]').click();
        await Promise.all([page.waitForURL(/\/delete/), dialog.locator('.btn-danger').click()]);
        if (sent !== '_token=token') return `the link sent ${sent}`;
    },
    'components-dialog--modal-by-script': async (page) => {
        const modal = page.locator('#modal-by-script');
        const is = (state) => modal.evaluate((element, wanted) => element.dataset.modal === wanted && element.classList.contains('show') === (wanted === 'open'), state);
        await page.locator('.btn-default').click();
        await wait(page, 600);
        if (!(await is('open'))) return 'the attribute did not open it';
        await modal.locator('[data-bs-dismiss]').click();
        await wait(page, 600);
        if (!(await is('closed'))) return 'the attribute did not follow the reader';
        await modal.evaluate((element) => { element.dataset.modal = 'open'; setTimeout(() => { element.dataset.modal = 'closed'; }, 50); });
        await wait(page, 900);
        if (!(await is('closed'))) return 'it stayed open when it was closed while it opened';
        await page.evaluate(() => {
            const copy = document.getElementById('modal-by-script').cloneNode(true);
            copy.id = 'added';
            copy.dataset.modal = 'open';
            document.body.append(copy);
        });
        await wait(page, 600);
        if (!(await page.locator('#added.show').count())) return 'an added modal did not open';
    },
    'components-icon-toolbar--fullscreen': async (page) => {
        const button = page.locator('[data-fullscreen]');
        if (!(await button.isVisible())) return 'the button stayed hidden';
        await button.click();
        await wait(page, 500);
        if ((await page.evaluate(() => document.fullscreenElement?.id)) !== 'fullscreen-board') return 'the board is not in full screen';
        if ((await button.getAttribute('title')) !== 'Exit full screen') return 'the title did not follow';
    },
    'components-chart-palette-tooltip--tooltip-script': async (page) => {
        await page.locator('[data-tip]').first().hover();
        if ((await page.locator('.chart-tooltip:visible').innerText()) !== 'Monday\n12 reviews') return 'the tooltip has another text';
        await page.mouse.move(400, 400);
        if (await page.locator('.chart-tooltip').isVisible()) return 'the tooltip stayed';
    },
    'components-chip--switch': async (page) => {
        const summary = page.locator('.chip-filter-summary');
        if ((await summary.innerText()) !== 'The board shows every tracker except Epic and Story.') return await summary.innerText();
        await page.locator('[data-chip-mode-set="only"]').click();
        if ((await summary.innerText()) !== 'The board shows only Epic and Story.') return await summary.innerText();
        if (await page.locator('[name="except[]"]:checked').count()) return 'both rows have chips';
    },
    'components-toast--copy': async (page) => {
        await page.evaluate(() => { navigator.clipboard.writeText = async (text) => { (window.copied ??= []).push(text); }; });
        for (const button of await page.locator('[data-copy]').all()) await button.click();
        const copied = await page.evaluate(() => window.copied);
        if (copied?.[0] !== 'composer require t3g/hottie-ui' || copied[1] !== 'abc-123' || !copied[2].endsWith('/offer/12')) return `copied ${copied}`;
        if ((await page.locator('.toast-note').count()) !== 3) return 'no toast says so';
    },
    'components-alert--from-script': async (page) => {
        if (!(await page.locator('.alert-danger .alert-icon i').count())) return 'the message did not become an alert';
        await page.locator('.btn-default').click();
        await page.evaluate(() => { document.querySelector('.alert-pagegroup').lastElementChild.dataset.severity = 'success'; });
        await page.locator('.alert-danger .btn-close').click();
        await wait(page, 500);
        if (await page.locator('.alert-danger').count()) return 'the added alert did not close';
    },
    'components-form--follow-choice': async (page) => {
        const sent = () => page.locator('form').evaluate((form) => [...new FormData(form).keys()].join());
        if ((await sent()) !== 'type,iban') return `sends ${await sent()}`;
        await page.locator('#follow-paypal').check();
        await page.locator('#follow-note').check();
        if ((await sent()) !== 'type,mail,note,text') return `sends ${await sent()}`;
        if (!(await page.locator('#follow-mail').evaluate((element) => element.required)) || (await page.locator('#follow-iban').isVisible())) return 'the parts did not follow';
        if (await page.locator('.choices.is-disabled').count()) return 'the shown select is still disabled';
    },
    'components-form--length-bar': async (page) => {
        const width = () => page.locator('.form-length-bar .progress-bar').evaluate((element) => element.style.width);
        if ((await width()) !== '50%') return `the bar is at ${await width()}`;
        await page.locator('input').fill('x'.repeat(20));
        if (!(await page.locator('.progress-bar.bg-danger').count())) return 'a full field is not red';
    },
    'components-form--select-link': async (page) => {
        await page.locator('select').selectOption('#12.4');
        if (!page.url().endsWith('#12.4')) return 'the choice did not open its page';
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
        const picker = page.locator('[data-daypicker]').first();
        await picker.evaluate((element) => { element.dataset.max = 'today'; element.dataset.from = '2026-03-05'; element.dataset.to = '2026-03-09'; });
        if ((await picker.locator('.is-end').count()) !== 2 || !(await picker.locator('.daypicker-title').innerText()).includes('March 2026')) return 'new days did not start it anew';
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
    'components-tabs--nested': async (page) => {
        await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
        await page.emulateMedia({ media: 'print' });
        const hidden = await page.locator('.tab-pane').evaluateAll((panels) => panels.filter((panel) => !panel.checkVisibility({ opacityProperty: true })).length);
        const title = await page.locator('#nested-mac').evaluate((panel) => getComputedStyle(panel, '::before').content);
        await page.emulateMedia({ media: null });
        if (hidden) return `${hidden} panels are missing in print`;
        if (title !== '"macOS"') return `a panel prints without the name of its tab (${title})`;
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
    'components-navigation--search-next-to-menu': async (page) => {
        await page.locator('.navbar-search').click();
        if (!(await page.locator('dialog').evaluate((element) => element.open))) return 'the icon did not open the search';
        await page.keyboard.press('Escape');
        if (!(await page.locator('.navbar-search').evaluate((element) => element === document.activeElement))) return 'the focus did not return to the icon';
        await page.locator('.navbar-toggler').click();
        await page.locator('.navbar-collapse.show').waitFor();
        if (await page.locator('.nav-item-search').isVisible()) return 'the menu shows the search a second time';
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

// Classes that are meant to have no style: hooks for scripts, names from TYPO3 and the highlighter.
const unstyled = new Set(readFileSync(new URL('unstyled-classes.txt', import.meta.url), 'utf8').split('\n').filter(Boolean));

// Markup taken over from a site can lean on styles or scripts of that site. Opened first, as it often hides in a panel.
const foreign = (page) => page.evaluate((allowed) => {
    const root = document.querySelector('#storybook-root');
    const styled = new Set();
    const collect = (rules) => [...rules].forEach((rule) => {
        (rule.selectorText?.match(/\.-?[_a-z][\w-]*/gi) ?? []).forEach((name) => styled.add(name.slice(1)));
        if (rule.cssRules) collect(rule.cssRules);
    });
    [...document.styleSheets].forEach((sheet) => { try { collect(sheet.cssRules); } catch { /* another origin */ } });
    root.querySelectorAll('.collapse').forEach((panel) => panel.classList.add('show'));
    root.querySelectorAll('details').forEach((details) => { details.open = true; });

    const classes = new Set([...root.querySelectorAll('[class]')].flatMap((element) => [...element.classList]));
    const unknown = [...classes].filter((name) => !styled.has(name) && !allowed.includes(name));
    const wide = [...root.querySelectorAll('img, svg')].filter((media) => {
        const { width } = media.getBoundingClientRect();
        const parent = media.parentElement;
        return width > 48 && parent.clientWidth > 0 && width > parent.clientWidth + 1
            && getComputedStyle(media).position === 'static' && getComputedStyle(parent).overflow === 'visible';
    }).map((media) => `${media.localName} in .${media.parentElement.className || media.parentElement.localName}`);
    return [
        ...(unknown.length ? [`no style for ${unknown.map((name) => `.${name}`).join(', ')}`] : []),
        ...(wide.length ? [`wider than its parent: ${[...new Set(wide)].join(', ')}`] : []),
    ];
}, [...unstyled]);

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
        // A fresh page: the check of the component has used this one
        if (checks[id]) await page.goto(story(id), { waitUntil: 'networkidle' });
        errors.push(...await foreign(page));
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
