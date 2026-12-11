import { asset, icon } from '../helpers.js';

export default {
    title: "TYPO3 installation/Quote & code",
    parameters: {
        docs: {
            description: {
                component: 'The content element quote, on white and in a dark card, and a code block of the syntax highlighter. From `site.css`; the demos sit in `.type-fluid` as the content of Hottie does.',
            },
        },
    },
    decorators: [(story) => `<div class="type-fluid">${story()}</div>`],
};

export const Quote = {
    name: 'Quote',
    parameters: { docs: { description: { story: '`.frame-type-quote`: the quote with a border on the left, its source below after a dash.' } } },
    render: () => `
<div class="frame frame-default frame-type-quote">
    <div class="content-main">
        <blockquote cite="">
            <p>“By becoming a CNA, TYPO3 gains full control over the disclosure of its vulnerabilities, ensuring accurate, coordinated communication and protecting the integrity of our ecosystem from unverified third-party reports.”</p>
            <footer>Torben Hansen, TYPO3 Security Team Co-Lead</footer>
        </blockquote>
    </div>
</div>
`,
};

export const QuoteCard = {
    name: 'Quote in a dark card',
    parameters: { docs: { description: { story: 'The same quote in `.card-background-darker`.' } } },
    render: () => `
<div class="frame frame-default frame-type-quote">
    <div class="card card-background-darker">
        <div class="card-body">
            <div class="content-main">
                <blockquote cite="">
                    <p>“Originally, the Klassikticket platform ran on a WordPress instance outside the group-wide IT infrastructure. This posed significant security risks and was not scalable in the long term.”</p>
                    <footer>Katharina Wagner, Web Product Manager, Oeticket</footer>
                </blockquote>
            </div>
        </div>
    </div>
</div>
`,
};

export const Syntax = {
    name: 'Code',
    parameters: { docs: { description: { story: '`pre[class*="language-"]`: the code takes the size of the block, not a second reduction.' } } },
    render: () => `
<pre class="language-none"><code class="language-none">#Page ID for the List view (Blog Page)
plugin.tx_blog.settings.blogUid = 53
#Page ID for the Data folder where blog posts are stored
plugin.tx_blog.settings.storagePid = 54</code></pre>
`,
};
