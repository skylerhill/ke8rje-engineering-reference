---
title: "Troubleshooting & Root Cause Analysis"
layout: entity
permalink: /competencies/troubleshooting-root-cause-analysis/

id: troubleshooting-root-cause-analysis
entity: competency
---

Isolating a fault, finding out why it happened, and correcting the cause. These are some of the problems I've worked through, at work, in school and at home.

## How I Work Through a Problem

I start with what the system should do and what it's doing instead. Then I narrow down where the two part ways, using the drawings, the change history and measurements. A fix isn't finished until the original problem has been tested again and is gone.

## At Work

These are described in general terms, without the equipment they came from.

### A Voltage Reference That Sagged

A precision voltage reference on a circuit board couldn't hold its output under load. I went through the schematics, the change history and the datasheets. A replacement part had been substituted for the original, and it needed a higher input voltage than the circuit gave it.

Once the input met the new part's specification, the output held steady. A substitute can match on output and still not suit the circuit around it.

### Noise in a Small Signal

A low-level analog output had noise that wouldn't go away. The schematic alone didn't explain it, so I followed the signal through the board's layout files and layer stack-up. Its traces ran close to switching circuitry, and the noise was coupling across.

I supported the corrections to the board's routing and grounding, and the signal came back clean.

### A Steady Signal That Wasn't

An optical sensor's output on an older system had been read as a constant DC level. I traced the wiring and compared it with the documentation, and found that the signal was changing all along. Nothing was broken. Correcting how we understood it avoided hardware changes that weren't needed.

## In a Research Project

My team's [wireless machine sensors](/projects/industrial-iot-monitoring-system/) had four problems worth writing down: messages that didn't say which sensor sent them, a clear box that seemed to block infrared, a temperature sensor that saw too much, and a radio that struggled through block walls.

## In My Own Work

I went back to several of my graduate projects in 2026, found the errors and corrected them:

- [Differential GPS](/projects/differential-gps/): four mistakes, one of which hid the others.
- [GPS satellite availability](/projects/gps-satellite-availability/): the original program was gone, so I worked backward from its charts.
- [Boeing 747 cruise trim](/projects/boeing-747-cruise-trim/): one wrong formula that still gave believable answers.
- [Fighter pitch control](/projects/fighter-pitch-control/): a design that looked fine until I checked how far the elevator had to move.
- [CAN bus timing](/projects/can-bus-message-timing/): errors in both directions, including the dangerous one.

## At Home

- [Johnny 5](/off-the-clock/): electrical noise was upsetting a friend's robot. Ferrite beads, flyback diodes and better shielding fixed it.
- [Fan controller](/projects/pwm-fan-controller/): the noise came from a cheap voltage converter.
- [FPV drone](/projects/lightweight-fpv-drone/): too much in too small a space, so the electronics ran hot.
