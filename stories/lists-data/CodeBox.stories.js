import { fragment } from '../helpers.js';

export default {
    title: "Lists & data/Code box",
    parameters: { docs: { description: { component: "Code, a command or a commit message on a light ground, its lines kept and wrapped.\n\nFrom the styleguide of `t3g/symfony-template-bundle` (`codebox`)." } } },
};

export const Block = {
    name: "Code box",
    parameters: {"docs": {"description": {"story": "`pre.code-box` or `code.code-box`: a light box with round corners, the lines kept (`white-space: pre-wrap`) and a long word such as a URL broken anywhere, so it never makes the page scroll sideways. The `pre` in a `.detail-text` looks the same."}, "source": {"code": "<pre class=\"code-box\">composer require t3g/symfony-template-bundle\n./composer.json has been updated\nRunning composer update t3g/symfony-template-bundle\nLoading composer repositories with package information\nUpdating dependencies\nLock file operations: 1 install, 0 updates, 0 removals\n  - Locking t3g/symfony-template-bundle (7.2.0)</pre>", "language": "html"}}, "hottie": {"twig": "<pre class=\"code-box\">{{ output }}</pre>", "data": "{\n    \"commands\": [\n        {\n            \"label\": \"Check out patch set 3\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git checkout FETCH_HEAD\"\n        },\n        {\n            \"label\": \"Cherry-pick onto main\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git cherry-pick FETCH_HEAD\"\n        }\n    ],\n    \"message\": {\n        \"text\": \"[BUGFIX] Avoid a reload when one field of several rows is edited\\n\\nThe list view asked for a reload after a field of several records\\nwas edited, although no other field of them is shown.\\n\\nOnly the field that changed is checked now.\",\n        \"footer\": [\n            {\n                \"label\": \"Resolves\",\n                \"issue\": 91089\n            },\n            {\n                \"label\": \"Related\",\n                \"issue\": 90412\n            },\n            {\n                \"label\": \"Releases\",\n                \"text\": \"main, 13.4\"\n            }\n        ]\n    },\n    \"php\": \"<?php\\n\\n// Counts the open issues of a category\\nfinal class IssueCounter\\n{\\n    public function count(string $category, bool $open = true): int\\n    {\\n        return \\\\count($this->issues->findBy(['category' => $category, 'open' => $open]));\\n    }\\n}\",\n    \"twig\": \"{% for issue in issues|slice(0, 20) %}\\n    <a class=\\\"row-list-item\\\" href=\\\"{{ path('issue_show', {id: issue.id}) }}\\\">#{{ issue.id }}</a>\\n{% endfor %}\",\n    \"output\": \"composer require t3g/symfony-template-bundle\\n./composer.json has been updated\\nRunning composer update t3g/symfony-template-bundle\\nLoading composer repositories with package information\\nUpdating dependencies\\nLock file operations: 1 install, 0 updates, 0 removals\\n  - Locking t3g/symfony-template-bundle (7.2.0)\"\n}"}},
    render: () => fragment(`
                <pre class="code-box">composer require t3g/symfony-template-bundle
./composer.json has been updated
Running composer update t3g/symfony-template-bundle
Loading composer repositories with package information
Updating dependencies
Lock file operations: 1 install, 0 updates, 0 removals
  - Locking t3g/symfony-template-bundle (7.2.0)</pre>


`),
};

