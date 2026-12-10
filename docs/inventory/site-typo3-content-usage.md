# site-typo3 content usage

What `site-typo3` really renders, counted 2026-12-02 on live data (`ddev sync` into the migration
instance): visible content elements on visible pages, default language. "Blog" counts elements on
blog posts (`doktype` 137, 3,719 posts), "Other" everything else. It is the evidence for which
content elements the `hottie_theme` extension carries (`docs/guides/distribution.md`).

**Blog posts are almost all text and pictures:** 3,493 of 3,719 use nothing but `text`, `textmedia`,
`textpic` and `image`. The other 226 carry leftovers of the news migration, mostly `html`, `div`,
`header` and `menu_section`.

**Unified UI** says which of its components renders the element, so the theme only writes markup;
**gap** marks what it does not style yet, which goes to hottie-ui's `site/`.

**Levels.** _Core_: offered to editors. _Locked_: still rendered, but missing from the editor groups'
explicitly allowed field values and from the new content element wizard, so only admins edit it
and nobody adds one. _Migrate_: turned into a core element by an upgrade wizard. _Plugin_: belongs to a
feature extension that stays. _Remove_: dead. The last column is a proposal until decided.

| Content element                    | Blog | Other | Pages | Last edit | Proposal                                               | Unified UI                          |
| ---------------------------------- | ---: | ----: | ----: | --------- | ------------------------------------------------------ | ----------------------------------- |
| `text`                             | 8270 |  2142 |  3812 | 2026-12   | core: one "Text & media" element                       | frame + text                        |
| `textmedia`                        | 1019 |    19 |   355 | 2026-12   | core: "Text & media"                                   | **gap**: image grid (site/)         |
| `textpic`                          |  827 |   104 |   276 | 2026-12   | migrate to "Text & media"                              | **gap**: as textmedia               |
| `image`                            |  553 |   363 |   384 | 2026-12   | migrate to "Text & media"                              | **gap**: as textmedia               |
| `container_1_columns`              |   61 |   596 |   202 | 2026-12   | migrate to one "Columns" element (decided 2026-12-03)  | Bootstrap grid                      |
| `container_2_columns`              |   50 |   380 |   174 | 2026-12   | migrate to one "Columns" element (decided 2026-12-03)  | Bootstrap grid                      |
| `buttons`                          |   25 |   196 |   125 | 2026-12   | core (decided 2026-12-03)                              | `.btn`                              |
| `container_2_columns_left`         |   55 |   134 |   164 | 2026-12   | migrate to one "Columns" element (decided 2026-12-03)  | Bootstrap grid                      |
| `icon_group`                       |   10 |   172 |   158 | 2026-11   | core (decided 2026-12-03)                              | `.icongroup`                        |
| `div`                              |   48 |    88 |    46 | 2026-12   | core: divider (decided 2026-12-03)                     | `hr`                                |
| `container_2_columns_right`        |   24 |    56 |    58 | 2026-12   | migrate to one "Columns" element (decided 2026-12-03)  | Bootstrap grid                      |
| `partner_teaser`                   |    4 |    74 |    25 | 2026-11   | plugin (partner)                                       | feature extension template          |
| `html`                             |   71 |     1 |    52 | 2026-10   | locked (decided 2026-12-04)                            | none (raw)                          |
| `menu_card_list`                   |   18 |    47 |    60 | 2026-11   | core: cards in `.card-grid` (decided 2026-12-04)       | `.card-grid`, `.card`               |
| `card_group`                       |    7 |    52 |    45 | 2026-11   | core: cards in `.card-grid` (decided 2026-12-04)       | `.card-grid`, `.card`, `.btn-*`     |
| `content_pageheader`               |    0 |    52 |    52 | 2026-11   | core: `.page-intro` (decided 2026-12-04)               | `.page-intro`                       |
| `accordion`                        |    2 |    50 |    50 | 2026-11   | core                                                   | `.accordion`                        |
| `header`                           |   34 |     6 |    29 | 2025-12   | core (decided 2026-12-04)                              | `.frame-header`, `.section-heading` |
| `menu_card_dir`                    |    0 |    39 |    38 | 2026-11   | core: cards in `.card-grid` (decided 2026-12-04)       | `.card-grid`, `.card`               |
| `media`                            |   14 |    23 |    19 | 2026-11   | core (decided 2026-12-04)                              | Bootstrap `.ratio`                  |
| `content_employees`                |    9 |    28 |    24 | 2026-12   | core                                                   | `.user`, `.info-card`               |
| `container_3_columns`              |    3 |    31 |    31 | 2026-11   | migrate to one "Columns" element (decided 2026-12-03)  | Bootstrap grid                      |
| `menu_section`                     |   23 |     9 |    32 | 2026-10   | migrate: drop (the theme renders a table of contents)  | `.toc`                              |
| `casestudies_listbyfilters`        |    2 |    28 |    30 | 2026-11   | plugin (case studies)                                  | feature extension template          |
| `shortcut`                         |   21 |     9 |    27 | 2026-11   | locked                                                 | renders its target                  |
| `quote`                            |    9 |    15 |    19 | 2026-11   | core: blockquote like live, site/ (decided 2026-12-09) | **gap**: blockquote (site/)         |
| `uploads`                          |    1 |    22 |    23 | 2026-11   | core: Unified UI `.list-group` (decided 2026-12-09)    | `.link-list`, file meta a small gap |
| `form_formframework`               |    0 |    22 |    22 | 2026-11   | core: form                                             | `.form`, `.form-layout`             |
| `container_2_columns_66_33`        |    4 |    17 |    18 | 2026-11   | migrate to one "Columns" element (decided 2026-12-03)  | Bootstrap grid                      |
| `container_2_columns_33_66`        |    4 |    16 |    11 | 2026-12   | migrate to one "Columns" element (decided 2026-12-03)  | Bootstrap grid                      |
| `syntax`                           |   18 |     0 |     9 | 2025-11   | locked; code keeps its pre size (decided 2026-12-09)   | `.code-box`                         |
| `texticon`                         |    9 |     9 |     6 | 2025-12   | migrate to "Text & media"                              | `.icongroup`                        |
| `spotify`                          |    0 |    18 |     6 | 2026-11   | migrate to media / embed                               | Bootstrap `.ratio`                  |
| `casestudies_listbyselection`      |    3 |    13 |    16 | 2026-11   | plugin (case studies)                                  | feature extension template          |
| `gallery`                          |    9 |     1 |     7 | 2026-10   | migrate to "Text & media"                              | **gap**: as textmedia               |
| `content_solrrecords`              |    0 |    10 |     1 | 2026-11   | plugin (solr)                                          | feature extension template          |
| `faq_list`                         |    0 |     9 |     9 | 2026-11   | plugin (faq)                                           | feature extension template          |
| `menu_subpages`                    |    0 |     8 |     7 | 2026-11   | chevron list like live (decided 2026-12-09)            | `.link-tile`, `.link-list`          |
| `container_4_columns`              |    0 |     8 |     8 | 2026-10   | migrate to one "Columns" element (decided 2026-12-03)  | Bootstrap grid                      |
| `blog_category`                    |    0 |     8 |     8 | 2026-08   | plugin (blog)                                          | feature extension template          |
| `partner_list`                     |    0 |     8 |     8 | 2026-06   | plugin (partner)                                       | feature extension template          |
| `blog_demandedposts`               |    5 |     0 |     5 | 2025-11   | plugin (blog)                                          | feature extension template          |
| `content_certifications`           |    0 |     4 |     4 | 2025-11   | locked                                                 | `.certification-tile`               |
| `content_content`                  |    0 |     4 |     4 | 2026-11   | locked                                                 | renders its records                 |
| `responsive_image`                 |    1 |     3 |     4 | 2026-11   | keep: own element, new (decided 2026-12-02)            | core; equal to live (2026-12-07)    |
| `carousel`                         |    0 |     3 |     3 | 2026-09   | locked                                                 | **gap** (locked)                    |
| `casestudies_listbypagecategories` |    0 |     3 |     3 | 2025-11   | plugin (case studies)                                  | feature extension template          |
| `blog_posts`                       |    0 |     2 |     2 | 2026-07   | plugin (blog)                                          | feature extension template          |
| `mailjet_form`                     |    0 |     2 |     1 | 2026-12   | plugin (mailjet)                                       | feature extension template          |
| `news_newsdetail`                  |    0 |     2 |     2 | 2025-11   | remove (extension already removed)                     | feature extension template          |
| `t3omembership_banners`            |    0 |     2 |     2 | 2025-12   | plugin (membership)                                    | feature extension template          |
| `sfeventmgt_pieventlist`           |    0 |     2 |     2 | 2026-10   | plugin (events)                                        | feature extension template          |
| `news_newsliststicky`              |    0 |     2 |     2 | 2025-12   | remove (extension already removed)                     | feature extension template          |
| `tx_casestudies_list`              |    0 |     2 |     2 | 2025-11   | plugin (case studies)                                  | feature extension template          |
| `templavoila_pi1`                  |    2 |     0 |     2 | 2013-09   | remove (dead since 2013)                               | none                                |
| `content_map`                      |    0 |     1 |     1 | 2025-09   | locked                                                 | **gap** (locked)                    |
| `tx_examevents_events`             |    0 |     1 |     1 | 2026-03   | plugin (exam events)                                   | feature extension template          |
| `list`                             |    1 |     0 |     1 | 2024-10   | remove (empty legacy plugin)                           | none                                |
| `scrolling_highlights`             |    0 |     1 |     1 | 2026-10   | locked                                                 | **gap** (locked)                    |
| `t3odonation_list`                 |    0 |     1 |     1 | 2025-09   | plugin (donation)                                      | feature extension template          |
| `typo3roadmap_roadmap`             |    0 |     1 |     1 | 2025-10   | plugin (roadmap)                                       | feature extension template          |
| `sfeventmgt_pieventdetail`         |    0 |     1 |     1 | 2025-12   | plugin (events)                                        | feature extension template          |
| `partnerlogin_lastdocument`        |    0 |     1 |     1 | 2026-11   | plugin (partner login)                                 | feature extension template          |
| `blog_tag`                         |    0 |     1 |     1 | 2025-11   | plugin (blog)                                          | feature extension template          |
| `partnerlogin_login`               |    0 |     1 |     1 | 2026-10   | plugin (partner login)                                 | feature extension template          |
| `blog_archive`                     |    0 |     1 |     1 | 2025-10   | plugin (blog)                                          | feature extension template          |
| `t3omembership_honorary`           |    0 |     1 |     1 | 2026-08   | plugin (membership)                                    | feature extension template          |
| `blog_authorposts`                 |    0 |     1 |     1 | 2025-10   | plugin (blog)                                          | feature extension template          |
| `ce_textwithteaser`                |    1 |     0 |     1 | 2020-02   | remove (dead since 2020)                               | none                                |
| `partner_detail`                   |    0 |     1 |     1 | 2025-10   | plugin (partner)                                       | feature extension template          |
| `t3omembership_list`               |    0 |     1 |     1 | 2025-10   | plugin (membership)                                    | feature extension template          |

