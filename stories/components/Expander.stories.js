import { fragment } from '../helpers.js';

export default {
    title: "Components/Expander",
    parameters: { docs: { description: { component: "`text_expand()` cuts a long text and adds \"Show more\". app.js opens an `.expander` at once when its text is shorter than the cut." } } },
};

const expander = (id, text) => `
<div class="expander">
    <input class="expander-checkbox" type="checkbox" id="expander-${id}">
    <label for="expander-${id}" class="expander-toggle">
        Show more
    </label>
    <div class="expander-content">
        <div class="expander-content-inner">
            ${text}
        </div>
    </div>
</div>`;

const long = [
    'TYPO3 is an open source content management system. Everybody can report an issue, review a change or write a patch, and the core team merges what passes the review.',
    'A change starts as an issue in the Forge. The patch is pushed to Gerrit, where at least one other contributor reviews it before it is merged into the main branch.',
    'Accepted bugfixes are backported to the supported versions, so the fix reaches the sites that cannot upgrade yet.',
    'Features go into the main branch only. They are announced in the changelog of the next major version, together with the deprecations they bring.',
].map((paragraph) => `<p>${paragraph}</p>`).join('');

export const Long = {
    name: "Long text",
    parameters: { hottie: { twig: "{{ text_expand(description) }}" } },
    render: () => fragment(expander('long', long)),
};

export const Short = {
    name: "Short text",
    parameters: { docs: { description: { story: "A text shorter than the cut is shown whole, without \"Show more\"." } }, hottie: { twig: "{{ text_expand(description) }}" } },
    render: () => fragment(expander('short', '<p>Fixed in 13.4.41.</p>')),
};
