# KE8RJE Engineering Reference

Personal engineering reference and knowledge base built with Eleventy.

Every employer, position, project, competency, institution, credential,
course, software tool, standard, certification, and publication has one
canonical page. Relationships between them are declared once and rendered in
both directions automatically. A curriculum vitae is generated from the same
content at `/cv/`.

## Use of AI

The engineering work, coursework and experience described here are my own, and
team projects are described as team projects. I use Claude, an AI assistant,
to help with this site: research, fact checking, organizing, drafting and
editing pages, site code and graphics, revision tracking and uploads. I decide
what gets published and look over changes before they go live.

## Run locally

```bash
npm ci
npm run check      # validate content, build, verify the generated HTML
npm run serve      # local preview at http://localhost:8080
```

## Repository layout

| Path | Purpose |
|---|---|
| `src/<collection>/<id>/index.md` | Canonical entity pages (authoritative content) |
| `src/<collection>/index.njk` | Collection index pages |
| `src/education/index.njk`, `src/cv.njk` | Education overview and generated CV |
| `config/entities.js` | Schema: collections, relationships, labels, navigation |
| `lib/reference.js` | Relationship graph used by every template |
| `src/_layouts/`, `src/_includes/components/` | Nunjucks layouts and components |
| `src/assets/css/` | Modular stylesheets, loaded in the order set in `src/_data/site.js` |
| `data/imports/*.json` | Import seed data |
| `scripts/` | Authoring, import, validation, and verification tools |

## Content model

Each entity is a Markdown file with YAML front matter. The folder name, `id`,
and permalink must agree:

```yaml
---
title: Drift Test Station
layout: entity
permalink: /projects/drift-test-station/

id: drift-test-station
entity: project
position: boeing-systems-engineer
competencies:
  - systems-engineering
standards:
  - mil-std-461
---

First paragraph: a one- or two-sentence description. It is reused in
listings, page metadata, and the CV.

## Further sections…
```

Relationships use IDs, never titles. IDs are scoped to their collection, so
an employer and an institution may share an ID without being treated as the
same entity.

### Relationships

Declared in `config/entities.js`. Only the source field is written by hand;
the reverse appears automatically on the target page.

| Source | Field | Target | Reverse shown as |
|---|---|---|---|
| Position | `employer` (required) | Employer | Positions |
| Project | `position` | Position | Projects |
| Project | `institution` | Institution | Projects |
| Project | `competencies` | Competency | Demonstrated in projects |
| Project | `software` | Software | Used in projects |
| Project | `standards` | Standard | Referenced in projects |
| Course | `institution` (required) | Institution | (via credential or study) |
| Course | `credentials` **or** `study` (exactly one) | Credential / Study | Coursework |
| Course | `competencies`, `software`, `projects` | … | Related coursework / Used in coursework |
| Credential | `institution` (required) | Institution | Academic credentials |
| Study | `institution` (required) | Institution | Non-degree study |
| Publication | `projects`, `competencies` | Project / Competency | Publications |
| Certification | `competencies` | Competency | Certifications |

Derived: an employer lists every project whose position was held there.

To add a relationship type, add one entry to `RELATIONSHIPS`; rendering,
validation, and verification pick it up without template changes.

### Optional fields

- Dates use `YYYY-MM`. An ongoing role omits `end` (or uses `end: Present`).
- `documentation: in-progress` with an optional `planned_topics` list marks a
  page whose write-up is not finished; readers see a short notice.
- Projects: `brief` (a list of `label` and `text`) puts a short summary at the
  top of a page, and `comparison` draws before and after bars to scale.
  `image`, `image_alt`, and `highlight` (`value` and `label`) add a drawing
  and a headline result. The home page is written in
  `src/_layouts/landing.njk`.
- Publications: `authors` (list), `venue`, `year`, `pages`, `doi`.
- Certifications: `issuer`, `issued`.

## Authoring workflow

Follow `WRITING.md` for tone and page structure.

- **Interactive:** `npm run add` creates a new entity with valid IDs and
  relationships.
- **Bulk import:** `npm run import` generates entities from
  `data/imports/*.json`.

The canonical Markdown is authoritative. The importer records a hash of each
file it writes in `data/imports/.import-manifest.json` and then:

| Markdown | Import data | Result |
|---|---|---|
| unchanged | unchanged | Unchanged |
| unchanged | changed | Updated from import data |
| edited by hand | unchanged | Preserved (manual edits kept) |
| edited by hand | changed | Conflict: import stops, nothing is overwritten |

Line endings are normalized to LF (`.gitattributes`), so hashes match on
every platform.

New entities appear in their collection index, in reverse-relationship
sections, and in the CV on the next build without template changes.

## Validation

- `npm run validate` checks canonical content: required fields, layouts, ID
  and permalink consistency, duplicate IDs and permalinks, relationship
  targets, cardinality, duplicates, exclusive fields, and date formats. It
  also warns about entities with no relationships or no description
  (`--verbose` lists them).
- `npm run verify` checks the built `_site/`: broken links, fragments, and
  assets; heading structure; empty sections; duplicate links; that every
  declared relationship renders in both directions; and that every entity
  page is reachable from the home page.

## Deployment

`.github/workflows/deploy.yml` validates, builds, verifies, and publishes to
GitHub Pages on every push to `main`. Enable it once under
**Settings → Pages → Source: GitHub Actions**.

For any other host serving from a sub-path, build with the prefix:

```bash
PATH_PREFIX=/sub-path/ npm run build
PATH_PREFIX=/sub-path/ npm run verify
```
