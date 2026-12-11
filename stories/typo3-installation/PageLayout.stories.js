import { asset } from '../helpers.js';

export default {
    title: "TYPO3 installation/Page layout",
    parameters: {
        docs: { description: { component: "The frame of every Hottie page as hottie_theme renders it: the navbar with its flyout teasers, the footer with the menus of the sites, and the page header of a content page. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css` and `site.css`." } },
        layout: 'fullscreen',
    },
};

export const Navbar = {
    name: "Navbar",
    render: () => `
<header class="page-header">
    <typo3-universe active="typo3-com" menu="[
            {
                &quot;id&quot;: &quot;typo3-com&quot;,
                &quot;type&quot;: &quot;tab&quot;,
                &quot;label&quot;: &quot;TYPO3&quot;,
                &quot;href&quot;: &quot;https://com.site-typo3.ddev.site/&quot;
            },
            {
                &quot;id&quot;: &quot;typo3-community&quot;,
                &quot;type&quot;: &quot;tab&quot;,
                &quot;label&quot;: &quot;Community&quot;,
                &quot;href&quot;: &quot;https://community.site-typo3.ddev.site/&quot;
            },
            {
                &quot;id&quot;: &quot;typo3-org&quot;,
                &quot;type&quot;: &quot;tab&quot;,
                &quot;label&quot;: &quot;Project&quot;,
                &quot;href&quot;: &quot;https://org.site-typo3.ddev.site/&quot;
            },
            {
                &quot;id&quot;: &quot;typo3-news&quot;,
                &quot;type&quot;: &quot;tab&quot;,
                &quot;label&quot;: &quot;News &amp; Events&quot;,
                &quot;href&quot;: &quot;https://news.site-typo3.ddev.site/&quot;
            },
            {
                &quot;id&quot;: &quot;spacer-1&quot;,
                &quot;type&quot;: &quot;spacer&quot;
            },
            {
                &quot;id&quot;: &quot;extensions&quot;,
                &quot;type&quot;: &quot;link&quot;,
                &quot;label&quot;: &quot;Extensions&quot;,
                &quot;href&quot;: &quot;https://extensions.typo3.org/&quot;
            },
            {
                &quot;id&quot;: &quot;documentation&quot;,
                &quot;type&quot;: &quot;link&quot;,
                &quot;label&quot;: &quot;Documentation&quot;,
                &quot;href&quot;: &quot;https://docs.typo3.org/&quot;
            },
            {
                &quot;id&quot;: &quot;shop&quot;,
                &quot;type&quot;: &quot;link&quot;,
                &quot;label&quot;: &quot;Shop&quot;,
                &quot;href&quot;: &quot;https://shop.typo3.com/&quot;
            },
            {
                &quot;id&quot;: &quot;mytypo3&quot;,
                &quot;type&quot;: &quot;link&quot;,
                &quot;label&quot;: &quot;My TYPO3&quot;,
                &quot;href&quot;: &quot;https://my.typo3.org/&quot;
            },
            {
                &quot;id&quot;: &quot;/download&quot;,
                &quot;type&quot;: &quot;link&quot;,
                &quot;label&quot;: &quot;Get TYPO3&quot;,
                &quot;href&quot;: &quot;https://get.typo3.org/&quot;,
                &quot;icon&quot;: &quot;&lt;svg xmlns=\\&quot;http://www.w3.org/2000/svg\\&quot; width=\\&quot;16\\&quot; height=\\&quot;16\\&quot; viewBox=\\&quot;0 0 16 16\\&quot;&gt;&lt;g fill=\\&quot;currentColor\\&quot;&gt;&lt;path d=\\&quot;M14.5 9h-3.973l-.874 1H14v3H2v-3h4.346l-.873-1H1.5a.5.5 0 0 0-.5.5v4a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 0-.5-.5z\\&quot;/&gt;&lt;path d=\\&quot;M10 11h1v1h-1zM12 11h1v1h-1zM11.27 6H4.73a.25.25 0 0 0-.188.414l3.27 3.743a.244.244 0 0 0 .377 0l3.27-3.743A.25.25 0 0 0 11.27 6z\\&quot;/&gt;&lt;path d=\\&quot;M7 2h2v4H7z\\&quot;/&gt;&lt;/g&gt;&lt;/svg&gt;&quot;
            }
        ]" preview="">
        <div style="display: block; height: 44px; background-color: #313131;"></div>
    </typo3-universe>
<nav class="navbar navbar-mainnavigation navbar-flyout navbar-light bg-white navbar-breakpoint-lg" aria-label="Main navigation">
    <div class="container">
        <a class="navbar-brand" href="#">
            <img src="${asset('images/logo.svg')}" alt="TYPO3 Logo – Open Source CMS" width="110" height="30">
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainnavigation" aria-controls="mainnavigation" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainnavigation">
                <ul class="navbar-nav">
                                    <li class="nav-item dropdown nav-flyout">
                                        <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
                                            <span class="nav-item-label">TYPO3 CMS</span>
                                        </a>
                                                <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-label="TYPO3 CMS">
                                                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m4 6 4 4 4-4"></path></svg>
                                                </button>
    <div class="dropdown-menu flyout-menu">
        <div class="container">
            <div class="flyout">
                <div class="flyout-nav">
                    <div class="flyout-title">TYPO3 CMS</div>
                    <ul class="flyout-items">
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">What is TYPO3?</span>
                                            <span class="flyout-item-subtitle">Fast. Scalable. Secure.</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Why TYPO3?</span>
                                            <span class="flyout-item-subtitle">One Platform. Limitless Experiences</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Development Roadmap</span>
                                            <span class="flyout-item-subtitle">Release Info &amp; PHP Support</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item" target="_blank">
                                            <span class="flyout-item-title">Core Development</span>
                                            <span class="flyout-item-subtitle">The Team Behind the Core</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item" target="_blank">
                                            <span class="flyout-item-title">Getting Started</span>
                                            <span class="flyout-item-subtitle">Introduction &amp; Core Concepts</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Release Materials</span>
                                            <span class="flyout-item-subtitle">Release Updates and More.</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">The Brand</span>
                                            <span class="flyout-item-subtitle">Logo, Trademark, and Style Guide</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">The TYPO3 Story</span>
                                            <span class="flyout-item-subtitle">Est. 1997</span>
                                        </a>
                                    </li>
                    </ul>
                </div>
                    <div class="flyout-teaser">
                                    <a href="#" aria-hidden="true" tabindex="-1">
                                        <img src="${asset('images/placeholder.png')}" width="300" height="182" alt="" title="TYPO3 v14 LTS—The Next Generation">
                                    </a>
                            <div><p>Latest Release</p>
<h2><span>TYPO3 v14 LTS—The Next Generation</span></h2>
<p>We are thrilled to announce TYPO3 v14 LTS, our latest flagship release and a major milestone in TYPO3's evolution.</p>
<p><a href="#" target="_blank" class="btn btn-default">Read more</a></p></div>
                    </div>
            </div>
        </div>
    </div>
                                    </li>
                                    <li class="nav-item dropdown nav-flyout">
                                        <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
                                            <span class="nav-item-label">Case Studies</span>
                                        </a>
                                                <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-label="Case Studies">
                                                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m4 6 4 4 4-4"></path></svg>
                                                </button>
    <div class="dropdown-menu flyout-menu">
        <div class="container">
            <div class="flyout">
                <div class="flyout-nav">
                    <div class="flyout-title">Case Studies</div>
                    <ul class="flyout-items">
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Project Migration</span>
                                            <span class="flyout-item-subtitle">Move to TYPO3 with minimal disruption</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Project Relaunch</span>
                                            <span class="flyout-item-subtitle">Deliver modern digital experiences</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Project Launch</span>
                                            <span class="flyout-item-subtitle">Built for scale, designed for growth</span>
                                        </a>
                                    </li>
                    </ul>
                </div>
                    <div class="flyout-teaser">
                                    <a href="#" aria-hidden="true" tabindex="-1">
                                        <img src="${asset('images/placeholder.png')}" width="300" height="93" alt="">
                                    </a>
                            <div><h3 style="margin-left:auto;">TYPO3 Case Studies</h3>
<p>Explore real-world TYPO3 projects from organizations of all sizes and sectors. Filter by focus area, industry, or partner agency to find examples relevant to your needs.</p>
<p><a href="#" class="btn btn-default">Learn more</a></p></div>
                    </div>
            </div>
        </div>
    </div>
                                    </li>
                                    <li class="nav-item dropdown nav-flyout">
                                        <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
                                            <span class="nav-item-label">Products &amp; Services</span>
                                        </a>
                                                <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-label="Products &amp; Services">
                                                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m4 6 4 4 4-4"></path></svg>
                                                </button>
    <div class="dropdown-menu flyout-menu">
        <div class="container">
            <div class="flyout">
                <div class="flyout-nav">
                    <div class="flyout-title">Products &amp; Services</div>
                    <ul class="flyout-items">
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">TYPO3 Suite</span>
                                            <span class="flyout-item-subtitle">Early Access to What’s Next</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">TYPO3 Analytics</span>
                                            <span class="flyout-item-subtitle">Cookieless Tracking Extension</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Extended Long Term Support</span>
                                            <span class="flyout-item-subtitle">Stay Secure Beyond Upgrades</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Certifications</span>
                                            <span class="flyout-item-subtitle">Officially Prove Your Skills</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Official Integrations &amp; Services</span>
                                            <span class="flyout-item-subtitle">Trusted Partner Solutions</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Official Training</span>
                                            <span class="flyout-item-subtitle">Learn From the Source</span>
                                        </a>
                                    </li>
                    </ul>
                </div>
                    <div class="flyout-teaser">
                            <img src="${asset('images/placeholder.png')}" width="300" height="169" alt="">
                            <div><h3>Officially prove your skills</h3>
<p>Earn globally recognized TYPO3 certifications to validate your expertise. Showcase your skills, boost your credibility, and stand out in the professional web development community.</p>
<p><a href="#" class="btn btn-primary">Explore certifications</a></p></div>
                    </div>
            </div>
        </div>
    </div>
                                    </li>
                                    <li class="nav-item dropdown nav-flyout">
                                        <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
                                            <span class="nav-item-label">Solutions</span>
                                        </a>
                                                <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-label="Solutions">
                                                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m4 6 4 4 4-4"></path></svg>
                                                </button>
    <div class="dropdown-menu flyout-menu">
        <div class="container">
            <div class="flyout">
                <div class="flyout-nav">
                    <div class="flyout-title">Solutions</div>
                    <ul class="flyout-items">
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Industries</span>
                                            <span class="flyout-item-subtitle">Powering Every Industry</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Use Cases</span>
                                            <span class="flyout-item-subtitle">TYPO3 in Action</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Official Integrations &amp; Services</span>
                                            <span class="flyout-item-subtitle">Trusted Partner Solutions</span>
                                        </a>
                                    </li>
                    </ul>
                </div>
                    <div class="flyout-teaser">
                                    <a href="#" aria-hidden="true" tabindex="-1">
                                        <img src="${asset('images/placeholder.png')}" width="300" height="149" alt="">
                                    </a>
                            <div><h3 style="margin-left:auto;">TYPO3 Analytics</h3>
<p>Cookieless tracking, at your fingertips. Website performance analytics. Directly in your TYPO3 backend.</p>
<p><a href="#" target="_blank" class="btn btn-default">Learn more</a></p></div>
                    </div>
            </div>
        </div>
    </div>
                                    </li>
                                    <li class="nav-item dropdown nav-flyout">
                                        <a href="#" class="nav-link dropdown-toggle" aria-expanded="false">
                                            <span class="nav-item-label">Partners</span>
                                        </a>
                                                <button type="button" class="nav-dropdown-toggle" aria-expanded="false" aria-label="Partners">
                                                    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m4 6 4 4 4-4"></path></svg>
                                                </button>
    <div class="dropdown-menu flyout-menu">
        <div class="container">
            <div class="flyout">
                <div class="flyout-nav">
                    <div class="flyout-title">Partners</div>
                    <ul class="flyout-items">
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Official TYPO3 Partners</span>
                                            <span class="flyout-item-subtitle">Get the Most Out of TYPO3</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">Find Your TYPO3 Agency</span>
                                            <span class="flyout-item-subtitle">Find Your Perfect TYPO3 Match</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#" class="flyout-item">
                                            <span class="flyout-item-title">The TYPO3 Partner Program</span>
                                            <span class="flyout-item-subtitle">Unlocking Success, Together.</span>
                                        </a>
                                    </li>
                    </ul>
                </div>
                    <div class="flyout-teaser">
                                    <a href="#" aria-hidden="true" tabindex="-1">
                                        <img src="${asset('images/placeholder.png')}" width="300" height="169" alt="">
                                    </a>
                            <div><h3>TYPO3 Agency Search</h3>
<p>Find the perfect TYPO3 agency &amp; expert for your project.</p>
<p><a href="#" class="btn btn-default">Find my TYPO3 match</a></p></div>
                    </div>
            </div>
        </div>
    </div>
                                    </li>
                <li class="nav-item dropdown navbar-more" hidden="">
                <button type="button" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                    <span aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg class="icon-color" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><g fill="currentColor"><path d="M7 8.5v-1c0-.3.2-.5.5-.5h1c.3 0 .5.2.5.5v1c0 .3-.2.5-.5.5h-1c-.3 0-.5-.2-.5-.5M12 8.5v-1c0-.3.2-.5.5-.5h1c.3 0 .5.2.5.5v1c0 .3-.2.5-.5.5h-1c-.3 0-.5-.2-.5-.5M2 8.5v-1c0-.3.2-.5.5-.5h1c.3 0 .5.2.5.5v1c0 .3-.2.5-.5.5h-1c-.3 0-.5-.2-.5-.5"></path></g></svg></span></span></span>
                    <span class="nav-item-label">More</span>
                </button>
                <div class="dropdown-menu"></div>
            </li></ul>
    <ul class="navbar-nav">
                <li class="nav-item">
                    <a href="#" class="btn btn-default">
                        <span class="nav-item-label">Contact Us</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="btn btn-primary">
                        <span class="nav-item-label">Download v14</span>
                    </a>
                </li>
    </ul>
        </div>
        <template class="navbar-more-template">
            <li class="nav-item dropdown navbar-more">
                <button type="button" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                    <span aria-hidden="true"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg class="icon-color" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><g fill="currentColor"><path d="M7 8.5v-1c0-.3.2-.5.5-.5h1c.3 0 .5.2.5.5v1c0 .3-.2.5-.5.5h-1c-.3 0-.5-.2-.5-.5M12 8.5v-1c0-.3.2-.5.5-.5h1c.3 0 .5.2.5.5v1c0 .3-.2.5-.5.5h-1c-.3 0-.5-.2-.5-.5M2 8.5v-1c0-.3.2-.5.5-.5h1c.3 0 .5.2.5.5v1c0 .3-.2.5-.5.5h-1c-.3 0-.5-.2-.5-.5"></path></g></svg></span></span></span>
                    <span class="nav-item-label">More</span>
                </button>
                <div class="dropdown-menu"></div>
            </li>
        </template>
    </div>
</nav>
    </header>
`,
};

