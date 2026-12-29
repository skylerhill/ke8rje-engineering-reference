/*
 * Engineering Reference Entity Schema
 *
 * Single source of truth for entity collections, relationships, metadata,
 * navigation, and ordering. Used by:
 *
 *   - .eleventy.js              (relationship rendering, indexes, breadcrumbs)
 *   - scripts/validate-content.js
 *   - scripts/import-content.js
 *   - scripts/verify-site.js
 *
 * Relationships are declared once, on the entity that owns the field.
 * Reverse relationships are derived automatically during the build.
 */


/* -------------------------------------------------------------------------- */
/* Navigation Sections                                                        */
/* -------------------------------------------------------------------------- */

/*
 * Top-level sections shown in the site header. Several collections can share
 * one section; for example, Education contains institutions, credentials,
 * non-degree studies, and coursework.
 *
 * Sections marked "primary" have their own item in the header. The rest are
 * gathered on the /reference/ page, under the header's Reference item.
 */

const SECTIONS = {
    projects: {
        label: "Projects",
        url: "/projects/",
        primary: true,
        description: "Professional, academic, research, and independent engineering projects, each documented in detail."
    },
    experience: {
        label: "Experience",
        url: "/employers/",
        primary: true,
        description: "Employers and positions, from technical support through faculty leadership and aerospace systems engineering."
    },
    competencies: {
        label: "Competencies",
        url: "/competencies/",
        description: "Engineering disciplines and capabilities, traced to the projects that demonstrate them."
    },
    education: {
        label: "Education",
        url: "/education/",
        primary: true,
        description: "Degrees, a graduate certificate, non-degree study, and the complete coursework record."
    },
    publications: {
        label: "Publications",
        url: "/publications/",
        description: "Peer-reviewed research and its associated engineering work."
    },
    software: {
        label: "Software",
        url: "/software/",
        description: "Engineering software, languages, and development tools used in documented work."
    },
    standards: {
        label: "Standards",
        url: "/standards/",
        description: "Military, industry, safety, and accreditation standards referenced in documented work."
    },
    certifications: {
        label: "Certifications",
        url: "/certifications/",
        description: "Professional certifications and their associated competencies."
    }
};


/* -------------------------------------------------------------------------- */
/* Collections                                                                */
/* -------------------------------------------------------------------------- */

/*
 * entity:   value of the "entity" front-matter field
 * label:    reader-facing type name
 * plural:   reader-facing collection name
 * noun:     optional lower-case count noun ("81 courses"); nounSingular for 1
 * section:  navigation section the collection belongs to
 * index:    URL of the collection index page
 * sort:     ordering used everywhere the collection is listed ("rank" sorts
 *           by an optional numeric "rank" field, then by title)
 * metadata: scalar front-matter fields shown in the page infobox; format
 *           "month" renders YYYY-MM, "url" renders an external link whose
 *           text is "text" (or the URL's host and path)
 */

