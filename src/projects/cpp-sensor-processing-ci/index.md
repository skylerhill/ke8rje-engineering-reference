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
  - data-acquisition
software:
  - cpp
  - git
  - gitlab
  - gitlab-ci-cd
  - platformio
  - unity-test-framework
documentation: in-progress
planned_topics:
  - application architecture
  - automated builds
  - unit testing
  - CI/CD
  - merge-request validation
  - build artifacts
  - failure-recovery testing
---
Personal software engineering project focused on a C++ sensor-processing application and a disciplined continuous-integration workflow.

The current implementation uses C++17 with automated PlatformIO builds, Unity unit tests, and merge-request gating in GitLab CI/CD, along with pinned tool versions, dependency caching, retained build artifacts, and deliberate failure-and-recovery testing of the pipeline.
