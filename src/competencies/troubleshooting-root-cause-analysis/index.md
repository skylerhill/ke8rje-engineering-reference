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

**The problem:** a precision 2.500 V reference on a circuit board kept dropping slightly below its target. It wasn't far off, but a reference has to hold steady.

**The cause:** I measured its input and found about 5 volts. The part's datasheet called for at least 8 or so. It was never getting enough voltage to stay in regulation.

**The fix:** I was the design authority for the board, so choosing a replacement was my decision. I picked a part that works from the 5 volts already there, was on the approved supplier list and was already in the design library. It went through a technical design review and then into production.

**The result:** the new part held a steady 2.500 V from the same 5 volt supply.

**What it taught me:** review part choices whenever a board is new or revised, before they're locked in. The review can be split by subsystem, so the power circuits get checked by power people without calling in everyone else.

### Noise in a Small Signal

**The problem:** a low-level analog output was noisy, and we didn't know where the noise was coming from.

**The cause:** a senior engineer suggested checking whether any signal lines crossed power circuitry. I went through the board's layout files, and two of them did. They ran from one side of the board to the other, directly underneath the switching power supply chip.

**The fix:** we rerouted the board. The signal lines moved much closer to the output, the switching parts moved to a different side, and shielding fences went around those sections to contain interference.

**The result:** on an oscilloscope, the signal lines were much cleaner than before.

**What I'd do differently:** measure first. We found the cause in the layout and never matched the noise to the switching frequency. We also had no baseline, so I can say the noise went down, but not by how much. Several things changed at once, so I can't say how much each one helped.

### A Speed Sensor That Skipped

**The problem:** an optical sensor measured how fast a rotor was spinning, but its signal wasn't being read consistently.

**Understanding it:** we first assumed that the sensor's voltage level showed the speed. It turned out to be simpler. A lamp shone on a polished spot on the rotor, and each time the spot came around, the reflection made a pulse. More pulses meant a faster rotor.

**The cause:** some reflections made it back to the sensor and some didn't. It depended on the sensor's angle and on how clean the window in front of the rotor was.

**The fix:** we set the sensor within a narrow range of angles, made sure the window was clean and free of debris, and ran the sensor's training feature. That teaches it how bright the light and dark parts of the rotor look, so it can tell a pulse from the background.

**The result:** the speed reading had been jumping around. Afterward it was at least ten times steadier, well within what the test needed.

**What I'd do differently:** run the training first. We had put in a new sensor, and it should have been trained as soon as it was installed.

## In a Research Project

My team's [wireless machine sensors](/projects/industrial-iot-monitoring-system/) had five problems worth writing down: messages that didn't say which sensor sent them, a meter too slow to see the radio transmit, a clear box that seemed to block infrared, a temperature sensor that saw too much, and a radio that struggled through block walls.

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
