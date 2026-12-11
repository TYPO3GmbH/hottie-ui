import { fragment } from '../helpers.js';

export default {
    title: "Feedback/Badge",
    parameters: { docs: { description: { component: "Small labels that stand out, for example a state or a number: round, in the tint of a tone, like a status pill without its dot. To sort something into a tracker, type or branch, use a tag label; for the workflow state of an entry, use a status pill.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`badge`)." } } },
};

export const Default = {
    name: "Badge",
    parameters: {"docs": {"description": {"story": "`.badge.badge-<color>` takes the theme colors, each as the tone that stands for it: a tint with dark text (7:1) and round ends. `primary` is the tone orange, `secondary`, `dark` and `darker` the tone dark, `notice`, `default`, `light` and `lighter` the tone neutral."}, "source": {"code": "<span class=\"badge badge-primary\">primary</span>\n<span class=\"badge badge-secondary\">secondary</span>\n<span class=\"badge badge-success\">success</span>\n<span class=\"badge badge-info\">info</span>\n<span class=\"badge badge-warning\">warning</span>\n<span class=\"badge badge-danger\">danger</span>\n<span class=\"badge badge-notice\">notice</span>\n<span class=\"badge badge-default\">default</span>\n<span class=\"badge badge-lighter\">lighter</span>\n<span class=\"badge badge-light\">light</span>\n<span class=\"badge badge-dark\">dark</span>\n<span class=\"badge badge-darker\">darker</span>", "language": "html"}}, "hottie": {"twig": "{% for color in colors %}\n    <span class=\"badge badge-{{ color }}\">{{ color }}</span>\n{% endfor %}", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ]\n}"}},
    render: () => fragment(`
                    <span class="badge badge-primary">primary</span>
    <span class="badge badge-secondary">secondary</span>
    <span class="badge badge-success">success</span>
    <span class="badge badge-info">info</span>
    <span class="badge badge-warning">warning</span>
    <span class="badge badge-danger">danger</span>
    <span class="badge badge-notice">notice</span>
    <span class="badge badge-default">default</span>
    <span class="badge badge-lighter">lighter</span>
    <span class="badge badge-light">light</span>
    <span class="badge badge-dark">dark</span>
    <span class="badge badge-darker">darker</span>


`),
};

export const Solid = {
    name: "Solid",
    parameters: {"docs": {"description": {"story": "`.is-solid` fills a badge with the color of its text and sets the text white, for a count that has to be seen."}, "source": {"code": "<span class=\"badge badge-primary is-solid\">primary</span>\n    <span class=\"badge badge-secondary is-solid\">secondary</span>\n    <span class=\"badge badge-success is-solid\">success</span>\n    <span class=\"badge badge-info is-solid\">info</span>\n    <span class=\"badge badge-warning is-solid\">warning</span>\n    <span class=\"badge badge-danger is-solid\">danger</span>\n    <span class=\"badge badge-notice is-solid\">notice</span>\n    <span class=\"badge badge-default is-solid\">default</span>\n    <span class=\"badge badge-lighter is-solid\">lighter</span>\n    <span class=\"badge badge-light is-solid\">light</span>\n    <span class=\"badge badge-dark is-solid\">dark</span>\n    <span class=\"badge badge-darker is-solid\">darker</span>\n<span class=\"badge badge-danger is-solid\">3</span>\n<span class=\"badge badge-info is-solid\">12</span>", "language": "html"}}, "hottie": {"twig": "{% for color in colors %}\n    <span class=\"badge badge-{{ color }} is-solid\">{{ color }}</span>\n{% endfor %}\n<span class=\"badge badge-danger is-solid\">3</span>\n<span class=\"badge badge-info is-solid\">12</span>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ]\n}"}},
    render: () => fragment(`
                    <span class="badge badge-primary is-solid">primary</span>
    <span class="badge badge-secondary is-solid">secondary</span>
    <span class="badge badge-success is-solid">success</span>
    <span class="badge badge-info is-solid">info</span>
    <span class="badge badge-warning is-solid">warning</span>
    <span class="badge badge-danger is-solid">danger</span>
    <span class="badge badge-notice is-solid">notice</span>
    <span class="badge badge-default is-solid">default</span>
    <span class="badge badge-lighter is-solid">lighter</span>
    <span class="badge badge-light is-solid">light</span>
    <span class="badge badge-dark is-solid">dark</span>
    <span class="badge badge-darker is-solid">darker</span>
<span class="badge badge-danger is-solid">3</span>
<span class="badge badge-info is-solid">12</span>


`),
};

export const Context = {
    name: "In context",
    parameters: {"docs": {"description": {"story": "Badges follow the font size of their surroundings."}, "source": {"code": "<h3>\n    Backport to 12.4 <span class=\"badge badge-info\">Backend</span> <span class=\"badge badge-success rounded-pill\">Merged</span>\n</h3>", "language": "html"}}, "hottie": {"twig": "<h3>\n    Backport to 12.4 <span class=\"badge badge-info\">Backend</span> <span class=\"badge badge-success rounded-pill\">Merged</span>\n</h3>", "data": "{\n    \"colors\": [\n        \"primary\",\n        \"secondary\",\n        \"success\",\n        \"info\",\n        \"warning\",\n        \"danger\",\n        \"notice\",\n        \"default\",\n        \"lighter\",\n        \"light\",\n        \"dark\",\n        \"darker\"\n    ]\n}"}},
    render: () => fragment(`
                <h3>
    Backport to 12.4 <span class="badge badge-info">Backend</span> <span class="badge badge-success rounded-pill">Merged</span>
</h3>


`),
};
