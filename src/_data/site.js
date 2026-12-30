const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

/*
 * Site-wide information shared by every layout.
 */

/*
 * Portrait shown on the home page and CV. Drop a square image at
 * src/assets/images/portrait.jpg to enable it; nothing renders otherwise.
 */

const PORTRAIT = "assets/images/portrait.jpg";

/*
 * Stylesheets, in order. The version comes from their contents, so browsers
 * fetch new styles as soon as they change instead of keeping an old copy.
 */

const CSS = path.join(__dirname, "..", "assets", "css");
const STYLES = ["variables", "reset", "typography", "layout", "components", "features", "utilities"]
    .map((name) => `${name}.css`);

const styleVersion = crypto
    .createHash("sha256")
    .update(STYLES.map((file) => fs.readFileSync(path.join(CSS, file), "utf8")).join("\n"))
    .digest("hex")
    .slice(0, 8);

module.exports = {
    styles: STYLES,
    styleVersion,
    portrait: fs.existsSync(path.join(__dirname, "..", PORTRAIT)) ? `/${PORTRAIT}` : null,
    title: "KE8RJE Engineering Reference",
    shortTitle: "KE8RJE",
    author: "Skyler Hill",
    /*
     * Leave postNominal empty while unlicensed in Ohio: Ohio restricts using
     * the initials "P.E." with a name to engineers registered there
     * (ORC 4733.02). State the licenses in words instead.
     */
    postNominal: "",
    licensure: "Licensed Professional Engineer in Texas and California only. Not licensed in Ohio.",
    /*
     * The email address is stored in two parts and assembled in the
     * browser (see components/email.njk), so it never appears whole in the
     * generated HTML where address-harvesting bots look for it. No phone
     * number is published.
     */
    contact: {
        emailUser: "skyler",
        emailDomain: "ke8rje.com",
        linkedin: "https://www.linkedin.com/in/skylerhill/",
        linkedinLabel: "linkedin.com/in/skylerhill"
    },

    /* Public profiles, shown in the header area, footer, and CV. */
    profiles: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/skylerhill/" },
        { label: "GitHub", url: "https://github.com/skylerhill" },
        { label: "GitLab", url: "https://gitlab.com/skylerhill" }
    ],

    /* Canonical address, used for link previews and search metadata. */
    url: "https://ke8rje.com",
    roles: "Systems Engineer · Electrical Engineer · Educator",
    location: "Central Ohio",
    description:
        "The engineering work of Skyler Hill: projects, experience, education, " +
        "skills and publications.",
    repository: "https://github.com/skylerhill/ke8rje-engineering-reference",
    year: new Date().getFullYear()
};
