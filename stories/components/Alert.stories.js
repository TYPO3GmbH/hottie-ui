import { fragment } from '../helpers.js';

export default {
    title: "Components/Alert",
    parameters: { docs: { description: { component: "Short messages in the colors of the theme, optionally dismissible or grouped." } } },
};

export const Default = {
    name: "Alert",
    parameters: {"docs": {"description": {"story": "`.alert.alert-<color>` with `.alert-link` for links inside the message."}, "source": {"code": "<div class=\"alert alert-primary\" role=\"alert\">\n    The primary alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-secondary\" role=\"alert\">\n    The secondary alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-success\" role=\"alert\">\n    The success alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-info\" role=\"alert\">\n    The info alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-warning\" role=\"alert\">\n    The warning alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-danger\" role=\"alert\">\n    The danger alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-notice\" role=\"alert\">\n    The notice alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-default\" role=\"alert\">\n    The default alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-lighter\" role=\"alert\">\n    The lighter alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-light\" role=\"alert\">\n    The light alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-dark\" role=\"alert\">\n    The dark alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>\n<div class=\"alert alert-darker\" role=\"alert\">\n    The darker alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in colors %}\n    <div class=\"alert alert-{{ color }}\" role=\"alert\">\n        The {{ color }} alert shows a message, for example that <a href=\"#\" class=\"alert-link\">issue #105432</a> was updated.\n    </div>\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ]\n}"}},
    render: () => fragment(`
                    <div class="alert alert-primary" role="alert">
        The primary alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-secondary" role="alert">
        The secondary alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-success" role="alert">
        The success alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-info" role="alert">
        The info alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-warning" role="alert">
        The warning alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-danger" role="alert">
        The danger alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-notice" role="alert">
        The notice alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-default" role="alert">
        The default alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-lighter" role="alert">
        The lighter alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-light" role="alert">
        The light alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-dark" role="alert">
        The dark alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>
    <div class="alert alert-darker" role="alert">
        The darker alert shows a message, for example that <a href="#" class="alert-link">issue #105432</a> was updated.
    </div>


`),
};

export const Dismissible = {
    name: "Dismissible",
    parameters: {"docs": {"description": {"story": "`.alert-dismissible` plus a `.btn-close` with `data-bs-dismiss=\"alert\"`."}, "source": {"code": "<div class=\"alert alert-primary alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-secondary alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-success alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-info alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-warning alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-danger alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-notice alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-default alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-lighter alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-light alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-dark alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>\n<div class=\"alert alert-darker alert-dismissible fade show\" role=\"alert\">\n    <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n    <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n</div>", "language": "html"}}, "hottie": {"twig": "{% for color in colors %}\n    <div class=\"alert alert-{{ color }} alert-dismissible fade show\" role=\"alert\">\n        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.\n        <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n    </div>\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ]\n}"}},
    render: () => fragment(`
                    <div class="alert alert-primary alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-secondary alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-success alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-info alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-warning alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-danger alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-notice alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-default alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-lighter alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-light alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-dark alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div class="alert alert-darker alert-dismissible fade show" role="alert">
        <strong>Patch set 3 uploaded.</strong> Please check the failed CI jobs before you ask for a review.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>


`),
};

export const Group = {
    name: "Group",
    parameters: {"docs": {"description": {"story": "`.alert-group` stacks several alerts without gaps."}, "source": {"code": "<div class=\"alert-group\">\n            <div class=\"alert alert-success\" role=\"alert\">\n            Change #88411 was merged.\n        </div>\n            <div class=\"alert alert-info\" role=\"alert\">\n            Change #88412 was rebased.\n        </div>\n            <div class=\"alert alert-warning\" role=\"alert\">\n            Change #88413 was put on hold.\n        </div>\n            <div class=\"alert alert-danger\" role=\"alert\">\n            Change #88414 was rejected.\n        </div>\n    </div>", "language": "html"}}, "hottie": {"twig": "<div class=\"alert-group\">\n    {% for color in ['success', 'info', 'warning', 'danger'] %}\n        <div class=\"alert alert-{{ color }}\" role=\"alert\">\n            Change #{{ 88410 + loop.index }} was {{ ['merged', 'rebased', 'put on hold', 'rejected'][loop.index0] }}.\n        </div>\n    {% endfor %}\n</div>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ]\n}"}},
    render: () => fragment(`
                <div class="alert-group">
            <div class="alert alert-success" role="alert">
            Change #88411 was merged.
        </div>
            <div class="alert alert-info" role="alert">
            Change #88412 was rebased.
        </div>
            <div class="alert alert-warning" role="alert">
            Change #88413 was put on hold.
        </div>
            <div class="alert alert-danger" role="alert">
            Change #88414 was rejected.
        </div>
    </div>


`),
};

const pageAlert = (key, icon, message) => `
            <div class="alert alert-${key} alert-dismissible fade show" data-severity="${key}" role="alert">
                <div class="alert-inner">
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    <div class="alert-icon"><i class="fas fa-${icon}"></i></div>
                    <div class="alert-message">${message}</div>
                </div>
            </div>`;

export const PageAlerts = {
    name: "Page alerts",
    parameters: {
        docs: { description: { story: "The flash messages of a Symfony app, as the bundle's layout renders them above the page. A `success` closes itself after 5 seconds, and waits while the pointer or the focus is on it. Every other message stays until it is closed." } },
        hottie: { twig: "{% for key, flashMassages in app.session.flashBag.all %}\n    {% for flashMassage in flashMassages %}\n        <div class=\"alert alert-{{ key }} alert-dismissible fade show\" data-severity=\"{{ key }}\" role=\"alert\">…</div>\n    {% endfor %}\n{% endfor %}" },
    },
    render: () => fragment(`
<div class="alert-pagegroup-container">
    <div class="alert-pagegroup">${pageAlert('success', 'check', 'Your profile was saved.')}${pageAlert('info', 'info', 'The import is queued already.')}${pageAlert('warning', 'warning', 'Gerrit does not know this account.')}${pageAlert('danger', 'exclamation', 'The payment could not be processed.')}
    </div>
</div>`),
};

export const FromScript = {
    name: "Added by a script",
    parameters: {
        docs: { description: { story: "A script adds only `<div role=\"alert\" data-severity=\"danger\">` with the text to the `.alert-pagegroup`. It becomes a page alert with its icon and its button, and closes itself like the others." } },
    },
    render: () => fragment(`
<div class="alert-pagegroup-container"><div class="alert-pagegroup"><div role="alert" data-severity="danger">Something went wrong. Please try again.</div></div></div>
<button type="button" class="btn btn-default" onclick="document.querySelector('.alert-pagegroup').append(Object.assign(document.createElement('div'), { role: 'alert', textContent: 'Your offer was created.' }))">Add a message</button>`),
};
