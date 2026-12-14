import { asset } from '../helpers.js';

export default {
    title: "Components/Blog",
    parameters: {
        docs: { description: { component: "The blog of Hottie (EXT:blog): post lists, the sidebar of a post with its contents, and the overviews of tags. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css`." } },
    },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
};

export const PostHeader = {
    name: "Post header",
    parameters: { docs: { description: { story: "The header of a post: category, title and date, from `lg` the featured image left of the teaser with the author at its foot." } } },
    render: () => `
<div class="blogpage">
<div id="c-1600000009" class=" frame frame-default frame-type-blog_header frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
    <div class="frame-group-container"><div class="frame-group-inner"><div class="frame-container frame-container-default"><div class="frame-inner"><div class="content-main">
<header class="postheader">
    <div class="postheader__titleAndCategory">
        <ul class="postlist__postcategory postmetagroup__list"><li><span class="postmetagroup__listitem" data-blog-category="56"><span class="postmetagroup__listtext"><a href="#">Developer &amp; Technology</a></span></span></li></ul>
        <h1 class="postheader__title">TYPO3 Contribution in Numbers: November 2026</h1>
        <time class="postheader__date" datetime="2026-12-01T06:05:23+01:00">1 December 2026</time>
    </div>
    <div class="postheader__featuredimage">
        <figure class="blogimage blogimage--featured"><img src="${asset('images/placeholder.png')}" width="680" height="453" alt=""></figure>
    </div>
    <p class="postlist__postdescription h4">See the full recap of TYPO3's November core contributions with 87 contributors, 431 reviews, bug fixes, features, and a big thank-you to our developers.</p>
    <div class="post_authorAndDate"><ul class="postlist__postauthor postmetagroup__list" aria-label="Authors"><li class="postlist__postauthor-item"><span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="10"><span class="postmetagroup__listprefix"><img loading="lazy" class="postmetagroup__listavatar blogavatar" height="40" width="40" src="${asset('images/placeholder.png')}" alt=""></span><span class="postmetagroup__listtext" data-prefix="Author"><a rel="author" href="#"><span>Frank Nägler</span></a></span></span></li></ul></div>
</header>
    </div></div></div></div></div>
</div>
</div>`,
};

