---
title: Industrial Internet of Things Monitoring System
layout: entity
permalink: /projects/industrial-iot-monitoring-system/

id: industrial-iot-monitoring-system
entity: project
institution: miami-university
competencies:
  - engineering-research
  - electrical-engineering
  - electrical-design
  - embedded-systems
  - sensor-systems
  - instrumentation-measurement
  - data-acquisition
  - industrial-internet-of-things
  - wireless-communications
start: 2017-08
end: 2018-05
software:
  - c
  - cpp
  - platformio
  - github
brief:
  - label: Question
    text: "Can a low-cost wireless sensor give useful readings from a working machine?"
  - label: What we built
    text: "Sensors for temperature, humidity and vibration that report by LoRa radio."
  - label: Result
    text: "A peer-reviewed paper at IEEE IECON 2018."
---

Wireless sensors for monitoring industrial machines, developed as a research project at Miami University. I worked on the electronics, embedded code, calibration and testing, and the work became a peer-reviewed paper at [IEEE IECON 2018](/publications/industrial-monitoring-troubleshooting-lora/).

<figure><img src="/assets/images/photos/sensor-team.jpg" alt="Josh Lentz, Benjamin Schott and Skyler Hill at a table working on small wireless sensor boards, with a pump on a stand and two laptops" width="1600" height="767" loading="lazy"><figcaption class="caption">Josh Lentz, Benjamin Schott and me (left to right), working on the LoRa sensor boards at Miami, March 2018.</figcaption></figure>

## Why build it

Troubleshooting a machine usually means taking measurements at the machine. We wanted to know whether a low-cost wireless sensor could provide useful, reliable measurements remotely.

## The sensors

Each one measured temperature, humidity and vibration. Temperature and humidity change slowly. Vibration doesn't, so it took more thought about how the sensor was read and how it related to the machine.

## The electronics and code

I worked on the custom electronics for the sensors, power and radio. The code was C and C++ on Feather M0 boards, built with PlatformIO. It read the sensors, packed the data with a checksum, and sent it by [LoRa](/competencies/wireless-communications/), a long-range, low-power radio.

## Can you trust the reading?

Reading a digital sensor doesn't prove the reading is right. We calibrated the sensors: we compared the sensors with reference measurements and looked at how far off they were.

## Can you trust the radio?

We ran repeated tests to measure how reliable the radio link was under representative conditions, and to find its limits.

## My role

Electronics, embedded code, sensors, calibration, LoRa, testing, data analysis and documentation. I worked on it with Josh Lentz and Benjamin Schott.
