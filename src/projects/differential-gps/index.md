---
title: Differential GPS
layout: entity
permalink: /projects/differential-gps/

id: differential-gps
entity: project
institution: ohio-university
competencies:
  - satellite-navigation
  - navigation-systems
start: 2021-04
software:
  - matlab
brief:
  - label: Goal
    text: Use a second GPS receiver at a known location to correct the errors in the first.
  - label: What I Did
    text: Wrote it in MATLAB in 2021, then went back in 2026 to find and fix four mistakes.
  - label: Result
    text: The typical position error dropped from 6.6 meters with one receiver to 0.3 meters with two.
---

A program that uses one GPS receiver to correct another, cutting the typical position error from 6.6 meters to 0.3 meters. I wrote the original in MATLAB in 2021 for a graduate course in [satellite navigation](/coursework/ohio-university-ee-6053/) at Ohio University. The first version didn't work, so I went back in 2026, found out why, and fixed it.

## How It Works

GPS signals pick up errors on the way down, mostly from the satellites' clocks and orbits and from the atmosphere. Two receivers close together see nearly the same errors.

If one receiver sits at a surveyed location, its true distance to each satellite is known. The difference between that and what it measures is the error, and the second receiver can remove it.

## The Data

The course supplied recordings from two receivers about 19 meters apart in Titusville, Florida, made in March 2006. Both locations had been surveyed, so the results could be checked. I used 30 minutes of data, with one solution every second and seven or eight satellites at a time.

## What Went Wrong in 2021

My original results were wrong, and the paper I wrote said so. The error I charted grew to nearly 100 meters, and adding the reference station made almost no difference. I knew something was off, but I didn't find the cause.

## Going Back to Fix It

In 2026 I went back to find out why, using Claude, an AI assistant, to help trace the code and rerun the data.

The first step was to reproduce the 2021 charts from the same recordings. Once those matched, each part of the calculation could be checked against the surveyed locations and fixed one at a time. That turned up four mistakes:

1. **Corrections calculated but never used.** The program worked out each satellite's clock error and the delay from the atmosphere, then solved for position with the original, uncorrected distances. For some satellites, the clock error alone is worth more than 100 kilometers.
2. **The wrong starting point.** The reference station's corrections were based on the position it had calculated for itself, not its surveyed location. Its own error was built into every correction, so it couldn't help the other receiver.
3. **A reversed sign.** The corrections were added in the wrong direction, which doubles the error instead of removing it.
4. **A misleading chart.** It showed how far each solution moved from the last one, not its distance from the true location. The real error was more than 90 kilometers the whole time.

The chart is the mistake that hid the others. It showed errors of tens of meters, when the real error was more than a thousand times larger. Checking the results against the surveyed location first would have made that obvious.

| Version | Typical error |
|---|---|
| 2021 code, with or without the reference station | 137 kilometers |
| One receiver, with clock and atmosphere corrections used | 6.6 meters |
| Reference station added from its surveyed location, sign still reversed | 13.2 meters |
| All four fixed | 0.3 meters |

## The Result

<figure><img src="/assets/images/projects/differential-gps-error.svg" alt="Position error over 30 minutes. One receiver alone stays between about 5 and 8 meters. With the reference station the error stays below 0.7 meters." width="880" height="376" loading="lazy"><figcaption class="caption">Distance from the surveyed location, using the 2006 recordings and the corrected 2026 code.</figcaption></figure>

One receiver alone was typically off by 6.6 meters, almost all of it in height. With the reference station, the error stayed under 0.7 meters for the full 30 minutes.

The receivers were very close together, which is the best case. The benefit shrinks as they move apart.
