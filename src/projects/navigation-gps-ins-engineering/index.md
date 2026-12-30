---
title: GPS/INS Navigation Engineering
layout: entity
permalink: /projects/navigation-gps-ins-engineering/

id: navigation-gps-ins-engineering
entity: project
institution: ohio-university
competencies:
  - navigation-systems
  - inertial-navigation
  - satellite-navigation
  - integrated-navigation
  - controls-engineering
software:
  - matlab
brief:
  - label: Question
    text: "How do you get a good position from imperfect sensors?"
  - label: What I Did
    text: "Solved for position from GPS signals, then combined GPS with motion sensors in two Kalman filters."
  - label: Result
    text: "After it settled, the first filter usually stayed within about 2 meters on a simulated flight."
---

Two Kalman filters that combine GPS with motion sensors to find an aircraft's position, one tracking 18 values and the other 29. I worked on them in MATLAB in 2021 as part of my graduate study at Ohio University.

The work drew on courses in [inertial](/coursework/ohio-university-ee-6033/), [satellite](/coursework/ohio-university-ee-6053/) and [integrated](/coursework/ohio-university-ee-6063/) navigation. Two smaller projects cover parts of it: [roll and pitch from motion sensors](/projects/motion-sensor-roll-pitch/) and [differential GPS](/projects/differential-gps/).

## Position from GPS

A receiver finds its position by timing signals from satellites. I worked from the orbit data the satellites broadcast and solved for position along with the error in the receiver's own clock. I also corrected for the delay the atmosphere adds.

Where the satellites sit in the sky matters too. If they're bunched together, the answer gets worse. That's measured as dilution of precision, and I calculated it three ways (GDOP, PDOP and HDOP).

## Adding Motion Sensors

Accelerometers and gyros track movement between GPS updates, but they drift. GPS is noisier from one second to the next, but it doesn't drift, so each one covers for the other.

A Kalman filter compares the two and estimates how far off each value is. Both of mine share the same fifteen: errors in position, velocity and orientation, and the bias in each accelerometer and gyro.

<figure><img src="/assets/images/projects/gps-ins-filter.svg" alt="Diagram: position from motion sensors is compared with GPS, a Kalman filter estimates the errors, and the position is corrected. Below, the 15 shared values and the extra ones each filter adds" width="640" height="564" loading="lazy"><figcaption class="caption">How the filters work and what each one estimates. The numbers in parentheses add up to 18 and 29.</figcaption></figure>

## Two Ways to Combine Them

- **Loosely coupled, 18 states.** Compares the motion sensors with the position GPS has already worked out. It adds three states for the bias in that position.
- **Tightly coupled, 29 states.** Compares the distance to each satellite instead. It adds the receiver's clock offset and drift, and a bias for each of up to 12 satellites. My run used six.

The course supplied the simulated flight, the GPS simulator and a starting template. I set the noise and uncertainty values, completed part of the measurement model for the second filter, and tuned both.

## Losing Satellites

The flight was simulated, so the true position was known and the error could be measured directly. From minute 8 to minute 9, I cut the first filter down to four satellites.

<figure class="medium"><img src="/assets/images/projects/gps-ins-position-error.png" alt="Two charts of position error over 17 minutes, east and north. The north error jumps to more than 4 meters between minutes 8 and 9, then settles" width="472" height="388" loading="lazy"><figcaption class="caption">My original 2021 plot for the 18-state filter. Time is in minutes. Blue is the actual error and red is how much error the filter expected.</figcaption></figure>

The north error briefly passed 4 meters, about twice what the filter expected, and then came back down. Comparing the two lines shows whether the filter's confidence in itself is justified.
