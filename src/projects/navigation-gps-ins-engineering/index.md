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
  - embedded-systems
software:
  - matlab
  - simulink
brief:
  - label: Question
    text: "How do you get a good position from imperfect sensors?"
  - label: What I Did
    text: "Solved for position from GPS signals, then combined GPS with motion sensors in a Kalman filter."
  - label: Tools
    text: "MATLAB and Simulink."
photo: inertial-navigation
photo_caption: "Inertial navigation controls from Project SPIRE, an early system from the 1950s. My project also used motion sensors to track position, with GPS to correct their drift."
---

A navigation solution that combines GPS with inertial sensors through a fifteen-state Kalman filter. I developed it in MATLAB and Simulink in 2022 as part of my graduate work at Ohio University.

It drew on courses in [inertial](/coursework/ohio-university-ee-6033/), [satellite](/coursework/ohio-university-ee-6053/) and [integrated](/coursework/ohio-university-ee-6063/) navigation. Two smaller projects cover parts of it: [roll and pitch from motion sensors](/projects/motion-sensor-roll-pitch/) and [differential GPS](/projects/differential-gps/).

## Position from GPS

A receiver finds its position by timing signals from satellites. I worked from the orbit data the satellites broadcast and solved for position along with the error in the receiver's own clock. I also corrected for the delay the atmosphere adds.

Where the satellites sit in the sky matters too. If they're bunched together, the answer gets worse. That's measured as dilution of precision, and I calculated it three ways (GDOP, PDOP and HDOP).

## Adding Motion Sensors

Accelerometers and gyros track movement between GPS updates, but they drift. GPS doesn't drift, so each one covers for the other.

I tracked orientation with quaternions in the WGS-84 frame, and combined the sensors with GPS position and velocity using a fifteen-state error-state extended Kalman filter. The filter also estimated the sensors' own biases.

To check it, I looked at the gap between what the filter predicted and what GPS reported. That shows whether the filter's confidence in itself is justified.
