---
title: Boeing 747 Cruise Trim
layout: entity
permalink: /projects/boeing-747-cruise-trim/

id: boeing-747-cruise-trim
entity: project
institution: ohio-university
competencies:
  - controls-engineering
  - troubleshooting-root-cause-analysis
start: 2021-06
software:
  - matlab
brief:
  - label: Goal
    text: "Find the settings that keep a 747 level and steady at cruise."
  - label: What I Did
    text: "Solved for them in MATLAB in 2021, then found and fixed an error in 2026."
  - label: Result
    text: "A nose angle of 2.5 degrees instead of 3.8, with lift equal to the weight."
---

A calculation of the angle, throttle and elevator settings that keep a Boeing 747 flying level at cruise. I solved it in MATLAB in 2021 for a graduate course in [vehicle control](/coursework/ohio-university-ee-6103/) at Ohio University. In 2026 I found that one wrong formula had thrown off all three.

The model comes from the course, not from my work at Boeing.

## The Problem

An aircraft is trimmed when nothing is changing: lift holds up the weight, thrust matches drag, and the nose isn't turning up or down. Each setting affects the others, so all three have to be solved together. An autopilot needs these numbers as its starting point.

The flight condition was Mach 0.84 at 12,000 meters.

## What Went Wrong

All of the forces depend on the pressure of the oncoming air, which comes from air density and speed. My 2021 program multiplied in the altitude as well. That made the pressure 12,000 times too high, and the weight barely counted next to it.

The program still gave believable answers, which is why I didn't catch it.

## The Corrected Settings

| | 2021 | 2026 |
|---|---|---|
| Angle of attack | 3.8 degrees | 2.5 degrees |
| Throttle | 94% | 91% |
| Elevator | -5.1 degrees | -3.3 degrees |
| Lift compared with weight | 122% | 100% |

With the 2021 settings, the wings would make 22% more lift than the aircraft weighs, so it would climb instead of holding level.

## What I Missed

The last row is the check I should have run. Putting the answer back into the original equations takes a minute and shows the problem right away.
