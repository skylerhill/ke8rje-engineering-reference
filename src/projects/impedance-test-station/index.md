---
title: Impedance Test Station
layout: entity
permalink: /projects/impedance-test-station/

id: impedance-test-station
entity: project
position: boeing-systems-engineer
competencies:
  - systems-engineering
  - requirements-engineering
  - verification-validation
  - systems-integration
  - electrical-engineering
  - electrical-design
  - circuit-analysis
  - analog-electronics
  - signal-conditioning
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
image: /assets/images/projects/impedance-bridge.svg
image_alt: "Generic drawing of a textbook bridge measurement circuit"
image_caption: "A bridge circuit, a textbook way to measure impedance. An illustration, not the station's design."
brief:
  - label: Problem
    text: "A precision measurement that depended on obsolete analog circuitry."
  - label: What I Did
    text: "Designed a new signal-conditioning assembly, including its precision voltage source."
  - label: The Hard Part
    text: "Holding accuracy against noise, loading and interference across the whole station."
---

A new electrical design for a precision impedance test station. I led the project, with a team of four engineers, and designed its [signal-conditioning](/competencies/signal-conditioning/) assembly, the analog circuitry that sets the accuracy of the signals the test depends on.

## Background

**The product:** a precision inertial assembly that helps the Minuteman III guidance system hold an accurate heading before launch. It does its job while the missile waits on alert, so it has to stay accurate for long stretches of time.

**What was tested:** the electronic level sensors inside it. They do the job of a carpenter's bubble level, but they report tilt as an electrical signal. Tilt changes the sensor's impedance, so an accurate impedance measurement shows whether the sensor can be trusted. A small error in the station would look like a tilt that isn't there.

## The Challenge

The measurement was precise enough that small electrical differences mattered, and the original analog circuits used obsolete parts. Substituting modern ones wouldn't have preserved the performance. I analyzed the original circuits to establish what they had to do, then wrote requirements for a design that could be maintained.

## Signal-Conditioning Design

I designed the assembly at the schematic level, including its precision voltage source. The main concerns were accuracy, noise, stability, and how the circuit would behave once the rest of the station loaded it.

It also had to work with the station's existing electrical interfaces.

## Interference

At this level of precision, interference is a design problem from the start. I analyzed where the circuit and the system could be susceptible, and used filtering, shielding, grounding and signal routing to control it. The design took the electromagnetic compatibility requirements of [MIL-STD-461](/standards/mil-std-461/) into account.

## Integration and Verification

An error in the final reading could come from a component, loading, grounding, noise, an interface or the test architecture. I traced signals through the custom circuitry and the surrounding equipment to separate one cause from another.

Verification covered the electrical outputs, signal conditioning, interfaces and repeatability of the complete station.

## My Role

Lead engineer. I started as an individual contributor and moved into the lead role. My engineering work covered circuit analysis, requirements, analog and signal-conditioning design, component selection, EMI/EMC analysis, integration, troubleshooting, verification and engineering documentation.
