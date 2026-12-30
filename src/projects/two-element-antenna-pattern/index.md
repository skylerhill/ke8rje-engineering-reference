---
title: Two-Element Antenna Pattern
layout: entity
permalink: /projects/two-element-antenna-pattern/

id: two-element-antenna-pattern
entity: project
institution: ohio-university
competencies:
  - wireless-communications
  - electrical-engineering
start: 2021-04
software:
  - matlab
brief:
  - label: Goal
    text: "Aim a radio signal in one direction using two simple antennas."
  - label: What I Did
    text: "Worked out the pattern by hand in 2021, then checked how exact the timing has to be."
  - label: Result
    text: "Full signal in front and none behind, and a 10 degree error leaves 21 dB between them."
---

Two small antennas, spaced and timed so their signals add up in front and cancel behind. I worked out the pattern in 2021 for a graduate course in [microwave theory](/coursework/ohio-university-ee-5403/) at Ohio University, and in 2026 I checked how much error it can take.

## How It Works

The antennas sit a quarter of a wavelength apart, and one is fed a quarter of a cycle ahead of the other.

Toward the front, the first signal takes a quarter cycle to reach the second antenna. That uses up its head start, so the two arrive together and add. Toward the back, the delay and the head start add up to half a cycle, and the signals cancel.

<figure><img src="/assets/images/projects/two-antenna-pattern.svg" alt="Two circular charts of signal strength by direction. Both are heart shaped, strongest in front. With exact timing nothing goes to the back. With a 10 degree error a small amount does." width="880" height="469" loading="lazy"><figcaption class="caption">Signal strength around the antennas, seen from above. The right side shows the same pattern in decibels, with the error added.</figcaption></figure>

## What the Pattern Shows

- **Front:** full signal.
- **Sides:** half the power, or 3 dB down.
- **Back:** nothing, in theory.

The beam is wide, covering about half the horizon at half power or better. What it does well is reject signals from behind.

## How Exact It Has to Be

A perfect cancellation needs perfect timing. I repeated the calculation with the timing slightly off:

| Timing error | Front compared with back |
|---|---|
| 5 degrees | 27 dB |
| 10 degrees | 21 dB |

Even at 10 degrees, the signal behind has less than 1% of the power in front.

This is an ideal pair in open space. Real antennas also affect each other, and so does the ground. I hold an amateur radio license, and the same idea is used on the lower bands, where an antenna that turns would be too big.
