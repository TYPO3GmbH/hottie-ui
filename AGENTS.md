# AGENTS.md

Working rules for any coding agent in this repo. `CLAUDE.md` imports this file.

**hottie-ui builds the TYPO3 GmbH look as one dist, and it is the standard.** Every consumer follows
it, and anything in it can change. Its start was taken from `t3g/symfony-template-bundle` (master
c6ef4b70, 2026-12-10); there is no other source to follow. Two consumers load the dist: the bundle from version 8, and the TYPO3
extension `hottie_theme` (repository `site-typo3`, branch `task/hottie-theme`). The look changes here, in one
place.

## Terms

| Term           | Means                                                                                     |
| -------------- | ----------------------------------------------------------------------------------------- |
| Hottie         | Home of TYPO3: the one TYPO3 installation behind typo3.com, typo3.org, community, news, … |
| hottie-ui      | this repository: the look as one `dist/`, for every consumer                              |
| hottie_theme   | the TYPO3 extension that loads hottie-ui into Hottie                                      |
| Symfony apps   | Forger, my.typo3.org, Exam and the others, through `t3g/symfony-template-bundle`          |
| `site-typo3`   | only the name of Hottie's repository, never of the sites                                  |

Write "as on Hottie" or "as live", not "as on typo3.com", when a style follows the live sites.

## Layout

| Path                                                      | What it is                                                                       | Who edits it                                             |
| --------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `assets/`                                                 | the SCSS, JS and images                                                          | us, with Benjamin; the bundle no longer has its own copy |
| `webpack.config.mjs`, `postcss.config.js`, `package.json` | the bundle's own build, writing to `dist/` with stable names and relative URLs   | us                                                       |
| `.storybook/`, `stories/`                                 | the Storybook: Foundations, Components, Symfony apps, TYPO3 installation        | us                                                       |
| `docs/`                                                   | the integration guide and the Hottie content inventory                       | us                                                       |

## Rules

- **hottie-ui is the standard, not a copy of one.** There is no "Unified UI": the name came with the first
  commit and means nothing beyond it. Nothing is kept because something else has it; tokens, classes and
  components change here when that is better, and consumers follow with the steps in Releases. Never
  re-implement what hottie-ui already has.
- **The Storybook is the styleguide**, for every consumer: https://typo3gmbh.github.io/hottie-ui/
  The bundle's demos moved here; its `/styleguide/` only checks its PHP side (Twig functions,
  form theme, PDF layouts). Every component gets a story with the markup its consumers render;
  Foundations read the tokens
  live from `app.css`, never copy values into a story.
- **`assets/` lives here.** A change to it is made here, not in the bundle.
  Every component is there for every consumer, whether one uses it yet or not: no consumer gets
  files of its own. The elements of content pages (frames, Text & media, blog, …) live in
  `assets/css/content/`. Use its tokens, variables and mixins; reuse its class names
  where its markup already fits.
- **The reference checkouts are read-only**: the bundle and `site-typo3`, checked out beside this
  repository (`../symfony-template-bundle`: never switch its branch; fast-forward only).
- **`dist/` is the bundle's look**: the bundle loads it from version 8.3 on, so a change to
  `assets/` is checked in the bundle's styleguide as well.
- **Scripts load where their markup is**: a component with JavaScript adds one line, its selector and its
  import, to the list in `assets/js/app.js`, and a check in `bin/test-js.mjs` on a story that has it.
  Nothing else loads up front, and no script needs jQuery. `npm run test:js` passes before a commit.
- **A story needs nothing but hottie-ui.** Take markup from a site's template, not from its rendered page: there its
  own scripts and styles have already run. `npm run test:js` opens every panel and fails on a class without a style;
  one that is meant to have none goes into `bin/unstyled-classes.txt`.
- **Every release gets an entry in `stories/Releases.mdx`**, the Storybook page Releases, newest first:
  what it means for the apps and for content pages, links to the stories it concerns, and for larger
  changes (a new component or option, anything the apps see) a screenshot in `stories/releases/`.
  Changes not tagged yet go under Unreleased; tagging moves them under the new version.
- **Versions say what a consumer has to do.** Patch for fixes, minor for new components and options, major
  when a consumer has to change its templates or how it loads hottie-ui (a class, attribute, token or file
  renamed or removed), with the steps in Releases. No version when `dist/` stays the same.
- **The Symfony apps carry no JS and CSS of their own for what hottie-ui has**, the condition for 1.0.0. What
  two of them need comes here.
- **Tag when a consumer needs it**, as often as that is, also several times a day. Before it: fetch,
  build `dist/`, `npm run test:js`, the entry in Releases.
- **`dist/` is committed**, because Composer consumers install it: rebuild and commit it together
  with the source change that produced it. Never edit it by hand.
- Commit as you go, small and thematic, as in the bundle and the TYPO3 GmbH: `[TASK]`, `[BUGFIX]`,
  `[FEATURE]` or `[SECURITY]`, then one imperative sentence. Commits before 0.2.3 used `<scope>:`.
  Code, comments, commits and docs in English; replies to the user in German. No em dashes.

## Commands

```
npm install
npm run build            # dist/: app.css, app.js (+ its chunks), navbar.js, fonts, icons, images
npm run storybook        # the Storybook on http://localhost:6006, from stories/ and dist/
npm run icons            # the Font Awesome icons of assets/css/fontawesome/icons.json as SVG masks (build runs it)
npm run usage            # where the Symfony apps and Hottie use each component: stories/usage.json
npm run test:js          # with the Storybook running: every story, its scripts, each component's job
```
