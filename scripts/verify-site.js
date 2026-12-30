const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");

const {
    COLLECTIONS,
    RELATIONSHIPS,
    DERIVED_RELATIONSHIPS
} = require("../config/entities");

/*
 * Engineering Reference Site Verifier
 *
 * Examines the generated HTML in _site/ after a build. Where the content
 * validator checks what authors wrote, this checks what readers receive.
 *
 * Errors (exit code 1):
 *   - Broken internal links and missing assets (pages, CSS, images, imports)
 *   - Links to fragment identifiers that do not exist on the target page
 *   - Root-relative URLs missing the configured PATH_PREFIX
 *   - Pages without exactly one <h1>, or with skipped heading levels
 *   - Empty lists, tables, or relationship sections
 *   - Duplicate links within a relationship section
 *   - Declared relationships not rendered on the source page, or not
 *     rendered in reverse on the target page
 *   - Entity pages that cannot be reached by following links from the home
 *     page
 *
 * Warnings:
 *   - Non-entity pages unreachable from the home page (for example the
 *     certifications index while no certifications exist)
 *
 * The summary also distinguishes entities that have no relationships from
 * pages that are unreachable: the first is a content gap, the second is a
 * navigation defect.
 *
 * Usage: npm run build && npm run verify
 * Set PATH_PREFIX to the same value used for the build.
 */


/* -------------------------------------------------------------------------- */
/* Configuration                                                              */
/* -------------------------------------------------------------------------- */

const ROOT_DIRECTORY = process.cwd();
const SITE_DIRECTORY = path.join(ROOT_DIRECTORY, "_site");
const SRC_DIRECTORY = path.join(ROOT_DIRECTORY, "src");

const PREFIX = (() => {
    let prefix = process.env.PATH_PREFIX || "/";

    if (!prefix.startsWith("/")) prefix = `/${prefix}`;
    if (!prefix.endsWith("/")) prefix = `${prefix}/`;

    return prefix;
})();


/* -------------------------------------------------------------------------- */
/* Site Loading                                                               */
/* -------------------------------------------------------------------------- */

function walk(directory, results = []) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const fullPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            walk(fullPath, results);
        } else {
            results.push(fullPath);
        }
    }

    return results;
}


function toSitePath(filePath) {
    return "/" + path.relative(SITE_DIRECTORY, filePath).split(path.sep).join("/");
}


function loadSite() {
    if (!fs.existsSync(SITE_DIRECTORY)) {
        throw new Error("_site/ does not exist. Run the build first.");
    }

    const files = new Set();
    const pages = new Map();

    for (const filePath of walk(SITE_DIRECTORY)) {
        const sitePath = toSitePath(filePath);

        files.add(sitePath);

        if (sitePath.endsWith(".html")) {
            const url = sitePath.replace(/index\.html$/, "");

            pages.set(url, {
                url,
                file: sitePath,
                html: fs.readFileSync(filePath, "utf8")
            });
        }
    }

    return { files, pages };
}


/* -------------------------------------------------------------------------- */
/* HTML Utilities                                                             */
/* -------------------------------------------------------------------------- */

function stripPrefix(url) {
    if (PREFIX === "/") {
        return url;
    }

    return url.startsWith(PREFIX) ? `/${url.slice(PREFIX.length)}` : null;
}


function extractUrls(html) {
    const urls = [];

    for (const match of html.matchAll(/<(a|link|img|script|source)\b[^>]*?\s(href|src)="([^"]*)"/g)) {
        urls.push({ tag: match[1], value: match[3] });
    }

    return urls;
}


function extractIds(html) {
    return new Set(
        [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])
    );
}


function isExternal(value) {
    return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value);
}


/*
 * Resolves an href relative to the page it appears on. Returns the site path
 * (without prefix) and fragment, or null when the URL is external.
 */

function resolveUrl(value, pageUrl) {
    if (isExternal(value)) {
        return null;
    }

    const [address, fragment = null] = value.split("#");

    /* A query such as ?v=1234 only versions a file; it is not part of its path. */
    const pathPart = address.split("?")[0];

    if (pathPart === "") {
        return { path: pageUrl, fragment, prefixed: true };
    }

    if (pathPart.startsWith("/")) {
        const stripped = stripPrefix(pathPart);

        return {
            path: stripped === null ? pathPart : stripped,
            fragment,
            prefixed: stripped !== null
        };
    }

    const resolved = new URL(pathPart, `http://site${pageUrl}`).pathname;

    return { path: resolved, fragment, prefixed: true };
}


function lookupPage(pages, sitePath) {
    if (pages.has(sitePath)) {
        return pages.get(sitePath);
    }

    if (!sitePath.endsWith("/") && pages.has(`${sitePath}/`)) {
        return pages.get(`${sitePath}/`);
    }

    return null;
}


/* -------------------------------------------------------------------------- */
/* Canonical Entities                                                         */
/* -------------------------------------------------------------------------- */