`news_newsdetail` and `news_newsliststicky` remain on four pages although the news extension
left the code (`3ec5ecb4`); two of those pages are titled "[TO DELETE]". The `tx_news_*` tables are
left over in the database, on live as well.

## Decisions

| Date                           | Decision                                                                                                                                                                                                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2026-12-02                     | `responsive_image` stays as its own element. Low usage is no reason to drop or merge an element: each one is decided on its own.                                                                                                           |
| 2026-12-03, changed 2026-12-09 | `image` and `gallery` become textmedia; their `bodytext`, which the old templates never showed, is emptied (user decision 2026-12-09, after the duplicate on /event-details). The 11 visible texts are listed under "Emptied image texts". |
| 2026-12-03                     | `buttons` (`.btn`), `icon_group` (`.icongroup`) and `div` (`hr`) stay core elements.                                                                                                                                                       |
| 2026-12-03                     | The eight `container_*` types become one b13/container element with a layout field; a custom grid template shows only the layout's columns.                                                                                                |
| 2026-12-03                     | Columns keeps typo3_site_package's fields: vertical alignment, and content width for the one-column layout. No new fields.                                                                                                                 |
| 2026-12-03                     | An element with a background inside Columns renders as a Unified UI card (`card-background-<color>`, `gradient`: `card-gradient`); cards always have their shadow.                                                                         |
| 2026-12-03                     | Background colors take the Unified UI names: `*-light` to `*-soft`, `coal` to `darker`, `tertiary` to `secondary`.                                                                                                                         |
| 2026-12-04                     | `html` stays locked core, raw in a frame. Embeds (tweets, podcast players, iframes) already match live; no `site/` styles and no migration.                                                                                                |
| 2026-12-04                     | `content_pageheader` stays core and renders as the Unified UI's `.page-intro` (title, `.page-intro-subtitle` in `h1-light`, summary as `.lead`) instead of `.page-header`, the navbar's class there.                                       |
| 2026-12-04                     | `card_group` renders in the Unified UI's `.card-grid` like the card menus. Card links take button classes: `orange` to `primary`, `white` to `default`, `chevron` to `link` (wizard `hottieTheme_cardLinkClassMigration`).                 |
| 2026-12-04                     | `header` stays core. A third of them head a Columns element, so merging into the next text element does not fit. Fluid type already matches live; no `site/` styles and no migration.                                                      |
| 2026-12-04                     | `media` (YouTube only) stays core. The video sits in the Unified UI's `.ratio-16x9`; the consent notice is centred at its own height like live (`site/css/_consent.scss`, also for Google Maps).                                           |
| 2026-12-07                     | `responsive_image` stays core with its own `<picture>` template. Live and the migration pick the same variant at 1440, 768 and 500px; only the content width at 1440 differs (bundle question). Nothing built.                             |

