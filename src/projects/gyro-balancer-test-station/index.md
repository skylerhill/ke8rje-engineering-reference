---
title: Gyro Balancer Test Station
layout: entity
permalink: /projects/gyro-balancer-test-station/

id: gyro-balancer-test-station
entity: project
position: boeing-systems-engineer
competencies:
  - systems-engineering
  - requirements-engineering
  - verification-validation
  - systems-integration
  - electrical-engineering
  - electrical-design
  - instrumentation-measurement
  - test-engineering
  - automated-test-equipment
  - troubleshooting-root-cause-analysis
  - reverse-engineering
software:
  - 3dexperience
  - enovia
  - cameo-systems-modeler
standards:
  - mil-std-889
  - mil-std-810
  - mil-std-461
  - mil-std-130
  - nas-411-1
  - mil-hdbk-808
  - nfpa-70
  - nfpa-79
brief:
  - label: Problem
    text: The station measured with analog circuits built from parts that had gone obsolete.
  - label: What I did
    text: Worked out how it behaved, then rebuilt the measurement and control side around digital data acquisition.
  - label: Result
    text: One balancing measurement went from about 20 minutes to about 10 seconds.
comparison:
  before: Old station
  before_value: 20 min
  after: New station
  after_value: 10 s
  share: 0.83%
---

A rebuild of the electronics in an old test station that balances precision gyros, done without changing how it behaves for the equipment being tested.

## The old station

I started with what was there: schematics, wiring, interfaces, the operating sequence, and the hardware itself. The drawings alone weren't enough to say how the station behaved, so I [reverse engineered](/competencies/reverse-engineering/) the rest.

One rule shaped everything after that. The equipment being tested wasn't changing, so whatever I built had to look the same to it as the old station did.

## The rebuild

That work turned into written requirements, and the requirements picked the parts. Commercial hardware and digital data acquisition took over from the obsolete analog sections. The excitation, measurement, control and protection interfaces were redesigned around them.

Three things stayed as they were: 400 Hz power, speed feedback and DC braking.

## Proving it

We brought it up one piece at a time and compared each piece with what the old station did. When the numbers disagreed, I traced the signal back until I knew why.

That was most of the job at Boeing, really: figuring out whether a piece of hardware was actually misbehaving, or whether the test around it was making assumptions that didn't hold up anymore.

## My part

Reverse engineering, requirements, electrical design, part selection, integration, troubleshooting, and the verification testing and paperwork that went with it.
