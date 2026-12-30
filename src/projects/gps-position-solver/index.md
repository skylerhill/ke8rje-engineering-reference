---
title: GPS Position Solver
layout: entity
permalink: /projects/gps-position-solver/

id: gps-position-solver
entity: project
institution: ohio-university
competencies:
  - satellite-navigation
  - navigation-systems
start: 2021-11
software:
  - matlab
brief:
  - label: Goal
    text: "Find a receiver's position from raw GPS measurements, then remove the errors one at a time."
  - label: What I Did
    text: "Wrote the solver in MATLAB and added corrections for the clocks, the atmosphere and the orbits."
  - label: Result
    text: "The height error fell from 21.5 meters to 3.5, with about 1 meter of error across the ground."
---

A MATLAB program that turns raw GPS measurements into a position, then improves it one correction at a time. The height error fell from 21.5 meters to 3.5. I wrote it in 2021 for a graduate course in [electronic navigation](/coursework/ohio-university-ee-5853/) at Ohio University.

## The Data

The course supplied one set of measurements from a receiver at the Ohio University airport, along with the satellites' positions, the receiver's true location and the functions that convert between coordinate systems. Nine satellites were in view, each measured on two frequencies.

## Finding the Position

A receiver measures its distance to each satellite, but its own clock is off, so every distance is wrong by the same amount. That leaves four unknowns: three for position and one for the clock.

My solver starts with a guess at the center of the Earth. It compares the distances it should see from there with the ones it measured, moves the guess to reduce the difference, and repeats. It stops when a step is smaller than 3 millimeters.

## Removing the Errors

1. **Satellite clocks.** The satellites broadcast how far off their clocks are, so this comes first.
2. **Upper atmosphere.** The ionosphere delays the two frequencies by different amounts. Comparing them gives the delay, which was 1 to 10 meters here.
3. **Lower atmosphere.** This delay depends on how much air the signal crosses. It ranged from 2 meters for a satellite nearly overhead to 12 meters for one near the horizon.
4. **Precise orbits and clocks.** These are worked out after the fact and are more accurate than what the satellites broadcast.

<figure><img src="/assets/images/projects/gps-position-errors.svg" alt="Bar chart of position error after each correction. Horizontal error is 0.3, 1.6, 1.7 and 1.1 meters. Height error is 21.5, 11.3, 3.4 and 3.5 meters." width="880" height="377" loading="lazy"><figcaption class="caption">Error after each correction, measured from the known location. The numbers are from my 2021 report.</figcaption></figure>

## What the Results Show

Height is the hard direction. Every satellite is above the receiver and none are below, so a delay shared by all of them pushes the height off and mostly cancels out across the ground.

The corrections didn't help everything. The horizontal error started at 0.3 meters and ended at 1.1. This was a single moment in time, so some of that first result was probably luck. The precise orbits improved the horizontal position and left the height about the same.

A related project, [differential GPS](/projects/differential-gps/), removes most of these errors with a second receiver instead.
