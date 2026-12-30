---
title: Drift Test Station
layout: entity
permalink: /projects/drift-test-station/

id: drift-test-station
entity: project
position: boeing-systems-engineer
competencies:
  - systems-engineering
  - requirements-engineering
  - verification-validation
  - systems-integration
  - electrical-engineering
  - electrical-design
  - instrumentation-measurement
  - test-engineering
  - automated-test-equipment
  - troubleshooting-root-cause-analysis
  - reverse-engineering
software:
  - 3dexperience
  - enovia
  - cameo-systems-modeler
  - ni-daq
standards:
  - mil-std-889
  - mil-std-810
  - mil-std-461
  - mil-std-130
  - nas-411-1
  - mil-hdbk-808
  - nfpa-70
  - nfpa-79
image: /assets/images/projects/drift-trace.svg
image_alt: "Generic drawing of an instrument rack showing a slowly drifting signal"
brief:
  - label: Problem
    text: "A highly sensitive test that commercial equipment alone could not support."
  - label: What I did
    text: "Designed custom power supply and control circuits and integrated them with commercial hardware."
  - label: The hard part
    text: "Keeping power, control and measurement stable enough that none of them affected the result."
---

A new electrical design for a precision drift test station. I designed custom power supply and control circuits for the functions that commercial equipment couldn't provide, and integrated them with modern hardware.

## The challenge

Drift testing is sensitive to small changes in excitation, control and measurement. Some of the original circuits had no commercial equivalent, so I first had to establish, at the circuit and system level, exactly what the test needed from them.

## The design

I used commercial hardware where it met the requirements and designed custom circuits where it didn't. The custom work covered power, control and the interfaces between them.

Small deviations could affect the whole test, so signal integrity, stability and the interaction between power, control and measurement drove the design.

## Integration and verification

We integrated the station in stages and measured its behavior against the requirements. Troubleshooting ranged from individual circuits to grounding, interfaces and test sequencing.

[Verification](/competencies/verification-validation/) showed that the new system performed the required functions and met its electrical and functional requirements. It covered power, control, interfaces, signals and repeatability.

## My role

System analysis, requirements, electrical design, custom power and control circuits, component selection, interface definition, integration, troubleshooting, verification and engineering documentation.