function loadEntities() {
    const entities = new Map();

    for (const collection of Object.keys(COLLECTIONS)) {
        const directory = path.join(SRC_DIRECTORY, collection);

        if (!fs.existsSync(directory)) {
            continue;
        }

        for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
            const file = path.join(directory, entry.name, "index.md");

            if (!entry.isDirectory() || !fs.existsSync(file)) {
                continue;
            }

            const { data } = matter(fs.readFileSync(file, "utf8"));

            entities.set(`${collection}/${data.id}`, {
                collection,
                id: data.id,
                url: data.permalink,
                data
            });
        }
    }

    return entities;
}


/* -------------------------------------------------------------------------- */
/* Checks                                                                     */
/* -------------------------------------------------------------------------- */

function checkLinks(site, errors, stats) {
    const outbound = new Map();
    const cssImports = [];

    for (const file of site.files) {
        if (!file.endsWith(".css")) {
            continue;
        }

        const css = fs.readFileSync(path.join(SITE_DIRECTORY, file), "utf8");

        for (const match of css.matchAll(/@import\s+url\(["']?([^"')]+)["']?\)/g)) {
            cssImports.push({ file, target: new URL(match[1], `http://site${file}`).pathname });
        }
    }

    for (const { file, target } of cssImports) {
        if (!site.files.has(target)) {
            errors.push(`${file}: imports missing stylesheet ${target}`);
        }
    }

    for (const page of site.pages.values()) {
        const targets = new Set();

        for (const { tag, value } of extractUrls(page.html)) {
            if (value === "" || /^(?:mailto|tel|javascript):/i.test(value)) {
                continue;
            }

            const resolved = resolveUrl(value, page.url);

            if (!resolved) {
                stats.external += 1;
                continue;
            }

            stats.internal += 1;

            if (!resolved.prefixed) {
                errors.push(`${page.url}: "${value}" is missing the path prefix ${PREFIX}`);
                continue;
            }

            const targetPage = lookupPage(site.pages, resolved.path);
            const isFile = site.files.has(resolved.path);

            if (!targetPage && !isFile) {
                errors.push(`${page.url}: broken ${tag} reference "${value}"`);
                stats.broken += 1;
                continue;
            }

            if (resolved.fragment && targetPage) {
                if (!extractIds(targetPage.html).has(resolved.fragment)) {
                    errors.push(`${page.url}: "${value}" points to a missing fragment`);
                    stats.broken += 1;
                }
            }

            if (tag === "a" && targetPage && targetPage.url !== page.url) {
                targets.add(targetPage.url);
            }
        }

        outbound.set(page.url, targets);
    }

    return outbound;
}


function checkStructure(site, errors) {
    for (const page of site.pages.values()) {
        const html = page.html;

        const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((match) => Number(match[1]));
        const h1Count = levels.filter((level) => level === 1).length;

        if (h1Count !== 1) {
            errors.push(`${page.url}: expected one <h1>, found ${h1Count}`);
        }

        for (let index = 1; index < levels.length; index += 1) {
            if (levels[index] > levels[index - 1] + 1) {
                errors.push(
                    `${page.url}: heading level skips from h${levels[index - 1]} to h${levels[index]}`
                );
                break;
            }
        }

        if (/<(ul|ol)\b[^>]*>\s*<\/\1>/.test(html)) {
            errors.push(`${page.url}: contains an empty list`);
        }

        if (/<tbody>\s*<\/tbody>/.test(html)) {
            errors.push(`${page.url}: contains an empty table`);
        }

        if (/<dl>\s*<\/dl>/.test(html)) {
            errors.push(`${page.url}: contains an empty definition list`);
        }

        for (const match of html.matchAll(/<section class="relations__group[^"]*">([\s\S]*?)<\/section>/g)) {
            const hrefs = [...match[1].matchAll(/<a href="([^"]+)"/g)].map((link) => link[1]);

            if (hrefs.length === 0) {
                errors.push(`${page.url}: empty relationship section`);
            }

            const duplicates = hrefs.filter((href, index) => hrefs.indexOf(href) !== index);

            if (duplicates.length > 0) {
                errors.push(`${page.url}: duplicate links in a relationship section: ${[...new Set(duplicates)].join(", ")}`);
            }
        }
    }
}


/*
 * Every declared relationship must appear as a link on the source page, and
 * (unless its reverse is intentionally not listed) as a link back on the
 * target page.
 */

