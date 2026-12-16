import { fragment } from '../helpers.js';

export default {
    title: "Components/Code block",
    parameters: { docs: { description: { component: "Code with a head that names its file or language and holds its actions. Long lines scroll." } } },
};

export const Default = {
    name: "Code with a title",
    parameters: {"docs": {"description": {"story": "`figure.code-block` with a `.code-block-head` and a `pre`. The `.code-block-title` is the file or the language; the copy button is the `.code-copy-button` of the code box. highlight.js on the server (`hljs-*`) and Prism in the browser take the same light scheme. For one command without a head take the code box."}, "source": {"code": "<figure class=\"code-block\">\n    <figcaption class=\"code-block-head\">\n        <span class=\"code-block-title\">EXT:my_sitepackage/Configuration/Sets/Main/setup.typoscript</span>\n        <a class=\"code-block-action\" href=\"#\" aria-label=\"Edit on GitHub\" title=\"Edit on GitHub\"><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github\"></use></svg></span></span></a>\n        <button type=\"button\" class=\"code-copy-button\" data-copy-code><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard\"></use></svg></span></span><span>Copy</span></button>\n    </figcaption>\n    <pre tabindex=\"0\"><code><span class=\"hljs-title\">10</span> = <span class=\"hljs-keyword\">TEXT</span>\n<span class=\"hljs-title\">10</span>.value = This is a text in uppercase\n<span class=\"hljs-title\">10</span>.stdWrap.case = upper</code></pre>\n</figure>", "language": "html"}}},
    render: () => fragment(`
<figure class="code-block">
    <figcaption class="code-block-head">
        <span class="code-block-title">EXT:my_sitepackage/Configuration/Sets/Main/setup.typoscript</span>
        <a class="code-block-action" href="#" aria-label="Edit on GitHub" title="Edit on GitHub"><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-brand-github"></use></svg></span></span></a>
        <button type="button" class="code-copy-button" data-copy-code><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard"></use></svg></span></span><span>Copy</span></button>
    </figcaption>
    <pre tabindex="0"><code><span class="hljs-title">10</span> = <span class="hljs-keyword">TEXT</span>
<span class="hljs-title">10</span>.value = This is a text in uppercase
<span class="hljs-title">10</span>.stdWrap.case = upper</code></pre>
</figure>
`),
};

