const fs = require("node:fs/promises");
const path = require("node:path");
const matter = require("gray-matter");

const {
    COLLECTIONS,
    RELATIONSHIPS,
    EXCLUSIVE_FIELDS,
    REQUIRED_FIELDS,
    MONTH_PATTERN,
    ONGOING_VALUE
} = require("../config/entities");

/*
 * Engineering Reference Content Validator
 *
 * Validates canonical Markdown content used by the Eleventy site.
 *
 * Collections and relationships come from config/entities.js, the same
 * schema Eleventy uses to render pages, so validation and rendering cannot
 * disagree about what a relationship means.
 *
 * Front matter is parsed with gray-matter, the parser Eleventy itself uses,
 * so quoted values, numbers, and lists are interpreted identically.
 *
 * Errors (exit code 1):
 *   - Missing or invalid front matter and required fields
 *   - Unknown layouts
 *   - Folder ID / front-matter ID consistency, ID format
 *   - Entity type and permalink consistency
 *   - Duplicate IDs within a collection
 *   - Duplicate permalinks anywhere in the site
 *   - Relationship cardinality, unknown targets, duplicate entries
 *   - Required and mutually exclusive relationship fields
 *   - Date formats
 *
 * Warnings (reported, not fatal):
 *   - Entities with no relationships at all
 *   - Entities with no written description
 *
 * Run with --verbose to list every warning.
 */


/* -------------------------------------------------------------------------- */
/* Configuration                                                              */
/* -------------------------------------------------------------------------- */

const SRC_DIRECTORY = path.join(
    process.cwd(),
    "src"
);

const LAYOUT_DIRECTORY = path.join(
    SRC_DIRECTORY,
    "_layouts"
);

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const DATE_FIELDS = ["start", "end", "issued", "exam_passed"];

const DOCUMENTATION_STATES = ["in-progress"];

/*
 * Collections whose entries are expected to have no prose description;
 * their structured data is the content.
 */

const DESCRIPTION_OPTIONAL = new Set([
    "coursework"
]);

const VERBOSE = process.argv.includes("--verbose");


/* -------------------------------------------------------------------------- */
/* File Utilities                                                             */
/* -------------------------------------------------------------------------- */

async function getDirectories(directory) {
    try {
        const entries = await fs.readdir(
            directory,
            {
                withFileTypes: true
            }
        );

        return entries
            .filter((entry) =>
                entry.isDirectory()
            )
            .map((entry) => entry.name)
            .sort();
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }

        throw error;
    }
}


async function getTemplateFiles(directory) {
    const results = [];

    const entries = await fs.readdir(
        directory,
        {
            withFileTypes: true
        }
    );

    for (const entry of entries) {
        if (entry.name.startsWith("_") || entry.name === "assets") {
            continue;
        }

        const fullPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            results.push(...await getTemplateFiles(fullPath));
        } else if (/\.(md|njk|html)$/.test(entry.name)) {
            results.push(fullPath);
        }
    }

    return results;
}


/* -------------------------------------------------------------------------- */
/* Front Matter                                                               */
/* -------------------------------------------------------------------------- */

function parseFrontMatter(content) {
    if (!/^---\r?\n/.test(content)) {
        return null;
    }

    try {
        const parsed = matter(content);

        return {
            data: parsed.data,
            body: parsed.content
        };
    } catch (error) {
        return {
            error: error.message
        };
    }
}


/* -------------------------------------------------------------------------- */
/* Content Loading                                                            */
/* -------------------------------------------------------------------------- */

async function loadCollection(collection) {
    const directory = path.join(
        SRC_DIRECTORY,
        collection
    );

    const folders = await getDirectories(
        directory
    );

    const entities = [];

    for (const folder of folders) {
        const filePath = path.join(
            directory,
            folder,
            "index.md"
        );

        let content;

        try {
            content = await fs.readFile(
                filePath,
                "utf8"
            );
        } catch (error) {
            if (error.code === "ENOENT") {
                entities.push({
                    collection,
                    folder,
                    filePath,
                    error: "Missing index.md"
                });

                continue;
            }

            throw error;
        }

        const parsed = parseFrontMatter(content);

        entities.push({
            collection,
            folder,
            filePath,
            error: parsed?.error ? `Invalid front matter: ${parsed.error}` : undefined,
            data: parsed?.data || null,
            body: parsed?.body || ""
        });
    }

    return entities;
}


