# Distribution

hottie-ui builds one `dist/` from the Unified UI, which came from `t3g/symfony-template-bundle`. Two
consumers load it: the bundle from version 8, and the TYPO3 extension `hottie_theme`.

## The package

`t3g/hottie-ui`, a Composer package from this private repository (a GitHub token with read access
in `auth.json` or `COMPOSER_AUTH`). Both consumers are Composer projects and serve built files, so
`dist/` is committed and the archive ships nothing else (`.gitattributes`):

| File                                | Content                                                                                  |
| ----------------------------------- | ---------------------------------------------------------------------------------------- |
| `app.css`, `app.js` (+ its chunks)  | the Unified UI: the webfonts, Bootstrap 5.3, every component and the elements of content pages, the TYPO3 icons' CSS and the Font Awesome icons in use as SVG masks, without a Font Awesome webfont. `app.js` loads each component's script, Bootstrap's and Prism included, only where its markup is |
| `navbar.js`                         | the navbar's fitting script, loaded blocking right after the navbar so it fits before the first paint |
| `fonts/`                            | Source Sans 3 and Source Code Pro, variable woff2, latin and latin-ext                   |
| `icons/`, `images/`                 | the TYPO3 icon set (svg, json) and the Unified UI's images                               |
| `manifest.json`, `entrypoints.json` | the entries and the files each one needs                                                 |

Entry file names are stable (no hash; the lazily loaded chunks and the copied images, icons and fonts carry one) and every URL inside the CSS is relative, so a consumer serves
`dist/` from any path and busts caches its own way. Every consumer links the same three files by name: `app.css`, `navbar.js`
right after the navbar, `app.js` with `defer`. It never needs to read `manifest.json`; what the
UI loads on demand, `app.js` loads itself.

The Unified UI's code moved here from the bundle's master (c6ef4b70) on 2026-12-10; the last build
before the move reproduced the bundle's own `app.css` byte for byte apart from asset paths. Since
then it lives and changes in hottie-ui only.

## Symfony: `symfony-template-bundle` version 8.3

1. `t3g/hottie-ui` becomes a dependency of the bundle, not of each application.
2. The bundle drops `assets/css`, `assets/js` and `assets/images` apart from what only Symfony has
   (the PDF layouts, its styleguide's own pages), and serves the package's `dist/` through
   `assets:install`: its Twig layout links `app.css`, `app.js` and `navbar.js`.
3. Twig templates, form themes, KnpMenu and the PDF layouts stay in the bundle; so does app-only CSS,
   which builds on the Unified UI's tokens.
4. The applications on the bundle (Forger, my.typo3.org, exam, get.typo3.org, reimbursement) get the
   look through it and change nothing.

## TYPO3: the `hottie_theme` extension

One extension in the repository `site-typo3` (`packages/hottie_theme`, set `t3/hottie-theme`) becomes everything
the site renders: it replaces `bootstrap_package`, `content`, `t3org_layout` and the presentation
part of `typo3_site_package` in a single switch. Feature extensions with data and logic of their own
(blog, case studies, partner, events, membership, donation, roadmap, exam events, partner login,
FAQ) stay, and render through its templates.

1. **Assets.** `site-typo3` requires `t3g/hottie-ui`. A Composer script copies its `dist/` into
   `Resources/Public/HottieUi` (not versioned), since TYPO3 publishes extensions' `Resources/Public`
   only. The page loads `app.css`, `navbar.js` and `app.js`, like every other consumer.
2. **Markup.** Its Fluid templates render the same markup as the bundle's Twig templates, so the
   Unified UI's CSS styles them unchanged. Content the Unified UI has no component for gets one in
   hottie-ui (`assets/css/content/`), never styles in the extension. Its page layouts set
   `.editorial` on the content area, the global option for the look of editorial content (growing type,
   gaps and room in cards; Storybook: Foundations/Options), and the site setting
   `hottieTheme.mainNavigation.type` picks one of the three main menu variants.
3. **Content elements, decided one by one** from `docs/inventory/site-typo3-content-usage.md`: _core_
   (offered to editors), _locked_ (still rendered; missing from the editor groups' explicitly allowed
   field values and from the new content element wizard, so only admins edit it and nobody adds one),
   _migrate_ (an upgrade wizard turns it into a core element) or _remove_.
4. **Frame colours** keep the editor's choice and change name:

    | Backend value                                                            | Renders as                     |
    | ------------------------------------------------------------------------ | ------------------------------ |
    | `orange`, `blue`, `red`, `green`, `violet`, `white`, `stone`             | the same                       |
    | `orange-light`, `blue-light`, `red-light`, `green-light`, `violet-light` | `*-soft`                       |
    | `coal`                                                                   | `secondary`                    |
    | `gradient`                                                               | `white` with `.frame-gradient` |

    Content also still holds values the backend no longer offers, taken from Bootstrap's theme
    roles; they map by what they render on Hottie, not by name:

    | Stored value (visible elements) | Renders there               | Renders as                                           |
    | ------------------------------- | --------------------------- | ---------------------------------------------------- |
    | `light` (109)                   | `$gray-100`                 | `light`                                              |
    | `dark` (47)                     | `$gray-800`                 | `dark`                                               |
    | `tertiary` (13)                 | `$green-600`, a light green | `green-soft`                                         |
    | `primary` (4)                   | `$orange-600`               | `orange`                                             |
    | `secondary` (1)                 | `$orange-50`, a pale orange | `orange-soft`, not the Unified UI's dark `secondary` |

    Hottie's own extras (`amber`, `teal`, `pink`, `black`) occur nowhere on Hottie, in code or
    content, and go without a mapping.

5. **In the same switch**, the upgrade wizards migrate the content, and `bootstrap_package`,
   `content` and `t3org_layout` leave the installation. `typo3_site_package` keeps only what is the
   site's own configuration. The universe bar stays the shared web component from
   `TYPO3/infra-component-universe`.

### How the TYPO3 switch is built and tested

- **One long branch in `site-typo3`** for the switch itself, brought up to `main` at least weekly.
  Whatever stands on its own goes to `main` ahead in small pull requests: the extension's skeleton,
  the inclusion of the dist, removing dead content (`templavoila_pi1`, `ce_textwithteaser`, the news
  leftovers).
- **The migration is a repeatable run**, not an event: hottie_theme's upgrade wizards, each
  idempotent; `upgrade:list` counts what each would change. `deploy.yaml` runs them by name after
  `extension:setup` and before the new release goes live, so every deploy migrates and later ones
  skip. It maps exactly what `docs/inventory/site-typo3-content-usage.md` decides.
- **A second DDEV instance** on the branch (`site-typo3-migration`, hosts
  `*.site-typo3-migration.ddev.site`, branch `task/hottie-theme`), apart from the everyday one, takes live data with
  `ddev sync` (`sync-from.sh`: live from `t3o05`, `-f stage` from `t3o04`; backend users, sessions
  and caches left out). Each pass: sync, deploy the branch, run the migration, check. Live data
  carries personal data (`fe_users` and more): it stays on that machine; reports name pages, never
  records' personal fields.
- **Every pass checks**: counts per content type before and after, each difference explained by
  the decision list; every visible page renders (200, no exception, main content not empty); its
  text before and after, normalised; screenshots of a fixed sample per content type next to the Unified UI;
  internal links and images; locked types rendered but not offered to editors. The report goes to
  `typo3-gmbh/hottie-ui` on share.bk2k, with links to the pages concerned.
- **The real switch** is the same run once more: editors freeze, last sync, run, checks green, live.