const COLLECTIONS = {
    employers: {
        entity: "employer",
        label: "Employer",
        plural: "Employers",
        section: "experience",
        index: "/employers/",
        sort: "recent",
        metadata: [
            { field: "industry", label: "Industry" },
            { field: "location", label: "Location" }
        ]
    },
    positions: {
        entity: "position",
        label: "Position",
        plural: "Positions",
        section: "experience",
        index: "/positions/",
        sort: "start-desc",
        metadata: [
            { field: "location", label: "Location" }
        ]
    },
    projects: {
        entity: "project",
        label: "Project",
        plural: "Projects",
        section: "projects",
        index: "/projects/",
        sort: "title",
        metadata: [
            { field: "repository", label: "Source code", format: "url" }
        ]
    },
    competencies: {
        entity: "competency",
        label: "Engineering Competency",
        plural: "Competencies",
        section: "competencies",
        index: "/competencies/",
        sort: "title",
        metadata: []
    },
    institutions: {
        entity: "institution",
        label: "Academic Institution",
        plural: "Institutions",
        section: "education",
        index: "/education/#institutions",
        sort: "title",
        metadata: [
            { field: "location", label: "Location" }
        ]
    },
    credentials: {
        entity: "credential",
        label: "Academic Credential",
        plural: "Academic Credentials",
        section: "education",
        index: "/education/#credentials",
        sort: "end-desc",
        metadata: [
            { field: "credential_type", label: "Credential" },
            { field: "field", label: "Field of study" },
            { field: "concentration", label: "Concentration" },
            { field: "gpa", label: "GPA" }
        ]
    },
    studies: {
        entity: "study",
        label: "Non-Degree Study",
        plural: "Non-Degree Studies",
        section: "education",
        index: "/education/#studies",
        sort: "start-desc",
        metadata: [
            { field: "study_type", label: "Enrollment" }
        ]
    },
    coursework: {
        entity: "course",
        label: "Course",
        plural: "Coursework",
        noun: "courses",
        section: "education",
        index: "/coursework/",
        sort: "term",
        metadata: [
            { field: "code", label: "Course code" },
            { field: "term", label: "Term" },
            { field: "credits", label: "Credit hours" }
        ]
    },
    software: {
        entity: "software",
        label: "Software & Tools",
        plural: "Software & Tools",
        noun: "tools and languages",
        nounSingular: "tool",
        section: "software",
        index: "/software/",
        sort: "title",
        metadata: []
    },
    standards: {
        entity: "standard",
        label: "Engineering Standard",
        plural: "Standards",
        section: "standards",
        index: "/standards/",
        sort: "title",
        metadata: []
    },
    certifications: {
        entity: "certification",
        label: "Certification",
        plural: "Certifications",
        section: "certifications",
        index: "/certifications/",
        sort: "rank",
        metadata: [
            { field: "issuer", label: "Issued by" },
            { field: "examination", label: "Examination" },
            { field: "discipline", label: "Discipline" },
            { field: "license_number", label: "License number" },
            { field: "call_sign", label: "Call sign" },
            { field: "exam_passed", label: "Exam passed", format: "month" },
            { field: "issued", label: "Issued", format: "month" },
            { field: "status", label: "Status" },
            { field: "verification", label: "Verification", format: "url", text: "NCEES result record" },
            { field: "license_lookup", label: "License lookup", format: "url", text: "State board license search" }
        ]
    },
    publications: {
        entity: "publication",
        label: "Publication",
        plural: "Publications",
        section: "publications",
        index: "/publications/",
        sort: "year-desc",
        metadata: [
            { field: "authors", label: "Authors", format: "authors" },
            { field: "venue", label: "Published in" },
            { field: "year", label: "Year" },
            { field: "pages", label: "Pages" },
            { field: "doi", label: "DOI", format: "doi" }
        ]
    }
};


/* -------------------------------------------------------------------------- */
/* Relationships                                                              */
/* -------------------------------------------------------------------------- */

/*
 * source/field:  collection and front-matter field that declare the link
 * target:        collection the field's IDs refer to
 * many:          true for a list of IDs, false for a single ID
 * required:      the field must be present
 * label:         heading shown on the source page
 * reverse:       heading shown on the target page, or null when the reverse
 *                relationship is intentionally not listed (it is reachable
 *                through another, more meaningful relationship)
 *
 * Single-valued relationships are shown in the source page's infobox, as are
 * list relationships marked "infobox: true". Other list relationships and
 * all reverse relationships are shown as grouped sections at the end of the
 * page.
 *
 * Labels are deliberately precise: a project that references a standard
 * does not imply certified compliance, and coursework that covers a subject
 * is listed separately from professionally demonstrated competencies.
 */

