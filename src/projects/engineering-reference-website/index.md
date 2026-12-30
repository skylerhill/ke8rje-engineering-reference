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
brief:
  - label: Goal
    text: "Write each fact down once and have it show up everywhere it belongs."
  - label: How It Works
    text: "Text files, a page builder, and scripts that check the result."
  - label: The Payoff
    text: "A mistake stops the site from publishing."
---

This site, built from structured text files that link every project, job, course and skill to the others. Automatic checks run before anything is published.

## How It's Put Together

Each entry is one Markdown file with an ID that doesn't change. If a project used a skill, I write that down once, on the project. The skill's page then lists the project by itself.

The pages are built with [Eleventy](/software/eleventy/) and [Nunjucks](/software/nunjucks/). The lists and the CV come from the same files, so adding one entry updates every page that should mention it.

## Catching Mistakes

Before the site is built, a script checks the files for missing fields, duplicate IDs and links to things that don't exist. After it's built, a second script goes through the finished pages looking for broken links, missing images and pages nobody could reach. If either one fails, nothing gets published.

## Adding to It

I can add an entry by answering a few questions, or bring in a batch from a JSON file. The import won't overwrite a page I've edited by hand.
