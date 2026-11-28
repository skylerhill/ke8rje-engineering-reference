/*
 * Site-wide information shared by every layout.
 */

module.exports = {
    title: "KE8RJE Engineering Reference",
    shortTitle: "KE8RJE",
    author: "Skyler Hill",
    postNominal: "P.E.",
    /*
     * The email address is stored in two parts and assembled in the
     * browser (see components/email.njk), so it never appears whole in the
     * generated HTML where address-harvesting bots look for it. No phone
     * number is published.
     */
    contact: {
        emailUser: "contact",
        emailDomain: "ke8rje.com",
        linkedin: "https://www.linkedin.com/in/skylerhill/",
        linkedinLabel: "linkedin.com/in/skylerhill"
    },
    roles: "Systems Engineer · Electrical Engineer · Educator",
    location: "Central Ohio",
    description:
        "Engineering reference documenting the professional experience, " +
        "projects, education, competencies, and publications of Skyler Hill.",
    repository: "https://github.com/skylerhill/ke8rje-engineering-reference",
    year: new Date().getFullYear()
};
