import { fragment } from '../helpers.js';

export default {
    title: "Components/Offcanvas",
    parameters: { docs: { description: { component: "The Bootstrap offcanvas: a button with `data-bs-toggle=\"offcanvas\"` slides in an `.offcanvas` panel from the edge of the window. app.js loads its script where the markup is." } } },
};

export const Default = {
    name: "Offcanvas",
    parameters: { docs: { story: { inline: false, height: '420px' } } },
    render: () => fragment(`
<button class="btn btn-primary" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvas-demo" aria-controls="offcanvas-demo">Show filters</button>
<div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvas-demo" aria-labelledby="offcanvas-demo-label">
    <div class="offcanvas-header">
        <h5 class="offcanvas-title" id="offcanvas-demo-label">Filters</h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body">
        <div class="form-check"><input class="form-check-input" type="checkbox" id="offcanvas-open" checked><label class="form-check-label" for="offcanvas-open">Open issues</label></div>
        <div class="form-check"><input class="form-check-input" type="checkbox" id="offcanvas-mine"><label class="form-check-label" for="offcanvas-mine">Assigned to me</label></div>
    </div>
</div>`),
};
