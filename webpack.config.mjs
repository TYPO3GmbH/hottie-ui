import { readFileSync, writeFileSync } from 'node:fs';
import Encore from '@symfony/webpack-encore';

if (!Encore.isRuntimeEnvironmentConfigured()) {
    Encore.configureRuntimeEnvironment(process.env.NODE_ENV || 'dev');
}

// app.css as app.js builds it, with a loud comment before each component and module of
// app.scss, which the minifier keeps.
function splitEntry() {
    const scss = readFileSync('./assets/css/app.scss', 'utf8').replace(
        /^@import '((?:components|modules)\/[\w-]+)';$/gm,
        (line, path) => `/*! hottie-split ${path} */\n${line}`,
    );
    // app.js puts the webfonts and Font Awesome before app.scss,
    const webfont = "/*! hottie-split webfont */\n@import 'webfont';\n/*! hottie-split base */\n";
    const fontawesome = ['fontawesome', 'brands', 'solid'].map((name) => `@import '../../node_modules/@fortawesome/fontawesome-free/css/${name}.min.css';\n`).join('');
    // and the styles of flatpickr, which libs/datepicker.js imports, after it
    const flatpickr = "/*! hottie-split components/flatpickr */\n@import '../../node_modules/flatpickr/dist/flatpickr.min.css';\n@import '../../node_modules/flatpickr/dist/themes/light.css';\n";
    writeFileSync('./assets/css/.split.scss', webfont + fontawesome + scss + flatpickr);
    return './assets/css/.split.scss';
}

Encore
    .setOutputPath('./dist/')
    .setPublicPath('/')
    .setManifestKeyPrefix('')

    .cleanupOutputBeforeBuild()
    .enableSassLoader(function(sassOptions) {}, {
        resolveUrlLoader: false
    })
    .enablePostCssLoader()
    .enableSourceMaps(!Encore.isProduction())
    .enableVersioning(false)
    .configureCssMinimizerPlugin((options, MinimizerPlugin) => {
        options.minify = MinimizerPlugin.cssnanoMinify;
    })
    .disableSingleRuntimeChunk()
    // jQuery 4 is an ES module; provide its default export, not the namespace
    .autoProvideVariables({
        $: ['jquery', 'default'],
        jQuery: ['jquery', 'default'],
        'window.jQuery': ['jquery', 'default'],
    })

    .configureBabel((config) => {
        config.plugins.push(['babel-plugin-polyfill-corejs3', {
            method: 'usage-global',
            version: '3.51',
        }]);
    })
    .addEntry('app', './assets/js/app.js')
    .addEntry('navbar', './assets/js/navbar-fit.js')
    // app.css once more, with a marker before each part: bin/split-css.mjs cuts it into
    // css/tokens.css, css/base.css and css/components/<name>.css, then removes it.
    .addStyleEntry('split', splitEntry())
    .addEntry('site', './site/js/site.js')
    .copyFiles({
        from: './assets/images',
        to: 'images/[path][name].[hash:8].[ext]'
    })
    .copyFiles({
        from: './node_modules/@typo3/icons/dist',
        pattern: /\.(svg|json)$/,
        to: 'icons/[path][name].[hash:8].[ext]'
    })
;

const config = await Encore.getWebpackConfig();
// Lazily loaded chunks must not share the chunk registry with the webpack runtime of the consuming application
config.output.uniqueName = 'hottie_ui';
// Chunks carry a content hash: app.js names them, so a consumer that caches by URL never mixes
// a new app.js with an old chunk. The entries keep stable names; consumers bust those themselves.
config.output.chunkFilename = '[name].[contenthash:8].js';
// Relative URLs, so the bundle and the TYPO3 extension can serve the dist from any path.
config.output.publicPath = 'auto';
for (const plugin of config.plugins) {
    if (plugin.constructor.name === 'MiniCssExtractPlugin') plugin.options.publicPath = 'auto';
}

export default config;