export const Command = {
    name: "A command to copy",
    parameters: {"docs": {"description": {"story": "`.code-copy` around the box and a `.code-copy-button` after it: the button stands in the upper right corner of the box, the code keeps the room for it free and wraps before it. With `data-copy-code` it copies the `pre` beside it and says so for a moment (`.is-copied`). On a phone the button is its icon, so the code keeps more room."}, "source": {"code": "<dl class=\"fact-list\">\n            <div>\n            <dt>Check out patch set 3</dt>\n            <dd class=\"code-copy\">\n                <pre class=\"code-box\">git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 &amp;&amp; git checkout FETCH_HEAD</pre>\n                <button type=\"button\" class=\"code-copy-button\" data-copy-code><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard\"></use></svg></span></span><span>Copy</span></button>\n            </dd>\n        </div>\n            <div>\n            <dt>Cherry-pick onto main</dt>\n            <dd class=\"code-copy\">\n                <pre class=\"code-box\">git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 &amp;&amp; git cherry-pick FETCH_HEAD</pre>\n                <button type=\"button\" class=\"code-copy-button\" data-copy-code><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard\"></use></svg></span></span><span>Copy</span></button>\n            </dd>\n        </div>\n    </dl>", "language": "html"}}, "hottie": {"twig": "<dl class=\"fact-list\">\n    {% for item in commands %}\n        <div>\n            <dt>{{ item.label }}</dt>\n            <dd class=\"code-copy\">\n                <pre class=\"code-box\">{{ item.command }}</pre>\n                <button type=\"button\" class=\"code-copy-button\" data-copy-code>{{ icon('actions-clipboard') }}<span>Copy</span></button>\n            </dd>\n        </div>\n    {% endfor %}\n</dl>", "data": "{\n    \"commands\": [\n        {\n            \"label\": \"Check out patch set 3\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git checkout FETCH_HEAD\"\n        },\n        {\n            \"label\": \"Cherry-pick onto main\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git cherry-pick FETCH_HEAD\"\n        }\n    ],\n    \"message\": {\n        \"text\": \"[BUGFIX] Avoid a reload when one field of several rows is edited\\n\\nThe list view asked for a reload after a field of several records\\nwas edited, although no other field of them is shown.\\n\\nOnly the field that changed is checked now.\",\n        \"footer\": [\n            {\n                \"label\": \"Resolves\",\n                \"issue\": 91089\n            },\n            {\n                \"label\": \"Related\",\n                \"issue\": 90412\n            },\n            {\n                \"label\": \"Releases\",\n                \"text\": \"main, 13.4\"\n            }\n        ]\n    },\n    \"php\": \"<?php\\n\\n// Counts the open issues of a category\\nfinal class IssueCounter\\n{\\n    public function count(string $category, bool $open = true): int\\n    {\\n        return \\\\count($this->issues->findBy(['category' => $category, 'open' => $open]));\\n    }\\n}\",\n    \"twig\": \"{% for issue in issues|slice(0, 20) %}\\n    <a class=\\\"row-list-item\\\" href=\\\"{{ path('issue_show', {id: issue.id}) }}\\\">#{{ issue.id }}</a>\\n{% endfor %}\",\n    \"output\": \"composer require t3g/symfony-template-bundle\\n./composer.json has been updated\\nRunning composer update t3g/symfony-template-bundle\\nLoading composer repositories with package information\\nUpdating dependencies\\nLock file operations: 1 install, 0 updates, 0 removals\\n  - Locking t3g/symfony-template-bundle (7.2.0)\"\n}"}},
    render: () => fragment(`
                <dl class="fact-list">
            <div>
            <dt>Check out patch set 3</dt>
            <dd class="code-copy">
                <pre class="code-box">git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 &amp;&amp; git checkout FETCH_HEAD</pre>
                <button type="button" class="code-copy-button" data-copy-code=""><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard"></use></svg></span></span><span>Copy</span></button>
            </dd>
        </div>
            <div>
            <dt>Cherry-pick onto main</dt>
            <dd class="code-copy">
                <pre class="code-box">git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 &amp;&amp; git cherry-pick FETCH_HEAD</pre>
                <button type="button" class="code-copy-button" data-copy-code=""><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard"></use></svg></span></span><span>Copy</span></button>
            </dd>
        </div>
    </dl>


`),
};