export const Footer = {
    name: "Footer",
    render: () => `
<footer id="page-footer" class="page-footer">
<div class="frame frame-layout-default frame-size-default frame-height-auto frame-background-darker frame-no-backgroundimage frame-space-before-none frame-space-after-none">
    <div class="frame-group-container frame-group-container-default">
        <div class="frame-group-inner">
            <div class="frame-container frame-container-default">
                <div class="frame-inner">
                    <div class="page-footer-nav">
                        <div class="page-footer-brand">
                            <a href="#">
                                <img src="${asset('images/logo.svg')}" alt="TYPO3 Logo – Open Source CMS" width="110" height="30">
                            </a>
                        </div>
    <div class="page-footer-nav-column">
            <a class="page-footer-nav-title" href="#">TYPO3 CMS</a>
            <ul class="page-footer-nav-list">
                        <li><a href="#">What is TYPO3?</a></li>
                        <li><a href="#">Why TYPO3?</a></li>
                        <li><a href="#">Development Roadmap</a></li>
                        <li><a href="#" target="_blank">Core Development</a></li>
                        <li><a href="#" target="_blank">Getting Started</a></li>
                        <li><a href="#">Release Materials</a></li>
                        <li><a href="#">The Brand</a></li>
                        <li><a href="#">The TYPO3 Story</a></li>
            </ul>
    </div>
    <div class="page-footer-nav-column">
            <a class="page-footer-nav-title" href="#">Case Studies</a>
            <ul class="page-footer-nav-list">
                        <li><a href="#">Project Migration</a></li>
                        <li><a href="#">Project Relaunch</a></li>
                        <li><a href="#">Project Launch</a></li>
            </ul>
    </div>
    <div class="page-footer-nav-column">
            <a class="page-footer-nav-title" href="#">Products &amp; Services</a>
            <ul class="page-footer-nav-list">
                        <li><a href="#">TYPO3 Suite</a></li>
                        <li><a href="#">TYPO3 Analytics</a></li>
                        <li><a href="#">Extended Long Term Support</a></li>
                        <li><a href="#">Certifications</a></li>
                        <li><a href="#">Official Integrations &amp; Services</a></li>
                        <li><a href="#">Official Training</a></li>
            </ul>
    </div>
    <div class="page-footer-nav-column">
            <a class="page-footer-nav-title" href="#">Solutions</a>
            <ul class="page-footer-nav-list">
                        <li><a href="#">Industries</a></li>
                        <li><a href="#">Use Cases</a></li>
                        <li><a href="#">Official Integrations &amp; Services</a></li>
            </ul>
    </div>
    <div class="page-footer-nav-column">
            <a class="page-footer-nav-title" href="#">Partners</a>
            <ul class="page-footer-nav-list">
                        <li><a href="#">Official TYPO3 Partners</a></li>
                        <li><a href="#">Find Your TYPO3 Agency</a></li>
                        <li><a href="#">The TYPO3 Partner Program</a></li>
            </ul>
    </div>
    <div class="page-footer-nav-column">
            <a class="page-footer-nav-title" href="#">About</a>
            <ul class="page-footer-nav-list">
                        <li><a href="#">TYPO3 GmbH</a></li>
                        <li><a href="#">Who is TYPO3</a></li>
                        <li><a href="#">Jobs</a></li>
            </ul>
    </div>
                    </div>
                    <div class="page-footer-nav page-footer-universe">
                        <h2 class="page-footer-nav-title">TYPO3 Universe</h2>
    <div class="page-footer-nav-column">
            <a class="page-footer-nav-title" href="#">Community</a>
            <ul class="page-footer-nav-list">
                        <li><a href="#">Community</a></li>
                        <li><a href="#">Meet</a></li>
                        <li><a href="#">Get help</a></li>
                        <li><a href="#">Contribute</a></li>
            </ul>
    </div>
    <div class="page-footer-nav-column">
            <a class="page-footer-nav-title" href="#">Project</a>
            <ul class="page-footer-nav-list">
                        <li><a href="#">Project</a></li>
                        <li><a href="#">TYPO3 Association</a></li>
                        <li><a href="#">TYPO3 Company</a></li>
                        <li><a href="#">Governance &amp; Values</a></li>
                        <li><a href="#">Strategic Collaboration</a></li>
            </ul>
    </div>
    <div class="page-footer-nav-column">
            <a class="page-footer-nav-title" href="#">News &amp; Events</a>
            <ul class="page-footer-nav-list">
                        <li><a href="#">News &amp; Events Hub</a></li>
                        <li><a href="#">Categories</a></li>
                        <li><a href="#">Events</a></li>
                        <li><a href="#">Newsletter</a></li>
            </ul>
    </div>
    <div class="page-footer-nav-column">
            <span class="page-footer-nav-title">More</span>
            <ul class="page-footer-nav-list">
                        <li><a href="#">Extensions</a></li>
                        <li><a href="#">Documentation</a></li>
                        <li><a href="#">My TYPO3</a></li>
                        <li><a href="#">Get TYPO3</a></li>
            </ul>
    </div>
                    </div>
                        <ul class="page-footer-social">
                                <li>
                                    <a class="page-footer-social-link" href="#" title="LinkedIn" target="_blank" rel="noopener noreferrer">
                                        <span class="icon icon-size-auto"><span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="" width="24" height="24" aria-hidden="true"><g fill="currentColor"><path d="M15 2v12c0 .6-.5 1-1 1H2c-.6 0-1-.5-1-1V2c0-.6.5-1 1-1h12c.5 0 1 .5 1 1zM5.1 6.4h-2V13h2.1V6.4zm.2-2.3c0-.7-.5-1.2-1.2-1.2s-1.2.5-1.2 1.2.5 1.2 1.2 1.2c.6 0 1.2-.5 1.2-1.2zm7.6 4.8c0-2-1.3-2.8-2.5-2.8-.8 0-1.6.4-2.1 1.1v-.8H6.4V13h2.1V9.4C8.3 8.7 8.9 8 9.6 8h.1c.7 0 1.1.4 1.1 1.4v3.5h2.1v-4z"></path></g></svg></span></span>
                                    </a>
                                </li>
                                <li>
                                    <a class="page-footer-social-link" href="#" title="Instagram" target="_blank" rel="noopener noreferrer">
                                        <span class="icon icon-size-auto"><span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="" width="24" height="24" aria-hidden="true"><g fill="currentColor"><path d="M8 2.261c1.869 0 2.09.007 2.829.041.682.031 1.053.145 1.3.241.327.127.56.279.805.524s.397.478.524.805c.096.247.21.617.241 1.3.033.738.04.959.04 2.828s-.007 2.09-.041 2.829c-.031.682-.145 1.053-.241 1.3-.127.327-.279.56-.524.805a2.168 2.168 0 0 1-.805.524c-.247.096-.617.21-1.3.241-.737.033-.959.04-2.828.04s-2.091-.007-2.829-.041c-.682-.031-1.053-.145-1.3-.241a2.168 2.168 0 0 1-.805-.524 2.168 2.168 0 0 1-.524-.805c-.096-.247-.21-.617-.241-1.3-.033-.738-.04-.959-.04-2.828s.007-2.09.041-2.829c.031-.682.145-1.053.241-1.3.127-.327.279-.56.524-.805.245-.244.478-.396.805-.523.247-.096.617-.21 1.3-.241.738-.034.959-.041 2.828-.041M8 1c-1.901 0-2.139.008-2.886.042-.745.034-1.254.152-1.699.325-.46.179-.851.418-1.24.807-.389.389-.629.78-.807 1.24-.174.446-.292.955-.326 1.7C1.008 5.861 1 6.099 1 8c0 1.901.008 2.139.042 2.886.034.745.152 1.254.325 1.699.179.46.418.851.807 1.24.389.389.78.629 1.24.807.445.173.954.291 1.699.325.748.035.986.043 2.887.043s2.139-.008 2.886-.042c.745-.034 1.254-.152 1.699-.325.46-.179.851-.418 1.24-.807.389-.389.629-.78.807-1.24.173-.445.291-.954.325-1.699.035-.748.043-.986.043-2.887s-.008-2.139-.042-2.886c-.034-.745-.152-1.254-.325-1.699a3.435 3.435 0 0 0-.807-1.24 3.422 3.422 0 0 0-1.24-.807c-.445-.173-.954-.291-1.699-.325C10.139 1.008 9.901 1 8 1z"></path><path d="M8 4.405a3.596 3.596 0 1 0 .001 7.191A3.596 3.596 0 0 0 8 4.405zm0 5.928a2.333 2.333 0 1 1 0-4.666 2.333 2.333 0 0 1 0 4.666z"></path><circle cx="11.737" cy="4.263" r=".84"></circle></g></svg></span></span>
                                    </a>
                                </li>
                                <li>
                                    <a class="page-footer-social-link" href="#" title="Bluesky" target="_blank" rel="noopener noreferrer">
                                        <span class="icon icon-size-auto"><span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="" width="24" height="24" aria-hidden="true"><g fill="currentColor"><path d="M4.034 2.67C5.64 3.874 7.367 6.316 8 7.628c.633-1.309 2.36-3.751 3.966-4.956C13.124 1.8 15 1.13 15 3.27c0 .426-.245 3.589-.388 4.103-.5 1.782-2.321 2.239-3.941 1.961 2.83.482 3.55 2.077 1.994 3.672-2.954 3.031-4.244-.759-4.574-1.73-.047-.135-.072-.214-.091-.214s-.044.082-.09.214c-.33.971-1.624 4.761-4.575 1.73-1.554-1.595-.836-3.19 1.994-3.672-1.62.278-3.44-.179-3.938-1.964C1.245 6.857 1 3.694 1 3.268c0-2.14 1.876-1.47 3.034-.6v.003Z"></path></g></svg></span></span>
                                    </a>
                                </li>
                                <li>
                                    <a class="page-footer-social-link" href="#" title="Mastodon" target="_blank" rel="noopener noreferrer">
                                        <span class="icon icon-size-auto"><span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="" width="24" height="24" aria-hidden="true"><g fill="currentColor"><path d="M14.587 4.1c-.204-1.505-1.53-2.69-3.1-2.92C11.22 1.141 10.216 1 7.89 1h-.018c-2.327 0-2.826.141-3.091.18-1.528.223-2.922 1.289-3.26 2.81-.164.75-.181 1.581-.15 2.344.042 1.093.05 2.184.151 3.273.07.723.19 1.44.362 2.147.322 1.304 1.624 2.39 2.9 2.832a7.858 7.858 0 0 0 4.242.222c.155-.036.308-.077.46-.124.341-.108.742-.228 1.037-.44a.033.033 0 0 0 .013-.025v-1.055a.031.031 0 0 0-.024-.03.032.032 0 0 0-.014 0 11.88 11.88 0 0 1-2.753.319c-1.596 0-2.025-.75-2.148-1.061a3.257 3.257 0 0 1-.186-.836.03.03 0 0 1 .024-.032h.014c.887.212 1.796.319 2.708.319.22 0 .438 0 .658-.006.917-.025 1.884-.072 2.787-.246l.064-.014c1.424-.27 2.779-1.12 2.917-3.269.005-.085.018-.886.018-.974 0-.299.097-2.117-.015-3.235zm-2.19 5.363h-1.498V5.836c0-.764-.322-1.153-.976-1.153-.72 0-1.08.46-1.08 1.37V8.04H7.355V6.054c0-.91-.36-1.371-1.08-1.371-.65 0-.975.39-.976 1.153v3.627H3.803V5.726c0-.764.197-1.37.591-1.82.407-.449.94-.679 1.602-.679.767 0 1.346.292 1.732.874l.372.618.373-.618c.386-.582.965-.874 1.73-.874.662 0 1.195.23 1.603.679.394.45.591 1.056.591 1.82v3.737z"></path></g></svg></span></span>
                                    </a>
                                </li>
                                <li>
                                    <a class="page-footer-social-link" href="#" title="Facebook" target="_blank" rel="noopener noreferrer">
                                        <span class="icon icon-size-auto"><span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="" width="24" height="24" aria-hidden="true"><g fill="currentColor"><path d="M15 8c0-3.9-3.1-7-7-7S1 4.1 1 8c0 3.5 2.6 6.4 5.9 6.9V10H5.1V8h1.8V6.5c0-1.8 1-2.7 2.6-2.7.8 0 1.6.1 1.6.1v1.7h-.9c-.9 0-1.1.5-1.1 1.1V8H11l-.3 2H9.1v4.9c3.3-.5 5.9-3.4 5.9-6.9z"></path></g></svg></span></span>
                                    </a>
                                </li>
                                <li>
                                    <a class="page-footer-social-link" href="#" title="YouTube" target="_blank" rel="noopener noreferrer">
                                        <span class="icon icon-size-auto"><span class="icon-markup"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="" width="24" height="24" aria-hidden="true"><g fill="currentColor"><path d="M14.7 4.6c-.2-.6-.6-1.1-1.2-1.2-1.1-.3-5.5-.3-5.5-.3s-4.4 0-5.5.3c-.6.2-1 .6-1.2 1.2C1 5.7 1 8 1 8s0 2.3.3 3.4c.2.6.6 1.1 1.2 1.2 1.1.3 5.5.3 5.5.3s4.4 0 5.5-.3c.6-.2 1.1-.6 1.2-1.2.3-1.1.3-3.4.3-3.4s0-2.3-.3-3.4zm-8.1 5.5V5.9L10.2 8l-3.6 2.1z"></path></g></svg></span></span>
                                    </a>
                                </li>
                        </ul>
                    <div class="page-footer-meta">
                        <div class="page-footer-copyright">
                            <span>© 2026 TYPO3 GmbH.</span>
                        </div>
                        <div class="page-footer-menu">
                                <ul class="navbar-nav">
                                        <li class="nav-item"><a class="nav-link" href="#">Privacy Policy</a></li>
                                        <li class="nav-item"><a class="nav-link" href="#" target="_blank">Feedback</a></li>
                                        <li class="nav-item"><a class="nav-link" href="#">Legal Notice</a></li>
                                        <li class="nav-item"><a class="nav-link" href="#">Terms &amp; Conditions</a></li>
                                </ul>
                        </div>
                        <div class="page-footer-licenses">
    <a data-bs-toggle="collapse" href="#collapseFileLicences" role="button" aria-expanded="false" aria-controls="collapseFileLicences">Media Licenses</a>
    <div class="file-licenses collapse pt-4" id="collapseFileLicences">
        <h5>Media Licenses</h5>
                <hr>
                <div class="file-license d-flex flex-column flex-sm-row gap-3 align-items-sm-center">
                    <div class="thumbnail flex-shrink-0">
                        <img src="${asset('images/placeholder.png')}" width="200" height="121" alt="Graphic for TYPO3 v14 LTS on a purple pixel-style background, featuring a large TYPO3 logo, a pixel-art submarine on the left, and the slogan ‘The Next Generation’." title="TYPO3 v14 LTS—The Next Generation">
                    </div>
                    <div class="license flex-grow-1">
                            TYPO3 GmbH
                                    <a href="#" target="_blank" rel="noreferrer license" class="text-decoration-underline link-underline-primary">
                                        (CC BY 4.0)
                                    </a>
                    </div>
                </div>
    </div>
                        </div>
                    </div>
                    <div class="page-footer-extra">
                        <a class="page-footer-badge" href="#" title="Verified DPG" target="_blank" rel="noopener">
                            <img src="${asset('images/placeholder.png')}" alt="Verified DPG" width="64" height="32">
                            <span>Open. Sustainable. A Digital Public Good.</span>
                        </a>
                            <div class="dropdown dropup">
                                <button class="btn btn-lighter dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Language
                                </button>
                                <div class="dropdown-menu">
                                            <a class="dropdown-item active" href="#" hreflang="en-US" aria-current="page">
                                                <span class="nav-item-label">English</span>
                                            </a>
                                            <a class="dropdown-item" href="#" hreflang="de-DE">
                                                <span class="nav-item-label">Deutsch</span>
                                            </a>
                                            <a class="dropdown-item" href="#" hreflang="nl-NL">
                                                <span class="nav-item-label">Dutch</span>
                                            </a>
                                            <a class="dropdown-item" href="#" hreflang="fr-FR">
                                                <span class="nav-item-label">French</span>
                                            </a>
                                </div>
                            </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
    </footer>
`,
};

export const PageHeader = {
    name: "Page header",
    render: () => `
<header class="page-intro">
            <h1 class="page-intro-title">TYPO3 Association General Assembly 2024</h1>
            <p class="page-intro-subtitle h1-light">18 April 2024 —&nbsp;Zürich, Switzerland</p>
    </header>
`,
};