function where(entity) {
    return `${entity.collection}/${entity.folder}`;
}


/* -------------------------------------------------------------------------- */
/* Structural Validation                                                      */
/* -------------------------------------------------------------------------- */

function validateRequiredFields(
    entity,
    errors
) {
    if (entity.error) {
        errors.push(
            `${where(entity)}: ${entity.error}`
        );

        return;
    }

    if (!entity.data) {
        errors.push(
            `${where(entity)}: Missing or invalid front matter`
        );

        return;
    }

    for (const field of REQUIRED_FIELDS) {
        const value = entity.data[field];

        if (
            value === undefined ||
            value === null ||
            String(value).trim() === ""
        ) {
            errors.push(
                `${where(entity)}: Missing "${field}"`
            );
        } else if (typeof value !== "string") {
            errors.push(
                `${where(entity)}: "${field}" must be text`
            );
        }
    }
}


async function validateLayout(
    entity,
    layouts,
    errors
) {
    const layout = entity.data?.layout;

    if (!layout) {
        return;
    }

    const name = String(layout).replace(/\.njk$/, "");

    if (!layouts.has(name)) {
        errors.push(
            `${where(entity)}: Unknown layout "${layout}"`
        );
    }
}


function validateFolderId(
    entity,
    errors
) {
    if (!entity.data?.id) {
        return;
    }

    if (entity.data.id !== entity.folder) {
        errors.push(
            `${where(entity)}: ` +
            `Folder name does not match id "${entity.data.id}"`
        );
    }

    if (!ID_PATTERN.test(entity.data.id)) {
        errors.push(
            `${where(entity)}: ` +
            `id "${entity.data.id}" must use lowercase letters, digits, and hyphens`
        );
    }
}


function validateEntityType(
    entity,
    errors
) {
    if (!entity.data?.entity) {
        return;
    }

    const expected =
        COLLECTIONS[entity.collection].entity;

    if (entity.data.entity !== expected) {
        errors.push(
            `${where(entity)}: ` +
            `Expected entity "${expected}" but found ` +
            `"${entity.data.entity}"`
        );
    }
}


function validatePermalink(
    entity,
    errors
) {
    if (
        !entity.data?.permalink ||
        !entity.data?.id
    ) {
        return;
    }

    const expected =
        `/${entity.collection}/${entity.data.id}/`;

    if (entity.data.permalink !== expected) {
        errors.push(
            `${where(entity)}: ` +
            `Expected permalink "${expected}" but found ` +
            `"${entity.data.permalink}"`
        );
    }
}


/*
 * Dates use YYYY-MM. "end" may also be "Present" for an ongoing role.
 * An end date must not precede its start date.
 */

function validateDates(
    entity,
    errors
) {
    if (!entity.data) {
        return;
    }

    for (const field of DATE_FIELDS) {
        const value = entity.data[field];

        if (value === undefined) {
            continue;
        }

        if (field === "end" && value === ONGOING_VALUE) {
            continue;
        }

        if (!MONTH_PATTERN.test(String(value))) {
            errors.push(
                `${where(entity)}: "${field}" must use YYYY-MM` +
                (field === "end" ? ` or "${ONGOING_VALUE}"` : "") +
                ` (found "${value}")`
            );
        }
    }

    const { start, end } = entity.data;

    if (
        MONTH_PATTERN.test(String(start)) &&
        MONTH_PATTERN.test(String(end)) &&
        String(end) < String(start)
    ) {
        errors.push(
            `${where(entity)}: end "${end}" precedes start "${start}"`
        );
    }
}


function validateDocumentationState(
    entity,
    errors
) {
    const state = entity.data?.documentation;

    if (state !== undefined && !DOCUMENTATION_STATES.includes(state)) {
        errors.push(
            `${where(entity)}: "documentation" must be one of ` +
            DOCUMENTATION_STATES.map((value) => `"${value}"`).join(", ")
        );
    }

    const topics = entity.data?.planned_topics;

    if (topics !== undefined && !Array.isArray(topics)) {
        errors.push(
            `${where(entity)}: "planned_topics" must be a list`
        );
    }
}


