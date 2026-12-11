# hottie-ui

The TYPO3 GmbH look as one build: the Unified UI, which moved here from
`t3g/symfony-template-bundle`, plus what `site-typo3` needs on top. The bundle (from version 8) and the TYPO3
extension `hottie_theme` load its `dist/`, so the look changes in one place.

```
npm install
npm run build            # write dist/, which is committed: consumers install t3g/hottie-ui via Composer
```

| In `dist/`                          | For                                                      |
| ----------------------------------- | -------------------------------------------------------- |
| `app.css`, `app.js`                 | the Unified UI: Bootstrap, its components, its behaviour |
| `navbar.js`                         | the navbar's fitting script                              |
| `webfont.css`, `fonts/`             | Source Sans 3 and Source Code Pro                        |
| `site.css`                          | additions for site-typo3 content                         |
| `icons/`, `images/`                 | TYPO3 icons and the Unified UI's images                  |
| `manifest.json`, `entrypoints.json` | what each entry needs, for Encore or a template helper   |

All URLs inside the CSS are relative, so `dist/` can be served from any path.

Where the look is shown:

- the Unified UI in the styleguide of `t3g/symfony-template-bundle`, beside the bundle's Twig
  functions, form themes and PDF layouts
- the `site/` additions in [`demo/`](demo/), published on
  [GitHub Pages](https://typo3gmbh.github.io/hottie-ui/demo/). Locally:
  `python3 -m http.server 8098`, then http://127.0.0.1:8098/demo/

How the two consumers integrate it: [docs/guides/distribution.md](docs/guides/distribution.md).
Working rules: [AGENTS.md](AGENTS.md). MIT-licensed by TYPO3 GmbH; the TYPO3 marks and badges are
not covered, see [LICENSE](LICENSE).
