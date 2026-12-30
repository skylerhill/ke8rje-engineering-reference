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
  - troubleshooting-root-cause-analysis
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
  - label: What We Built
    text: "Battery-powered sensors for temperature and vibration that report by LoRa radio."
  - label: Result
    text: "A peer-reviewed paper at IEEE IECON 2018."
---

Wireless sensors for monitoring industrial machines, developed as a research project at Miami University. I worked on the electronics, embedded code, calibration and testing, and the work became a peer-reviewed paper at [IEEE IECON 2018](/publications/industrial-monitoring-troubleshooting-lora/).

<figure><img src="/assets/images/photos/sensor-team.jpg" alt="Josh Lentz, Benjamin Schott and Skyler Hill at a table working on small wireless sensor boards, with a pump on a stand and two laptops" width="1600" height="767" loading="lazy"><figcaption class="caption">Josh Lentz, Benjamin Schott and me (left to right), working on the LoRa sensor boards at Miami, March 2018.</figcaption></figure>

## Why Build It

Troubleshooting a machine usually means taking measurements at the machine. We wanted to know whether a low-cost wireless sensor could provide useful, reliable measurements remotely.

The project was a partnership between Miami's IoT-iWin Lab, Fortech and Kellogg's. The goal was a mobile system that technicians could take to a problem machine, run for 24 hours, and compare with readings from normal operation.

## The Sensors

Each one was a sealed, battery-powered box that attached to a machine. An infrared sensor read the machine's surface temperature without touching it, and an accelerometer measured vibration.

Temperature changes slowly. Vibration doesn't, so it took more thought about how the sensor was read and how it related to the machine.

<figure class="medium"><img src="/assets/images/photos/lora-sensors.jpg" alt="Six small clear boxes with black antennas on a wooden table, each holding a circuit board" width="1328" height="1286" loading="lazy"><figcaption class="caption">The finished boxes, sealed with a gasket to keep out dust and moisture.</figcaption></figure>

## The Electronics and Code

I worked on the custom electronics for the sensors, power and radio. The code was C and C++ on Feather M0 boards, built with PlatformIO. It read the sensors, packed the data and sent it by [LoRa](/competencies/wireless-communications/), a long-range, low-power radio.

## From Vibration to Diagnosis

One board collected the messages from every sensor and passed them to a PC. Our Windows application stored the readings and showed which sensors were active.

<figure class="medium"><img src="/assets/images/photos/lora-gateway.jpg" alt="A clear box with an antenna, connected by USB cable to a laptop showing a table of readings and a graph" width="904" height="679" loading="lazy"><figcaption class="caption">The receiving board, connected to a laptop running the application.</figcaption></figure>

Raw vibration is hard to read, so the application could also break it down by frequency. A change in those frequencies can point to a problem, such as a failing motor, before a person would notice it.

<figure><img src="/assets/images/projects/mert-application.jpg" alt="Application window with a list of sensors in red and blue, a table of vibration readings, and a graph with peaks at several frequencies" width="967" height="521" loading="lazy"><figcaption class="caption">Vibration from one sensor, broken down by frequency. Active sensors are blue. These three images also appear in the IECON paper.</figcaption></figure>

Josh and Ben took the system to the Kellogg's MorningStar Farms plant in Zanesville, Ohio, and did a quick check of how far apart the radios could be.

## What Went Wrong

**We couldn't tell the sensors apart.** Early on, readings reached the receiver, but nothing in the message said which sensor sent it. The basic radio driver didn't support addresses, so we added the part of its library that does. Each message then carried its sender's address, the type of data and the reading, and the receiver confirmed it had arrived.

**The meter couldn't see the radio transmit.** We wanted to know how much battery current each transmission used, but our Fluke 87 only showed very low readings. The messages were arriving, so we didn't know whether to doubt the board or the meter.

The meter was fine, just too slow for this job. A short message lasts less than a tenth of a second, and the meter's display updates four times a second. We switched to an old Simpson analog meter and watched its needle swing up with each transmission.

A needle takes time to move too, so it couldn't show the exact peak, but it let us estimate the current during a transmission. Today I would use an oscilloscope across a small resistor, or the Fluke's own peak-capture mode.

**The clear box wasn't clear to infrared.** The polycarbonate enclosure appeared to block the infrared light the temperature sensor needed. A material you can see through can still stop the longer wavelengths that heat gives off. I researched plastics that let them pass, and polyethylene looked like the best choice.

**The temperature sensor saw too much.** The infrared sensor talked to our boards, but its reading barely changed unless I put a finger right next to it. We suspected a bad sensor, the wiring and the drivers. Then we asked about the target: was it too close, too far, too bright, too dark or too shiny?

The sensor was doing what it was built to do. It has no lens, so it takes in everything in front of it, a full half-sphere. A 6-inch target 6 inches away fills only about a fifth of what it senses. At 2 feet, that drops below 2 percent, and the rest is the room.

We needed to narrow the view without starving the sensor of light. We bought a sensor with a narrower view to try, and we experimented with small copper tubing, because copper reflects infrared. None of this made it into the finished boxes before our deadline, so our report recommended a lens or a tube as the next step.

I don't remember how much the tubing helped, so I went back and checked the idea. It's sound, with limits. A shiny tube narrows the view some, because light coming in at steep angles bounces more and loses a little each time. A black tube narrows it more but passes less light.

The copper also has to stay clean, since tarnished copper absorbs most infrared, and it has to stay close to the sensor's own temperature, or the sensor reads the tube. If I picked this up again, I would test it against a target of known temperature, with and without the tube.

**The radio struggled indoors.** At the Kellogg's plant, block walls and winding corridors got in its way. We hadn't tried higher power or slower, longer-range settings yet, so our report recommended testing those next.

We solved the first two. For the other three, we found the cause or a likely one, but the project ended before a fix was finished and proven.

## Can You Trust the Reading?

Reading a digital sensor doesn't prove the reading is right. I calibrated the sensors by comparing them with reference measurements and looking at how far off they were.

## Can You Trust the Radio?

I ran repeated tests to measure how reliable the radio link was under representative conditions, and to find its limits.

Each message also carried a checksum, a number worked out from the data that shows whether it arrived the way it was sent. That was Josh's idea.

## My Role

Electronics, embedded code, sensors, calibration, LoRa, testing, data analysis and documentation. I worked on it with Josh Lentz and Benjamin Schott.