/*
 * IDs must be unique within a collection.
 *
 * The same real-world organization may legitimately appear in more than
 * one collection. For example, Zane State College can be both an employer
 * and an academic institution.
 */

function validateDuplicateIds(
    collections,
    errors
) {
    for (
        const [collectionName, entities]
        of Object.entries(collections)
    ) {
        const ids = new Map();

        for (const entity of entities) {
            if (!entity.data?.id) {
                continue;
            }

            const existing = ids.get(
                entity.data.id
            );

            if (existing) {
                errors.push(
                    `Duplicate id "${entity.data.id}" found in ` +
                    `${collectionName}/${existing} and ` +
                    `${collectionName}/${entity.folder}`
                );
            } else {
                ids.set(
                    entity.data.id,
                    entity.folder
                );
            }
        }
    }
}


/*
 * Every page in the site, including index pages, must have a unique
 * permalink. Eleventy would fail the build on a collision; reporting it here
 * gives a clearer message.
 */

async function validateDuplicatePermalinks(errors) {
    const files = await getTemplateFiles(SRC_DIRECTORY);
    const seen = new Map();

    for (const file of files) {
        const parsed = parseFrontMatter(
            await fs.readFile(file, "utf8")
        );

        const permalink = parsed?.data?.permalink;

        if (typeof permalink !== "string") {
            continue;
        }

        const relative = path.relative(SRC_DIRECTORY, file).split(path.sep).join("/");

        if (seen.has(permalink)) {
            errors.push(
                `Duplicate permalink "${permalink}" in ` +
                `${seen.get(permalink)} and ${relative}`
            );
        } else {
            seen.set(permalink, relative);
        }
    }
}


/* -------------------------------------------------------------------------- */
/* Relationship Validation                                                    */
/* -------------------------------------------------------------------------- */

function getIds(collection) {
    return new Set(
        collection
            .map((entity) =>
                entity.data?.id
            )
            .filter(Boolean)
    );
}


function isEmpty(value) {
    return value === undefined ||
        value === null ||
        value === "" ||
        (Array.isArray(value) && value.length === 0);
}


/*
 * Validates one declared relationship field on one entity: cardinality,
 * target existence (which also guarantees the target type, because IDs are
 * looked up only within the target collection), and duplicate entries.
 */

function validateRelationship(
    entity,
    relationship,
    targetIds,
    errors
) {
    if (!entity.data) {
        return;
    }

    const { field, target, many, required } = relationship;
    const value = entity.data[field];

    if (isEmpty(value)) {
        if (required) {
            errors.push(
                `${where(entity)}: Missing ${field} relationship`
            );
        }

        return;
    }

    if (many && !Array.isArray(value)) {
        errors.push(
            `${where(entity)}: "${field}" must be a list`
        );

        return;
    }

    if (!many && Array.isArray(value)) {
        errors.push(
            `${where(entity)}: "${field}" must contain a single ID`
        );

        return;
    }

    const values = many ? value : [value];
    const seen = new Set();

    for (const id of values) {
        if (typeof id !== "string") {
            errors.push(
                `${where(entity)}: "${field}" contains a non-text value`
            );

            continue;
        }

        if (seen.has(id)) {
            errors.push(
                `${where(entity)}: Duplicate ${field} entry "${id}"`
            );
        }

        seen.add(id);

        if (!targetIds.has(id)) {
            errors.push(
                `${where(entity)}: Unknown ${field} ID "${id}" ` +
                `(expected an entity in ${target})`
            );
        }
    }
}