export const PostList = {
    name: "Post list",
    render: () => `
<div class="postlist postlist--bycategory postlist--layout-default">
        <article class="postlist__post" data-blog-tag="0" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">Community Budget 2027: First Call for Ideas Now Open</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="eager" src="${asset('images/placeholder.png')}" width="680" height="453" alt="Two overlapping circles on a dark background: the left circle is orange with a white TYPO3 logo, and the right circle is light gray with a gray light bulb icon containing an exclamation mark.">
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="252">Jane Doe</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-12-09T00:00:00-+0100">09 December 2026</time>
</div>
                    <p class="postlist__postdescription">This round puts the focus back on community-driven initiatives. Anyone in the TYPO3 community can propose a project, TYPO3 Association members vote, and the four ideas with the most votes receive up to €7,500 each. Submit your idea by 31 December 2026.</p>
                <a class="btn btn-white mt-3" href="#">
                    Read more
                </a>
        </article>
        <article class="postlist__post" data-blog-tag="0" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">Server Team Report 2026</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="lazy" src="${asset('images/placeholder.png')}" width="680" height="453" alt="Close-up of network cables connected to server hardware in a data center, with blue, white, and red cables plugged into high-performance server units featuring green status lights.">
            <figcaption class="caption">Photo: Brett Sayles / Pexels</figcaption>
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="377">John Roe</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-12-07T00:00:00-+0100">07 December 2026</time>
</div>
                    <p class="postlist__postdescription">The TYPO3 Server Team looks back on a year of upgrades to Redmine and Gerrit, an internal sprint in Zurich, and a farewell to a server that hosted community services for 14 years.</p>
        </article>
        <article class="postlist__post" data-blog-tag="0" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">Unit Cooperation Panel: First Meeting Focuses on Roadmap and Collaboration</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="lazy" src="${asset('images/placeholder.png')}" width="680" height="453" alt="TYPO3 logo surrounded by seven person icons on orange background">
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="33">Alex Example</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-11-30T00:00:00-+0100">30 November 2026</time>
</div>
                    <p class="postlist__postdescription">On 19 November 2026, representatives of five TYPO3 Units and the TYPO3 Association Board met to start shaping how the Units work together. We discussed the TYPO3 Product Roadmap, shared tools, transparency, and the February hackathon, and postponed the chair election.</p>
        </article>
        <article class="postlist__post" data-blog-tag="0" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">TYPO3 Association Board Quarterly Summit Protocol (Q4/2026)</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="lazy" src="${asset('images/placeholder.png')}" width="680" height="453" alt="A graphic of a gavel and numbered list inside a circle, set against an orange background with interconnected lines.">
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="448">Sam Sample</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-11-24T00:00:00-+0100">24 November 2026</time>
</div>
                    <p class="postlist__postdescription">Board members met on 9–10 November 2026 to review finances, discuss merging team budgets into unit budgets for 2027, and plan IT infrastructure changes. They also examined proposed election rule revisions and succession planning for the 2027 board elections.</p>
        </article>
        <article class="postlist__post" data-blog-tag="97" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">TYPO3 Unit Kickoff: New Structure, First Roles, and How to Join</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="lazy" src="${asset('images/placeholder.png')}" width="680" height="453" alt="Team photo of diverse group of people standing in front of TYDAO company logo and branding">
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="249">Kim Muster</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-11-11T00:00:00-+0100">11 November 2026</time>
</div>
                    <p class="postlist__postdescription">Representatives of all six new TYPO3 Units met on 4–5 November 2026 to put the new governance structure into practice. They agreed on a preliminary lineup of Coordinators and Deputies and prepared proposals for the TYPO3 v15 roadmap. The Units are now inviting contributors to join as Members or Supporters.</p>
        </article>
        <article class="postlist__post" data-blog-tag="0" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">TYPO3 Association Board Meeting Protocol (14 October 2026)</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="lazy" src="${asset('images/placeholder.png')}" width="680" height="453" alt="A graphic of a gavel and numbered list inside a circle, set against an orange background with interconnected lines.">
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="448">Max Mustermann</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-11-04T00:00:00-+0100">04 November 2026</time>
</div>
                    <p class="postlist__postdescription">Preparations for the Extraordinary General Assembly and the new TYPO3 Units were underway. The board also heard about a finalized partnership with the European Open Source Academy and ongoing work on Cyber Resilience Act obligations with the Security Team.</p>
        </article>
        <article class="postlist__post" data-blog-tag="0" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">TYPO3 Association Members Approve New Governance Structure</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="lazy" src="${asset('images/placeholder.png')}" width="680" height="453" alt="A conference panel table with four chairs and microphones, labeled TYPO3 Association General Assembly. The front features images of raised hands. A potted plant and lamp are in the background.">
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="33">Jane Doe</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-10-29T13:45:00-+0100">29 October 2026</time>
</div>
                    <p class="postlist__postdescription">The amended bylaws introduce Units and a Unit Cooperation Panel to organize volunteer work on TYPO3 CMS, alongside the Board and the Business Control Committee. More than two-thirds of the votes cast were in favor, and the changes take effect immediately.</p>
        </article>
        <article class="postlist__post" data-blog-tag="98" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">Why You Should Apply to the TYPO3 Surf Camp 2027</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="lazy" src="${asset('images/placeholder.png')}" width="680" height="453" alt="">
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="76">John Roe</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-10-29T09:00:00-+0100">29 October 2026</time>
</div>
                    <p class="postlist__postdescription">Join the TYPO3 Surf Camp 2027 in Porto: a week of projects, mentorship and surf lessons for young TYPO3 professionals. Apply by November 30, 2026.</p>
        </article>
        <article class="postlist__post" data-blog-tag="0" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">TYPO3 Association Board Meeting Protocol (30 September 2026)</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="lazy" src="${asset('images/placeholder.png')}" width="680" height="453" alt="A graphic of a gavel and numbered list inside a circle, set against an orange background with interconnected lines.">
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="448">Alex Example</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-10-22T00:00:00-+0200">22 October 2026</time>
</div>
                    <p class="postlist__postdescription">Proposed term limits for board and BCC members, a one-week online vote on new by-laws ahead of a short General Assembly on 29 October, and lessons from open source events in North America topped the board’s agenda.</p>
        </article>
        <article class="postlist__post" data-blog-tag="0" data-blog-category="54">
    <ul class="postlist__postcategory postmetagroup__list">
            <li>
                <span class="postmetagroup__listitem" data-blog-category="54">
                    <span class="postmetagroup__listtext"><a href="#">The Project</a></span>
                </span>
            </li>
    </ul>
            <h2 class="postlist__posttitle"><a href="#">TYPO3 Association Joins the European Open Source Academy’s Partner Program</a></h2>
                        <a aria-hidden="true" class="postlist__featuredimage" tabindex="-1" href="#">
    <figure class="blogimage blogimage--featured">
<img loading="lazy" src="${asset('images/placeholder.png')}" width="680" height="453" alt="European Open Source Academy logo and text overlaid on aerial view of large diverse crowd gathered in ornate red hall with blue banners">
    </figure>
                        </a>
            <div class="post_authorAndDate">
        <ul class="postlist__postauthor postmetagroup__list" aria-label="Authors">
                <li class="postlist__postauthor-item">
                    <span class="postmetagroup__listitem postlist__postauthor-link" data-blog-author="33">Sam Sample</span>
                </li>
        </ul>
        <time class="post_authorAndDate-date" datetime="2026-10-19T00:00:00-+0200">19 October 2026</time>
</div>
                    <p class="postlist__postdescription">Unanimously approved by the TYPO3 Association Board and funded by the Community Expansion Committee, the partnership starts 1 November 2026. It creates opportunities for joint work on open source policy, skill transfer, and sustainable local business models across Europe.</p>
        </article>
<nav class="blogpagination" role="navigation" aria-label="Page navigation">
    <ul class="blogpagination__list pagination mt-4">
                    <li class="blogpagination__item blogpagination__item--active active page-item">
                        <a class="page-link" href="#" aria-label="Current page, page 1" aria-current="page">
                            1
                        </a>
                    </li>
                    <li class="blogpagination__item page-item">
                        <a class="page-link" href="#" aria-label="Go to page 2">
                            2
                        </a>
                    </li>
                    <li class="blogpagination__item page-item">
                        <a class="page-link" href="#" aria-label="Go to page 3">
                            3
                        </a>
                    </li>
                    <li class="blogpagination__item page-item">
                        <a class="page-link" href="#" aria-label="Go to page 4">
                            4
                        </a>
                    </li>
                    <li class="blogpagination__item page-item">
                        <a class="page-link" href="#" aria-label="Go to page 5">
                            5
                        </a>
                    </li>
                    <li class="blogpagination__item page-item">
                        <a class="page-link" href="#" aria-label="Go to page 6">
                            6
                        </a>
                    </li>
                    <li class="blogpagination__item page-item">
                        <a class="page-link" href="#" aria-label="Go to page 7">
                            7
                        </a>
                    </li>
                    <li class="blogpagination__item page-item">
                        <a class="page-link" href="#" aria-label="Go to page 8">
                            8
                        </a>
                    </li>
                    <li class="blogpagination__item page-item">
                        <a class="page-link" href="#" aria-label="Go to page 9">
                            9
                        </a>
                    </li>
                    <li class="blogpagination__item page-item">
                        <a class="page-link" href="#" aria-label="Go to page 10">
                            10
                        </a>
                    </li>
            <li class="blogpagination__item blogpagination__item--disabled blogpagination__item--ellipsis page-item" aria-disabled="true">
                <span class="page-link" aria-hidden="true">...</span>
            </li>
            <li class="blogpagination__item blogpagination__item--next next page-item">
                <a class="page-link" href="#" aria-label="Go to next page" rel="next">
                    ›
                </a>
            </li>
            <li class="blogpagination__item blogpagination__item--last last page-item">
                <a class="page-link" href="#" aria-label="Go to page 71">
                    »
                </a>
            </li>
    </ul>
</nav>
</div>
`,
};

