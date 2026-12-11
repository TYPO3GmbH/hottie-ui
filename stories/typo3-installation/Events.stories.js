import { asset } from '../helpers.js';

export default {
    title: "TYPO3 installation/Events",
    parameters: {
        docs: { description: { component: "The event list of EXT:sf_event_mgt: one card per event with logo, date and certification. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css` and `site.css`." } },
    },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
};

export const EventList = {
    name: "Event list",
    render: () => `
<div id="c13797" class=" frame frame-default frame-type-sfeventmgt_pieventlist frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="tx-sf-event-mgt">
	<div class="events-list events-list--rows">
            <section class="events-list-month">
                <h2 class="events-list-month__headline">
                            December 2026
                </h2>
                <div class="events-list-month__items">
<article class="card card-linked event-row event-teaser
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="1223" height="286" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">Frankfurt am Main, Germany</p>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">TYPO3 User Group Frankfurt: FTUG Goes Weihnachtsmarkt</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2026-12-15">15 Dec 2026</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
                </div>
            </section>
            <section class="events-list-month">
                <h2 class="events-list-month__headline">
                            January 2027
                </h2>
                <div class="events-list-month__items">
<article class="card card-linked event-row event-teaser
	 event--category-meet-typo3
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="577" height="518" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">St. Petersburg, Florida, USA</p>
				<span class="event-feature-label">Meet TYPO3 at</span>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">CMS Kickoff</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-01-19">19 Jan</time>
							-
							<time datetime="2027-01-20">20 Jan 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
<article class="card card-linked event-row event-teaser
	 event--category-meet-typo3
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="585" height="129" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">Brussels, Belgium</p>
				<span class="event-feature-label">Meet TYPO3 at</span>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">EU Open Source Policy Summit</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-01-29">29 Jan 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
                </div>
            </section>
            <section class="events-list-month">
                <h2 class="events-list-month__headline">
                            March 2027
                </h2>
                <div class="events-list-month__items">
<article class="card card-linked event-row event-teaser
	 event--category-community
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="6528" height="4896" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">Canazei (TN), Italy</p>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">T3BOARD27</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-03-13">13 Mar</time>
							-
							<time datetime="2027-03-20">20 Mar 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
<article class="card card-linked event-row event-teaser
	 event--category-meet-typo3
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="2000" height="487" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">Rust, Germany</p>
				<span class="event-feature-label">Meet TYPO3 at</span>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">CloudFest Global</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-03-15">15 Mar</time>
							-
							<time datetime="2027-03-18">18 Mar 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
                </div>
            </section>
            <section class="events-list-month">
                <h2 class="events-list-month__headline">
                            April 2027
                </h2>
                <div class="events-list-month__items">
<article class="card card-linked event-row event-teaser
	 event--category-official-typo3-event
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="2048" height="1154" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">Matosinhos</p>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">TYPO3 Surfcamp 2027</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-04-10">10 Apr</time>
							-
							<time datetime="2027-04-17">17 Apr 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
<article class="card card-linked event-row event-teaser
	 event--category-community event--category-typo3camp
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="393" height="396" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">Zürich, Switzerland</p>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">TYPO3 Camp Schweiz</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-04-15">15 Apr</time>
							-
							<time datetime="2027-04-17">17 Apr 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
<article class="card card-linked event-row event-teaser
	 event--category-typo3camp
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="5712" height="4284" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">London, United Kingdom</p>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">TYPO3 Camp London</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-04-28">28 Apr</time>
							-
							<time datetime="2027-04-29">29 Apr 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
                </div>
            </section>
            <section class="events-list-month">
                <h2 class="events-list-month__headline">
                            May 2027
                </h2>
                <div class="events-list-month__items">
<article class="card card-linked event-row event-teaser
	 event--category-meet-typo3
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="515" height="283" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">Madrid, Spain</p>
				<span class="event-feature-label">Meet TYPO3 at</span>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">G4I — Govtech 4 Impact World Congress</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-05-04">4 May</time>
							-
							<time datetime="2027-05-06">6 May 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
<article class="card card-linked event-row event-teaser
	 event--category-community event--category-official-typo3-event
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="1020" height="251" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">Atlanta, GA, USA</p>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">TYPO3 Summit North America</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-05-19">19 May 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
                </div>
            </section>
            <section class="events-list-month">
                <h2 class="events-list-month__headline">
                            June 2027
                </h2>
                <div class="events-list-month__items">
<article class="card card-linked event-row event-teaser
	 event--category-community event--category-typo3camp
">
	<div class="event-row-media">
				<img class="event-row-image" loading="lazy" src="${asset('images/placeholder.png')}" width="1000" height="1000" alt="">
	</div>
	<div class="card-body event-row-body">
		<div class="event-row-main">
			<p class="card-subtitle">Heidelberg, Germany</p>
			<h3>
				<a class="card-link text-reset text-decoration-none" href="#">THE CÄMP 2027</a>
			</h3>
			<div class="event-row-meta">
				<span class="badge badge-light">
							<time datetime="2027-06-04">4 Jun</time>
							-
							<time datetime="2027-06-06">6 Jun 2027</time>
				</span>
			</div>
		</div>
		<span class="btn btn-primary" aria-hidden="true">
			Read more
		</span>
	</div>
</article>
                </div>
            </section>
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
