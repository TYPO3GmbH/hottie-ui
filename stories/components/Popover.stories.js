import { fragment } from '../helpers.js';

export default {
    title: "Components/Popover",
    parameters: { docs: { description: { component: "The Bootstrap popover: an element with `data-bs-toggle=\"popover\"` shows `data-bs-content` in a box beside it. app.js loads its script where the markup is." } } },
};

export const Default = {
    name: "Popover",
    render: () => fragment(`
<div class="d-flex gap-3 py-5 justify-content-center">
    <button type="button" class="btn btn-default" data-bs-toggle="popover" data-bs-placement="top" data-bs-title="Patch set 3" data-bs-content="Uploaded by Jane Doe, waiting for a review.">Top</button>
    <button type="button" class="btn btn-default" data-bs-toggle="popover" data-bs-placement="bottom" data-bs-content="The CI jobs of this change passed.">Bottom</button>
</div>`),
};