function validateRelationships(
    collections,
    errors
) {
    const ids = {};

    for (const name of Object.keys(COLLECTIONS)) {
        ids[name] = getIds(collections[name]);
    }

    for (const relationship of RELATIONSHIPS) {
        for (const entity of collections[relationship.source]) {
            validateRelationship(
                entity,
                relationship,
                ids[relationship.target],
                errors
            );
        }
    }


    /*
     * Exactly one of a set of fields must be present. For example, every
     * course belongs either to academic credentials or to a non-degree
     * study, but never both.
     */

    for (const [collection, fields] of Object.entries(EXCLUSIVE_FIELDS)) {
        for (const entity of collections[collection]) {
            if (!entity.data) {
                continue;
            }

            const present = fields.filter((field) =>
                !isEmpty(entity.data[field])
            );

            if (present.length === 0) {
                errors.push(
                    `${where(entity)}: Missing relationship; expected one of ` +
                    fields.map((field) => `"${field}"`).join(" or ")
                );
            }

            if (present.length > 1) {
                errors.push(
                    `${where(entity)}: Cannot reference more than one of ` +
                    present.map((field) => `"${field}"`).join(" and ")
                );
            }
        }
    }
}


/* -------------------------------------------------------------------------- */
/* Warnings                                                                   */
/* -------------------------------------------------------------------------- */

/*
 * An entity with no relationships is still reachable through its collection
 * index, so this is not an error. It usually means a relationship has not
 * been recorded yet.
 */

function findUnrelated(collections) {
    const related = new Set();

    for (const relationship of RELATIONSHIPS) {
        for (const entity of collections[relationship.source]) {
            const value = entity.data?.[relationship.field];

            if (isEmpty(value)) {
                continue;
            }

            related.add(where(entity));

            for (const id of [].concat(value)) {
                related.add(`${relationship.target}/${id}`);
            }
        }
    }

    return Object.values(collections)
        .flat()
        .filter((entity) => entity.data && !related.has(where(entity)))
        .map(where);
}


function findUndescribed(collections) {
    return Object.values(collections)
        .flat()
        .filter((entity) =>
            entity.data &&
            !DESCRIPTION_OPTIONAL.has(entity.collection) &&
            entity.body.trim() === ""
        )
        .map(where);
}


function reportWarnings(label, items) {
    if (items.length === 0) {
        return;
    }

    console.log(
        `Warning: ${items.length} ${label}` +
        (VERBOSE ? ":" : " (run with --verbose to list)")
    );

    if (VERBOSE) {
        for (const item of items) {
            console.log(`  - ${item}`);
        }
    }
}


/* -------------------------------------------------------------------------- */
/* Main                                                                       */
/* -------------------------------------------------------------------------- */

async function main() {
    console.log(
        "\nEngineering Reference — Validate Content\n"
    );

    const layouts = new Set(
        (await fs.readdir(LAYOUT_DIRECTORY))
            .filter((name) => name.endsWith(".njk"))
            .map((name) => name.replace(/\.njk$/, ""))
    );

    const collections = {};

    for (
        const collection
        of Object.keys(COLLECTIONS)
    ) {
        collections[collection] =
            await loadCollection(
                collection
            );
    }

    const allEntities =
        Object.values(collections).flat();

    const errors = [];

    for (const entity of allEntities) {
        validateRequiredFields(
            entity,
            errors
        );

        await validateLayout(
            entity,
            layouts,
            errors
        );

        validateFolderId(
            entity,
            errors
        );

        validateEntityType(
            entity,
            errors
        );

        validatePermalink(
            entity,
            errors
        );

        validateDates(
            entity,
            errors
        );

        validateDocumentationState(
            entity,
            errors
        );
    }

    validateDuplicateIds(
        collections,
        errors
    );

    await validateDuplicatePermalinks(
        errors
    );

    validateRelationships(
        collections,
        errors
    );

    if (errors.length > 0) {
        console.error(
            `Found ${errors.length} validation error(s):\n`
        );

        for (const error of errors) {
            console.error(
                `- ${error}`
            );
        }

        process.exitCode = 1;
        return;
    }

    console.log(
        `Validated ${allEntities.length} entities in ` +
        `${Object.keys(COLLECTIONS).length} collections.`
    );

    console.log(
        "No content errors found.\n"
    );

    reportWarnings(
        "entities have no relationships",
        findUnrelated(collections)
    );

    reportWarnings(
        "entities have no written description",
        findUndescribed(collections)
    );
}


main().catch((error) => {
    console.error(
        `\nValidation failed: ${error.message}`
    );

    process.exitCode = 1;
});