export const Message = {
    name: "Commit message",
    parameters: {"docs": {"description": {"story": "`.code-box.is-plain` keeps the text without the box, for example a commit message in a section. Links in a code box are underlined like those of a text."}, "source": {"code": "<pre class=\"code-box is-plain\">[BUGFIX] Avoid a reload when one field of several rows is edited\n\nThe list view asked for a reload after a field of several records\nwas edited, although no other field of them is shown.\n\nOnly the field that changed is checked now.</pre>\n<pre class=\"code-box is-plain border-top pt-3 mt-3\">Resolves: <a href=\"#\">#91089</a>\nRelated: <a href=\"#\">#90412</a>\nReleases: main, 13.4</pre>", "language": "html"}}, "hottie": {"twig": "<pre class=\"code-box is-plain\">{{ message.text }}</pre>\n<pre class=\"code-box is-plain border-top pt-3 mt-3\">\n    {%- for line in message.footer -%}\n        {{ line.label }}: {% if line.issue is defined %}<a href=\"#\">#{{ line.issue }}</a>{% else %}{{ line.text }}{% endif %}{{ loop.last ? '' : \"\\n\" }}\n    {%- endfor -%}\n</pre>", "data": "{\n    \"commands\": [\n        {\n            \"label\": \"Check out patch set 3\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git checkout FETCH_HEAD\"\n        },\n        {\n            \"label\": \"Cherry-pick onto main\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git cherry-pick FETCH_HEAD\"\n        }\n    ],\n    \"message\": {\n        \"text\": \"[BUGFIX] Avoid a reload when one field of several rows is edited\\n\\nThe list view asked for a reload after a field of several records\\nwas edited, although no other field of them is shown.\\n\\nOnly the field that changed is checked now.\",\n        \"footer\": [\n            {\n                \"label\": \"Resolves\",\n                \"issue\": 91089\n            },\n            {\n                \"label\": \"Related\",\n                \"issue\": 90412\n            },\n            {\n                \"label\": \"Releases\",\n                \"text\": \"main, 13.4\"\n            }\n        ]\n    },\n    \"php\": \"<?php\\n\\n// Counts the open issues of a category\\nfinal class IssueCounter\\n{\\n    public function count(string $category, bool $open = true): int\\n    {\\n        return \\\\count($this->issues->findBy(['category' => $category, 'open' => $open]));\\n    }\\n}\",\n    \"twig\": \"{% for issue in issues|slice(0, 20) %}\\n    <a class=\\\"row-list-item\\\" href=\\\"{{ path('issue_show', {id: issue.id}) }}\\\">#{{ issue.id }}</a>\\n{% endfor %}\",\n    \"output\": \"composer require t3g/symfony-template-bundle\\n./composer.json has been updated\\nRunning composer update t3g/symfony-template-bundle\\nLoading composer repositories with package information\\nUpdating dependencies\\nLock file operations: 1 install, 0 updates, 0 removals\\n  - Locking t3g/symfony-template-bundle (7.2.0)\"\n}"}},
    render: () => fragment(`
                <pre class="code-box is-plain">[BUGFIX] Avoid a reload when one field of several rows is edited

The list view asked for a reload after a field of several records
was edited, although no other field of them is shown.

Only the field that changed is checked now.</pre>
<pre class="code-box is-plain border-top pt-3 mt-3">Resolves: <a href="#">#91089</a>
Related: <a href="#">#90412</a>
Releases: main, 13.4</pre>


`),
};