export const Sidebar = {
    name: "Sidebar",
    render: () => `
<aside class="col-md-4 col-lg-3 columns-narrow blogcontainer-sidebar">
                            <div class="blogpage-meta-column sticky-overflow">
                                    <nav class="toc toc-darker" data-toc-spy="" aria-labelledby="blogpage-toc-title">
                                        <h2 class="h4" id="blogpage-toc-title">In this article</h2>
                                        <ul class="toc-list">
                    <li><a class="toc-link" href="#" aria-current="true">Different Voices, Shared Priorities for Open Source</a></li>
                    <li><a class="toc-link" href="#">Funding That Keeps the Lights On</a></li>
                    <li><a class="toc-link" href="#">The Structural Challenges of Sustainable Open Source</a></li>
                    <li><a class="toc-link" href="#">TYPO3: A Mature Open Source Ecosystem in Practice</a></li>
                    <li><a class="toc-link" href="#">Why Public Procurement Should Reward Contribution</a></li>
                    <li><a class="toc-link" href="#">TYPO3’s Mature Governance, a Strong Foundation to Face the Challenges Ahead for Open Source</a></li>
        </ul>
                                    </nav>
                                <div class="blogpage-socials">
                                    <h2 class="h4">Share this article</h2>
                                    <div class="blogpage-socials-list">
                                        <a class="btn btn-default btn-icon-only" href="#" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
                                            <span class="btn-icon">
                                                <span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="" width="20" height="20" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M416 32L31.9 32C14.3 32 0 46.5 0 64.3L0 447.7C0 465.5 14.3 480 31.9 480L416 480c17.6 0 32-14.5 32-32.3l0-383.4C448 46.5 433.6 32 416 32zM135.4 416l-66.4 0 0-213.8 66.5 0 0 213.8-.1 0zM102.2 96a38.5 38.5 0 1 1 0 77 38.5 38.5 0 1 1 0-77zM384.3 416l-66.4 0 0-104c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9l0 105.8-66.4 0 0-213.8 63.7 0 0 29.2 .9 0c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9l0 117.2z"></path></svg></span>
                                            </span>
                                        </a>
                                        <a class="btn btn-default btn-icon-only" href="#" target="_blank" rel="noopener noreferrer" aria-label="Share on Bluesky">
                                            <span class="btn-icon">
                                                <span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" class="" width="20" height="20" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M407.8 294.7c-3.3-.4-6.7-.8-10-1.3 3.4 .4 6.7 .9 10 1.3zM288 227.1C261.9 176.4 190.9 81.9 124.9 35.3 61.6-9.4 37.5-1.7 21.6 5.5 3.3 13.8 0 41.9 0 58.4S9.1 194 15 213.9c19.5 65.7 89.1 87.9 153.2 80.7 3.3-.5 6.6-.9 10-1.4-3.3 .5-6.6 1-10 1.4-93.9 14-177.3 48.2-67.9 169.9 120.3 124.6 164.8-26.7 187.7-103.4 22.9 76.7 49.2 222.5 185.6 103.4 102.4-103.4 28.1-156-65.8-169.9-3.3-.4-6.7-.8-10-1.3 3.4 .4 6.7 .9 10 1.3 64.1 7.1 133.6-15.1 153.2-80.7 5.9-19.9 15-138.9 15-155.5s-3.3-44.7-21.6-52.9c-15.8-7.1-40-14.9-103.2 29.8-66.1 46.6-137.1 141.1-163.2 191.8z"></path></svg></span>
                                            </span>
                                        </a>
                                        <a class="btn btn-default btn-icon-only" href="#" target="_blank" rel="noopener noreferrer" aria-label="Share on Mastodon">
                                            <span class="btn-icon">
                                                <span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="" width="20" height="20" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M433 179.1c0-97.2-63.7-125.7-63.7-125.7-62.5-28.7-228.6-28.4-290.5 0 0 0-63.7 28.5-63.7 125.7 0 115.7-6.6 259.4 105.6 289.1 40.5 10.7 75.3 13 103.3 11.4 50.8-2.8 79.3-18.1 79.3-18.1l-1.7-36.9s-36.3 11.4-77.1 10.1c-40.4-1.4-83-4.4-89.6-54-.6-4.6-.9-9.3-.9-13.9 85.6 20.9 158.7 9.1 178.7 6.7 56.1-6.7 105-41.3 111.2-72.9 9.8-49.8 9-121.5 9-121.5zM357.9 304.3l-46.6 0 0-114.2c0-49.7-64-51.6-64 6.9l0 62.5-46.3 0 0-62.5c0-58.5-64-56.6-64-6.9l0 114.2-46.7 0c0-122.1-5.2-147.9 18.4-175 25.9-28.9 79.8-30.8 103.8 6.1l11.6 19.5 11.6-19.5c24.1-37.1 78.1-34.8 103.8-6.1 23.7 27.3 18.4 53 18.4 175l0 0z"></path></svg></span>
                                            </span>
                                        </a>
                                        <a class="btn btn-default btn-icon-only" href="#" target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
                                            <span class="btn-icon">
                                                <span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="" width="20" height="20" aria-hidden="true"><!--! Font Awesome Pro 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2025 Fonticons, Inc. --><path fill="currentColor" d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5l0-170.3-52.8 0 0-78.2 52.8 0 0-33.7c0-87.1 39.4-127.5 125-127.5 16.2 0 44.2 3.2 55.7 6.4l0 70.8c-6-.6-16.5-1-29.6-1-42 0-58.2 15.9-58.2 57.2l0 27.8 83.6 0-14.4 78.2-69.3 0 0 175.9C413.8 494.8 512 386.9 512 256z"></path></svg></span>
                                            </span>
                                        </a>
                                    </div>
                                </div>
<div class="blogpage-newsletter">
    <div class="blogpage-newsletter__logo">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 264.3 56.98">
            <path d="m81.66 26.46-2 23.16h-5.48l2-23.16h-5.76l.44-4.84h17l-.44 4.84zm18.56 10.84-1.04 12.32h-5.6l1.04-12.32-5.96-15.68h5.8l3.48 10.8 5.4-10.8h5.76zm27.88-6.76q-.24 2.64-.9 4.44c-.44 1.2-1.05 2.17-1.82 2.92s-1.73 1.28-2.88 1.6-2.49.48-4.04.48h-2.28l-.84 9.64h-5.48l2.44-28c.77-.05 1.59-.12 2.44-.2.72-.05 1.52-.1 2.4-.14s1.73-.06 2.56-.06c1.55 0 2.86.17 3.94.5s1.95.83 2.62 1.48 1.15 1.46 1.46 2.42.46 2.05.46 3.28c0 .27 0 .53-.02.8q-.015.405-.06.84m-5.56.28c.03-.21.04-.42.04-.62v-.62c0-1.17-.19-2.06-.56-2.66q-.555-.9-2.04-.9c-.85 0-1.51.04-1.96.12l-.64.12-.8 9h2.52c.93 0 1.71-.4 2.32-1.2s.99-1.88 1.12-3.24m27.27 4.48c-.21 2.45-.5 4.6-.86 6.44s-.92 3.37-1.68 4.6a7.15 7.15 0 0 1-3.06 2.76c-1.28.61-2.96.92-5.04.92-1.57 0-2.89-.21-3.96-.64s-1.92-1.06-2.56-1.9-1.1-1.89-1.38-3.14-.42-2.72-.42-4.4c0-1.41.08-2.96.24-4.64.21-2.35.5-4.4.86-6.16s.93-3.23 1.7-4.4 1.8-2.05 3.08-2.64 2.93-.88 4.96-.88c1.57 0 2.89.21 3.94.62s1.91 1.04 2.56 1.88 1.12 1.89 1.4 3.16.42 2.74.42 4.42q0 .915-.06 1.92c-.04.67-.09 1.36-.14 2.08m-5.6.2c.16-1.89.24-3.44.24-4.64 0-1.07-.06-1.94-.18-2.62s-.31-1.22-.58-1.62-.59-.68-.98-.84-.86-.24-1.42-.24c-.72 0-1.33.13-1.84.4s-.94.77-1.3 1.5-.66 1.75-.9 3.04-.45 2.97-.64 5.02c-.16 1.79-.24 3.32-.24 4.6 0 2.16.25 3.63.76 4.42s1.31 1.18 2.4 1.18c.72 0 1.33-.15 1.84-.46s.94-.85 1.3-1.62.67-1.81.92-3.12.46-2.97.62-5m23.04 4.6q0 2.685-.6 4.56c-.4 1.25-.97 2.27-1.72 3.06s-1.66 1.36-2.74 1.72-2.29.54-3.62.54c-.48 0-1.03-.03-1.64-.08s-1.2-.12-1.76-.2-1.05-.15-1.46-.22-.66-.11-.74-.14l.4-4.52c.24.05.55.12.92.2s.78.16 1.22.24.91.15 1.4.2.95.08 1.38.08c1.17 0 2.06-.43 2.66-1.3s.9-2.11.9-3.74c0-1.15-.21-1.97-.64-2.48s-1.17-.76-2.24-.76h-3.08l.36-4.36h2.68c1.25 0 2.16-.39 2.72-1.18s.84-1.9.84-3.34c0-.91-.19-1.58-.58-2.02s-1.03-.66-1.94-.66-1.75.07-2.6.22-1.59.29-2.2.42l.4-4.48c.11-.03.35-.07.72-.14s.82-.13 1.34-.2a36 36 0 0 1 1.64-.18c.57-.05 1.11-.08 1.62-.08 1.09 0 2.07.11 2.92.32s1.58.57 2.18 1.08 1.06 1.17 1.38 2 .48 1.85.48 3.08c0 .67-.05 1.38-.16 2.14s-.3 1.48-.58 2.16-.65 1.28-1.12 1.8-1.05.89-1.74 1.1c.96.29 1.7.85 2.22 1.66s.78 1.98.78 3.5"></path><path fill="#ff8700" d="M55.35 1.25c-.06-.02-.11-.03-.17-.04h-.07C53.99.96 52.76.76 51.5.62 32.88-1.84 18.22 3.79 17.6 4.03c-.01 0-.03.01-.04.02-4.35 1.56-7.46 3.35-9.24 5.31-.04.04-.07.08-.1.12-1.09 1.37-1.77 3.3-1.97 5.6-.24 2.71.05 6.17.82 10.07H2.3c-1.16 0-2.19.94-2.29 2.11s.76 2.11 1.92 2.11H21.2l3.72 13.39c.23.83.98 1.38 1.86 1.38h.08c.91-.03 1.76-.65 2.08-1.53l8.83-23.67 1.92 9.03c.19.89.96 1.5 1.89 1.5h8.78c-5.51 8.63-11.87 15.12-14.88 17.97-.26.24-.48.45-.67.62-.18.17-.36.33-.53.48l-.07.06s-.02.02-.03.02c-1.67 1.48-3.18 2.59-4.5 3.3-1.35.73-2.13.84-2.48.84-1 0-2.22-.63-3.54-1.82-.05-.05-.1-.09-.16-.13-.59-.53-4.99-4.7-8.82-15.84-.37-1.07-1.57-1.56-2.67-1.1-1.11.46-1.71 1.7-1.34 2.77 4.51 13.12 9.87 17.44 10.09 17.61 0 0 .02.01.03.02 2.02 1.79 4.05 2.69 6.04 2.69 1.35 0 2.9-.47 4.6-1.39 1.64-.88 3.45-2.21 5.39-3.93.01 0 .02-.02.03-.03l.06-.05.6-.54c.2-.18.44-.4.69-.64l.05-.05c4.18-3.96 14.59-14.67 20.87-28.47 1.28-2.61 2.33-5.41 3.03-8.04l.05-.17c.02-.08.04-.16.05-.24.45-1.78.74-3.38.87-4.89.22-2.48-.96-5.75-7.79-7.3Zm2.78 11.68s-.01.05-.02.08c0 .03-.01.05-.02.06-.63 2.39-1.58 4.9-2.76 7.3a75 75 0 0 1-2.47 4.89h-9.35l-3.06-14.41c-.19-.89-.96-1.5-1.89-1.5h-.01c-.94 0-1.81.63-2.15 1.53l-9.09 24.35-2.41-8.68c-.23-.83-.97-1.38-1.86-1.38H11.45c-.86-3.97-1.22-7.52-1-10.07.16-1.85.68-2.76.94-3.1 1.26-1.34 3.88-2.76 7.39-4.01l.15-.06c1.26-.47 14.92-5.31 31.7-3.1 1.17.13 2.26.3 3.28.52h.01s.02 0 .03.01c1.92.42 5.12 1.41 4.96 3.21-.11 1.31-.38 2.78-.8 4.38Zm132.81 15.58c0 .21-.01.52-.04.92s-.05.72-.08.96c-.11 1.39-.34 2.61-.7 3.66s-.88 1.92-1.56 2.6-1.53 1.19-2.56 1.54-2.26.52-3.7.52h-3.36l-.92 10.96h-3.48l2.44-28c.67-.05 1.37-.11 2.12-.16.64-.05 1.37-.09 2.18-.1s1.63-.02 2.46-.02c1.31 0 2.41.17 3.32.52s1.65.83 2.22 1.46.99 1.38 1.26 2.26.4 1.84.4 2.88m-3.68 1.64q.045-.435.06-.84c.01-.27.02-.53.02-.8 0-1.44-.25-2.51-.76-3.2s-1.37-1.04-2.6-1.04c-1.12 0-2.03.04-2.72.12-.4.05-.75.09-1.04.12l-1 11.28h3.76c.56 0 1.08-.09 1.56-.26s.91-.48 1.28-.92.69-1.02.94-1.74.42-1.63.5-2.72m14-.48-1.12 13.2c-.03.29-.05.57-.06.82s-.02.5-.02.74c0 .77.16 1.41.48 1.9s1.01.74 2.08.74c.77 0 1.43-.19 1.96-.56s.97-.85 1.3-1.44.58-1.22.74-1.9.27-1.33.32-1.94l.96-11.56h3.4l-1.72 20h-2.8l-.08-2.12a5.9 5.9 0 0 1-1.96 1.76c-.77.43-1.75.64-2.92.64-1.01 0-1.85-.13-2.5-.38s-1.17-.61-1.56-1.08-.66-1.04-.82-1.72-.24-1.45-.24-2.3c0-.32 0-.64.02-.96.01-.32.03-.67.06-1.04l1.08-12.8zm22.92 19.8c-.29.05-.64.12-1.04.2s-.87.12-1.4.12c-.37 0-.75-.06-1.12-.18s-.7-.32-.98-.6-.51-.66-.68-1.14-.26-1.08-.26-1.8c0-.13 0-.34.02-.62q.015-.42.06-.66l2.04-23.12h3.4l-1.96 22.52c-.03.27-.05.54-.08.82s-.04.46-.04.54c0 .48.09.82.26 1.02s.49.3.94.3c.21 0 .42-.03.62-.08s.35-.09.46-.12zm18.8-6.4c0 2.37-.57 4.11-1.72 5.22s-3 1.66-5.56 1.66c-1.15 0-2.11-.07-2.9-.2s-1.41-.27-1.86-.4l.28-2.92c.24.05.55.11.92.18s.78.13 1.22.2.91.13 1.4.18.98.08 1.46.08c.64 0 1.17-.12 1.58-.36s.74-.54.98-.9.41-.75.5-1.16.14-.81.14-1.18c0-.72-.17-1.26-.5-1.62s-.93-.65-1.78-.86c-1.84-.43-3.16-1.07-3.96-1.94s-1.2-1.9-1.2-3.1c0-2.4.63-4.09 1.9-5.08s3.02-1.48 5.26-1.48c.99 0 1.86.07 2.62.22s1.33.27 1.7.38l-.24 2.92-.96-.24c-.32-.08-.65-.15-1-.2s-.73-.1-1.14-.14-.89-.06-1.42-.06c-.64 0-1.17.09-1.58.28s-.74.43-.98.74-.41.65-.5 1.04-.14.78-.14 1.18c0 .64.19 1.14.56 1.5q.555.54 1.8.78c1.87.37 3.19 1.01 3.96 1.9s1.16 2.02 1.16 3.38m21.32-8.2c0 2.35-.71 4.04-2.12 5.08s-3.31 1.56-5.68 1.56c-.53 0-1.02-.01-1.46-.04q-.66-.045-1.5-.12v1.44c0 .91.09 1.65.26 2.22s.4 1.01.68 1.3.59.49.94.6.71.16 1.08.16q1.965 0 3.24-.24c.85-.16 1.59-.31 2.2-.44l-.28 2.88c-.32.08-.69.17-1.12.26s-.87.17-1.32.22-.9.1-1.34.14-.85.06-1.22.06c-.96 0-1.83-.09-2.62-.28q-1.185-.285-2.04-1.08c-.57-.53-1.02-1.29-1.34-2.26s-.48-2.25-.48-3.82c0-2.4.18-4.43.54-6.1s.89-3.02 1.58-4.06 1.54-1.79 2.54-2.26 2.13-.7 3.38-.7c1.12 0 2.07.15 2.84.46s1.4.72 1.88 1.24.83 1.11 1.04 1.76.32 1.33.32 2.02m-6.12-2.64c-.59 0-1.13.11-1.62.32s-.93.57-1.3 1.06-.69 1.15-.94 1.96-.45 1.82-.58 3.02c.4.05.77.09 1.1.1s.69.02 1.06.02c1.87 0 3.2-.28 4-.84s1.2-1.51 1.2-2.84q0-.555-.12-1.08a2.1 2.1 0 0 0-.44-.9c-.21-.25-.51-.45-.88-.6s-.87-.22-1.48-.22"></path>
        </svg>
    </div>
    <p>The Official <strong>Newsletter</strong> - subscribe now and never miss an update.</p>
    <a class="btn btn-primary" href="#">Subscribe</a>
</div>
                            </div>
                        </aside>
`,
};

