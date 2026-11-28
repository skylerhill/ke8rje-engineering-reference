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
---
Graduate engineering work involving satellite, inertial, and integrated navigation systems, including analysis and implementation of navigation concepts developed through graduate electrical engineering study.

The work was carried out in MATLAB and Simulink during 2022 and drew on graduate coursework in [inertial](/coursework/ohio-university-ee-6033/), [satellite-based](/coursework/ohio-university-ee-6053/), and [integrated](/coursework/ohio-university-ee-6063/) navigation systems.

## GPS Positioning

The satellite navigation portion implemented pseudorange positioning from broadcast ephemerides, including solution of the receiver clock bias, ionospheric and tropospheric corrections, and evaluation of solution geometry through geometric, position, and horizontal dilution of precision (GDOP, PDOP, HDOP).

## Inertial Navigation and Sensor Fusion

The inertial portion propagated attitude with quaternions in the WGS-84 frame and integrated GPS position and velocity updates through a fifteen-state error-state extended Kalman filter. The filter estimated inertial sensor biases, and innovation analysis was used to evaluate filter consistency and the quality of the integrated solution.
