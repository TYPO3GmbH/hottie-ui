import { asset } from '../helpers.js';

export default {
    title: "TYPO3 installation/Members",
    parameters: {
        docs: { description: { component: "The member directory and the logo wall of the TYPO3 Association (EXT:t3o-membership). Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css` and `site.css`." } },
    },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
};

export const MemberCards = {
    name: "Member cards",
    render: () => `
<div class="member-grid card-grid" data-grid-columns="3">
        <div class="card">
    <div class="card-img-top">
                <img class="logo" style="max-height: 66px;" loading="lazy" alt="+Pluswerk AG" src="${asset('images/placeholder.png')}" width="869" height="156">
    </div>
<div class="card-body">
    <div class="card-body__content d-flex flex-column gap-1">
        <div class="card-title  mb-0">
                    +Pluswerk AG
        </div>
    </div>
</div>
    <div class="card-footer">
        <div class="member-badges">
<a class="btn btn-default" href="#" data-bs-toggle="modal" data-bs-target="#member-detail-modal-545">
    More
</a>
<div class="modal fade" id="member-detail-modal-545" tabindex="-1" aria-labelledby="member-detail-modal-545-label" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <span class="modal-title h3" id="#member-detail-modal-545-label">+Pluswerk AG</span>
            </div>
            <div class="modal-body">
                Our goal is to inspire our customers in the long run in terms of a high service level and a holistic support for any kind of online solution. At the same time our actions in the areas of strategy &amp; consulting, e-commerce, portals &amp; websites, performance marketing, technology &amp; system application and operations aim at high customer benefit and long-lasting customer relationships.
                <div class="member-certs pt-3">
                        <strong>Certificates:</strong>
                        <img src="${asset('images/placeholder.png')}" alt="Certificates" loading="lazy"> <span>27</span>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-default" data-bs-dismiss="modal">Close</button>
                        <a class="btn btn-primary" title="Website of TYPO3 Platinum member +Pluswerk AG" target="_blank" href="#">
                            Website
                        </a>
            </div>
        </div>
    </div>
</div>
                <div class="member-certs p-2">
                    <img src="${asset('images/placeholder.png')}" alt="Certificates" loading="lazy"> <span>27</span>
                </div>
                <img src="${asset('images/placeholder.png')}" alt="Platinum" class="member-badge" loading="lazy">
        </div>
    </div>
        </div>
        <div class="card">
    <div class="card-img-top">
                <img class="logo" style="max-height: 66px;" loading="lazy" alt="3m5." src="${asset('images/placeholder.png')}" width="134" height="72">
    </div>
<div class="card-body">
    <div class="card-body__content d-flex flex-column gap-1">
        <div class="card-title  mb-0">
                    3m5.
        </div>
    </div>
</div>
    <div class="card-footer">
        <div class="member-badges">
<a class="btn btn-default" href="#" data-bs-toggle="modal" data-bs-target="#member-detail-modal-33">
    More
</a>
<div class="modal fade" id="member-detail-modal-33" tabindex="-1" aria-labelledby="member-detail-modal-33-label" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <span class="modal-title h3" id="#member-detail-modal-33-label">3m5.</span>
            </div>
            <div class="modal-body">
                TYPO3 for global market leaders: As one of Germany's most renowned TYPO3 agencies, 3m5. has been building multisite and multilingual platforms for enterprises and global brands for over 20 years. With around 65 employees and a team of more than 40 certified TYPO3 specialists, we take ownership of business-critical enterprise projects. In the official TYPO3 partner listing, 3m5. ranks first. We also hold the highest status in the TYPO3 Association: Platinum Member. It reflects our commitment and our contribution to the TYPO3 ecosystem.
                <div class="member-certs pt-3">
                        <strong>Certificates:</strong>
                        <img src="${asset('images/placeholder.png')}" alt="Certificates" loading="lazy"> <span>44</span>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-default" data-bs-dismiss="modal">Close</button>
                        <a class="btn btn-primary" title="Website of TYPO3 Platinum member 3m5." target="_blank" href="#">
                            Website
                        </a>
            </div>
        </div>
    </div>
</div>
                <div class="member-certs p-2">
                    <img src="${asset('images/placeholder.png')}" alt="Certificates" loading="lazy"> <span>44</span>
                </div>
                <img src="${asset('images/placeholder.png')}" alt="Platinum" class="member-badge" loading="lazy">
        </div>
    </div>
        </div>
        <div class="card">
    <div class="card-img-top">
                <img class="logo" style="max-height: 66px;" loading="lazy" alt="3pc GmbH Neue Kommunikation" src="${asset('images/placeholder.png')}" width="1530" height="918">
    </div>
<div class="card-body">
    <div class="card-body__content d-flex flex-column gap-1">
        <div class="card-title  mb-0">
                    3pc GmbH Neue Kommunikation
        </div>
    </div>
</div>
    <div class="card-footer">
        <div class="member-badges">
<a class="btn btn-default" href="#" data-bs-toggle="modal" data-bs-target="#member-detail-modal-708">
    More
</a>
<div class="modal fade" id="member-detail-modal-708" tabindex="-1" aria-labelledby="member-detail-modal-708-label" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <span class="modal-title h3" id="#member-detail-modal-708-label">3pc GmbH Neue Kommunikation</span>
            </div>
            <div class="modal-body">
                Seit über 20 Jahren setzen wir auf TYPO3 – als optimale Basis für anspruchsvolle, kommunikationsintensive Websites und um den hohen Ansprüchen unserer Kund:innen gerecht werden zu können. Unser Team aus TYPO3-zertifizierten Expert:innen versteht es, das volle Potenzial des CMS auszuschöpfen. Und wir sorgen durch Weiterbildungen sowie die Teilnahme an Veranstaltungen der TYPO3-Association dafür, dass wir stets up to date sind. Unsere langjährige Erfahrung in Kombination mit Kreativität und Programmier-Expertise ermöglicht es uns, selbst die komplexesten Anforderungen in benutzer:innenfreundlichen, leicht bedienbaren und performanten Webpräsenzen umzusetzen.
                <div class="member-certs pt-3">
                        <strong>Certificates:</strong>
                        <img src="${asset('images/placeholder.png')}" alt="Certificates" loading="lazy"> <span>8</span>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-default" data-bs-dismiss="modal">Close</button>
                        <a class="btn btn-primary" title="Website of TYPO3 Platinum member 3pc GmbH Neue Kommunikation" target="_blank" href="#">
                            Website
                        </a>
            </div>
        </div>
    </div>
</div>
                <div class="member-certs p-2">
                    <img src="${asset('images/placeholder.png')}" alt="Certificates" loading="lazy"> <span>8</span>
                </div>
                <img src="${asset('images/placeholder.png')}" alt="Platinum" class="member-badge" loading="lazy">
        </div>
    </div>
        </div>
        <div class="card">
    <div class="card-img-top">
                <img class="logo" style="max-height: 66px;" loading="lazy" alt="b13 GmbH" src="${asset('images/placeholder.png')}" width="65" height="65">
    </div>
<div class="card-body">
    <div class="card-body__content d-flex flex-column gap-1">
        <div class="card-title  mb-0">
                    b13 GmbH
        </div>
    </div>
</div>
    <div class="card-footer">
        <div class="member-badges">
<a class="btn btn-default" href="#" data-bs-toggle="modal" data-bs-target="#member-detail-modal-471">
    More
</a>
<div class="modal fade" id="member-detail-modal-471" tabindex="-1" aria-labelledby="member-detail-modal-471-label" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <span class="modal-title h3" id="#member-detail-modal-471-label">b13 GmbH</span>
            </div>
            <div class="modal-body">
                Experience. Expertise. Curiosity. This is how b13, located in Stuttgart, Germany, delivers exceptional digital experiences to our clients and their customers. We partner with our clients. We listen, learn, and work together to truly understand their challenges. We turn those challenges into sustainable success that provides lasting value.
                <div class="member-certs pt-3">
                        <strong>Certificates:</strong>
                        <img src="${asset('images/placeholder.png')}" alt="Certificates" loading="lazy"> <span>3</span>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-default" data-bs-dismiss="modal">Close</button>
                        <a class="btn btn-primary" title="Website of TYPO3 Platinum member b13 GmbH" target="_blank" href="#">
                            Website
                        </a>
            </div>
        </div>
    </div>
</div>
                <div class="member-certs p-2">
                    <img src="${asset('images/placeholder.png')}" alt="Certificates" loading="lazy"> <span>3</span>
                </div>
                <img src="${asset('images/placeholder.png')}" alt="Platinum" class="member-badge" loading="lazy">
        </div>
    </div>
        </div>
</div>
`,
};

