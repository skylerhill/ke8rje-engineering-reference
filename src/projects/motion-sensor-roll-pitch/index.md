---
title: Roll and Pitch from Motion Sensors
layout: entity
permalink: /projects/motion-sensor-roll-pitch/

id: motion-sensor-roll-pitch
entity: project
institution: ohio-university
competencies:
  - inertial-navigation
  - navigation-systems
  - sensor-systems
start: 2021-07
end: 2021-08
software:
  - matlab
brief:
  - label: Challenge
    text: Accelerometers mistake turning for tilting, and gyros slowly drift.
  - label: What I Did
    text: Calibrated both sensors and wrote the code that turns their readings into roll and pitch.
  - label: Result
    text: After a 2026 rework, the combined estimate returns to within 0.2 degrees of its starting angle after two minutes.
---

A MATLAB program that works out how far a sensor is tilted, using recorded data from real accelerometers and gyros. I wrote it in 2021 for a graduate course in [integrated navigation](/coursework/ohio-university-ee-6063/) at Ohio University.

## The Challenge

An accelerometer can find tilt from the direction of gravity. But it also feels every other push, so in a turn it reports a tilt that isn't there.

A gyro measures how fast the sensor is rotating. Adding up those rates gives a smooth angle, but small errors add up too, and the angle drifts.

## Calibrating the Sensors

I used recordings of each accelerometer axis pointed up and then down to find its offset and scale. For the gyros, I averaged the readings while the sensor sat still and subtracted that from the rest.

## Combining Them

The program tracks orientation with quaternions, which avoid the trouble that roll, pitch and yaw angles have near vertical. A complementary filter then combines the two sensors: the gyros handle quick motion, and the accelerometers correct the drift.

My 2021 filter gave the gyros far too little weight, so it mostly smoothed the accelerometer readings and copied their errors. The version shown here, reworked in 2026, follows the gyros and uses the accelerometers only when the total force is close to normal gravity.

<figure><img src="/assets/images/projects/motion-sensor-angles.svg" alt="Two charts of roll and pitch over two minutes. Between 50 and 75 seconds the accelerometer pitch falls to about minus 25 degrees while the gyro and combined lines do not. At the end the gyro lines are off by several degrees and the combined lines return to their starting angle." width="880" height="610" loading="lazy"><figcaption class="caption">The same recording worked out three ways. The sensor was moved in circles from about 50 to 75 seconds.</figcaption></figure>

## The Result

During the first set of circles, the accelerometers alone read about 20 degrees lower in pitch than the gyros. By the end, the gyros alone had drifted about 6 degrees in roll. The combined estimate avoided both problems.

The recording has no separate measurement of the true angle, so the accuracy can only be checked while the sensor is at rest.

The next step, adding GPS, is covered in [GPS/INS Navigation Engineering](/projects/navigation-gps-ins-engineering/).
