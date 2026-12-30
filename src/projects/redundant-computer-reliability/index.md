---
title: Redundant Computer Reliability
layout: entity
permalink: /projects/redundant-computer-reliability/

id: redundant-computer-reliability
entity: project
institution: ohio-university
competencies:
  - embedded-systems
  - systems-engineering
start: 2020-10
software:
  - matlab
brief:
  - label: Question
    text: "How much longer does a computer last with spare processors and a spare bus?"
  - label: What I Did
    text: "Modeled every combination of failures in MATLAB in 2020, then corrected the model in 2026."
  - label: Result
    text: "The chance of lasting 1,000 hours rises from 74% to 98.5%."
---

A model of how long a computer with three processors and two buses keeps working as its parts fail. With the spares, the chance of lasting 1,000 hours rises from 74% to 98.5%. I wrote it in MATLAB in 2020 for a graduate course in [embedded systems](/coursework/ohio-university-ee-5673/) at Ohio University and corrected it in 2026.

## The Model

The computer works as long as one processor and one bus still do. Nothing gets repaired.

I listed every combination of working parts, which gives six working states and two failed ones, and set how likely the computer is to move from each state to the next. This is called a Markov model. Stepping it forward in time gives the chance of being in each state.

The rates are 2 failures per 10,000 hours for each processor and 1 per 10,000 hours for each bus.

<figure><img src="/assets/images/projects/redundant-computer-reliability.svg" alt="Chance of still working over 10,000 hours. With three processors and two buses it is 98.5 percent at 1,000 hours and 21 percent at 10,000. With one of each it is 74 percent and 5 percent." width="880" height="377" loading="lazy"><figcaption class="caption">The chance that the computer still works, with and without the spares.</figcaption></figure>

## What the Results Show

| | One of each | With spares |
|---|---|---|
| Working after 1,000 hours | 74.1% | 98.5% |
| Working after 10,000 hours | 5.0% | 21.2% |
| Average time to failure | 3,333 hours | 7,107 hours |

Going from two parts to five doubles the average life. The bigger gain is early on, where the chance of failing in the first 1,000 hours drops from about 1 in 4 to 1 in 67. Spares help a short mission much more than a long one.

In the long run, two thirds of the failures come from losing every processor and one third from losing both buses.

## What I Got Wrong

The step-by-step math in the 2020 program was right, but the labels weren't. The two failure rates had each other's names, one didn't match my report, and a chart in hours was marked in seconds.

I also said the computer always ends up in the same failed state. Both failures are permanent, so where it ends up depends on which happens first.
