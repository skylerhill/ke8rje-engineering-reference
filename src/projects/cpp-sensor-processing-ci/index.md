---
title: "C++ Sensor Processing & Continuous Integration"
layout: entity
permalink: /projects/cpp-sensor-processing-ci/

id: cpp-sensor-processing-ci
entity: project
competencies:
  - software-engineering
  - continuous-integration
  - sensor-systems
software:
  - cpp
  - git
  - gitlab
  - gitlab-ci-cd
  - platformio
  - unity-test-framework
start: 2026-07
brief:
  - label: Goal
    text: "Catch a broken change before it reaches the main version of a program."
  - label: What I Did
    text: "Wrote a small C++ program, its unit tests and a GitLab pipeline that checks every change."
  - label: Result
    text: "A failure I introduced on purpose was caught and its merge was blocked until I fixed it."
---

A small C++ program that scales sensor readings, with a GitLab pipeline that builds and tests every change. I added a bad test on purpose to make sure the pipeline would stop it, and it did.

## The Program

It takes a raw sensor reading and scales it to a number between 0 and 1. A reading outside the expected range is held at the nearest limit, and a range that makes no sense is rejected.

The reading is simulated, so the project needs no hardware. I kept the scaling separate from the rest of the program, which means it can be tested by itself.

## The Pipeline

<figure><img src="/assets/images/projects/cpp-pipeline.svg" alt="Diagram: a pushed change goes through setup, build and test in a GitLab pipeline. The build keeps the finished program for 30 days. If a step fails, the merge is blocked until a fix is pushed. If all pass, the change can be merged into the main branch." width="640" height="580" loading="lazy"><figcaption class="caption">What happens to each change. The test step is where the failure I introduced was caught.</figcaption></figure>

Every change starts from a clean Linux container, so nothing left over on my computer can hide a problem. PlatformIO builds the program as C++17 with extra compiler warnings turned on. Its version is pinned, so an update can't change the build without my knowing.

Four unit tests check a normal reading, one below the range, one above it, and a custom range.

## Testing the Tests

A pipeline that always passes doesn't prove much. I wrote a test that expected the wrong answer, turned it on and pushed the change.

The test failed, GitLab marked the pipeline as failed, and the merge was blocked. I replaced it with a correct test and pushed again, and a new pipeline started by itself and passed.

The code and its pipeline history are [on GitLab](https://gitlab.com/skylerhill/hello-cpp-ci).
