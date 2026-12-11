import { fragment } from '../helpers.js';

export default {
    title: "Actions & forms/Day picker",
    parameters: { docs: { description: { component: "A small calendar to pick a day or a window of days.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`daypicker`)." } } },
};

export const Default = {
    name: "Empty, with a limit",
    parameters: {"docs": {"description": {"story": "`.daypicker[data-daypicker]` builds the calendar. `data-max` is the last day to pick (and `data-min` the first). With `data-name` the picker keeps the hidden fields `name[from]` and `name[to]` in its form; \"Show\" fires `daypicker:submit` and sends the form."}, "source": {"code": "<form action=\"#\" method=\"get\">\n    <div class=\"daypicker\" data-daypicker data-name=\"filters[day]\" data-max=\"2026-12-11\"></div>\n</form>", "language": "html"}, "story": {"inline": false, "iframeHeight": 500}}, "hottie": {"twig": "<form action=\"#\" method=\"get\">\n    <div class=\"daypicker\" data-daypicker data-name=\"filters[day]\" data-max=\"{{ today }}\"></div>\n</form>", "data": "{\n    \"today\": \"2026-12-11\",\n    \"from\": \"2026-11-10\",\n    \"to\": \"2026-11-18\"\n}"}},
    render: () => fragment(`
                <form action="#" method="get">
    <div class="daypicker" data-daypicker="" data-name="filters[day]" data-max="2026-12-11"></div>
</form>


`),
};

export const Window = {
    name: "A window set",
    parameters: {"docs": {"description": {"story": "`data-from` and `data-to` (YYYY-MM-DD) start with a window: the two ends are blue, the days between them light blue. A day clicked sets the active end, the title opens the months and years, the arrow keys move through the days."}, "source": {"code": "<div class=\"daypicker\" data-daypicker data-from=\"2026-11-10\" data-to=\"2026-11-18\"></div>", "language": "html"}, "story": {"inline": false, "iframeHeight": 500}}, "hottie": {"twig": "<div class=\"daypicker\" data-daypicker data-from=\"{{ from }}\" data-to=\"{{ to }}\"></div>", "data": "{\n    \"today\": \"2026-12-11\",\n    \"from\": \"2026-11-10\",\n    \"to\": \"2026-11-18\"\n}"}},
    render: () => fragment(`
                <div class="daypicker" data-daypicker="" data-from="2026-11-10" data-to="2026-11-18"></div>


`),
};
