---
title: Gyro Balancer Test Station
layout: entity
permalink: /projects/gyro-balancer-test-station/

id: gyro-balancer-test-station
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
standards:
  - mil-std-889
  - mil-std-810
  - mil-std-461
  - mil-std-130
  - nas-411-1
  - mil-hdbk-808
  - nfpa-70
  - nfpa-79
brief:
  - label: Problem
    text: Obsolete analog measurement and control, and equipment under test that could not change.
  - label: What I Did
    text: Wrote requirements, selected the new hardware and redesigned the electrical interfaces.
  - label: Result
    text: One balancing measurement went from about 20 minutes to about 10 seconds.
comparison:
  before: Original system
  before_value: 20 min
  after: New system
  after_value: 10 s
  share: 0.83%
image: /assets/images/projects/gyroscope.svg
image_alt: "Generic drawing of a gyroscope"
image_caption: "A gyroscope: a spinning rotor held in rings that let it keep its direction. An illustration, not the actual gyro."
---

A new digital test system for balancing precision gyros. I was the electrical subject matter expert on the project. The new system replaced analog measurement and control, and cut one balancing measurement from about 20 minutes to about 10 seconds.

## Background

**The product:** a two-axis gyro from the Minuteman III guidance system. Two of them hold the guidance platform steady before launch and in flight. One is the reference for pitch and roll, and the other is the reference for heading. The rotor rides on a thin film of gas instead of ball bearings, so it can run for years with almost no wear.

**What was tested:** the balance of that rotor. If it's even slightly off, the gyro drifts, and the drift becomes a navigation error. Balancing removes the error at its source.

## The Challenge

The equipment being tested wasn't changing. The new system had to give it the same power, signals and protection as the original, even though the measurement and control behind them would be completely different.

The available documentation didn't fully describe how the original behaved. I [reverse engineered](/competencies/reverse-engineering/) it from the schematics, wiring, operating sequence and hardware, then turned what I found into requirements for the new design.

## The Design

The new system is built around commercial hardware, digital data acquisition and digital control. I selected hardware to replace the obsolete equipment and redesigned the electrical interfaces for excitation, measurement, control and protection.

It keeps the three functions the test depends on: 400 Hz power, speed feedback and DC braking.

## Integration and Verification

We integrated the system in stages and compared each stage with the expected behavior. When results differed, I traced the signals to find out whether the cause was the hardware, the interface or an assumption in the test itself.

Verification covered the generated and measured signals, the interfaces, overall operation and repeatability, with the evidence kept under configuration control for design reviews and qualification.

## My Role

Requirements, reverse engineering, electrical design, component selection, interface definition, integration, troubleshooting, verification and engineering documentation.