function checkRelationships(site, outbound, entities, errors, stats) {
    const linksFrom = (url) => outbound.get(url) || new Set();

    for (const relationship of RELATIONSHIPS) {
        for (const entity of entities.values()) {
            if (entity.collection !== relationship.source) {
                continue;
            }

            const value = entity.data[relationship.field];

            if (value === undefined || value === null || value === "") {
                continue;
            }

            for (const id of [].concat(value)) {
                const target = entities.get(`${relationship.target}/${id}`);

                if (!target) {
                    continue;
                }

                stats.relationships += 1;

                if (!linksFrom(entity.url).has(target.url)) {
                    errors.push(
                        `${entity.url}: ${relationship.field} relationship to ${target.url} is not rendered`
                    );
                }

                if (relationship.reverse) {
                    stats.reverse += 1;

                    if (!linksFrom(target.url).has(entity.url)) {
                        errors.push(
                            `${target.url}: reverse "${relationship.reverse}" link to ${entity.url} is not rendered`
                        );
                    }
                }
            }
        }
    }

    for (const derived of DERIVED_RELATIONSHIPS) {
        for (const entity of entities.values()) {
            if (entity.collection !== derived.from) {
                continue;
            }

            for (const viaId of [].concat(entity.data[derived.field] || [])) {
                const via = entities.get(`${derived.via.collection}/${viaId}`);

                for (const ownerId of [].concat(via?.data[derived.via.field] || [])) {
                    const owner = entities.get(`${derived.on}/${ownerId}`);

                    if (!owner) {
                        continue;
                    }

                    stats.derived += 1;

                    if (!linksFrom(owner.url).has(entity.url)) {
                        errors.push(
                            `${owner.url}: derived "${derived.label}" link to ${entity.url} is not rendered`
                        );
                    }
                }
            }
        }
    }
}


function checkReachability(site, outbound, entities, errors, warnings) {
    const reached = new Set(["/"]);
    const queue = ["/"];

    while (queue.length > 0) {
        const url = queue.shift();

        for (const target of outbound.get(url) || []) {
            if (!reached.has(target)) {
                reached.add(target);
                queue.push(target);
            }
        }
    }

    const entityUrls = new Set([...entities.values()].map((entity) => entity.url));
    const unreachable = [...site.pages.keys()].filter((url) => !reached.has(url));

    for (const url of unreachable) {
        if (entityUrls.has(url)) {
            errors.push(`${url}: not reachable by following links from the home page`);
        } else if (url !== "/404.html") {
            warnings.push(`${url}: not reachable from the home page`);
        }
    }

    const inbound = new Map();

    for (const [source, targets] of outbound) {
        for (const target of targets) {
            inbound.set(target, (inbound.get(target) || 0) + 1);
        }
    }

    return {
        reached: reached.size,
        orphans: [...entityUrls].filter((url) => !inbound.get(url)).length
    };
}


function countUnrelated(entities) {
    const related = new Set();

    for (const relationship of RELATIONSHIPS) {
        for (const entity of entities.values()) {
            if (entity.collection !== relationship.source) continue;

            const value = entity.data[relationship.field];

            if (value === undefined || value === null || value === "") continue;

            related.add(`${entity.collection}/${entity.id}`);

            for (const id of [].concat(value)) {
                related.add(`${relationship.target}/${id}`);
            }
        }
    }

    return [...entities.keys()].filter((key) => !related.has(key)).length;
}


/* -------------------------------------------------------------------------- */
/* Main                                                                       */
/* -------------------------------------------------------------------------- */

function main() {
    console.log("\nEngineering Reference — Verify Site\n");

    if (PREFIX !== "/") {
        console.log(`Path prefix: ${PREFIX}\n`);
    }

    const site = loadSite();
    const entities = loadEntities();

    const errors = [];
    const warnings = [];

    const stats = {
        internal: 0,
        external: 0,
        broken: 0,
        relationships: 0,
        reverse: 0,
        derived: 0
    };

    const outbound = checkLinks(site, errors, stats);

    checkStructure(site, errors);
    checkRelationships(site, outbound, entities, errors, stats);

    const reach = checkReachability(site, outbound, entities, errors, warnings);
    const unrelated = countUnrelated(entities);

    console.log(`Pages:                     ${site.pages.size}`);
    console.log(`Entity pages:              ${entities.size}`);
    console.log(`Internal links checked:    ${stats.internal}`);
    console.log(`External links (skipped):  ${stats.external}`);
    console.log(`Broken links/fragments:    ${stats.broken}`);
    console.log(`Relationships rendered:    ${stats.relationships} forward, ${stats.reverse} reverse, ${stats.derived} derived`);
    console.log(`Reachable from home:       ${reach.reached} of ${site.pages.size} pages`);
    console.log(`Entities with no inbound links: ${reach.orphans}`);
    console.log(`Entities with no relationships: ${unrelated} (content gap, not a navigation defect)`);

    for (const warning of warnings) {
        console.log(`\nWarning: ${warning}`);
    }

    if (errors.length > 0) {
        console.error(`\nFound ${errors.length} error(s):\n`);

        for (const error of errors.slice(0, 200)) {
            console.error(`- ${error}`);
        }

        if (errors.length > 200) {
            console.error(`- ... and ${errors.length - 200} more`);
        }

        process.exitCode = 1;
        return;
    }

    console.log("\nNo site errors found.");
}


try {
    main();
} catch (error) {
    console.error(`\nVerification failed: ${error.message}`);
    process.exitCode = 1;
}
