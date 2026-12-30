---
title: Skydiver Simulation
layout: entity
permalink: /projects/skydiver-simulation/

id: skydiver-simulation
entity: project
institution: ohio-state-university
start: 2014-03
software:
  - matlab
brief:
  - label: Goal
    text: "Predict a skydiver's speed, height and acceleration from the jump to the ground."
  - label: What I Did
    text: "Wrote a MATLAB program that works out the fall in steps of a hundredth of a second."
  - label: Result
    text: "A five-minute descent that ends at 5.5 m/s, with a peak force of 3.7 g as the parachute opens."
---

A MATLAB program that follows a skydiver from a jump at 4,000 meters down to the ground. I wrote it in 2014 for a [programming course](/coursework/ohio-state-university-engr-1221/) at Ohio State.

## The Problem

Gravity pulls the diver down and air drag pushes back. Drag depends on speed, on the size of the parachute and on how thick the air is, and all three change during the jump. That makes it hard to solve by hand, but easy to work out in small steps.

## How It Works

Every hundredth of a second, the program looks up the air density for the current height, works out the drag, and updates the diver's speed and height. It stops when the diver reaches the ground.

The parachute opens after 60 seconds. It doesn't open all at once. The radius grows along a smooth curve from 0.5 to 3.6 meters over 3.2 seconds.

## What It Shows

<figure><img src="/assets/images/projects/skydiver-simulation.svg" alt="Four charts. Falling speed peaks near 47 meters per second, eases to about 42, then drops to about 6 when the parachute opens. Height falls from 4,000 meters to zero in about five minutes. While the parachute grows, the force on the diver peaks at 3.7 g." width="880" height="520" loading="lazy"><figcaption class="caption">The simulated jump. The shaded band marks the 3.2 seconds when the parachute is opening.</figcaption></figure>

- The diver reaches a top speed of 46.9 m/s (105 mph) after 14 seconds.
- Before the parachute opens, the diver has already slowed to 42.4 m/s, because the air is thicker lower down.
- The hardest pull comes 1.2 seconds into the opening, well before the parachute is fully open.
- The diver lands after about 305 seconds at 5.5 m/s (12 mph).

## Limits

The model assumes the diver falls straight down with a fixed drag coefficient of 1. I started a later version that added forward motion, but it has a mistake in how it updates the speed, so I left it out.

I reran the program in 2026 to draw these charts. The results match my 2014 plots.
