---
title: Cruise Control for an Autonomous Car
layout: entity
permalink: /projects/autonomous-car-cruise-control/

id: autonomous-car-cruise-control
entity: project
institution: ohio-university
competencies:
  - controls-engineering
start: 2021-07
end: 2021-08
software:
  - matlab
  - simulink
brief:
  - label: Challenge
    text: Settings that hold a steady speed at 1 m/s make the car spin its wheels on the way to 2 m/s.
  - label: What We Did
    text: Worked out how the car behaves at seven speeds and designed a controller that changes its settings to match.
  - label: Result
    text: In simulation, it stayed within about 0.04 m/s of the planned speed, even with a steady push on the car.
---

A cruise control system for a small autonomous electric car developed at Ohio University. A classmate and I designed it and tested it on a simulation of that car in 2021, for a graduate course in [vehicle control](/coursework/ohio-university-ee-6103/).

## The Challenge

A car doesn't respond the same way at every speed. The grip between the tire and the road depends on how much the wheel is slipping, and the same small change in wheel speed matters much more when the car is crawling than when it's moving quickly.

That makes one set of controller settings hard to live with. Settings chosen for 1 m/s were unstable at every higher speed we checked.

## The Simulation

The simulation uses the car's physical measurements. It weighs 4.76 kg and is driven by an electric motor through a 20-to-1 gear reduction. The simulation covers the motor, tire slip, rolling resistance and air drag, and it treats driving and braking separately.

We wrote a MATLAB program that worked out simpler equations for the car around each speed from 1 to 7 m/s. At each one, it checked whether the car was stable on its own and whether the motor voltage could control it.

## The Controller

It has two parts. The first calculates the voltage the car should need for the planned speed. The second watches the car and wheel speeds and corrects for any error, including error that builds up over time.

We calculated the correction settings at each of the seven speeds, for both driving and braking, so the car would respond the same way throughout. The controller switches between them as the planned speed changes. This is called gain scheduling.

I also wrote a program that fits a smooth curve through the seven sets of driving settings, to estimate the right ones for speeds in between.

## Testing It

We had the car step up from 1 to 7 m/s and back down, with a constant 2-newton push it didn't know about.

<figure><img src="/assets/images/projects/cruise-control.svg" alt="Two charts over 42 seconds. In the first, the car's speed follows steps from 1 up to 7 meters per second and back down. In the second, the speed error is about 0.2 without feedback and close to zero with it." width="880" height="530" loading="lazy"><figcaption class="caption">Results from our 2021 simulation, recalculated in 2026.</figcaption></figure>

Without feedback, the car ran about 0.2 m/s too fast. With it, the error settled close to zero at every step. Keeping the 1 m/s settings for the whole run doesn't work: the wheels spin out on the way to 2 m/s.

## Credit

Dr. Jim Zhu taught the course and provided the starting simulation, which was based on earlier work by Amy Chen. My classmate and I did the stability analysis, calculated the settings and ran the tests.
