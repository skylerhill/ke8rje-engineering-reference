const { HtmlBasePlugin } = require("@11ty/eleventy");

const { reference, formatMonth, clearSummaries } = require("./lib/reference");


module.exports = function (eleventyConfig) {

    eleventyConfig.addPassthroughCopy("src/assets");


    /*
     * Rewrites root-relative URLs in generated HTML (templates and Markdown
     * links alike) with the configured pathPrefix below.
     */

    eleventyConfig.addPlugin(HtmlBasePlugin);

    eleventyConfig.addWatchTarget("./config/");
    eleventyConfig.addWatchTarget("./lib/");


    /*
     * Relationship graph.
     *
     * Usage in templates:
     *
     *     {% set ref = collections.all | reference %}
     */

    eleventyConfig.addFilter("reference", reference);

    eleventyConfig.addFilter("month", (value, short) => formatMonth(value, short));


    /*
     * Summaries are read from canonical Markdown files and cached for the
     * duration of a build. Clear them so edits appear while serving locally.
     */

    eleventyConfig.on("eleventy.before", clearSummaries);


    return {
        /*
         * Set PATH_PREFIX when the site is served from a sub-path, for
         * example a GitHub Pages project site. Root-relative links in
         * templates and Markdown are rewritten at build time.
         */
        pathPrefix: process.env.PATH_PREFIX || "/",

        /*
         * Canonical Markdown is plain content. Do not pre-process it with a
         * template language, so text such as "{{" can never break a build.
         */
        markdownTemplateEngine: false,

        dir: {
            input: "src",
            includes: "_includes",
            layouts: "_layouts",
            data: "_data",
            output: "_site"
        }
    };

};