export const Lines = {
    name: "Line numbers and marked lines",
    parameters: {"docs": {"description": {"story": "A `<span data-line-number=\"1\">` around a line shows its number, which is not copied; `<span data-emphasize-line>` marks a line."}, "source": {"code": "<figure class=\"code-block\">\n    <figcaption class=\"code-block-head\">\n        <span class=\"code-block-title\">EXT:my_extension/Classes/Controller/BlogController.php</span>\n        <button type=\"button\" class=\"code-copy-button\" data-copy-code><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard\"></use></svg></span></span><span>Copy</span></button>\n    </figcaption>\n    <pre tabindex=\"0\"><code><span data-line-number=\"1\"><span class=\"hljs-meta\">&lt;?php</span></span>\n<span data-line-number=\"2\"></span>\n<span data-line-number=\"3\"><span class=\"hljs-keyword\">declare</span>(strict_types=<span class=\"hljs-number\">1</span>);</span>\n<span data-line-number=\"4\"></span>\n<span data-line-number=\"5\"><span class=\"hljs-keyword\">namespace</span> <span class=\"hljs-title\">MyVendor</span>\\<span class=\"hljs-title\">MyExtension</span>\\<span class=\"hljs-title\">Controller</span>;</span>\n<span data-line-number=\"6\"></span>\n<span data-line-number=\"7\"><span class=\"hljs-keyword\">final</span> <span class=\"hljs-keyword\">class</span> <span class=\"hljs-title\">BlogController</span></span>\n<span data-line-number=\"8\">{</span>\n<span data-line-number=\"9\">    <span class=\"hljs-comment\">// Cached for an hour, as the list changes rarely</span></span>\n<span data-line-number=\"10\">    <span class=\"hljs-keyword\">public</span> <span class=\"hljs-keyword\">function</span> <span class=\"hljs-title\">listAction</span>(): <span class=\"hljs-title\">ResponseInterface</span></span>\n<span data-line-number=\"11\">    {</span>\n<span data-emphasize-line><span data-line-number=\"12\">        <span class=\"hljs-variable\">$this</span>-&gt;view-&gt;assign(<span class=\"hljs-string\">'blogs'</span>, <span class=\"hljs-variable\">$this</span>-&gt;blogRepository-&gt;findAll());</span></span>\n<span data-line-number=\"13\">        <span class=\"hljs-keyword\">return</span> <span class=\"hljs-variable\">$this</span>-&gt;htmlResponse();</span>\n<span data-line-number=\"14\">    }</span>\n<span data-line-number=\"15\">}</span></code></pre>\n</figure>", "language": "html"}}},
    render: () => fragment(`
<figure class="code-block">
    <figcaption class="code-block-head">
        <span class="code-block-title">EXT:my_extension/Classes/Controller/BlogController.php</span>
        <button type="button" class="code-copy-button" data-copy-code><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard"></use></svg></span></span><span>Copy</span></button>
    </figcaption>
    <pre tabindex="0"><code><span data-line-number="1"><span class="hljs-meta">&lt;?php</span></span>
<span data-line-number="2"></span>
<span data-line-number="3"><span class="hljs-keyword">declare</span>(strict_types=<span class="hljs-number">1</span>);</span>
<span data-line-number="4"></span>
<span data-line-number="5"><span class="hljs-keyword">namespace</span> <span class="hljs-title">MyVendor</span>\\<span class="hljs-title">MyExtension</span>\\<span class="hljs-title">Controller</span>;</span>
<span data-line-number="6"></span>
<span data-line-number="7"><span class="hljs-keyword">final</span> <span class="hljs-keyword">class</span> <span class="hljs-title">BlogController</span></span>
<span data-line-number="8">{</span>
<span data-line-number="9">    <span class="hljs-comment">// Cached for an hour, as the list changes rarely</span></span>
<span data-line-number="10">    <span class="hljs-keyword">public</span> <span class="hljs-keyword">function</span> <span class="hljs-title">listAction</span>(): <span class="hljs-title">ResponseInterface</span></span>
<span data-line-number="11">    {</span>
<span data-emphasize-line><span data-line-number="12">        <span class="hljs-variable">$this</span>-&gt;view-&gt;assign(<span class="hljs-string">'blogs'</span>, <span class="hljs-variable">$this</span>-&gt;blogRepository-&gt;findAll());</span></span>
<span data-line-number="13">        <span class="hljs-keyword">return</span> <span class="hljs-variable">$this</span>-&gt;htmlResponse();</span>
<span data-line-number="14">    }</span>
<span data-line-number="15">}</span></code></pre>
</figure>
`),
};

export const Folded = {
    name: "Folded lines",
    parameters: {"docs": {"description": {"story": "Lines in a `.code-fold` fold behind the `button.code-fold-toggle` before them, with `data-fold-label` as its text. `data-code-unfold` in the head opens all of them and folds them again; it stays `hidden` until the script is there. Without the script every line shows. A copy always takes the whole code."}, "source": {"code": "<figure class=\"code-block\">\n    <figcaption class=\"code-block-head\">\n        <span class=\"code-block-title\">PHP</span>\n        <button type=\"button\" class=\"code-block-action\" data-code-unfold aria-label=\"Show all lines\" hidden><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-expand\"></use></svg></span></span></button>\n        <button type=\"button\" class=\"code-copy-button\" data-copy-code><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard\"></use></svg></span></span><span>Copy</span></button>\n    </figcaption>\n    <pre tabindex=\"0\"><code><button type=\"button\" class=\"code-fold-toggle\" data-fold-label=\"5 lines\" aria-label=\"Show 5 lines\"></button><span class=\"code-fold\"><span class=\"hljs-meta\">&lt;?php</span>\n\n<span class=\"hljs-keyword\">declare</span>(strict_types=<span class=\"hljs-number\">1</span>);\n\n<span class=\"hljs-keyword\">namespace</span> <span class=\"hljs-title\">MyVendor</span>\\<span class=\"hljs-title\">MyExtension</span>\\<span class=\"hljs-title\">Controller</span>;\n</span>\n<span class=\"hljs-keyword\">final</span> <span class=\"hljs-keyword\">class</span> <span class=\"hljs-title\">BlogController</span>\n{\n    <span class=\"hljs-comment\">// Cached for an hour, as the list changes rarely</span>\n    <span class=\"hljs-keyword\">public</span> <span class=\"hljs-keyword\">function</span> <span class=\"hljs-title\">listAction</span>(): <span class=\"hljs-title\">ResponseInterface</span>\n    {\n        <span class=\"hljs-variable\">$this</span>-&gt;view-&gt;assign(<span class=\"hljs-string\">'blogs'</span>, <span class=\"hljs-variable\">$this</span>-&gt;blogRepository-&gt;findAll());\n        <span class=\"hljs-keyword\">return</span> <span class=\"hljs-variable\">$this</span>-&gt;htmlResponse();\n    }\n}</code></pre>\n</figure>", "language": "html"}}},
    render: () => fragment(`
<figure class="code-block">
    <figcaption class="code-block-head">
        <span class="code-block-title">PHP</span>
        <button type="button" class="code-block-action" data-code-unfold aria-label="Show all lines" hidden><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-expand"></use></svg></span></span></button>
        <button type="button" class="code-copy-button" data-copy-code><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard"></use></svg></span></span><span>Copy</span></button>
    </figcaption>
    <pre tabindex="0"><code><button type="button" class="code-fold-toggle" data-fold-label="5 lines" aria-label="Show 5 lines"></button><span class="code-fold"><span class="hljs-meta">&lt;?php</span>

<span class="hljs-keyword">declare</span>(strict_types=<span class="hljs-number">1</span>);

<span class="hljs-keyword">namespace</span> <span class="hljs-title">MyVendor</span>\\<span class="hljs-title">MyExtension</span>\\<span class="hljs-title">Controller</span>;
</span>
<span class="hljs-keyword">final</span> <span class="hljs-keyword">class</span> <span class="hljs-title">BlogController</span>
{
    <span class="hljs-comment">// Cached for an hour, as the list changes rarely</span>
    <span class="hljs-keyword">public</span> <span class="hljs-keyword">function</span> <span class="hljs-title">listAction</span>(): <span class="hljs-title">ResponseInterface</span>
    {
        <span class="hljs-variable">$this</span>-&gt;view-&gt;assign(<span class="hljs-string">'blogs'</span>, <span class="hljs-variable">$this</span>-&gt;blogRepository-&gt;findAll());
        <span class="hljs-keyword">return</span> <span class="hljs-variable">$this</span>-&gt;htmlResponse();
    }
}</code></pre>
</figure>
`),
};

