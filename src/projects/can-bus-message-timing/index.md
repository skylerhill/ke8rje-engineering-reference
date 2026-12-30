---
title: CAN Bus Message Timing
layout: entity
permalink: /projects/can-bus-message-timing/

id: can-bus-message-timing
entity: project
institution: ohio-university
competencies:
  - troubleshooting-root-cause-analysis
  - embedded-systems
  - verification-validation
start: 2020-11
software:
  - matlab
brief:
  - label: Question
    text: "Will every message on a shared vehicle network arrive before its deadline?"
  - label: What I Did
    text: "Wrote the timing check in MATLAB in 2020, then corrected it in 2026."
  - label: Result
    text: "Every message arrives in time at 100 kbit/s, but one has nothing to spare."
---

A program that checks whether ten messages sharing one CAN bus, the network used in cars, will all arrive on time. At 100 kbit/s they do, but one uses its entire 5 milliseconds. I wrote it in MATLAB in 2020 for a graduate course in [embedded systems](/coursework/ohio-university-ee-5673/) at Ohio University and corrected it in 2026.

## The Problem

Only one message can use the bus at a time. When several are waiting, the most urgent goes first, but it can't interrupt one that's already being sent.

The worst case for any message is waiting for the longest less urgent message to finish, then for every more urgent one, before it's sent itself. The course supplied the messages, with their sizes and deadlines.

<figure><img src="/assets/images/projects/can-message-timing.svg" alt="Dot chart of the worst delay for ten messages with the 2020 answers, corrected answers and deadlines. Message 10 reaches its 5 millisecond deadline exactly. Message 2 drops from 848 milliseconds to 22." width="880" height="443" loading="lazy"><figcaption class="caption">The worst delay for each message, with my 2020 answers for comparison.</figcaption></figure>

## What I Got Wrong

For the message already on the bus, I used how often it repeats instead of how long it takes to send. I also counted waiting time over the whole deadline, when only the time actually spent waiting matters.

The errors went both ways. The least urgent message looked like it took 848 milliseconds when the answer is 22. The most urgent ones looked faster than they are, which is the dangerous direction.

## The Answer

| Message 10 | Worst delay | Deadline |
|---|---|---|
| 2020 answer | 3.95 ms | 5 ms |
| Corrected, 100 kbit/s | 5.0 ms | 5 ms |
| Corrected, 250 kbit/s | 2.1 ms | 5 ms |

At 100 kbit/s, the bus is busy 86% of the time and message 10 has no margin. I would run it at 250 kbit/s, where the bus is busy 34% of the time and every message takes less than half of its deadline.
