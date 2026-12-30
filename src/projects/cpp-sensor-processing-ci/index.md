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

A C++ application that processes sensor data, developed with automated builds and tests on every change.

It's written in C++17. Every change is built with PlatformIO and run through unit tests in GitLab, and a change that fails can't be merged. The tool versions are pinned so a build works the same way each time.

I also introduced failures on purpose, to confirm that the pipeline catches them and recovers.
