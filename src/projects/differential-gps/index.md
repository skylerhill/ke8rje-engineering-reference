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
    text: Wrote the position solution and the corrections in MATLAB, working from raw receiver data.
  - label: Result
    text: After a 2026 correction, the typical position error drops from 6.6 meters to 0.3 meters.
---

A program that uses one GPS receiver to correct another, cutting the typical position error from 6.6 meters to 0.3 meters. I wrote the original in MATLAB in 2021 for a graduate course in [satellite navigation](/coursework/ohio-university-ee-6053/) at Ohio University. The results here come from a corrected version made in 2026.

## How It Works

GPS signals pick up errors on the way down, mostly from the satellites' clocks and orbits and from the atmosphere. Two receivers close together see nearly the same errors.

If one receiver sits at a surveyed location, its true distance to each satellite is known. The difference between that and what it measures is the error, and the second receiver can remove it.

## The Data

The course supplied recordings from two receivers about 19 meters apart in Titusville, Florida, made in March 2006. Both locations had been surveyed, so the results could be checked. I used 30 minutes of data, with one solution every second and seven or eight satellites at a time.

## Finding the Error

My 2021 results were wrong, and the paper I wrote said so. The error I charted grew to nearly 100 meters, and adding the reference station made almost no difference.

A 2026 review of the code found three mistakes:

- The satellite clock correction was calculated but never applied. For some satellites, that's an error of more than 100 kilometers.
- The reference station's corrections were added with the wrong sign.
- The chart showed how far each solution moved from the last one, not how far it was from the true location. That hid how large the error really was.

## The Result

<figure><img src="/assets/images/projects/differential-gps-error.svg" alt="Position error over 30 minutes. One receiver alone stays between about 5 and 8 meters. With the reference station the error stays below 0.7 meters." width="880" height="376" loading="lazy"><figcaption class="caption">Distance from the surveyed location, using the 2006 recordings and the corrected 2026 code.</figcaption></figure>

With those fixed, one receiver alone was typically off by 6.6 meters, almost all of it in height. With the reference station, the error stayed under 0.7 meters for the full 30 minutes.

The receivers were very close together, which is the best case. The benefit shrinks as they move apart.