export const Diff = {
    name: "Changes",
    parameters: {"docs": {"description": {"story": "The lines of a diff, `.hljs-addition` and `.hljs-deletion`, take the tones of success and danger."}, "source": {"code": "<figure class=\"code-block\">\n    <figcaption class=\"code-block-head\">\n        <span class=\"code-block-title\">Configuration/Services.yaml</span>\n        <button type=\"button\" class=\"code-copy-button\" data-copy-code><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard\"></use></svg></span></span><span>Copy</span></button>\n    </figcaption>\n    <pre tabindex=\"0\"><code> services:\n   _defaults:\n<span class=\"hljs-deletion\">-    autowire: false</span>\n<span class=\"hljs-addition\">+    autowire: true</span>\n     autoconfigure: true</code></pre>\n</figure>", "language": "html"}}},
    render: () => fragment(`
<figure class="code-block">
    <figcaption class="code-block-head">
        <span class="code-block-title">Configuration/Services.yaml</span>
        <button type="button" class="code-copy-button" data-copy-code><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard"></use></svg></span></span><span>Copy</span></button>
    </figcaption>
    <pre tabindex="0"><code> services:
   _defaults:
<span class="hljs-deletion">-    autowire: false</span>
<span class="hljs-addition">+    autowire: true</span>
     autoconfigure: true</code></pre>
</figure>
`),
};

export const Prism = {
    name: "Highlighted in the browser",
    parameters: {"docs": {"description": {"story": "With `language-*` on the `code` Prism highlights it in the browser."}, "source": {"code": "<figure class=\"code-block\">\n    <figcaption class=\"code-block-head\">\n        <span class=\"code-block-title\">YAML</span>\n        <button type=\"button\" class=\"code-copy-button\" data-copy-code><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard\"></use></svg></span></span><span>Copy</span></button>\n    </figcaption>\n    <pre tabindex=\"0\"><code class=\"language-yaml\">services:\n  _defaults:\n    autowire: true # for all services\n    public: false</code></pre>\n</figure>", "language": "html"}}},
    render: () => fragment(`
<figure class="code-block">
    <figcaption class="code-block-head">
        <span class="code-block-title">YAML</span>
        <button type="button" class="code-copy-button" data-copy-code><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard"></use></svg></span></span><span>Copy</span></button>
    </figcaption>
    <pre tabindex="0"><code class="language-yaml">services:
  _defaults:
    autowire: true # for all services
    public: false</code></pre>
</figure>
`),
};
