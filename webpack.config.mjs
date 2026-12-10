import Encore from '@symfony/webpack-encore';

if (!Encore.isRuntimeEnvironmentConfigured()) {
    Encore.configureRuntimeEnvironment(process.env.NODE_ENV || 'dev');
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
    .addStyleEntry('webfont', './assets/css/webfont.scss')
    .addStyleEntry('site', './site/css/site.scss')
    .addEntry('site-navbar', './site/js/navbar.js')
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
