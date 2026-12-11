import { fragment } from '../helpers.js';

export default {
    title: "Actions & forms/File upload",
    parameters: { docs: { description: { component: "A file field, and an upload that shows the image it holds.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`fileupload`)." } } },
};

export const Field = {
    name: "File field",
    parameters: {"docs": {"description": {"story": "`input.form-control` of the type `file`: the button stands in the field as a gray part, the name of the file beside it. It takes the border, the focus, `.is-invalid` and `disabled` of every field. The form theme renders a `FileType` this way."}, "source": {"code": "<div class=\"form-group\">\n    <label for=\"fileupload-field-plain\" class=\"form-label\">Contract</label>\n    <input type=\"file\" class=\"form-control\" id=\"fileupload-field-plain\" aria-describedby=\"fileupload-field-plain-help\">\n            <div id=\"fileupload-field-plain-help\" class=\"form-text\">PDF, 5 MB at most.</div>    </div>\n<div class=\"form-group\">\n    <label for=\"fileupload-field-invalid\" class=\"form-label\">Invoice, invalid</label>\n    <input type=\"file\" class=\"form-control is-invalid\" id=\"fileupload-field-invalid\">\n    <div class=\"invalid-feedback\">Please choose a PDF file.</div>            </div>\n<div class=\"form-group mb-0\">\n    <label for=\"fileupload-field-disabled\" class=\"form-label\">Certificate, disabled</label>\n    <input type=\"file\" class=\"form-control\" id=\"fileupload-field-disabled\" disabled>\n                </div>", "language": "html"}}, "hottie": {"twig": "{% for state in states %}\n    <div class=\"form-group{% if loop.last %} mb-0{% endif %}\">\n        <label for=\"fileupload-field-{{ state.id }}\" class=\"form-label\">{{ state.label }}</label>\n        <input type=\"file\" class=\"form-control{% if state.invalid is defined %} is-invalid{% endif %}\" id=\"fileupload-field-{{ state.id }}\"{% if state.disabled is defined %} disabled{% endif %}{% if state.help is defined %} aria-describedby=\"fileupload-field-{{ state.id }}-help\"{% endif %}>\n        {% if state.invalid is defined %}<div class=\"invalid-feedback\">{{ state.invalid }}</div>{% endif %}\n        {% if state.help is defined %}<div id=\"fileupload-field-{{ state.id }}-help\" class=\"form-text\">{{ state.help }}</div>{% endif %}\n    </div>\n{% endfor %}", "data": "{\n    \"accept\": \"image/jpeg,image/png,image/svg+xml\",\n    \"maxSize\": 2097152,\n    \"hint\": \"JPG, PNG or SVG, 2 MB at most.\",\n    \"logo\": {\n        \"label\": \"Logo\",\n        \"current\": \"typo3-soul.svg\"\n    },\n    \"avatar\": {\n        \"label\": \"Photo\",\n        \"current\": null\n    },\n    \"states\": [\n        {\n            \"label\": \"Contract\",\n            \"id\": \"plain\",\n            \"help\": \"PDF, 5 MB at most.\"\n        },\n        {\n            \"label\": \"Invoice, invalid\",\n            \"id\": \"invalid\",\n            \"invalid\": \"Please choose a PDF file.\"\n        },\n        {\n            \"label\": \"Certificate, disabled\",\n            \"id\": \"disabled\",\n            \"disabled\": true\n        }\n    ]\n}"}},
    render: () => fragment(`
                    <div class="form-group">
        <label for="fileupload-field-plain" class="form-label">Contract</label>
        <input type="file" class="form-control" id="fileupload-field-plain" aria-describedby="fileupload-field-plain-help">
                <div id="fileupload-field-plain-help" class="form-text">PDF, 5 MB at most.</div>    </div>
    <div class="form-group">
        <label for="fileupload-field-invalid" class="form-label">Invoice, invalid</label>
        <input type="file" class="form-control is-invalid" id="fileupload-field-invalid">
        <div class="invalid-feedback">Please choose a PDF file.</div>            </div>
    <div class="form-group mb-0">
        <label for="fileupload-field-disabled" class="form-label">Certificate, disabled</label>
        <input type="file" class="form-control" id="fileupload-field-disabled" disabled="">
                    </div>


`),
};

