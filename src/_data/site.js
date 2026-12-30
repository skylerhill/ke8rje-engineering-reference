const fs = require("node:fs");
const path = require("node:path");

/*
 * Site-wide information shared by every layout.
 */

/*
 * Portrait shown on the home page and CV. Drop a square image at
 * src/assets/images/portrait.jpg to enable it; nothing renders otherwise.
 */

const PORTRAIT = "assets/images/portrait.jpg";

module.exports = {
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
        "Engineering reference documenting the professional experience, " +
        "projects, education, competencies, and publications of Skyler Hill.",
    repository: "https://github.com/skylerhill/ke8rje-engineering-reference",
    year: new Date().getFullYear()
};
