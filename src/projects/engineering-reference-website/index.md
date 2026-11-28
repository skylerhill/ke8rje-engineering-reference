---
title: Engineering Reference Website
layout: entity
permalink: /projects/engineering-reference-website/

id: engineering-reference-website
entity: project
repository: https://github.com/skylerhill/ke8rje-engineering-reference
competencies:
  - software-engineering
  - continuous-integration
  - engineering-documentation
software:
  - git
  - github
  - visual-studio-code
  - nodejs
  - eleventy
  - nunjucks
  - html
  - css
  - javascript
---

Development of a data-driven static engineering portfolio and knowledge base using Eleventy, structured canonical content, relationship validation, reusable layouts, and deterministic import tooling.

## Content Model

Every employer, position, project, competency, institution, credential, course, software tool, standard, and publication is a canonical Markdown page with structured front matter and a stable identifier. Relationships are declared once, on the entity that owns them, using identifiers rather than display names, so titles and descriptions can change without breaking links elsewhere in the site.

A single schema defines the collections, the relationship fields between them, and how each relationship is labeled. Reverse relationships, such as the projects that demonstrate a competency or the coursework belonging to a credential, are derived automatically during the build.

## Build and Presentation

The site is generated with [Eleventy](/software/eleventy/) and [Nunjucks](/software/nunjucks/) templates. One entity layout renders every page type from the schema: breadcrumbs, a metadata summary, the written content, and grouped sections of related entries. Collection indexes and the curriculum vitae are generated from the same data, so adding an entity updates every page that should reference it.

## Validation

Content is validated before it is built. Checks cover required fields, identifier and permalink consistency, relationship targets and cardinality, and duplicate declarations. A second verification pass examines the generated HTML for broken links and fragments, missing assets, unreachable pages, heading structure, and whether every declared relationship is rendered in both directions.

## Authoring Workflow

New content can be created interactively or imported from JSON. The importer records a hash of each file it generates and will not overwrite a file that has been edited by hand, so imported content can be refined in Markdown without being lost on the next import.
