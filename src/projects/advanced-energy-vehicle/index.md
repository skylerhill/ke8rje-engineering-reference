---
title: Advanced Energy Vehicle
layout: entity
permalink: /projects/advanced-energy-vehicle/

id: advanced-energy-vehicle
entity: project
institution: ohio-state-university
competencies:
  - systems-integration
  - electrical-engineering
  - controls-engineering
  - embedded-systems
  - engineering-project-management
start: 2014-01
end: 2014-05
brief:
  - label: Goal
    text: Finish a set course on as little energy as possible.
  - label: What We Built
    text: A lightweight, propeller-driven vehicle that hung from a rail and ran itself on an Arduino.
  - label: The Hard Part
    text: Stopping in the right place, and picking up a second vehicle without knocking it off the track.
---

A small autonomous vehicle that hung from an overhead rail and drove itself with two propellers. A team of four designed, built and programmed it in Ohio State's first-year engineering program, and it completed every task on the course.

<figure class="portrait"><img src="/assets/images/photos/verne-vehicle.jpg" alt="A hand holding a narrow clear plastic plate with a circuit board, wiring and two small propellers, hanging from a black arm with two rail wheels" width="550" height="895" loading="lazy"><figcaption class="caption">The finished vehicle, V.E.R.N.E., short for Vertical Electronic Rail Navigation Entity.</figcaption></figure>

## The Challenge

Each run followed the same sequence, with no one touching the vehicle:

1. Travel to a gate, stop just short of it, and wait at least seven seconds.
2. Go on to a second vehicle, called the caboose, attach to it with a magnet, and wait at least five seconds.
3. Bring the caboose back to the gate, stop, and wait again.
4. Return to the start.

The propellers did all the work, and the body could only use parts from the course kit. The score rewarded a light vehicle that used little power.

## Two Designs

Our first design, the Flying T, was a flat, wide plate. It was heavier, leaned to one side of the track, and swung as it moved.

The second design turned the body on its side so it hung straight down from the rail. It used only two small plates, balanced better, and came to 232 grams. We chose that one.

<figure><img src="/assets/images/projects/verne-cad.jpg" alt="Two CAD models side by side: a flat T-shaped vehicle with two propellers, and a narrow vertical one, each hanging from a black arm with two rail wheels" width="1278" height="640" loading="lazy"><figcaption class="caption">The Flying T (left) and V.E.R.N.E. (right).</figcaption></figure>

## Stopping and Docking

The code tracked the vehicle's position along the rail. It ran the motors, let the vehicle coast, then reversed them to brake.

The caboose was harder. The two connectors didn't meet at first, and too much speed could knock either vehicle off the track. We tried different approach speeds and braking times until it slowed almost to a stop and coasted into place. Then we adjusted the code for the extra weight on the way back.

## Finding Wasted Energy

The vehicle recorded data on every run, and we downloaded it afterward. The biggest problem it helped us find was in the code: an empty loop that ran as fast as the Arduino could go while the vehicle coasted. We fixed it, then repeated the run to check that the results were consistent.

<figure><img src="/assets/images/projects/verne-power.svg" alt="Line chart of power over about 62 seconds: six short bursts that peak between about 15 and 21 watts, with power near zero between them" width="880" height="384" loading="lazy"><figcaption class="caption">Power during the final run, redrawn from our original chart. Between bursts, the vehicle was coasting or waiting.</figcaption></figure>

## My Role

I organized the team and handled planning and administration. Adam Tyler led the programming, Jeff Light handled the data analysis, and Drew Merry helped with the code and managed our documents. All three worked on the technical writing.