## Emptied image texts

The hottieTheme_textmediaMigration wizard empties the never rendered `bodytext` of former `image` and `gallery` elements. The visible ones on 2026-12-09, first 300 characters:

| uid   | pid  | bodytext                                                                                                                                                                                                                                                                                                     |
| ----- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 5269  | 795  | <p>https://unpkg.com/video.js@7.10.1/dist/video-js.min.css</p>                                                                                                                                                                                                                                               |
| 11449 | 3945 | <p style="margin-top: 0pt; margin-bottom: 3pt; line-height: 1.38; "></p>                                                                                                                                                                                                                                     |
| 12011 | 4511 | (empty markup)                                                                                                                                                                                                                                                                                               |
| 12127 | 4574 | <p>[screenshot]</p>                                                                                                                                                                                                                                                                                          |
| 12130 | 4574 | <p>[2x screenshots]</p>                                                                                                                                                                                                                                                                                      |
| 12388 | 4702 | <p>If excluding the page from the index is not suitable (e.g. because it also contains content that must be indexed), we recommend to use a custom <a href="https://docs.typo3.org/m/typo3/reference-coreapi/master/en-us/ApiOverview/RequestHandling/Index.html">PSR-15 Middleware</a> (TYPO3 9.5 and upwar |
| 12814 | 4999 | (empty markup)                                                                                                                                                                                                                                                                                               |
| 16319 | 1740 | <p>This is where the fundamental difference from traditional backend work becomes clear: <strong>Previously, tasks were always processed individually</strong> — page by page, text block by text block, meta tag by meta tag. Whether SEO optimization, spelling corrections, or translations: Each page ha |
| 25840 | 5566 | <p class="lead">Stay up to date on all official TYPO3 events like <a href="https://t3dd.typo3.com" target="_blank">TYPO3 Developer Days</a>, <a href="https://t3con.typo3.com" target="_blank">TYPO3 Conference</a>, <a href="https://surfcamp.typo3.com" target="_blank">TYPO3 Surfcamp</a>, and more.</p>  |
| 26275 | 5566 | <p class="lead">Bleiben Sie über alle offiziellen TYPO3-Veranstaltungen wie <a href="https://t3dd.typo3.com" target="_blank">die TYPO3 Developer Days</a>, <a href="https://t3con.typo3.com" target="_blank">die TYPO3-Konferenz</a>, <a href="https://surfcamp.typo3.com" target="_blank">das TYPO3 Surfcam |
| 27184 | 1740 | <p>C'est là que la différence fondamentale par rapport au travail backend traditionnel apparaît clairement : <strong>auparavant, les tâches étaient toujours traitées individuellement</strong> — page par page, bloc de texte par bloc de texte, balise méta par balise méta. Qu'il s'agisse d'optimisation |
