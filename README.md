# hottie-ui

The TYPO3 GmbH look as one build: the Unified UI, which moved here from
`t3g/symfony-template-bundle`, with every component the apps and the sites use. Hottie, the Home of TYPO3, is the one TYPO3 installation behind
typo3.com, typo3.org and the other sites. The Symfony apps load the `dist/` through the bundle (from
version 8), Hottie through the extension `hottie_theme`, so the look changes in one place.

```
npm install
npm run build            # write dist/, which is committed: consumers install t3g/hottie-ui via Composer
```

| In `dist/`                          | For                                                      |
| ----------------------------------- | -------------------------------------------------------- |
| `app.css`, `app.js`                 | the Unified UI: webfonts, Bootstrap, every component and the elements of content pages; `app.js` loads each script where its markup is |
| `navbar.js`                         | the navbar's fitting script, loaded blocking right after the navbar |
| `fonts/`                            | Source Sans 3 and Source Code Pro                        |
| `icons/`, `images/`                 | TYPO3 icons and the Unified UI's images                  |
| `manifest.json`, `entrypoints.json` | what each entry needs, for Encore or a template helper   |

All URLs inside the CSS are relative, so `dist/` can be served from any path.

The [Storybook](https://typo3gmbh.github.io/hottie-ui/) shows the tokens and every component with
its markup. Locally: `npm run storybook`.

How the two consumers integrate it: [docs/guides/distribution.md](docs/guides/distribution.md).
Working rules: [AGENTS.md](AGENTS.md). MIT-licensed by TYPO3 GmbH; the TYPO3 marks and badges are
not covered, see [LICENSE](LICENSE).