const RELATIONSHIPS = [
    {
        source: "positions",
        field: "employer",
        target: "employers",
        many: false,
        required: true,
        label: "Employer",
        reverse: "Positions"
    },
    {
        source: "positions",
        field: "standards",
        target: "standards",
        many: true,
        required: false,
        label: "Standards referenced",
        reverse: "Referenced in positions"
    },
    {
        source: "projects",
        field: "position",
        target: "positions",
        many: false,
        required: false,
        label: "Position",
        reverse: "Projects"
    },
    {
        source: "projects",
        field: "institution",
        target: "institutions",
        many: false,
        required: false,
        label: "Institution",
        reverse: "Projects"
    },
    {
        source: "projects",
        field: "competencies",
        target: "competencies",
        many: true,
        required: false,
        label: "Competencies demonstrated",
        reverse: "Demonstrated in projects"
    },
    {
        source: "projects",
        field: "software",
        target: "software",
        many: true,
        required: false,
        label: "Software and tools used",
        reverse: "Used in projects"
    },
    {
        source: "projects",
        field: "standards",
        target: "standards",
        many: true,
        required: false,
        label: "Standards referenced",
        reverse: "Referenced in projects"
    },
    {
        source: "coursework",
        field: "institution",
        target: "institutions",
        many: false,
        required: true,
        label: "Institution",
        reverse: null
    },
    {
        source: "coursework",
        field: "credentials",
        target: "credentials",
        many: true,
        required: false,
        infobox: true,
        label: "Academic credential",
        reverse: "Coursework"
    },
    {
        source: "coursework",
        field: "study",
        target: "studies",
        many: false,
        required: false,
        label: "Non-degree study",
        reverse: "Coursework"
    },
    {
        source: "coursework",
        field: "competencies",
        target: "competencies",
        many: true,
        required: false,
        label: "Subject areas",
        reverse: "Related coursework"
    },
    {
        source: "coursework",
        field: "software",
        target: "software",
        many: true,
        required: false,
        label: "Software used",
        reverse: "Used in coursework"
    },
    {
        source: "coursework",
        field: "projects",
        target: "projects",
        many: true,
        required: false,
        label: "Related projects",
        reverse: "Related coursework"
    },
    {
        source: "credentials",
        field: "institution",
        target: "institutions",
        many: false,
        required: true,
        label: "Institution",
        reverse: "Academic credentials"
    },
    {
        source: "studies",
        field: "institution",
        target: "institutions",
        many: false,
        required: true,
        label: "Institution",
        reverse: "Non-degree study"
    },
    {
        source: "publications",
        field: "projects",
        target: "projects",
        many: true,
        required: false,
        label: "Associated projects",
        reverse: "Publications"
    },
    {
        source: "publications",
        field: "competencies",
        target: "competencies",
        many: true,
        required: false,
        label: "Subject areas",
        reverse: "Publications"
    },
    {
        source: "certifications",
        field: "competencies",
        target: "competencies",
        many: true,
        required: false,
        label: "Associated competencies",
        reverse: "Certifications"
    }
];


/*
 * Relationships derived through an intermediate entity.
 *
 * Example: an employer lists every project whose position was held at that
 * employer. Nothing is declared on the employer itself.
 */

const DERIVED_RELATIONSHIPS = [
    {
        on: "employers",
        label: "Projects",
        from: "projects",
        field: "position",
        via: {
            collection: "positions",
            field: "employer"
        }
    }
];


/*
 * Fields that must be supplied, with exactly one of them, for an entity in
 * the collection.
 */

const EXCLUSIVE_FIELDS = {
    coursework: ["credentials", "study"]
};


/* -------------------------------------------------------------------------- */
/* Shared Rules                                                               */
/* -------------------------------------------------------------------------- */

const REQUIRED_FIELDS = [
    "title",
    "layout",
    "permalink",
    "id",
    "entity"
];

/*
 * Dates are stored as YYYY-MM. An ongoing role either omits "end" or uses
 * the literal value "Present".
 */

const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

const ONGOING_VALUE = "Present";


function collectionForEntity(entity) {
    return Object.keys(COLLECTIONS).find(
        (name) => COLLECTIONS[name].entity === entity
    );
}


module.exports = {
    SECTIONS,
    COLLECTIONS,
    RELATIONSHIPS,
    DERIVED_RELATIONSHIPS,
    EXCLUSIVE_FIELDS,
    REQUIRED_FIELDS,
    MONTH_PATTERN,
    ONGOING_VALUE,
    collectionForEntity
};
