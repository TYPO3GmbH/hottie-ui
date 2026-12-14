import './prism-manual';
import 'prismjs';
import 'prismjs/components/prism-markup-templating';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-php';
import 'prismjs/components/prism-php-extras';
import 'prismjs/components/prism-nginx';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-twig';
import 'prismjs/components/prism-rest';
import 'prismjs/components/prism-yaml';
import 'prismjs/plugins/command-line/prism-command-line';
import 'prismjs/plugins/keep-markup/prism-keep-markup';

// Only code that names its language itself or in its pre. Prism's own highlightAll() also takes any
// code inside an element with a language class, and Hottie's body carries language-0.
document
    .querySelectorAll('code[class*="language-"], pre[class*="language-"] > code, code[class*="lang-"], pre[class*="lang-"] > code')
    .forEach((element) => window.Prism.highlightElement(element));