export const Highlight = {
    name: "Highlighted code",
    parameters: {"docs": {"description": {"story": "Code that Prism highlights (`code.language-<name>`) takes a light scheme in a `.code-box` and in a `.detail-text`, each color readable on the light ground. Everywhere else the dark theme Okaidia stays. A box of several lines takes the `.code-copy-button` in the same corner."}, "source": {"code": "<div class=\"code-copy\">\n    <pre class=\"code-box\"><code class=\"language-php\">&lt;?php\n\n// Counts the open issues of a category\nfinal class IssueCounter\n{\n    public function count(string $category, bool $open = true): int\n    {\n        return \\count($this-&gt;issues-&gt;findBy([&#039;category&#039; =&gt; $category, &#039;open&#039; =&gt; $open]));\n    }\n}</code></pre>\n    <button type=\"button\" class=\"code-copy-button\" data-copy-code><span class=\"icon icon-size-auto icon-state-default\"><span class=\"icon-markup\"><svg role=\"img\" class=\"icon-color\"><use xlink:href=\"dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard\"></use></svg></span></span><span>Copy</span></button>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"code-copy\">\n    <pre class=\"code-box\"><code class=\"language-php\">{{ php }}</code></pre>\n    <button type=\"button\" class=\"code-copy-button\" data-copy-code>{{ icon('actions-clipboard') }}<span>Copy</span></button>\n</div>", "data": "{\n    \"commands\": [\n        {\n            \"label\": \"Check out patch set 3\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git checkout FETCH_HEAD\"\n        },\n        {\n            \"label\": \"Cherry-pick onto main\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git cherry-pick FETCH_HEAD\"\n        }\n    ],\n    \"message\": {\n        \"text\": \"[BUGFIX] Avoid a reload when one field of several rows is edited\\n\\nThe list view asked for a reload after a field of several records\\nwas edited, although no other field of them is shown.\\n\\nOnly the field that changed is checked now.\",\n        \"footer\": [\n            {\n                \"label\": \"Resolves\",\n                \"issue\": 91089\n            },\n            {\n                \"label\": \"Related\",\n                \"issue\": 90412\n            },\n            {\n                \"label\": \"Releases\",\n                \"text\": \"main, 13.4\"\n            }\n        ]\n    },\n    \"php\": \"<?php\\n\\n// Counts the open issues of a category\\nfinal class IssueCounter\\n{\\n    public function count(string $category, bool $open = true): int\\n    {\\n        return \\\\count($this->issues->findBy(['category' => $category, 'open' => $open]));\\n    }\\n}\",\n    \"twig\": \"{% for issue in issues|slice(0, 20) %}\\n    <a class=\\\"row-list-item\\\" href=\\\"{{ path('issue_show', {id: issue.id}) }}\\\">#{{ issue.id }}</a>\\n{% endfor %}\",\n    \"output\": \"composer require t3g/symfony-template-bundle\\n./composer.json has been updated\\nRunning composer update t3g/symfony-template-bundle\\nLoading composer repositories with package information\\nUpdating dependencies\\nLock file operations: 1 install, 0 updates, 0 removals\\n  - Locking t3g/symfony-template-bundle (7.2.0)\"\n}"}},
    render: () => fragment(`
                <div class="code-copy">
    <pre class="code-box"><code class="language-php">&lt;?php

// Counts the open issues of a category
final class IssueCounter
{
    public function count(string $category, bool $open = true): int
    {
        return \\count($this-&gt;issues-&gt;findBy(['category' =&gt; $category, 'open' =&gt; $open]));
    }
}</code></pre>
    <button type="button" class="code-copy-button" data-copy-code=""><span class="icon icon-size-auto icon-state-default"><span class="icon-markup"><svg role="img" class="icon-color"><use xlink:href="dist/icons/sprites/actions.9d05ea9e.svg#actions-clipboard"></use></svg></span></span><span>Copy</span></button>
</div>


`),
};

export const Light = {
    name: "Light scheme anywhere",
    parameters: {"docs": {"description": {"story": "`.code-light` on any element gives the highlighted code in it the light scheme: a `pre` becomes a code box, code in a line of text gets a light ground."}, "source": {"code": "<div class=\"code-light\">\n    <p>A template lists the issues with <code class=\"language-twig\">{{ path('issue_show') }}</code> as their link:</p>\n    <pre><code class=\"language-twig\">{% for issue in issues|slice(0, 20) %}\n    &lt;a class=&quot;row-list-item&quot; href=&quot;{{ path(&#039;issue_show&#039;, {id: issue.id}) }}&quot;&gt;#{{ issue.id }}&lt;/a&gt;\n{% endfor %}</code></pre>\n</div>", "language": "html"}}, "hottie": {"twig": "<div class=\"code-light\">\n    <p>A template lists the issues with <code class=\"language-twig\">{{ '{{ path(\\'issue_show\\') }}' }}</code> as their link:</p>\n    <pre><code class=\"language-twig\">{{ twig }}</code></pre>\n</div>", "data": "{\n    \"commands\": [\n        {\n            \"label\": \"Check out patch set 3\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git checkout FETCH_HEAD\"\n        },\n        {\n            \"label\": \"Cherry-pick onto main\",\n            \"command\": \"git fetch https://review.typo3.org/Packages/TYPO3.CMS refs/changes/42/91042/3 && git cherry-pick FETCH_HEAD\"\n        }\n    ],\n    \"message\": {\n        \"text\": \"[BUGFIX] Avoid a reload when one field of several rows is edited\\n\\nThe list view asked for a reload after a field of several records\\nwas edited, although no other field of them is shown.\\n\\nOnly the field that changed is checked now.\",\n        \"footer\": [\n            {\n                \"label\": \"Resolves\",\n                \"issue\": 91089\n            },\n            {\n                \"label\": \"Related\",\n                \"issue\": 90412\n            },\n            {\n                \"label\": \"Releases\",\n                \"text\": \"main, 13.4\"\n            }\n        ]\n    },\n    \"php\": \"<?php\\n\\n// Counts the open issues of a category\\nfinal class IssueCounter\\n{\\n    public function count(string $category, bool $open = true): int\\n    {\\n        return \\\\count($this->issues->findBy(['category' => $category, 'open' => $open]));\\n    }\\n}\",\n    \"twig\": \"{% for issue in issues|slice(0, 20) %}\\n    <a class=\\\"row-list-item\\\" href=\\\"{{ path('issue_show', {id: issue.id}) }}\\\">#{{ issue.id }}</a>\\n{% endfor %}\",\n    \"output\": \"composer require t3g/symfony-template-bundle\\n./composer.json has been updated\\nRunning composer update t3g/symfony-template-bundle\\nLoading composer repositories with package information\\nUpdating dependencies\\nLock file operations: 1 install, 0 updates, 0 removals\\n  - Locking t3g/symfony-template-bundle (7.2.0)\"\n}"}},
    render: () => fragment(`
                <div class="code-light">
    <p>A template lists the issues with <code class="language-twig">{{ path('issue_show') }}</code> as their link:</p>
    <pre><code class="language-twig">{% for issue in issues|slice(0, 20) %}
    &lt;a class="row-list-item" href="{{ path('issue_show', {id: issue.id}) }}"&gt;#{{ issue.id }}&lt;/a&gt;
{% endfor %}</code></pre>
</div>


`),
};