export const LogoWall = {
    name: "Logo wall",
    render: () => `
<div id="c15314" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-1">
            <div class="col-12">
        <div id="c1418" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
            <div class="card card-background-stone"><div class="card-body">
        <div class="content-main">
    <div class="row g-4 columns columns-2">
            <div class="col-md-6">
        <div id="c1420" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h2 class="element-header  ">
                <span>Get listed</span>
            </h2>
            <h3 class="element-subheader  ">
                <span>A rewarding investment in open source</span>
            </h3>
        </div>
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-text">
            <p>When you become a TYPO3 member, you are added to the member directory: the definitive list of the businesses and individuals shaping the future of TYPO3.</p>
        </div>
        </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id="c14406" class=" frame frame-default frame-type-buttons frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="
            buttons-group buttons-horizontal
        ">
                            <a href="#" title="Search the Member Directory" class="btn btn-primary">
                                        <span class="btn-text">Search the Member Directory</span>
                            </a>
        </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
            <div class="col-md-6">
        <div id="c15201" class=" frame frame-default frame-type-t3omembership_banners frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="member-banner t3js-banners text-center">
    <div>
                    <a data-uid="2" rel="nofollow" class="t3js-banner" target="_blank" href="#">
                                <img alt="PHORAX" class="banner-logo" src="${asset('images/placeholder.png')}" width="150" height="36">
                    </a>
                </div><div>
                    <a data-uid="10" rel="nofollow" class="t3js-banner" target="_blank" href="#">
                                <img alt="FGTCLB GmbH" class="banner-logo" src="${asset('images/placeholder.png')}" width="150" height="165">
                    </a>
                </div><div>
                    <a data-uid="15" rel="nofollow" class="t3js-banner" target="_blank" href="#">
                                <img alt="Dataport AöR" class="banner-logo" src="${asset('images/placeholder.png')}" width="150" height="52">
                    </a>
                </div><div>
                    <a data-uid="14" rel="nofollow" class="t3js-banner" target="_blank" href="#">
                                <img alt="3pc GmbH Neue Kommunikation" class="banner-logo" src="${asset('images/placeholder.png')}" width="150" height="90">
                    </a>
                </div><div>
                    <a data-uid="12" rel="nofollow" class="t3js-banner" target="_blank" href="#">
                                <img alt="sitegeist media solutions GmbH" class="banner-logo" src="${asset('images/placeholder.png')}" width="150" height="31">
                    </a>
                </div><div>
                    <a data-uid="16" rel="nofollow" class="t3js-banner" target="_blank" href="#">
                                <img alt="Idéative SA" class="banner-logo" src="${asset('images/placeholder.png')}" width="150" height="22">
                    </a>
                </div></div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
    </div>
        </div>
</div></div>
                        </div>
                    </div>
                </div>
            </div>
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