export const Tags = {
    name: "Tags",
    render: () => `
<div class="col-md-8 blogcontainer-main">
        <div id="c1816" class=" frame frame-default frame-type-blog_tag frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
            <header class="blogarchiveheader blogarchiveheader--tags">
                <h1 class="blogarchiveheader__title"><span class="blogarchiveheader__titletext">Tags</span></h1>
            </header>
            <div class="bloglist bloglist--tags">
<div class="bloglist__item bloglist__item--tag" data-blog-tag="160">
    <h2 class="bloglist__title">
        <a class="btn btn-default" href="#">Accessibility</a>
    </h2>
</div>
<div class="bloglist__item bloglist__item--tag" data-blog-tag="12">
    <h2 class="bloglist__title">
        <a class="btn btn-default" href="#">Add-on</a>
    </h2>
</div>
<div class="bloglist__item bloglist__item--tag" data-blog-tag="137">
    <h2 class="bloglist__title">
        <a class="btn btn-default" href="#">Admin</a>
    </h2>
</div>
<div class="bloglist__item bloglist__item--tag" data-blog-tag="125">
    <h2 class="bloglist__title">
        <a class="btn btn-default" href="#">AdWords</a>
    </h2>
</div>
<div class="bloglist__item bloglist__item--tag" data-blog-tag="134">
    <h2 class="bloglist__title">
        <a class="btn btn-default" href="#">AI</a>
    </h2>
</div>
<div class="bloglist__item bloglist__item--tag" data-blog-tag="132">
    <h2 class="bloglist__title">
        <a class="btn btn-default" href="#">Aimeos</a>
    </h2>
</div>
            </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
`,
};
