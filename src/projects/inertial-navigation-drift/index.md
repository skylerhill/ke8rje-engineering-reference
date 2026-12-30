---
title: Inertial Navigation Drift
layout: entity
permalink: /projects/inertial-navigation-drift/

id: inertial-navigation-drift
entity: project
institution: ohio-university
competencies:
  - inertial-navigation
  - navigation-systems
  - sensor-systems
start: 2020-11
software:
  - matlab
brief:
  - label: Question
    text: "How far off does a navigation system get when one motion sensor is slightly wrong?"
  - label: What I Did
    text: "Simulated 48 hours of navigation in MATLAB with a small error in one accelerometer."
  - label: Result
    text: "The error swung back and forth and never passed about 1.3 kilometers."
---

A 48-hour simulation of a navigation system that uses only motion sensors, with one of them slightly wrong. The position error grew to about 1.3 kilometers and then swung back instead of growing without limit. I ran it in MATLAB in 2020 for a graduate course in [inertial navigation](/coursework/ohio-university-ee-6033/) at Ohio University.

## How It Works

An inertial system starts from a known position. It measures acceleration and rotation, adds them up to get speed and direction, and adds those up to get position. It needs no signal from outside, but any sensor error gets added up too.

## The Test

The simulated unit sat still at 45 degrees north, so any movement it reported was error. I gave the north accelerometer a constant error of 100 millionths of the force of gravity and updated the position once a second for two days.

The course supplied the main program as a starting point. I worked on the functions that update the unit's orientation, speed and position.

<figure><img src="/assets/images/projects/ins-drift.svg" alt="Two charts of position error over 48 hours. The north error swings between 0 and 1.3 kilometers and the east error swings between plus and minus 0.6 kilometers. Both swings fade and return." width="880" height="446" loading="lazy"><figcaption class="caption">Position error over two days, redrawn in 2026 from a second version of the simulation. It matches my 2020 plot.</figcaption></figure>

## Why It Doesn't Run Away

On a flat world, that error would put the unit more than 6 kilometers off after one hour, and it would keep getting worse. On a round one, gravity pulls it back.

As the estimated position drifts, the system's idea of "down" tilts with it. It then feels a small part of gravity as acceleration in the opposite direction, which pushes the estimate back. The result is a swing of about 84 minutes, called the Schuler period.

The swings also fade and return over many hours. That slower pattern comes from the Earth's rotation, which trades the error between north and east. It's the same effect that turns a Foucault pendulum.

## What It Means

Even a very good inertial system is only accurate to within a limit set by its sensors. That's why they're usually combined with something that doesn't drift, such as GPS. I did that in a [later project](/projects/navigation-gps-ins-engineering/).
