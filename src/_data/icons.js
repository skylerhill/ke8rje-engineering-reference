/**
 * Small line drawings shown beside each entry on the Projects and Experience
 * pages, keyed by entity id. Drawn on a 48 x 48 grid. `line` takes the text
 * color and `accent` takes the accent color, so both follow light and dark
 * mode. These are original drawings, not company logos.
 */
const icon = (line, accent) => `<g class="icon__line">${line}</g><g class="icon__accent">${accent}</g>`;
const p = (d) => `<path d="${d}"/>`;
const c = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
const r = (x, y, w, h, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;

module.exports = {
    // Employers
    "anduril-industries": icon(p("M24 4l5 18 15 10v4l-15-3-2 7 4 4h-14l4-4-2-7-15 3v-4l15-10z"), p("M24 15v13")),
    "boeing": icon(r(4, 8, 40, 32, 3) + c(37, 17, 2) + c(37, 25, 2) + p("M35 33h4"), r(9, 13, 21, 22, 1) + p("M12 24c2-8 5-8 7.500 0s5 8 7.500 0")),
    "zane-state-college": icon(r(4, 7, 40, 27) + p("M16 42l3-8M32 42l-3-8"), p("M17 27h4c-7-5-4-14 3-14s10 9 3 14h4")),
    "amg-vanadium": icon(p("M5 42V25l11 6v-6l11 6V9h6l2 33zM3 42h42"), p("M30 5c2-3 4 0 6-2M12 37h4M22 37h4")),
    "ohio-state-university": icon(r(4, 8, 40, 26) + p("M24 34v7M15 41h18"), p("M19 17a5 5 0 1 1 7 5c-2 1-2 2-2 3M24 29v.1")),

    // Professional work
    "drift-test-station": icon(p("M7 6v35h36") + p("M12 31h3M19 31h3M26 31h3M33 31h3M40 31h3"), p("M10 31c2-5 3-5 5-1s3 2 5-2 3-4 5-1 3 1 5-4 3-5 5-3 3-1 6-8")),
    "gyro-balancer-test-station": icon(c(24, 24, 16) + p("M24 3v5M24 40v5"), '<ellipse cx="24" cy="24" rx="16" ry="5"/>' + p("M24 8v32")),
    "impedance-test-station": icon(p("M3 34h7l3-7 5 14 5-14 5 14 5-14 3 7h9"), c(24, 13, 8) + p("M24 16l3-6M8 28V13h8M40 28V13h-8")),
    "engineering-technology-capstone-program": icon(p("M4 18l20-9 20 9-20 9zM12 22v11c6 5 18 5 24 0V22"), p("M44 18v12M42 35l2-5 2 5")),
    "robotics-course-laboratory-overhaul": icon(p("M7 42h18M11 42v-6h10v6M16 36l-2-14M17 17l13-5") + c(14, 19, 3) + c(33, 11, 3), p("M33 14v7M27 28v-7h12v7")),
    "course-hybridization-virtualization": icon(r(8, 8, 32, 24) + p("M3 38h42"), p("M20 13h8M22 13v5l-5 9h14l-5-9v-5")),
    "utility-mapping-inventory-system": icon(r(4, 5, 16, 12, 1) + r(28, 31, 16, 12, 1) + r(28, 5, 16, 12, 1), p("M12 17v7h24v7M36 17v7M12 24v18") + c(24, 24, 3)),

    // Academic and research
    "advanced-energy-vehicle": icon(p("M4 9h40M18 9v9M30 9v9") + r(13, 18, 22, 13, 3), p("M13 24H7M35 24h6M7 16v16M41 16v16")),
    "boeing-747-cruise-trim": icon(p("M4 25c3-5 8-6 14-6h17l5-9h4l-2 15c-1 3-3 4-6 4H13c-5 0-8-1-9-4z"), p("M20 25l9 9h5l-4-9M5 41h6M16 41h6M27 41h6M38 41h6")),
    "can-bus-message-timing": icon(p("M4 20h40M4 28h40M12 14v6M36 14v6") + r(6, 6, 12, 8, 1) + r(30, 6, 12, 8, 1), r(18, 34, 12, 8, 1) + p("M24 28v6")),
    "rc-car-cruise-control": icon(p("M8 32H4v-8l9-2 6-9h11l7 9 7 2v8h-4M19 32h10M24 13v9"), c(13.5, 33, 5) + c(34.5, 33, 5)),
    "differential-gps": icon(r(20, 5, 8, 8, 1) + p("M9 9h11M28 9h11M9 6v6M39 6v6M5 43l6-13 6 13M31 43l6-13 6 13"), p("M20 17l-6 8M28 17l6 8M19 38h10")),
    "fighter-pitch-control": icon(p("M21 5l3 12 12 12v4l-11-3-1 7 4 4v3l-7-2-7 2v-3l4-4-1-7-11 3v-4l12-12z"), p("M35 7c5 3 8 8 8 14M39 18l4 4 3-5")),
    "gps-position-solver": icon(p("M24 44s14-14 14-25a14 14 0 0 0-28 0c0 11 14 25 14 25z"), c(24, 19, 5)),
    "gps-satellite-availability": icon(c(24, 24, 10) + p("M14 24h20M24 14c-5 6-5 14 0 20 5-6 5-14 0-20"), '<ellipse cx="24" cy="24" rx="21" ry="9" transform="rotate(-35 24 24)"/>' + c(41, 12, 2.5) + c(7, 36, 2.5)),
    "navigation-gps-ins-engineering": icon(c(24, 24, 19) + p("M24 5v4M24 39v4M5 24h4M39 24h4"), p("M32 16l-5 11-11 5 5-11z")),
    "industrial-iot-monitoring-system": icon(p("M5 42V25l10 6v-6l10 6v-6l10 6v11zM12 37h4M23 37h4"), p("M31 15a8 8 0 0 1 12 0M27 10a14 14 0 0 1 20 0M37 20v.1")),
    "inertial-navigation-drift": icon(p("M24 4v40M4 24h40"), p("M24 24c1-3 5-2 5 1s-5 6-9 3-4-11 3-13 14 3 13 11-10 14-18 11")),
    "redundant-computer-reliability": icon(r(4, 5, 13, 9, 1) + r(4, 19.5, 13, 9, 1) + r(4, 34, 13, 9, 1) + p("M17 9.500h6v29h-6M17 24h11"), c(36, 24, 8) + p("M32 24l3 3 5-6")),
    "robotics-merit-badge-course": icon(c(24, 24, 20), r(14, 19, 20, 15, 3) + p("M24 19v-6M20 26v.1M28 26v.1M11 24v5M37 24v5")),
    "motion-sensor-roll-pitch": icon(c(24, 24, 19) + p("M5 24h5M38 24h5M24 5v4"), p("M12 29l8-3.300 5 3.500 3-6.800 8-3.300")),
    "rv-2sq-robotic-welding-attachment": icon(p("M4 8h12l13 15-6 6L11 16H4M26 26l5 5M4 43h40"), p("M33 35v3M38 30l5-3M39 35h6M29 36l-4 2")),
    "skydiver-simulation": icon(p("M5 20a19 15 0 0 1 38 0zM5 20l17 15M43 20L26 35M17 20l6 13M31 20l-6 13"), c(24, 37, 2.5) + p("M24 40v5")),
    "two-element-antenna-pattern": icon(p("M7 13v22M15 13v22"), p("M15 24c0-10 8-17 17-15 13 3 13 27 0 30-9 2-17-5-17-15zM15 24h22")),

    // Additional projects
    "cpp-sensor-processing-ci": icon(p("M15 8c-5 0-5 4-5 8s-1 7-6 8c5 1 6 4 6 8s0 8 5 8M33 8c5 0 5 4 5 8s1 7 6 8c-5 1-6 4-6 8s0 8-5 8"), p("M17 25l5 5 9-11")),
    "custom-aquarium-stand-sump-system": icon(r(7, 5, 34, 18, 1) + r(7, 23, 34, 20, 1) + p("M24 23v20M21 32v3M27 32v3"), p("M20 14c3-4 9-4 12 0-3 4-9 4-12 0zM20 14l-5-3v6z")),
    "engineering-reference-website": icon(r(4, 7, 40, 34, 3) + p("M4 15h40M9 11v.1M13 11v.1"), c(15, 24, 3) + c(33, 22, 3) + c(25, 34, 3) + p("M18 23.700l12-1.400M17 26.300l6 5.400M31.500 24.600l-5 6.800")),
    "modular-circuit-handbook": icon(p("M24 12C19 8 12 8 4 9v28c8-1 15-1 20 3 5-4 12-4 20-3V9c-8-1-15-1-20 3zM24 12v28"), p("M28 24h2l1.500-4 3 8 3-8 1.500 4h2M9 18h10M9 24h10M9 30h7")),
    "pwm-fan-controller": icon(r(5, 5, 38, 38, 4) + c(24, 24, 15), c(24, 24, 3) + [0, 120, 240].map((a) => `<path transform="rotate(${a} 24 24)" d="M23 21c-4-4-2-9 4-9 2 4 1 7-2 9"/>`).join("")),
    "trading-card-cataloging-recognition-system": icon(r(13, 9, 22, 30) + p("M8 14l-4 2 6 24 3-1M40 14l4 2-6 24-3-1"), c(24, 19, 5) + p("M18 29h12M18 34h7")),
    "lightweight-fpv-drone": icon(c(11, 11, 7) + c(37, 11, 7) + c(11, 37, 7) + c(37, 37, 7) + p("M16 16l4 4M32 16l-4 4M16 32l4-4M32 32l-4-4"), r(19, 19, 10, 10)),
};
