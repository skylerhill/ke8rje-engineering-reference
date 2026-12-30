---
title: Differential GPS
layout: entity
permalink: /projects/differential-gps/

id: differential-gps
entity: project
institution: ohio-university
competencies:
  - troubleshooting-root-cause-analysis
  - satellite-navigation
  - navigation-systems
start: 2021-04
software:
  - matlab
brief:
  - label: Goal
    text: Use a second GPS receiver at a known location to correct the errors in the first.
  - label: What I Did
    text: Wrote it in MATLAB in 2021, then went back in 2026 to find and fix four mistakes.
  - label: Result
    text: The typical position error dropped from 5.1 meters with one receiver to 0.3 meters with two.
---

A program that uses one GPS receiver to correct another, cutting the typical position error from 5.1 meters to 0.3 meters. I wrote the original in MATLAB in 2021 for a graduate course in [satellite navigation](/coursework/ohio-university-ee-6053/) at Ohio University. The first version didn't work, so I went back in 2026, found out why, and fixed it.

## How It Works

GPS signals pick up errors on the way down, mostly from the satellites' clocks and orbits and from the atmosphere. Two receivers close together see nearly the same errors.

If one receiver sits at a surveyed location, its true distance to each satellite is known. The difference between that and what it measures is the error, and the second receiver can remove it.

## The Data

The course supplied recordings from two receivers about 19 meters apart in Titusville, Florida, made in March 2006. Both locations had been surveyed, so the results could be checked. I used 30 minutes of data, with one solution every second and seven or eight satellites at a time.

## What Went Wrong in 2021

My original results were wrong, and the paper I wrote said so. The error I charted grew to nearly 100 meters, and adding the reference station made almost no difference. I knew something was off, but I didn't find the cause.

## Going Back to Fix It

In 2026 I went back to the project to find out why. The first step was to reproduce the 2021 charts from the same recordings. Once those matched, each part of the calculation could be checked against the surveyed locations. That turned up four mistakes. Only a few lines had to change.

### 1. Corrections Calculated but Never Used

The original program solved for position with the distance exactly as the receiver measured it:

```matlab
pix = OSV(k,5);
```

`OSV` holds the measurements for one satellite. Row `k` is the second being solved, and column 5 is the measured distance, called a pseudorange.

The program had already worked out each satellite's clock error and the delay from the atmosphere, but this line left them out. The fix looks them up and applies them:

```matlab
clk   = cell2mat(clk_array(sv));
iono  = cell2mat(I_L1_array(sv))*c;
tropo = cell2mat(tau_tropo_array(sv));
pix = OSV(k,5) + clk(k) ...
      - iono(k) - tropo(k);
```

- `clk` is the satellite's clock error in meters. The original didn't save it, so two new lines store it in `clk_array`. A clock that runs ahead makes the satellite look too close, so it is added back. For some satellites it's worth more than 100 kilometers.
- `iono` is the delay from the upper atmosphere. It was stored in seconds, so multiplying by `c`, the speed of light, turns it into meters.
- `tropo` is the delay from the lower atmosphere, already in meters.
- Both delays make the satellite look too far away, so they are subtracted.

### 2. The Wrong Reference Point

The reference station's job is to compare what it measures with what it should measure. The original compared against a guess:

```matlab
pixhat = rihat + buhat;
delpi(sv,:) = pixhat - pix;
error(sv,k) = delpi(sv,:);
```

`rihat` is the distance to the satellite from the station's estimated position, and `buhat` is its estimated clock error. If that estimate is wrong, the correction is wrong in the same way, and the other receiver gains nothing.

The fix uses the surveyed location. The coordinates are measured from that point, so the true distance is the length of the line to the satellite at `xi`, `yi`, `zi`:

```matlab
true_range = sqrt(xi^2 + yi^2 + zi^2);
```

### 3. A Reversed Sign

A comment in my original code said the error was "measured - true". The code above did the opposite, estimated minus measured. The next step flips the sign, so the corrections pushed the wrong way and doubled the error. This makes the code match the comment:

```matlab
error(sv,k) = pix - true_range;
corr = -error;
```

If the station measures 5 meters too long, `error` is +5 and `corr` is -5. Adding `corr` to the other receiver's measurement takes those 5 meters off. The second line was already right.

### 4. A Misleading Chart

The original chart plotted `delx`:

```matlab
scatter(1:1801,delx(3,:));
ylabel('East, [m]')
```

`delx` is how far the solution moved in its latest step, not how far it is from the true location. Row 3 is also the up direction, not east. The fix plots `xhat`, the position itself:

```matlab
scatter(1:1801,xhat(:,1));
ylabel('East, [m]')
```

Because the surveyed location is the zero point, `xhat` is the error. Column 1 is east, column 2 is north and column 3 is up.

This is the mistake that hid the others. The chart showed tens of meters when the real error was more than 90 kilometers. Checking against the surveyed location first would have made that obvious.

### Smaller Chart Fixes

Going through the other charts turned up a few labeling mistakes. The sky plot gave elevation in meters instead of degrees, and one legend matched the wrong lines to the satellites. Three charts were also scaled for the old errors, so the corrected results looked like flat lines until the axes were tightened.

## What Each Fix Did

| Version | Typical error |
|---|---|
| 2021 code | 137 kilometers |
| Fix 1: corrections used | 5.1 meters |
| Fix 2: surveyed location, sign still reversed | 10.2 meters |
| Fix 3: sign corrected | 0.3 meters |

Fix 4 changed the chart, not the position. Until the third fix, the reference station either didn't help or made things worse.

## The Result

<figure><img src="/assets/images/projects/differential-gps-error.svg" alt="Position error over 30 minutes. One receiver alone stays near 5 meters, with one brief spike to 9 meters. With the reference station the error stays below 0.7 meters." width="880" height="376" loading="lazy"><figcaption class="caption">Distance from the surveyed location, using the corrected code. The spike is a satellite coming into view. The first 10 seconds, while the program starts up, are left out.</figcaption></figure>

One receiver alone was typically off by 5.1 meters, almost all of it in height. With the reference station, the error stayed under 0.7 meters for the full 30 minutes.

<figure><img src="/assets/images/projects/differential-gps-directions.svg" alt="Six charts of east, north and up error over 30 minutes. With one receiver alone, east and north stay near zero and up stays near minus 5 meters. With the reference station, all three stay near zero." width="880" height="505" loading="lazy"><figcaption class="caption">The same results by direction. One receiver alone reads about 5 meters too low. The reference station removes that.</figcaption></figure>

The numbers were checked two ways. The corrected code was run in GNU Octave, a free program that runs MATLAB code, and a separate calculation in Python gave the same 5.1 and 0.3 meters.

All 17 charts from the corrected code are in [this PDF](/assets/files/differential-gps-figures.pdf).

The receivers were very close together, which is the best case. The benefit shrinks as they move apart.

## What I Missed

In 2021 I calculated the corrections but never applied them, compared the reference station with its own guess, and reversed a sign. Then I charted the wrong value, which hid all three.

My paper said the errors were too large, but I didn't trace them back. The surveyed locations were in the data the whole time. Now I would check against a known answer first, before adding the next step.
