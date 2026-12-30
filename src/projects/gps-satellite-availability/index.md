---
title: GPS Satellite Availability
layout: entity
permalink: /projects/gps-satellite-availability/

id: gps-satellite-availability
entity: project
institution: ohio-university
competencies:
  - satellite-navigation
  - navigation-systems
  - troubleshooting-root-cause-analysis
start: 2021-03
software:
  - matlab
brief:
  - label: Question
    text: "How often are at least eight GPS satellites in view, and how much would six more help?"
  - label: What I Did
    text: "Wrote the study in 2021, then went back in 2026 to find out why its answers were wrong."
  - label: Result
    text: "Six more satellites raise it from 15 to 54% of the day to 76 to 97%, depending on the place."
---

A study of how many GPS satellites are in view from four places around the world over a day, and how much six more would help. My 2021 answers were wrong, so I went back in 2026, found out why, and ran it again.

It started as a paper for a graduate course in [satellite navigation](/coursework/ohio-university-ee-6053/) at Ohio University.

## The Question

A receiver needs four satellites for a position. More of them make it more accurate and let the receiver spot a bad signal. The goal was eight or more, at least 10 degrees above the horizon, from Florida, Singapore, Alaska and Sydney. The satellites follow a standard layout of 24, spread over six orbits.

## What Went Wrong in 2021

My paper had Singapore losing every satellite for hours at a time. Real GPS doesn't do that, and I should have stopped there.

<figure><img src="/assets/images/projects/gps-availability-singapore.svg" alt="Satellites in view from Singapore over 24 hours. The 2021 program swings between 0 and 12. The corrected count stays between 6 and 9." width="880" height="344" loading="lazy"><figcaption class="caption">Satellites in view from Singapore. The 2021 line is a reconstruction that matches the chart in my paper.</figcaption></figure>

I no longer have the original program, so I worked backward from its charts. Four mistakes together reproduce the Singapore chart and all four of the paper's percentages:

1. **Degrees used as radians.** The tilt of the orbits and each satellite's place along its orbit were given in degrees, but the math expects radians. That scattered the satellites to the wrong places.
2. **One orbit instead of six.** Every satellite ended up in the same plane.
3. **Satellites that never moved.** Only the Earth turned.
4. **Counting more than eight** instead of eight or more.

The paper also reported the same numbers before and after adding six satellites, so that part was never finished.

## The Corrected Results

I placed one new satellite in each orbit, in the middle of its largest gap.

<figure><img src="/assets/images/projects/gps-availability-cities.svg" alt="Four charts of satellites in view over 24 hours, for Florida, Singapore, Alaska and Sydney. With 24 satellites the count is between 5 and 9. With 30 it is mostly 7 or more and reaches 12 or 13." width="880" height="502" loading="lazy"><figcaption class="caption">Satellites in view over a day. The dotted line marks eight.</figcaption></figure>

| Share of the day with eight or more | 2021 paper | 24 satellites | 30 satellites |
|---|---|---|---|
| Florida | 63% | 15% | 79% |
| Singapore | 28% | 54% | 97% |
| Kodiak, Alaska | 100% | 37% | 80% |
| Sydney | 7% | 22% | 76% |

Every site had at least five satellites in view all day, even with 24, so a position was always possible.

## What I Missed

The paper ranked Alaska first and Singapore third. The corrected results put Singapore first. A line at zero should have sent me back to the program, and one satellite plotted against a known orbit would have caught the first three mistakes.
