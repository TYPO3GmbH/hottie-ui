import { asset } from '../helpers.js';

export default {
    title: "TYPO3 installation/People",
    parameters: {
        docs: { description: { component: "The employees element of EXT:content: cards with photo, name, role and links. The names here are made up. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css` and `site.css`." } },
    },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
};

export const Employees = {
    name: "Employees",
    render: () => `
<div id="c25567" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-66_33">
            <div class="col-md-8">
        <div id="c25568" class=" frame frame-default frame-type-content_employees frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h2 class="element-header h2 ">
                <span>Contact Our Team</span>
            </h2>
        </div>
        <div class="content-main">
    <div class="employees-container employees-standard">
        <div class="employees-grid
                employees-grid-columns-3
    ">
                <div class="employees-grid-item">
            <!-- Standard Layout -->
            <div class="card h-100 employee-standard">
                <div class="card-img-top">
                            <img src="${asset('images/placeholder.png')}" class="img-fluid">
                </div>
                <div class="card-body text-center">
                    <h3 class="card-title mb-2 fw-bold">Jane Doe</h3>
                        <h4 class="card-subtitle fw-normal">Senior Success Manager</h4>
                </div>
                        <div class="card-social justify-content-center d-flex flex-wrap pb-3">
        <a class="card-social-item" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 640 640"><path d="M322.5 351.7L523.4 150.9L391 520.3L322.5 351.7zM489.4 117L288.6 317.8L120 249.3L489.4 117zM70.1 280.8L275.9 364.4L359.5 570.2C364.8 583.3 377.6 591.9 391.8 591.9C406.5 591.9 419.6 582.7 424.6 568.8L602.6 72C606.1 62.2 603.6 51.4 596.3 44C589 36.6 578.1 34.2 568.3 37.7L71.4 215.7C57.5 220.7 48.3 233.8 48.3 248.5C48.3 262.7 56.9 275.5 70 280.8z"></path></svg></a>
        <a href="#" class="card-social-item" target="_blank" rel="noopener noreferrer"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 640 640"><path d="M274.7 142.4C274.7 117.7 280.1 110 288.6 103C219.1 111.5 139.3 137 112.3 169.4C106.9 177.1 103 190.2 103 206.5C103 310 209.8 544 287.1 544C323.4 544 384.4 484.5 433.8 405C426.8 407.3 422.2 407.3 415.3 407.3C358.1 407.3 274.7 208.8 274.7 142.4zM397.5 96C367.4 96 355.8 101.4 355.8 132.3C355.8 198.7 409.6 330.8 457.5 330.8C483.8 330.8 536.3 231.1 536.3 148.5C536.3 107.6 469.3 96 397.5 96z"></path></svg></a>
        <a href="#" class="card-social-item" target="_blank" rel="noopener noreferrer"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 640 640"><path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z"></path></svg></a>
                        </div>
            </div>
                </div>
                <div class="employees-grid-item">
            <!-- Standard Layout -->
            <div class="card h-100 employee-standard">
                <div class="card-img-top">
                            <img src="${asset('images/placeholder.png')}" class="img-fluid">
                </div>
                <div class="card-body text-center">
                    <h3 class="card-title mb-2 fw-bold">John Roe</h3>
                        <h4 class="card-subtitle fw-normal">Success Manager</h4>
                </div>
                        <div class="card-social justify-content-center d-flex flex-wrap pb-3">
        <a class="card-social-item" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 640 640"><path d="M322.5 351.7L523.4 150.9L391 520.3L322.5 351.7zM489.4 117L288.6 317.8L120 249.3L489.4 117zM70.1 280.8L275.9 364.4L359.5 570.2C364.8 583.3 377.6 591.9 391.8 591.9C406.5 591.9 419.6 582.7 424.6 568.8L602.6 72C606.1 62.2 603.6 51.4 596.3 44C589 36.6 578.1 34.2 568.3 37.7L71.4 215.7C57.5 220.7 48.3 233.8 48.3 248.5C48.3 262.7 56.9 275.5 70 280.8z"></path></svg></a>
        <a href="#" class="card-social-item" target="_blank" rel="noopener noreferrer"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 640 640"><path d="M274.7 142.4C274.7 117.7 280.1 110 288.6 103C219.1 111.5 139.3 137 112.3 169.4C106.9 177.1 103 190.2 103 206.5C103 310 209.8 544 287.1 544C323.4 544 384.4 484.5 433.8 405C426.8 407.3 422.2 407.3 415.3 407.3C358.1 407.3 274.7 208.8 274.7 142.4zM397.5 96C367.4 96 355.8 101.4 355.8 132.3C355.8 198.7 409.6 330.8 457.5 330.8C483.8 330.8 536.3 231.1 536.3 148.5C536.3 107.6 469.3 96 397.5 96z"></path></svg></a>
        <a href="#" class="card-social-item" target="_blank" rel="noopener noreferrer"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 640 640"><path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z"></path></svg></a>
                        </div>
            </div>
                </div>
                <div class="employees-grid-item">
            <!-- Standard Layout -->
            <div class="card h-100 employee-standard">
                <div class="card-img-top">
                            <img src="${asset('images/placeholder.png')}" class="img-fluid">
                </div>
                <div class="card-body text-center">
                    <h3 class="card-title mb-2 fw-bold">Alex Example</h3>
                        <h4 class="card-subtitle fw-normal">TYPO3 Consultant</h4>
                </div>
                        <div class="card-social justify-content-center d-flex flex-wrap pb-3">
        <a class="card-social-item" href="#"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 640 640"><path d="M322.5 351.7L523.4 150.9L391 520.3L322.5 351.7zM489.4 117L288.6 317.8L120 249.3L489.4 117zM70.1 280.8L275.9 364.4L359.5 570.2C364.8 583.3 377.6 591.9 391.8 591.9C406.5 591.9 419.6 582.7 424.6 568.8L602.6 72C606.1 62.2 603.6 51.4 596.3 44C589 36.6 578.1 34.2 568.3 37.7L71.4 215.7C57.5 220.7 48.3 233.8 48.3 248.5C48.3 262.7 56.9 275.5 70 280.8z"></path></svg></a>
        <a href="#" class="card-social-item" target="_blank" rel="noopener noreferrer"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 640 640"><path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z"></path></svg></a>
                        </div>
            </div>
                </div>
        </div>
    </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
            <div class="col-md-4 columns-narrow">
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
