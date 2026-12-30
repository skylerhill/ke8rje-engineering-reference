---
title: Fighter Pitch Control
layout: entity
permalink: /projects/fighter-pitch-control/

id: fighter-pitch-control
entity: project
institution: ohio-university
competencies:
  - troubleshooting-root-cause-analysis
  - controls-engineering
  - verification-validation
start: 2020-08
software:
  - matlab
brief:
  - label: Goal
    text: "Hold a fighter's angle of attack steady on a landing approach."
  - label: What I Did
    text: "Designed the controller in 2020, then went back in 2026 to fix one no aircraft could fly."
  - label: Result
    text: "The new design settles in 2.4 seconds and moves the elevator 11 degrees instead of 828."
---

A control system that holds a fighter's angle of attack steady on a landing approach. My 2020 design met its targets on paper but asked for impossible elevator movement. I reworked it in 2026, and the new one settles in 2.4 seconds using about 11 degrees of elevator.

The original was the final exam for a graduate course in [state-space control](/coursework/ohio-university-ee-6283/) at Ohio University.

## The Problem

The course supplied a simple model of the aircraft with three values: angle of attack, pitch rate and elevator angle. The elevator takes about a tenth of a second to respond.

Only the angle of attack is measured. The design needs two parts: a controller that moves the elevator, and an estimator that works out the other two values from the one that's measured.

## What Went Wrong in 2020

I chose a settling time of 0.3 seconds because a landing fighter should respond quickly. My report said the control signal was still achievable. It wasn't.

<figure><img src="/assets/images/projects/pitch-control-designs.svg" alt="Four charts comparing the designs. The 2020 design settles in under half a second but moves the elevator to 828 degrees. The new design settles in about 2.4 seconds and moves the elevator less than 11 degrees." width="880" height="485" loading="lazy"><figcaption class="caption">Response to a starting error of 5.7 degrees. The two elevator charts have very different scales.</figcaption></figure>

Going back through the work turned up four mistakes:

- **Impossible elevator angles.** Correcting a 5.7 degree error would swing the elevator to 828 degrees, more than two full turns.
- **An estimator that was never tested.** I started it with the right answer, so it had nothing to estimate. Starting it from zero makes the 2020 design ask for far more.
- **No way to follow a command.** The controller could hold zero, but I left out the scaling it needs to reach any other angle.
- **Matrices multiplied in the wrong order.** One of the conversions in the report is wrong because of it. It didn't affect the controller.

## The New Design

I allowed 2.5 seconds to settle, left the elevator's own speed alone, and made the estimator only as fast as it needed to be. I tested it with the estimator starting from zero.

| | 2020 | 2026 |
|---|---|---|
| Time to settle | 0.3 seconds | 2.4 seconds |
| Largest elevator angle | 828 degrees | 10.7 degrees |
| Estimator starts from | The right answer | Zero |

With the scaling added, it also follows a command. A 5 degree step settles in 2.6 seconds and overshoots by 5%.

## What I Missed

I checked the response and never looked hard at what it cost. Every design has to be compared with what the hardware can do. It's still a simple model, and a real aircraft would need limits on how far and how fast the elevator moves.
