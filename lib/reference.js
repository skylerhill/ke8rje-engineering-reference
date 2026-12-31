const fs = require("node:fs");
const matter = require("gray-matter");

const {
    SECTIONS,
    COLLECTIONS,
    RELATIONSHIPS,
    DERIVED_RELATIONSHIPS,
    ONGOING_VALUE,
    collectionForEntity
} = require("../config/entities");


/*
 * Engineering Reference Graph
 *
 * Builds an index of every canonical entity, keyed by collection and ID, and
 * resolves forward, reverse, and derived relationships from the declarative
 * schema in config/entities.js.
 *
 * Templates obtain the graph with:
 *
 *     {% set ref = collections.all | reference %}
 *
 * and then query it, for example ref.node(page.url) or ref.list("projects").
 *
 * IDs are always collection-scoped. An employer and an institution may share
 * an ID and a name without ever being treated as the same entity.
 */


/* -------------------------------------------------------------------------- */
/* Dates                                                                      */
/* -------------------------------------------------------------------------- */

const MONTHS = [
    "January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"
];

const SEASONS = {
    winter: 1,
    spring: 2,
    summer: 3,
    autumn: 4,
    fall: 4
};


function isOngoing(value) {
    return value === undefined || value === null || value === "" ||
        String(value) === ONGOING_VALUE;
}


function parseMonth(value) {
    const match = String(value || "").match(/^(\d{4})-(\d{2})$/);

    if (!match) {
        return null;
    }

    return {
        year: Number(match[1]),
        month: Number(match[2])
    };
}


function monthKey(value, ongoingKey = 999999) {
    if (isOngoing(value)) {
        return ongoingKey;
    }

    const parsed = parseMonth(value);

    return parsed ? parsed.year * 100 + parsed.month : 0;
}


function formatMonth(value, short = false) {
    const parsed = parseMonth(value);

    if (!parsed) {
        return String(value || "");
    }

    const name = MONTHS[parsed.month - 1];

    return `${short ? name.slice(0, 3) : name} ${parsed.year}`;
}


/*
 * start/end are YYYY-MM. When "ongoing" is true, a missing end (or the value
 * "Present") is rendered as "Present"; otherwise a missing end is omitted.
 */

function formatRange(start, end, { ongoing = false, short = false } = {}) {
    if (!start && !end) {
        return "";
    }

    const from = start ? formatMonth(start, short) : "";

    let to = "";

    if (isOngoing(end)) {
        to = ongoing ? ONGOING_VALUE : "";
    } else {
        to = formatMonth(end, short);
    }

    if (from && to) {
        return `${from} – ${to}`;
    }

    return from || to;
}


function termKey(term) {
    const match = String(term || "").match(/^(\w+)\s+(\d{4})$/);

    if (!match) {
        return 0;
    }

    return Number(match[2]) * 10 + (SEASONS[match[1].toLowerCase()] || 0);
}


/* -------------------------------------------------------------------------- */
/* Text                                                                       */
/* -------------------------------------------------------------------------- */

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}


function sortTitle(title) {
    return String(title || "").replace(/^The\s+/i, "");
}


function compareTitle(a, b) {
    return sortTitle(a.data.title).localeCompare(
        sortTitle(b.data.title),
        "en",
        { sensitivity: "base" }
    );
}


function toList(value) {
    if (value === undefined || value === null || value === "") {
        return [];
    }

    return Array.isArray(value) ? value : [value];
}


/*
 * The first paragraph of an entity's Markdown body, as plain text.
 * Used for listing descriptions and the CV.
 */

const summaryCache = new Map();

