---
title: Ultralight Long-Range FPV Drone
layout: entity
permalink: /projects/lightweight-fpv-drone/

id: lightweight-fpv-drone
entity: project
competencies:
  - mechanical-design
  - engineering-fabrication
  - cad-engineering-drafting
brief:
  - label: Goal
    text: Long flights and long range from a very light 6-inch drone.
  - label: What I Did
    text: Modified an open-source frame, had it cut in carbon fiber, and built it around a 6S lithium-ion battery.
  - label: What I Learned
    text: I packed too many features into too small a space, and the build quality and cooling suffered.
---

One of my first attempts at an ultralight, long-range FPV drone, built in 2021 on a 6-inch frame with a 6S battery and digital video.

<figure><img src="/assets/images/photos/drone.jpg" alt="A small carbon fiber quadcopter with pink and blue propellers, a camera and two antennas, sitting on a kitchen scale that reads 226 grams" width="960" height="1320" loading="lazy"><figcaption class="caption">On the scale partway through the build, without the battery.</figcaption></figure>

## Why This Was a Big Deal

In February 2021, Scott Tomlinson showed an ultralight quad [flying for more than 55 minutes](https://dronedj.com/2021/02/19/a-closer-look-at-that-55-minute-long-range-fpv/) on a couple of small lithium-ion packs. It was light enough to replace a much heavier 7-inch drone, and he gave the design away for free.

Running on 6S helps. A higher voltage delivers the same power with less current, so less of the battery is lost as heat in the wiring and electronics. Pair that with low-KV motors and a very light frame, and the battery lasts a lot longer.

## The Frame

I started with Scott's [BlackOpal UL6](https://www.thingiverse.com/thing:4768071), an open-source 6-inch frame. I made my own changes to it in CAD and sent the files out to be cut in July 2021.

It's two plates: a 4 mm body with the arms built in, and a 1.5 mm top. The motors sit 240 mm apart, corner to corner.

<figure><img src="/assets/images/projects/drone-frame.svg" alt="Line drawing of the two frame plates to the same scale: an X-shaped body with four motor mounts and a small top plate full of round holes" width="872" height="712" loading="lazy"><figcaption class="caption">Drawn from the original cut files, both plates at the same scale.</figcaption></figure>

## The Parts

| Part | What I used |
|---|---|
| Motors | T-Motor F2203.5, 1500 KV |
| Flight controller and ESC | Diatone Mamba F722 Mini MK2 stack, 40 A |
| Propellers | Gemfan Hurricane 5125, three-blade |
| Battery | 6S 4,200 mAh lithium-ion |
| Radio link | TBS Crossfire, Diversity Nano receiver |
| Video | Caddx Air Unit Micro with DJI goggles |
| GPS | Matek SAM-M8Q |

I bought an analog video transmitter first, then switched to digital that summer. Without the battery, the drone came to 226 grams on the scale.

## What Went Wrong

I tried to pack too many features into too small a package. Build quality suffered, and so did the airflow. The flight controller needed cooling, and the digital video unit runs very hot. Neither one got enough air.

## The Next One

I'm working on a new version in 2026. It uses a FlyFishRC Volador II VD6, a long-range carbon fiber frame made for the DJI O4 video system. Its front arms are swept out to the sides, a layout called a deadcat, which helps keep the propellers out of the camera's view.

This time the layout comes first:

- Proper spacing for the camera, the transmitters and the wiring
- The GPS mounted away from the flight controller, to cut down on noise
- Better airflow over the parts that get hot
- A cleaner build overall
