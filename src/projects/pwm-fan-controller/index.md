---
title: PWM Fan Controller
layout: entity
permalink: /projects/pwm-fan-controller/

id: pwm-fan-controller
entity: project
competencies:
  - electrical-design
  - analog-electronics
  - circuit-analysis
brief:
  - label: Problem
    text: My indoor greenhouse needed cooling fans with adjustable speed, without a power brick for each one.
  - label: What I did
    text: Designed, assembled and soldered a small 556-timer board that runs two PC fans from one supply.
  - label: What I'd change
    text: The voltage converter. It was cheap, and it was noisy.
---

A small circuit board that runs two PC fans from a single power brick and sets their speed with a knob. I made it in August 2020 for my indoor greenhouse.

<figure><img src="/assets/images/photos/fan-controller.jpg" alt="A palm-sized green circuit board held in a hand, with a power jack, a converter module, a timer chip, a control knob and spots for two fan connectors" width="960" height="1200" loading="lazy"><figcaption class="caption">Version 1, August 2020. The two fan connectors weren't on yet.</figcaption></figure>

## How it works

A 556 chip (two 555 timers in one package) makes the PWM signal that sets the fan speed, and the potentiometer adjusts it. Both fans share one power brick.

## What went wrong

The buck-boost converter was cheap, and it turned out to be electrically noisy. Reliable, clean and cheap: you can't always have all three.

## If I built it again

I'd like to come back to this one. A digital potentiometer would let a controller set the speed instead of a knob. With a thermistor, I could set a temperature and let the board run the fans, using hysteresis so they don't keep switching on and off.
