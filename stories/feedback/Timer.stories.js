import { fragment } from '../helpers.js';

export default {
    title: "Feedback/Timer",
    parameters: { docs: { description: { component: "The time left, for example of an exam, counted down in the browser.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`timer`)." } } },
};

export const States = {
    name: "Running, ending, expired",
    parameters: {"docs": {"description": {"story": "`.timer` with `data-timer-end` (ISO 8601), a `.timer-label` and a `.timer-time`. It turns red with `.is-ending` in the last `data-timer-warning` seconds (300) and shows `data-timer-expired` at the end. Each second it sends the event `timer:change` with the seconds left."}, "source": {"code": "<div class=\"d-flex flex-wrap gap-5\">\n    <div class=\"timer\" data-timer-end=\"2026-12-11T09:52:02+00:00\"><span class=\"timer-label\">Time left</span><span class=\"timer-time\">42:00</span></div>\n    <div class=\"timer\" data-timer-end=\"2026-12-11T09:14:02+00:00\"><span class=\"timer-label\">Time left</span><span class=\"timer-time\">04:00</span></div>\n    <div class=\"timer\" data-timer-end=\"2026-12-11T09:09:02+00:00\" data-timer-expired=\"Time is up\"><span class=\"timer-label\">Time left</span><span class=\"timer-time\">00:00</span></div>\n</div>", "language": "html"}, "story": {"inline": false, "iframeHeight": 132}}, "hottie": {"twig": "<div class=\"d-flex flex-wrap gap-5\">\n    <div class=\"timer\" data-timer-end=\"{{ running }}\"><span class=\"timer-label\">Time left</span><span class=\"timer-time\">42:00</span></div>\n    <div class=\"timer\" data-timer-end=\"{{ ending }}\"><span class=\"timer-label\">Time left</span><span class=\"timer-time\">04:00</span></div>\n    <div class=\"timer\" data-timer-end=\"{{ expired }}\" data-timer-expired=\"Time is up\"><span class=\"timer-label\">Time left</span><span class=\"timer-time\">00:00</span></div>\n</div>", "data": "{\n    \"running\": \"2026-12-11T09:52:02+00:00\",\n    \"ending\": \"2026-12-11T09:14:02+00:00\",\n    \"expired\": \"2026-12-11T09:09:02+00:00\"\n}"}},
    render: () => fragment(`
                <div class="d-flex flex-wrap gap-5">
    <div class="timer" data-timer-end="2026-12-11T09:52:02+00:00"><span class="timer-label">Time left</span><span class="timer-time">42:00</span></div>
    <div class="timer" data-timer-end="2026-12-11T09:14:02+00:00"><span class="timer-label">Time left</span><span class="timer-time">04:00</span></div>
    <div class="timer" data-timer-end="2026-12-11T09:09:02+00:00" data-timer-expired="Time is up"><span class="timer-label">Time left</span><span class="timer-time">00:00</span></div>
</div>


`),
};

export const Floating = {
    name: "Floating at the top",
    parameters: {"docs": {"description": {"story": "In a `.timer-anchor` the timer floats at the top of the window while its place is out of sight. Scroll down to see it."}, "source": {"code": "<div class=\"timer-anchor\">\n    <div class=\"timer\" data-timer-end=\"2026-12-11T09:14:02+00:00\"><span class=\"timer-label\">Time left</span><span class=\"timer-time\">04:00</span></div>\n</div>", "language": "html"}, "story": {"inline": false, "iframeHeight": 132}}, "hottie": {"twig": "<div class=\"timer-anchor\">\n    <div class=\"timer\" data-timer-end=\"{{ ending }}\"><span class=\"timer-label\">Time left</span><span class=\"timer-time\">04:00</span></div>\n</div>", "data": "{\n    \"running\": \"2026-12-11T09:52:02+00:00\",\n    \"ending\": \"2026-12-11T09:14:02+00:00\",\n    \"expired\": \"2026-12-11T09:09:02+00:00\"\n}"}},
    render: () => fragment(`
                <div class="timer-anchor">
    <div class="timer" data-timer-end="2026-12-11T09:14:02+00:00"><span class="timer-label">Time left</span><span class="timer-time">04:00</span></div>
</div>


`),
};