function readSummary(inputPath) {
    if (summaryCache.has(inputPath)) {
        return summaryCache.get(inputPath);
    }

    let summary = "";

    try {
        const { content } = matter(fs.readFileSync(inputPath, "utf8"));

        const paragraph = content
            .replace(/\r\n/g, "\n")
            .split(/\n\s*\n/)
            .map((block) => block.trim())
            .find((block) => block && !/^[#>|-]/.test(block));

        summary = (paragraph || "")
            .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
            .replace(/\*\*|__/g, "")
            .replace(/\s+/g, " ")
            .trim();
    } catch (error) {
        summary = "";
    }

    summaryCache.set(inputPath, summary);

    return summary;
}


/* -------------------------------------------------------------------------- */
/* Ordering                                                                   */
/* -------------------------------------------------------------------------- */

function makeSorter(graph, collection) {
    const mode = COLLECTIONS[collection].sort;

    switch (mode) {
        case "start-desc":
            return (a, b) =>
                monthKey(b.data.start, 0) - monthKey(a.data.start, 0) ||
                compareTitle(a, b);

        case "end-desc":
            return (a, b) =>
                monthKey(b.data.end) - monthKey(a.data.end) ||
                compareTitle(a, b);

        case "recent":
            return (a, b) =>
                graph.activity(b).latest - graph.activity(a).latest ||
                compareTitle(a, b);

        case "term":
            return (a, b) =>
                termKey(a.data.term) - termKey(b.data.term) ||
                String(a.data.code || "").localeCompare(String(b.data.code || ""));

        case "rank":
            return (a, b) =>
                Number(a.data.rank || 99) - Number(b.data.rank || 99) ||
                compareTitle(a, b);

        case "year-desc":
            return (a, b) =>
                Number(b.data.year || 0) - Number(a.data.year || 0) ||
                compareTitle(a, b);

        default:
            return compareTitle;
    }
}


/* -------------------------------------------------------------------------- */
/* Graph                                                                      */
/* -------------------------------------------------------------------------- */

class ReferenceGraph {
    constructor(items) {
        this.byKey = new Map();
        this.byUrl = new Map();
        this.lists = {};
        this.activityCache = new Map();

        for (const name of Object.keys(COLLECTIONS)) {
            this.lists[name] = [];
        }

        for (const item of items) {
            const collection = collectionForEntity(item.data?.entity);

            if (!collection || !item.data.id) {
                continue;
            }

            const node = {
                collection,
                id: item.data.id,
                url: item.url,
                inputPath: item.inputPath,
                data: item.data,
                single: [],
                groups: []
            };

            this.byKey.set(`${collection}/${node.id}`, node);
            this.byUrl.set(item.url, node);
            this.lists[collection].push(node);
        }

        this.resolveRelationships();

        for (const name of Object.keys(this.lists)) {
            this.lists[name].sort(makeSorter(this, name));
        }

        for (const node of this.byKey.values()) {
            for (const group of node.groups) {
                group.items.sort(makeSorter(this, group.collection));
            }
        }
    }


    get(collection, id) {
        return this.byKey.get(`${collection}/${id}`) || null;
    }


    node(url) {
        return this.byUrl.get(url) || null;
    }


    list(collection) {
        return this.lists[collection] || [];
    }


    count(collection) {
        return this.list(collection).length;
    }


    /*
     * Resolve the IDs in one relationship field to target nodes, dropping
     * unknown and duplicate IDs. The validator reports both as errors, so this
     * only protects rendering from producing broken or repeated links.
     */

    resolve(node, relationship) {
        const seen = new Set();
        const targets = [];

        for (const id of toList(node.data[relationship.field])) {
            const target = this.get(relationship.target, id);

            if (target && !seen.has(target)) {
                seen.add(target);
                targets.push(target);
            }
        }

        return targets;
    }


    resolveRelationships() {
        const reverse = new Map();

        for (const relationship of RELATIONSHIPS) {
            for (const node of this.list(relationship.source)) {
                const targets = this.resolve(node, relationship);

                if (targets.length === 0) {
                    continue;
                }

                if (relationship.many) {
                    node.groups.push({
                        kind: "forward",
                        label: relationship.label,
                        field: relationship.field,
                        collection: relationship.target,
                        infobox: relationship.infobox === true,
                        items: targets
                    });
                } else {
                    node.single.push({
                        label: relationship.label,
                        field: relationship.field,
                        node: targets[0]
                    });
                }

                if (!relationship.reverse) {
                    continue;
                }

                for (const target of targets) {
                    const key = `${target.collection}/${target.id}`;

                    if (!reverse.has(key)) {
                        reverse.set(key, new Map());
                    }

                    const groups = reverse.get(key);

                    if (!groups.has(relationship)) {
                        groups.set(relationship, []);
                    }

                    groups.get(relationship).push(node);
                }
            }
        }

        for (const [key, groups] of reverse) {
            const target = this.byKey.get(key);

            for (const [relationship, items] of groups) {
                target.groups.push({
                    kind: "reverse",
                    label: relationship.reverse,
                    field: relationship.field,
                    collection: relationship.source,
                    items
                });
            }
        }

        for (const derived of DERIVED_RELATIONSHIPS) {
            for (const node of this.list(derived.on)) {
                const items = this.list(derived.from).filter((candidate) =>
                    toList(candidate.data[derived.field]).some((viaId) => {
                        const via = this.get(derived.via.collection, viaId);

                        return via &&
                            toList(via.data[derived.via.field]).includes(node.id);
                    })
                );

                if (items.length > 0) {
                    node.groups.push({
                        kind: "derived",
                        label: derived.label,
                        collection: derived.from,
                        items
                    });
                }
            }
        }
    }


    /* ---------------------------------------------------------------------- */
    /* Relationship Queries                                                   */
    /* ---------------------------------------------------------------------- */

    /* The single target of a one-to-one relationship field, if any. */

    one(node, field) {
        const entry = node?.single.find((item) => item.field === field);

        return entry ? entry.node : null;
    }


    /* Relationship groups for a node, in declaration order. */

    groups(node) {
        return node ? node.groups : [];
    }


    /* Groups rendered as sections at the end of a page. */

    sections(node) {
        return this.groups(node).filter((group) => !group.infobox);
    }


    group(node, collection) {
        return this.groups(node).find((group) => group.collection === collection) || null;
    }


    /* Employer of a project, through its position. */

    employerOf(node) {
        if (!node) {
            return null;
        }

        if (node.collection === "positions") {
            return this.one(node, "employer");
        }

        if (node.collection === "projects") {
            return this.one(this.one(node, "position"), "employer");
        }

        return null;
    }


    /* Academic record (credential or study) a course belongs to. */

    recordOf(course) {
        const credential = this.groups(course).find(
            (group) => group.field === "credentials" && group.kind === "forward"
        );

        return credential ? credential.items[0] : this.one(course, "study");
    }


    /*
     * Earliest start and latest end of an employer, taken from its own dates
     * when present and otherwise from the positions held there.
     */

    activity(node) {
        if (this.activityCache.has(node)) {
            return this.activityCache.get(node);
        }

        let start = node.data.start || null;
        let end = node.data.end || null;
        let ongoing = node.data.end !== undefined && isOngoing(node.data.end);

        if (node.collection === "employers") {
            const positions = this.list("positions").filter((position) =>
                position.data.employer === node.id
            );

            for (const position of positions) {
                if (position.data.start &&
                    (!start || monthKey(position.data.start, 0) < monthKey(start, 0))) {
                    start = position.data.start;
                }

                if (position.data.start && isOngoing(position.data.end)) {
                    ongoing = true;
                } else if (position.data.end &&
                    (!end || monthKey(position.data.end) > monthKey(end))) {
                    end = position.data.end;
                }
            }
        }

        const result = {
            start,
            end: ongoing ? ONGOING_VALUE : end,
            ongoing,
            latest: ongoing ? 999999 : monthKey(end, 0)
        };

        this.activityCache.set(node, result);

        return result;
    }


    /* ---------------------------------------------------------------------- */
    /* Presentation                                                           */
    /* ---------------------------------------------------------------------- */

    label(node) {
        return node ? COLLECTIONS[node.collection].label : "";
    }


    plural(collection) {
        return COLLECTIONS[collection]?.plural || "";
    }


    dates(node) {
        if (!node) {
            return "";
        }

        switch (node.collection) {
            case "positions":
                return node.data.start
                    ? formatRange(node.data.start, node.data.end, { ongoing: true })
                    : "";

            case "employers": {
                const activity = this.activity(node);

                return formatRange(activity.start, activity.end, { ongoing: activity.ongoing });
            }

            case "credentials":
            case "studies":
            case "projects":
                return formatRange(node.data.start, node.data.end);

            case "coursework":
                return node.data.term || "";

            case "publications":
                return node.data.year ? String(node.data.year) : "";

            case "certifications":
                return node.data.issued ? formatMonth(node.data.issued) : "";

            default:
                return "";
        }
    }


    shortDates(node) {
        if (!node) {
            return "";
        }

        if (node.collection === "positions") {
            return node.data.start
                ? formatRange(node.data.start, node.data.end, { ongoing: true, short: true })
                : "";
        }

        if (node.collection === "employers") {
            const activity = this.activity(node);

            return formatRange(activity.start, activity.end, {
                ongoing: activity.ongoing,
                short: true
            });
        }

        if (node.collection === "credentials" || node.collection === "studies") {
            return formatRange(node.data.start, node.data.end, { short: true });
        }

        return this.dates(node);
    }


    /*
     * Title used wherever the bare title would be ambiguous, such as a list
     * that mixes several institutions' non-degree studies, or a course list.
     */

    displayTitle(node) {
        if (!node) {
            return "";
        }

        if (node.collection === "coursework" && node.data.code) {
            return `${node.data.code} — ${node.data.title}`;
        }

        if (node.collection === "studies") {
            const institution = this.one(node, "institution");

            return institution
                ? `${node.data.title}, ${institution.data.title}`
                : node.data.title;
        }

        return node.data.title;
    }


    /* Text for the HTML <title> element. */

    documentTitle(node) {
        if (!node) {
            return "";
        }

        const parent =
            this.one(node, "employer") ||
            this.one(node, "institution");

        switch (node.collection) {
            case "positions":
                return parent ? `${node.data.title}, ${parent.data.title}` : node.data.title;

            case "credentials":
                return parent ? `${node.data.title}, ${parent.data.title}` : node.data.title;

            case "studies":
                return `${this.displayTitle(node)} (${this.shortDates(node)})`;

            case "coursework":
                return parent
                    ? `${this.displayTitle(node)}, ${parent.data.title}`
                    : this.displayTitle(node);

            default:
                return node.data.title;
        }
    }


    /* Short context line displayed beneath the page title. */

    subtitle(node) {
        if (!node) {
            return "";
        }

        const parts = [];

        switch (node.collection) {
            case "positions": {
                const employer = this.one(node, "employer");

                if (employer) parts.push(employer.data.title);
                parts.push(this.dates(node));
                break;
            }

            case "employers":
                parts.push(node.data.location, this.dates(node));
                break;

            case "projects": {
                const position = this.one(node, "position");
                const employer = this.employerOf(node);
                const institution = this.one(node, "institution");

                if (employer) parts.push(employer.data.title);
                if (position) parts.push(position.data.title);
                if (institution) parts.push(institution.data.title);
                break;
            }

            case "credentials":
            case "studies": {
                const institution = this.one(node, "institution");

                if (institution) parts.push(institution.data.title);
                parts.push(this.dates(node));
                break;
            }

            case "coursework": {
                const institution = this.one(node, "institution");

                if (node.data.code) parts.push(node.data.code);
                if (institution) parts.push(institution.data.title);
                parts.push(node.data.term);
                break;
            }

            case "institutions":
                parts.push(node.data.location);
                break;

            case "publications":
                parts.push(node.data.venue);
                break;

            default:
                break;
        }

        return parts.filter(Boolean).join(" · ");
    }


    summary(node) {
        return node ? readSummary(node.inputPath) : "";
    }


    /*
     * A factual sentence assembled only from structured data, shown when an
     * entity has no written description. It never adds information that is
     * not already recorded in front matter or relationships.
     */

    generatedSummary(node) {
        if (!node) {
            return "";
        }

        const institution = this.one(node, "institution");

        if (node.collection === "coursework") {
            const record = this.recordOf(node);
            const credits = Number(node.data.credits);

            let text = `${this.displayTitle(node).replace(" — ", ": ")} is part of the academic record`;

            if (record && record.collection === "credentials") {
                text += ` for the ${record.data.title}`;
            } else if (record) {
                text += ` for non-degree study (${this.shortDates(record)})`;
            }

            if (institution) text += ` at ${institution.data.title}`;
            if (node.data.term) text += `, taken in ${node.data.term}`;

            if (credits > 0) {
                text += ` for ${node.data.credits} credit ${credits === 1 ? "hour" : "hours"}`;
            }

            return `${text}.`;
        }

        if (node.collection === "studies") {
            const courses = this.group(node, "coursework");

            let text = `Non-degree enrollment`;

            if (institution) text += ` at ${institution.data.title}`;
            if (node.data.start) text += `, ${this.dates(node)}`;

            text += ".";

            if (courses) {
                text += " The courses taken during this period are listed below.";
            }

            return text;
        }

        if (node.collection === "institutions" && this.sections(node).length > 0) {
            const place = node.data.location ? ` in ${node.data.location}` : "";

            return `${node.data.title}${place}. My courses there are listed below.`;
        }

        return "";
    }


    /*
     * Infobox rows. Each row is { label, text } or { label, link: node } or
     * { label, href, text } for an external link, or { label, html }.
     */

    infobox(node) {
        if (!node) {
            return [];
        }

        const rows = [];
        const schema = COLLECTIONS[node.collection];

        const employer = node.collection === "projects" ? this.employerOf(node) : null;

        if (employer) {
            rows.push({ label: "Employer", link: employer });
        }

        for (const entry of node.single) {
            rows.push({ label: entry.label, link: entry.node });
        }

        if (node.collection === "coursework") {
            const credentials = this.groups(node).find(
                (group) => group.field === "credentials" && group.kind === "forward"
            );

            for (const credential of credentials ? credentials.items : []) {
                rows.push({ label: "Academic credential", link: credential });
            }
        }

        const dates = this.dates(node);

        if (dates && !["coursework", "publications", "certifications"].includes(node.collection)) {
            rows.push({ label: "Dates", text: dates });
        }

        for (const meta of schema.metadata) {
            const value = node.data[meta.field];

            if (value === undefined || value === null || value === "" ||
                (Array.isArray(value) && value.length === 0)) {
                continue;
            }

            if (meta.format === "authors") {
                rows.push({ label: meta.label, html: this.authors(node) });
            } else if (meta.format === "doi") {
                rows.push({
                    label: meta.label,
                    href: `https://doi.org/${value}`,
                    text: String(value)
                });
            } else if (meta.format === "url") {
                rows.push({
                    label: meta.label,
                    href: String(value),
                    text: meta.text || String(value).replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
                });
            } else if (meta.format === "month") {
                rows.push({ label: meta.label, text: formatMonth(value) });
            } else {
                rows.push({ label: meta.label, text: String(value) });
            }
        }

        if (node.collection === "credentials" || node.collection === "studies") {
            const courses = this.group(node, "coursework");

            if (courses) {
                rows.push({
                    label: "Coursework listed",
                    text: `${courses.items.length} ${courses.items.length === 1 ? "course" : "courses"}`
                });
            }
        }

        return rows;
    }


    /* ---------------------------------------------------------------------- */
    /* Publications                                                           */
    /* ---------------------------------------------------------------------- */

    authors(node, highlight = "Skyler Hill") {
        return toList(node.data.authors)
            .map((name) =>
                name === highlight
                    ? `<strong>${escapeHtml(name)}</strong>`
                    : escapeHtml(name)
            )
            .join(", ");
    }


    /* IEEE-style reference text for a publication. */

    citation(node, highlight = "Skyler Hill") {
        const names = toList(node.data.authors).map((name) => {
            const parts = String(name).trim().split(/\s+/);
            const family = parts.pop();
            const initials = parts.map((part) => `${part[0]}.`).join(" ");
            const text = escapeHtml(`${initials} ${family}`.trim());

            return name === highlight ? `<strong>${text}</strong>` : text;
        });

        let authors = names.join(", ");

        if (names.length > 2) {
            authors = `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
        } else if (names.length === 2) {
            authors = names.join(" and ");
        }

        const parts = [];

        if (authors) parts.push(`${authors},`);

        parts.push(`“${escapeHtml(node.data.title)},”`);

        if (node.data.venue) parts.push(`in <em>${escapeHtml(node.data.venue)}</em>,`);
        if (node.data.year) parts.push(`${escapeHtml(node.data.year)},`);
        if (node.data.pages) parts.push(`pp. ${escapeHtml(String(node.data.pages).replace("-", "–"))},`);
        if (node.data.doi) parts.push(`doi: ${escapeHtml(node.data.doi)},`);

        return parts.join(" ").replace(/,$/, ".");
    }


    /* ---------------------------------------------------------------------- */
    /* Navigation                                                             */
    /* ---------------------------------------------------------------------- */

    section(node) {
        return node ? COLLECTIONS[node.collection].section : null;
    }


    /* Navigation sections, omitting any whose collections are all empty. */

    navSections() {
        return Object.entries(SECTIONS)
            .filter(([key]) =>
                Object.entries(COLLECTIONS).some(
                    ([name, schema]) =>
                        schema.section === key && this.count(name) > 0
                )
            )
            .map(([key, section]) => ({ key, ...section }));
    }


    primarySections() {
        return this.navSections().filter((section) => section.primary);
    }


    referenceSections() {
        return this.navSections().filter((section) => !section.primary);
    }


    /* Whether a section is filed under the header's Reference item. */

    inReference(key) {
        return key === "reference" ||
            this.referenceSections().some((section) => section.key === key);
    }


    /* "4 employers · 7 positions" for a navigation section. */

    sectionStats(key) {
        return Object.entries(COLLECTIONS)
            .filter(([name, schema]) => schema.section === key && this.count(name) > 0)
            .map(([name, schema]) => {
                const count = this.count(name);
                const noun = count === 1
                    ? (schema.nounSingular || schema.label.toLowerCase())
                    : (schema.noun || schema.plural.toLowerCase());

                return `${count} ${noun}`;
            })
            .join(" · ");
    }


    breadcrumbs(node) {
        if (!node) {
            return [];
        }

        const sectionKey = this.section(node);
        const section = SECTIONS[sectionKey];

        const crumbs = [
            { label: "Home", url: "/" },
            { label: section.label, url: section.url }
        ];

        const parents = [];

        if (node.collection === "positions") {
            parents.push(this.one(node, "employer"));
        }

        if (node.collection === "credentials" || node.collection === "studies") {
            parents.push(this.one(node, "institution"));
        }

        if (node.collection === "coursework") {
            parents.push(this.one(node, "institution"), this.recordOf(node));
        }

        for (const parent of parents.filter(Boolean)) {
            crumbs.push({
                label: parent.collection === "studies"
                    ? `${parent.data.title} (${this.shortDates(parent)})`
                    : parent.data.title,
                url: parent.url
            });
        }

        return crumbs;
    }


    /* ---------------------------------------------------------------------- */
    /* Listings                                                               */
    /* ---------------------------------------------------------------------- */

    /*
     * Projects grouped by context. Professional projects are ordered by the
     * start date of the associated position, most recent first.
     */

    projectGroups() {
        const projects = this.list("projects");

        const professional = projects
            .filter((project) => this.one(project, "position"))
            .sort((a, b) =>
                monthKey(this.one(b, "position").data.start, 0) -
                monthKey(this.one(a, "position").data.start, 0) ||
                compareTitle(a, b)
            );

        // Coursework about finding position gets its own group.
        const isNavigation = (project) =>
            [].concat(project.data.competencies || []).includes("navigation-systems");

        const coursework = projects.filter((project) =>
            !this.one(project, "position") && this.one(project, "institution")
        );
        const navigation = coursework.filter(isNavigation);
        const academic = coursework.filter((project) => !isNavigation(project));

        const other = projects.filter((project) =>
            !this.one(project, "position") && !this.one(project, "institution")
        );

        return [
            {
                key: "professional",
                label: "Professional Work",
                description: "Projects from my engineering and teaching jobs.",
                items: professional
            },
            {
                key: "navigation",
                label: "Navigation",
                description: "GPS and inertial navigation projects from my graduate degree.",
                items: navigation
            },
            {
                key: "academic",
                label: "Academic and Research",
                description: "Projects from my degrees and university research.",
                items: academic
            },
            {
                key: "additional",
                label: "Additional Projects",
                description: "Projects of my own. Some are still in progress.",
                items: other
            }
        ].filter((group) => group.items.length > 0);
    }


    /* Positions held at an employer, most recent first. */

    positionsAt(employer) {
        return this.list("positions").filter((position) =>
            position.data.employer === employer.id
        );
    }


    projectsFor(position) {
        const group = this.groups(position).find(
            (entry) => entry.collection === "projects" && entry.kind === "reverse"
        );

        return group ? group.items : [];
    }


    /*
     * Coursework grouped by institution, then by academic record, in
     * chronological order of each record.
     */

    courseworkTree() {
        const institutions = this.list("institutions").map((institution) => {
            const records = [
                ...this.list("credentials"),
                ...this.list("studies")
            ]
                .filter((record) => record.data.institution === institution.id)
                .map((record) => ({
                    record,
                    courses: this.group(record, "coursework")?.items || []
                }))
                .filter((entry) => entry.courses.length > 0)
                .sort((a, b) =>
                    monthKey(a.record.data.start, 0) - monthKey(b.record.data.start, 0)
                );

            return {
                institution,
                records,
                first: records.length > 0 ? monthKey(records[0].record.data.start, 0) : 0
            };
        });

        return institutions
            .filter((entry) => entry.records.length > 0)
            .sort((a, b) => a.first - b.first);
    }


    /* Number of relationships an entity participates in. */

    connections(node) {
        return node
            ? node.single.length +
                node.groups.reduce((total, group) => total + group.items.length, 0)
            : 0;
    }


    /* The most advanced academic credential, by credential type. */

    highestCredential() {
        const levels = ["Doctor", "Master", "Bachelor", "Graduate Certificate", "Associate"];
        const level = (node) => {
            const index = levels.findIndex((name) =>
                String(node.data.credential_type || "").startsWith(name)
            );

            return index < 0 ? levels.length : index;
        };

        return [...this.list("credentials")].sort((a, b) => level(a) - level(b))[0] || null;
    }


    /*
     * schema.org Person description for search engines, built from the
     * same canonical content as the rest of the site.
     */

    person(site) {
        const current = this.currentPositions()[0];
        const employer = current ? this.one(current, "employer") : null;

        const schools = [];

        for (const credential of this.list("credentials")) {
            const school = this.one(credential, "institution");

            if (school && !schools.includes(school.data.title)) {
                schools.push(school.data.title);
            }
        }

        const person = {
            "@context": "https://schema.org",
            "@type": "Person",
            name: site.author,
            honorificSuffix: site.postNominal || undefined,
            url: site.url,
            image: site.portrait ? site.url + site.portrait : undefined,
            jobTitle: current ? current.data.title : undefined,
            worksFor: employer ? { "@type": "Organization", name: employer.data.title } : undefined,
            alumniOf: schools.map((name) => ({ "@type": "CollegeOrUniversity", name })),
            sameAs: (site.profiles || []).map((profile) => profile.url)
        };

        return JSON.stringify(person);
    }


    /* Every index page URL (without fragments), for the sitemap. */

    indexUrls() {
        const urls = new Set(["/", "/reference/", "/cv/", "/off-the-clock/", "/advice-for-new-engineers/"]);

        for (const section of this.navSections()) {
            urls.add(section.url);
        }

        for (const [name, schema] of Object.entries(COLLECTIONS)) {
            if (this.count(name) > 0) {
                urls.add(schema.index.split("#")[0]);
            }
        }

        return [...urls];
    }


    /* Ongoing positions, used for the home page. */

    currentPositions() {
        return this.list("positions").filter(
            (position) => position.data.start && isOngoing(position.data.end)
        );
    }
}


const graphs = new WeakMap();

function reference(items) {
    if (!graphs.has(items)) {
        graphs.set(items, new ReferenceGraph(items));
    }

    return graphs.get(items);
}


function clearSummaries() {
    summaryCache.clear();
}


module.exports = {
    reference,
    clearSummaries,
    formatMonth,
    formatRange,
    termKey,
    readSummary
};
