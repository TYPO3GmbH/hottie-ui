import { asset } from '../helpers.js';

export default {
    title: "TYPO3 installation/Forms",
    parameters: {
        docs: { description: { component: "A form of the form framework of TYPO3 as Hottie renders it with the Unified UI. Taken from the migration instance of Hottie, with placeholder images and links to `#`; styled by `app.css`." } },
    },
    decorators: [(story) => `<main class="page-main type-fluid">${story()}</main>`],
};

export const Form = {
    name: "Form",
    render: () => `
<div id="c15035" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
    <div class="row g-4 columns columns-2_left">
            <div class="col-md-8">
        <div id="c15036" class=" frame frame-default frame-type-form_formframework frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
<div class="form-container form-identifier-codeofConductViolationReport-15036">
        <form id="codeofConductViolationReport-15036" enctype="multipart/form-data" action="#" method="post" novalidate="novalidate">
<div><input type="hidden" name="tx_form_formframework[codeofConductViolationReport-15036][__state]" value="TzozOToiVFlQTzNcQ01TXEZvcm1cRG9tYWluXFJ1bnRpbWVcRm9ybVN0YXRlIjoyOntzOjI1OiIAKgBsYXN0RGlzcGxheWVkUGFnZUluZGV4IjtpOjA7czoxMzoiACoAZm9ybVZhbHVlcyI7YTowOnt9fQ==5f02628c68357001e0d9382e77ff9893a0994350"><input type="hidden" name="tx_form_formframework[__trustedProperties]" value="{&quot;codeofConductViolationReport-15036&quot;:{&quot;text-1&quot;:1,&quot;text-2&quot;:1,&quot;text-3&quot;:1,&quot;textarea-1&quot;:1,&quot;date-1&quot;:1,&quot;text-4&quot;:1,&quot;multicheckbox-1&quot;:[1,1,1,1,1,1],&quot;zoclrHABvXZdijNJV&quot;:1,&quot;__currentPage&quot;:1}}ced6f2b6bbdaaa63ce6af44433d682ad19e13017">
</div>
        <h2>Step</h2>
            <div class="form-element form-element-text mb-3">
                    <label class="form-label" for="codeofConductViolationReport-15036-text-1">Your name
                    </label>
            <input autocomplete="name" id="codeofConductViolationReport-15036-text-1" class="form-control" type="text" name="tx_form_formframework[codeofConductViolationReport-15036][text-1]" value="">
            </div>
            <div class="form-element form-element-text mb-3">
                    <label class="form-label" for="codeofConductViolationReport-15036-text-2">Your email
                    </label>
            <input id="codeofConductViolationReport-15036-text-2" class="form-control" type="text" name="tx_form_formframework[codeofConductViolationReport-15036][text-2]" value="">
            </div>
            <div class="form-element form-element-text mb-3">
                    <label class="form-label" for="codeofConductViolationReport-15036-text-3">Your phone number
                    </label>
            <input autocomplete="tel" id="codeofConductViolationReport-15036-text-3" class="form-control" type="text" name="tx_form_formframework[codeofConductViolationReport-15036][text-3]" value="">
            </div>
            <div class="form-element form-element-textarea mb-3">
                    <label class="form-label" for="codeofConductViolationReport-15036-textarea-1">Detailed description
<span class="required">*</span>
                    </label>
        <span id="codeofConductViolationReport-15036-textarea-1-desc" class="form-text">Please describe the presumed Code of Conduct violation in as much detail as possible.</span>
            <textarea required="required" aria-describedby="codeofConductViolationReport-15036-textarea-1-desc" id="codeofConductViolationReport-15036-textarea-1" class="form-control xxlarge" name="tx_form_formframework[codeofConductViolationReport-15036][textarea-1]"></textarea>
            </div>
            <div class="form-element form-element-date mb-3">
                    <label class="form-label" for="codeofConductViolationReport-15036-date-1">When did it happen
<span class="required">*</span>
                    </label>
        <span id="codeofConductViolationReport-15036-date-1-desc" class="form-text">Enter a date. If multiple, enter the most recent and give further details in the description.</span>
            <input pattern="([0-9]{4})-(0[1-9]|1[012])-(0[1-9]|1[0-9]|2[0-9]|3[01])" min="" max="" step="1" required="required" aria-describedby="codeofConductViolationReport-15036-date-1-desc" id="codeofConductViolationReport-15036-date-1" class="form-control" type="date" name="tx_form_formframework[codeofConductViolationReport-15036][date-1]" value="">
            </div>
            <div class="form-element form-element-text mb-3">
                    <label class="form-label" for="codeofConductViolationReport-15036-text-4">Where did it happen?
<span class="required">*</span>
                    </label>
        <span id="codeofConductViolationReport-15036-text-4-desc" class="form-text">E.g. "Slack", "Developer Days", etc. Feel free to give further details in the description.</span>
            <input required="required" aria-describedby="codeofConductViolationReport-15036-text-4-desc" id="codeofConductViolationReport-15036-text-4" class="form-control" type="text" name="tx_form_formframework[codeofConductViolationReport-15036][text-4]" value="">
            </div>
            <fieldset class="form-element form-element-radio mb-3">
                <legend class="">Basic rule(s) I think were violated
                </legend>
        <span id="codeofConductViolationReport-15036-multicheckbox-1-desc" class="form-text">Select one or more of the Code of Conduct's Basic Rules that you think were violated.</span>
            <div id="codeofConductViolationReport-15036-multicheckbox-1" class="" role="radiogroup" aria-label="Basic rule(s) I think were violated">
                    <div class="form-check mb-2">
                        <label class="form-check-wrapping-label" for="codeofConductViolationReport-15036-multicheckbox-1-0">
                            <input type="hidden" name="tx_form_formframework[codeofConductViolationReport-15036][multicheckbox-1]" value=""><input aria-describedby="codeofConductViolationReport-15036-multicheckbox-1-desc" id="codeofConductViolationReport-15036-multicheckbox-1-0" class="form-check-input" type="checkbox" name="tx_form_formframework[codeofConductViolationReport-15036][multicheckbox-1][]" value="1. Treat all community members with respect …">
                            <span class="form-check-label">1. Treat all community members with respect …</span>
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <label class="form-check-wrapping-label" for="codeofConductViolationReport-15036-multicheckbox-1-1">
                            <input aria-describedby="codeofConductViolationReport-15036-multicheckbox-1-desc" id="codeofConductViolationReport-15036-multicheckbox-1-1" class="form-check-input" type="checkbox" name="tx_form_formframework[codeofConductViolationReport-15036][multicheckbox-1][]" value="2. Respect bodily integrity …">
                            <span class="form-check-label">2. Respect bodily integrity …</span>
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <label class="form-check-wrapping-label" for="codeofConductViolationReport-15036-multicheckbox-1-2">
                            <input aria-describedby="codeofConductViolationReport-15036-multicheckbox-1-desc" id="codeofConductViolationReport-15036-multicheckbox-1-2" class="form-check-input" type="checkbox" name="tx_form_formframework[codeofConductViolationReport-15036][multicheckbox-1][]" value="3. Do not start, continue, or encourage …">
                            <span class="form-check-label">3. Do not start, continue, or encourage …</span>
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <label class="form-check-wrapping-label" for="codeofConductViolationReport-15036-multicheckbox-1-3">
                            <input aria-describedby="codeofConductViolationReport-15036-multicheckbox-1-desc" id="codeofConductViolationReport-15036-multicheckbox-1-3" class="form-check-input" type="checkbox" name="tx_form_formframework[codeofConductViolationReport-15036][multicheckbox-1][]" value="4. We do not tolerate …">
                            <span class="form-check-label">4. We do not tolerate …</span>
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <label class="form-check-wrapping-label" for="codeofConductViolationReport-15036-multicheckbox-1-4">
                            <input aria-describedby="codeofConductViolationReport-15036-multicheckbox-1-desc" id="codeofConductViolationReport-15036-multicheckbox-1-4" class="form-check-input" type="checkbox" name="tx_form_formframework[codeofConductViolationReport-15036][multicheckbox-1][]" value="5. Do not disrupt …">
                            <span class="form-check-label">5. Do not disrupt …</span>
                        </label>
                    </div>
                    <div class="form-check mb-2">
                        <label class="form-check-wrapping-label" for="codeofConductViolationReport-15036-multicheckbox-1-5">
                            <input aria-describedby="codeofConductViolationReport-15036-multicheckbox-1-desc" id="codeofConductViolationReport-15036-multicheckbox-1-5" class="form-check-input" type="checkbox" name="tx_form_formframework[codeofConductViolationReport-15036][multicheckbox-1][]" value="6. Use valid contact information …">
                            <span class="form-check-label">6. Use valid contact information …</span>
                        </label>
                    </div>
            </div>
            </fieldset>
        <input autocomplete="zoclrHABvXZdijNJV" aria-hidden="true" id="codeofConductViolationReport-15036-zoclrHABvXZdijNJV" class="form-control" tabindex="-1" style="position:absolute; margin:0 0 0 -999em;" type="text" name="tx_form_formframework[codeofConductViolationReport-15036][zoclrHABvXZdijNJV]">
            <div class="form-actions">
<nav class="form-navigation">
    <div class="btn-toolbar" role="toolbar">
        <div class="btn-group" role="group">
                    <button class="btn btn-primary next submit" type="submit" name="tx_form_formframework[codeofConductViolationReport-15036][__currentPage]" value="1">
                        Submit
                    </button>
        </div>
    </div>
</nav>
            </div>
        </form>
</div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            </div>
            <div class="col-md-4 columns-narrow">
        <div id="c15037" class=" frame frame-default frame-type-buttons frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="content-main">
        <div class="
            buttons-group buttons-vertical buttons-center
        ">
                            <a href="#" title="Read the Code of Conduct" class="btn btn-primary">
                                        <span class="btn-text">Read the Code of Conduct</span>
                            </a>
                            <a href="#" title="About the Ombudsperson Committee" class="btn btn-default">
                                        <span class="btn-text">About the Ombudsperson Committee</span>
                            </a>
        </div>
        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div id="c15039" class=" frame frame-default frame-type-hottie_columns frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
            <div class="card card-background-blue-soft"><div class="card-body">
        <div class="content-main">
    <div class="row g-4 columns columns-1">
            <div class="col-12">
        <div id="c15038" class=" frame frame-default frame-type-textmedia frame-layout-default frame-size-default frame-height-default frame-background-none frame-space-before-none frame-space-after-none frame-no-backgroundimage">
            <div class="frame-group-container">
                <div class="frame-group-inner">
                    <div class="frame-container frame-container-default">
                        <div class="frame-inner">
        <div class="frame-header">
            <h2 class="element-header h4 ">
                <span>About confidentiality and anonymity</span>
            </h2>
        </div>
        <div class="content-main">
        <div class="textmedia textmedia-above">
        <div class="textmedia-text">
            <p>All reports sent to the Ombudsperson Committee are treated confidentially. You can contact us anonymously, but this will limit our ability to ask questions or request further information from you.</p>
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
</div></div>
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
        </div>
`,
};

export const Fieldset = {
    name: "Fieldset",
    parameters: { docs: { description: { story: "A `Fieldset` of the form framework with a label heads its section: the legend is a ruled h4." } } },
    render: () => `
<div class="frame frame-default"><div class="frame-container frame-container-default"><div class="frame-inner">
<form action="#" novalidate="novalidate">
    <fieldset id="partner-fieldset-contact" class="form-element form-element-fieldset mb-3">
        <legend>Contact</legend>
        <div class="form-element form-element-text mb-3">
            <label class="form-label" for="partner-company">Company</label>
            <input id="partner-company" class="form-control" type="text" name="company" value="">
        </div>
        <div class="form-element form-element-email mb-3">
            <label class="form-label" for="partner-email">Email</label>
            <input id="partner-email" class="form-control" type="email" name="email" value="">
        </div>
    </fieldset>
</form>
</div></div></div>`,
};
