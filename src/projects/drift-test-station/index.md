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
image_caption: "Drift is a reading that slowly moves when it should hold still. An illustration, not real test data."
brief:
  - label: Problem
    text: "A highly sensitive test that commercial equipment alone could not support."
  - label: What I Did
    text: "Designed custom power supply and control circuits and integrated them with commercial hardware."
  - label: The Hard Part
    text: "Keeping power, control and measurement stable enough that none of them affected the result."
---

A new electrical design for a precision drift test station. As the electrical engineer on the project, I designed custom power supply and control circuits for the functions that commercial equipment couldn't provide.

## Background

**The product:** a single-axis gyro from the Minuteman III guidance system. While the missile waits on alert, the gyro senses the Earth's rotation to help find true north. That gives the guidance system an accurate heading before launch. It also spins on a film of gas, so it can run continuously.

**What was tested:** how much the gyro drifts. The Earth turns slowly, so even a small drift can throw off the heading. The station has to detect very small changes without adding any of its own.

## The Challenge

Drift testing is sensitive to small changes in excitation, control and measurement. Some of the original circuits had no commercial equivalent, so I first had to establish, at the circuit and system level, exactly what the test needed from them.

## The Design

I used commercial hardware where it met the requirements and designed custom circuits where it didn't. The custom work covered power, control and the interfaces between them.

Small deviations could affect the whole test, so signal integrity, stability and the interaction between power, control and measurement drove the design.

## Requirements and Design Review

I developed the requirements, traced them through the design, and planned how each one would be [verified](/competencies/verification-validation/). I also evaluated design alternatives and worked through the technical problems that crossed from one part of the system to another.

The station had to be safe, maintainable and practical to support for a long time, so those counted in every choice along with performance.

## My Role

System analysis, requirements, electrical design, custom power and control circuits, component selection, interface definition, troubleshooting, verification planning and engineering documentation.