export const Logo = {
    name: "Upload with a preview, a logo",
    parameters: {"docs": {"description": {"story": "`.file-upload` with `data-file-upload` shows the image a field holds beside the field: `.file-upload-preview` with the `img.file-upload-image`, which shows the whole image, and `.file-upload-body` with the `input.file-upload-input`, a `.file-upload-hint`, the `.file-upload-error` and the `.file-upload-status`. Pick an image: the preview shows it in the frame of a state that is on (`.has-new`), the status names the file and offers to discard it (`data-file-upload-reset`). A file of another type than the `accept` of the input, or one larger than `data-max-size` in bytes, is not kept and the error says why; `data-error-type` and `data-error-size` set other messages. The form type `FileUploadType` renders this markup, with the options `current_file`, `variant`, `accept`, `max_size` and `hint`."}, "source": {"code": "<div class=\"form-group mb-0\">\n    <label for=\"fileupload-logo\" class=\"form-label\">Logo</label>\n    <div class=\"file-upload\" data-file-upload data-max-size=\"2097152\">\n        <div class=\"file-upload-preview\">\n            <img class=\"file-upload-image\" src=\"dist/images/typo3-soul.64e3dbba.svg\" alt=\"\">\n            <span class=\"file-upload-empty\">No image</span>\n        </div>\n        <div class=\"file-upload-body\">\n            <input type=\"file\" class=\"form-control file-upload-input\" id=\"fileupload-logo\" accept=\"image/jpeg,image/png,image/svg+xml\" aria-describedby=\"fileupload-logo-hint\">\n            <p class=\"file-upload-hint\" id=\"fileupload-logo-hint\">JPG, PNG or SVG, 2 MB at most.</p>\n            <p class=\"file-upload-error invalid-feedback\" role=\"alert\" hidden></p>\n            <p class=\"file-upload-status\" hidden>\n                <span class=\"file-upload-status-text\">New image, not saved yet: <span class=\"file-upload-name\"></span></span>\n                <button type=\"button\" class=\"btn btn-default btn-sm\" data-file-upload-reset>Discard the new image</button>\n            </p>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"form-group mb-0\">\n    <label for=\"fileupload-logo\" class=\"form-label\">{{ logo.label }}</label>\n    <div class=\"file-upload\" data-file-upload data-max-size=\"{{ maxSize }}\">\n        <div class=\"file-upload-preview\">\n            <img class=\"file-upload-image\"{% if logo.current %} src=\"{{ asset('bundles/template/images/' ~ logo.current, 'template') }}\"{% else %} hidden{% endif %} alt=\"\">\n            <span class=\"file-upload-empty\">No image</span>\n        </div>\n        <div class=\"file-upload-body\">\n            <input type=\"file\" class=\"form-control file-upload-input\" id=\"fileupload-logo\" accept=\"{{ accept }}\" aria-describedby=\"fileupload-logo-hint\">\n            <p class=\"file-upload-hint\" id=\"fileupload-logo-hint\">{{ hint }}</p>\n            <p class=\"file-upload-error invalid-feedback\" role=\"alert\" hidden></p>\n            <p class=\"file-upload-status\" hidden>\n                <span class=\"file-upload-status-text\">New image, not saved yet: <span class=\"file-upload-name\"></span></span>\n                <button type=\"button\" class=\"btn btn-default btn-sm\" data-file-upload-reset>Discard the new image</button>\n            </p>\n        </div>\n    </div>\n</div>", "data": "{\n    \"accept\": \"image/jpeg,image/png,image/svg+xml\",\n    \"maxSize\": 2097152,\n    \"hint\": \"JPG, PNG or SVG, 2 MB at most.\",\n    \"logo\": {\n        \"label\": \"Logo\",\n        \"current\": \"typo3-soul.svg\"\n    },\n    \"avatar\": {\n        \"label\": \"Photo\",\n        \"current\": null\n    },\n    \"states\": [\n        {\n            \"label\": \"Contract\",\n            \"id\": \"plain\",\n            \"help\": \"PDF, 5 MB at most.\"\n        },\n        {\n            \"label\": \"Invoice, invalid\",\n            \"id\": \"invalid\",\n            \"invalid\": \"Please choose a PDF file.\"\n        },\n        {\n            \"label\": \"Certificate, disabled\",\n            \"id\": \"disabled\",\n            \"disabled\": true\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="form-group mb-0">
    <label for="fileupload-logo" class="form-label">Logo</label>
    <div class="file-upload" data-file-upload="" data-max-size="2097152">
        <div class="file-upload-preview">
            <img class="file-upload-image" src="dist/images/typo3-soul.64e3dbba.svg" alt="">
            <span class="file-upload-empty">No image</span>
        </div>
        <div class="file-upload-body">
            <input type="file" class="form-control file-upload-input" id="fileupload-logo" accept="image/jpeg,image/png,image/svg+xml" aria-describedby="fileupload-logo-hint">
            <p class="file-upload-hint" id="fileupload-logo-hint">JPG, PNG or SVG, 2 MB at most.</p>
            <p class="file-upload-error invalid-feedback" role="alert" hidden=""></p>
            <p class="file-upload-status" hidden="">
                <span class="file-upload-status-text">New image, not saved yet: <span class="file-upload-name"></span></span>
                <button type="button" class="btn btn-default btn-sm" data-file-upload-reset="">Discard the new image</button>
            </p>
        </div>
    </div>
</div>


`),
};

export const Avatar = {
    name: "Upload with a preview, an avatar",
    parameters: {"docs": {"description": {"story": "`.file-upload.is-avatar` fills a circle with the image. Without a current image the preview says so in `.file-upload-empty`."}, "source": {"code": "<div class=\"form-group mb-0\">\n    <label for=\"fileupload-avatar\" class=\"form-label\">Photo</label>\n    <div class=\"file-upload is-avatar\" data-file-upload data-max-size=\"2097152\">\n        <div class=\"file-upload-preview\">\n            <img class=\"file-upload-image\" hidden alt=\"\">\n            <span class=\"file-upload-empty\">No image</span>\n        </div>\n        <div class=\"file-upload-body\">\n            <input type=\"file\" class=\"form-control file-upload-input\" id=\"fileupload-avatar\" accept=\"image/jpeg,image/png,image/svg+xml\" aria-describedby=\"fileupload-avatar-hint\">\n            <p class=\"file-upload-hint\" id=\"fileupload-avatar-hint\">JPG, PNG or SVG, 2 MB at most.</p>\n            <p class=\"file-upload-error invalid-feedback\" role=\"alert\" hidden></p>\n            <p class=\"file-upload-status\" hidden>\n                <span class=\"file-upload-status-text\">New image, not saved yet: <span class=\"file-upload-name\"></span></span>\n                <button type=\"button\" class=\"btn btn-default btn-sm\" data-file-upload-reset>Discard the new image</button>\n            </p>\n        </div>\n    </div>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"form-group mb-0\">\n    <label for=\"fileupload-avatar\" class=\"form-label\">{{ avatar.label }}</label>\n    <div class=\"file-upload is-avatar\" data-file-upload data-max-size=\"{{ maxSize }}\">\n        <div class=\"file-upload-preview\">\n            <img class=\"file-upload-image\"{% if avatar.current %} src=\"{{ asset('bundles/template/images/' ~ avatar.current, 'template') }}\"{% else %} hidden{% endif %} alt=\"\">\n            <span class=\"file-upload-empty\">No image</span>\n        </div>\n        <div class=\"file-upload-body\">\n            <input type=\"file\" class=\"form-control file-upload-input\" id=\"fileupload-avatar\" accept=\"{{ accept }}\" aria-describedby=\"fileupload-avatar-hint\">\n            <p class=\"file-upload-hint\" id=\"fileupload-avatar-hint\">{{ hint }}</p>\n            <p class=\"file-upload-error invalid-feedback\" role=\"alert\" hidden></p>\n            <p class=\"file-upload-status\" hidden>\n                <span class=\"file-upload-status-text\">New image, not saved yet: <span class=\"file-upload-name\"></span></span>\n                <button type=\"button\" class=\"btn btn-default btn-sm\" data-file-upload-reset>Discard the new image</button>\n            </p>\n        </div>\n    </div>\n</div>", "data": "{\n    \"accept\": \"image/jpeg,image/png,image/svg+xml\",\n    \"maxSize\": 2097152,\n    \"hint\": \"JPG, PNG or SVG, 2 MB at most.\",\n    \"logo\": {\n        \"label\": \"Logo\",\n        \"current\": \"typo3-soul.svg\"\n    },\n    \"avatar\": {\n        \"label\": \"Photo\",\n        \"current\": null\n    },\n    \"states\": [\n        {\n            \"label\": \"Contract\",\n            \"id\": \"plain\",\n            \"help\": \"PDF, 5 MB at most.\"\n        },\n        {\n            \"label\": \"Invoice, invalid\",\n            \"id\": \"invalid\",\n            \"invalid\": \"Please choose a PDF file.\"\n        },\n        {\n            \"label\": \"Certificate, disabled\",\n            \"id\": \"disabled\",\n            \"disabled\": true\n        }\n    ]\n}"}},
    render: () => fragment(`
                <div class="form-group mb-0">
    <label for="fileupload-avatar" class="form-label">Photo</label>
    <div class="file-upload is-avatar" data-file-upload="" data-max-size="2097152">
        <div class="file-upload-preview">
            <img class="file-upload-image" hidden="" alt="">
            <span class="file-upload-empty">No image</span>
        </div>
        <div class="file-upload-body">
            <input type="file" class="form-control file-upload-input" id="fileupload-avatar" accept="image/jpeg,image/png,image/svg+xml" aria-describedby="fileupload-avatar-hint">
            <p class="file-upload-hint" id="fileupload-avatar-hint">JPG, PNG or SVG, 2 MB at most.</p>
            <p class="file-upload-error invalid-feedback" role="alert" hidden=""></p>
            <p class="file-upload-status" hidden="">
                <span class="file-upload-status-text">New image, not saved yet: <span class="file-upload-name"></span></span>
                <button type="button" class="btn btn-default btn-sm" data-file-upload-reset="">Discard the new image</button>
            </p>
        </div>
    </div>
</div>


`),
};
