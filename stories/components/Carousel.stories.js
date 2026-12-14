import { fragment } from '../helpers.js';

export default {
    title: "Components/Carousel",
    parameters: { docs: { description: { component: "The Bootstrap carousel: `.carousel` with `.carousel-item`s, indicators and previous/next controls. app.js loads its script where a `.carousel` is." } } },
};

const slide = (text, tone, active = false) => `
        <div class="carousel-item${active ? ' active' : ''}">
            <div class="d-flex align-items-center justify-content-center bg-${tone} text-white" style="height: 16rem;"><span class="h3 m-0">${text}</span></div>
        </div>`;

export const Default = {
    name: "Carousel",
    render: () => fragment(`
<div id="carousel-demo" class="carousel slide" data-bs-ride="false">
    <div class="carousel-indicators">
        <button type="button" data-bs-target="#carousel-demo" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carousel-demo" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carousel-demo" data-bs-slide-to="2" aria-label="Slide 3"></button>
    </div>
    <div class="carousel-inner">${slide('TYPO3 v14 LTS', 'primary', true)}${slide('Extension Repository', 'secondary')}${slide('Certification', 'dark')}
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#carousel-demo" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button>
    <button class="carousel-control-next" type="button" data-bs-target="#carousel-demo" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span></button>
</div>`),
};
