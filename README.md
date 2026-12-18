# Comtrade Analyzer

A free, browser-based viewer and analyzer for COMTRADE fault records (IEEE C37.111 1991, 1999 and 2013).

**Open the app:** https://saungram.github.io/ComtradeAnalyzer/

Nothing to install. Records are read inside your browser and are never uploaded. It works on desktop and on Android and iPhone / iPad, and can be added to the home screen as an app that also works offline (see [Phones and tablets](#16-phones-and-tablets-android-iphone-ipad)). The full guide is also built into the app: press **F1**, or click the **?** on any panel.

---

## User manual

1. [Quick start](#1-quick-start)
2. [Opening records](#2-opening-records)
3. [Header settings](#3-header-settings)
4. [Menu bar and toolbar](#4-menu-bar-and-toolbar)
5. [Charts, cursors and value tables](#5-charts-cursors-and-value-tables)
6. [Groups, math and sequence components](#6-groups-math-and-sequence-components)
7. [Phasor View](#7-phasor-view)
8. [Harmonic View](#8-harmonic-view)
9. [Impedance Analysis (R-X)](#9-impedance-analysis-r-x)
10. [Fault Analysis and Fault Location](#10-fault-analysis-and-fault-location)
11. [Two-ended analysis (L / R tabs)](#11-two-ended-analysis-l--r-tabs)
12. [Transformer Analysis](#12-transformer-analysis)
13. [Digital chart, Signal Timing and Sequence of Events](#13-digital-chart-signal-timing-and-sequence-of-events)
14. [Print, reports and export](#14-print-reports-and-export)
15. [Keyboard shortcuts](#15-keyboard-shortcuts)
16. [Phones and tablets (Android, iPhone, iPad)](#16-phones-and-tablets-android-iphone-ipad)
17. [Tips and troubleshooting](#17-tips-and-troubleshooting)

---

### 1. Quick start

1. Open https://saungram.github.io/ComtradeAnalyzer/.
2. Drop the record's **.cfg and .dat** files together (or a single **.cff**) on the page, or click the drop area to browse.
3. A **fault headsup** card appears at the top right with the fault type, inception time, fault current, relay trip, breaker opening and clearing times.
4. Check the three-phase groups (**Group Signals**). They are found automatically from channel names.
5. Put cursor **C1** before the fault (left click) and **C2** in the fault (right click), then read the value tables and the Phasor View.
6. Open **Fault Analysis** (F2), enter the line parameters, and read the fault type, the distance to fault and the R-X locus against the zones.

### 2. Opening records

- **Formats:** ASCII, BINARY, BINARY32 and FLOAT32 data, multi-rate records, and records timed by timestamps (resampled to an even grid at the highest rate).
- **Saved configuration:** drop a `.json` made with *Save Configuration* together with or after the record to restore groups, math traces, colours, cursors and views.
- **Refresh keeps your work:** a page refresh brings back the same record and view. **Home** closes the record.
- **Recent records:** *File → Recent records* reopens one of the last 8 records with one click.
- **Record information** (Ctrl+I): station, device, COMTRADE version, trigger and start time, duration, sampling, channels, CT/VT ratios and the channel list.

### 3. Header settings

These change how every value in the app is calculated.

| Setting | What it does |
|---|---|
| **Scale P / S** | Primary or secondary values, using the ratios in the CFG. Impedances follow (Ω pri = Ω sec × VT ratio / CT ratio). |
| **Methodology** | *Relay (Causal)*: window ends at the sample, as a relay sees it. *Centered*: window centred on the sample, so steps line up with the waveform. |
| **AFC Source** | *Fixed (Nominal)* uses the CFG frequency. Choosing a voltage signal tracks the real frequency, so phasors don't rotate at off-nominal frequency. |
| **ROCOF window** | Window (power cycles) for the ROCOF (Hz/s) trace, shown when a frequency is available. The list sits on the ROCOF chart itself. Frequency and ROCOF charts are 300 px tall (a dragged height stays when the window changes) and show only the instantaneous value plus the record's maximum and minimum, without units; the table rows keep their height when the chart is dragged taller (minimum 300 px). In print they share a page of their own. |
| **RMS Win / FFT Win** | 1, 2 or 5 cycles for true RMS and for every phasor (DFT). Longer filters better but responds more slowly. |
| **Ref Angle** | *Abs (0°)*, or a channel: all angles are then measured from that channel at C1, for both cursors. |
| **Chart** | *As set (C/A)* (default, each chart as its C/A switch says), *Instantaneous* or *RMS (phasor)*: the fundamental magnitude, with magnitude ∠ angle in the hover read-out. Frequency and ROCOF stay instantaneous. |
| **Phase Seq** | *ABC* (default) or *ACB*: sequence components, fault type, RMD and the negative-sequence and two-ended methods follow the system's phase rotation. |

### 4. Menu bar and toolbar

The menu bar holds every toolbar action in words, with the same icons. View → Canvas order… (also a header button) sets the order of the sections: select a section and move it with ▲ / ▼, or drag it (print follows it) (on phones the toolbar icons are hidden and the menu bar is used; the settings open from the settings icon at its right end):

- **File:** open, recent records, record information, save/load configuration, export, print, close.
- **View:** show or hide each section (a section switched off is removed from the page and from printing), presets (*Fault study*, *Timing*, *Show everything*), signals and groups, reset zoom, light/dark theme, fault headsup (F8).
- **Tools:** group signals, transformed / scaled / math traces, sequence components, adjust trigger time, box zoom.
- **Analysis:** Fault Analysis, fault summary, zone characteristics, transformer analysis, remote record and synchronisation.
- **Report:** HTML event report, print, copy the headsup.
- **Help:** user guide, calculations, About.

**T1 / T2 / ΔT** in the top bar show the cursor times. Type a time and press Enter to move a cursor there.

### 5. Charts, cursors and value tables

**Mouse (desktop)**
- Left click sets **C1**, right click sets **C2**. Drag a cursor line to move it.
- Left-drag draws a zoom box, right-drag pans.
- Drag the time axis right to zoom in and left to zoom out (all charts follow). Drag a value axis to zoom that chart only. Double-click an axis to reset it.
- Hover to read every value at that time.

**Touch (phone/tablet):** tap moves the cursor chosen with the C1/C2 switch, pinch zooms, swipe sideways pans, swipe up/down scrolls.

**Chart header:** colour, show/hide value table, hide, delete a math trace. Drag the grip (⋮⋮) to reorder charts, and drag a chart's bottom edge to make it taller. The dashed line is the trigger (t = 0). Hover it for the absolute trigger time.

**Value tables** (beside each chart, at C1, at C2 and C1 − C2):

| Column | Meaning |
|---|---|
| Inst | Instantaneous sample value |
| RMS | True RMS over the RMS window (includes harmonics and DC) |
| Fund Mag ∠ Phase Ang | Fundamental phasor (RMS value) and angle against the Ref Angle |
| C1 − C2 | Numbers subtracted for Inst/RMS; phasors subtracted as vectors (the superimposed phasor when C1 is pre-fault and C2 in the fault) |

The **Time Line** is a small chart pinned under the header while you scroll through the analysis sections, so you can move the cursors while watching phasors, harmonics or impedances.

### 6. Groups, math and sequence components

- **Group Signals:** build a three-phase group from three signals in order **A, B, C**. Groups feed sequence components, power, the Phasor/Harmonic/Impedance views and Fault Analysis. A wrong order or polarity gives a wrong fault type. Fix a reversed CT with a scaled trace (× −1).
- **Scaled trace:** signal or group × factor.
- **Transformed trace:** analog → complex (phasor) trace, or back.
- **Math trace:** (A × m∠φ) op (B × m∠φ) with + − × /, Power (S = V·I\*) and 3-phase power. × and / ask for the unit of the result.
- **Sequence components:** adds I0, I1, I2 (or V0, V1, V2) traces of a group. 3I0 = Ia + Ib + Ic is the residual current IN.
- **Edit signals:** rename the record's analog signals, change their units (a prefix scales the values, as in a CFG) and apply a scale factor; the signals themselves change. Signals used by a calculation are locked.
- **Sum CT currents (double breaker):** adds two 3-phase CT groups phase by phase in primary amperes into a new line-current group (higher CT ratio); the input groups are hidden and Fault Analysis uses the line current. Also a button in Fault Analysis, Line Signals.
- **Parallel line IN from another record** (Fault Analysis, Parallel Line Effect): read a current from another record's CFG/DAT or CFF without opening it, lined up by fault inception, and add it as a new channel.
- **Adjust trigger time:** correct a wrong relay clock (DD/MM/YYYY,HH:mm:ss.ffffff).

### 7. Phasor View

A phasor diagram for each group, with one circle at C1, one at C2 and one for C1 − C2 (vector difference). Use **Show** to choose the diagrams, the eye icon to hide one, and the handle to resize. Move the cursors to watch the phasors through the fault. In the faulted phase, current grows and lags the voltage by about the line angle while the voltage collapses. 3I0 appears for ground faults, and I2 for all unbalanced faults.

### 8. Harmonic View

The harmonic spectrum at C1 for each signal, in % of the fundamental, with THD. The **Table** button lists the fundamental, DC, THD, I2/I1 and each harmonic (one row per signal, harmonics in columns). The window is 1, 2, 4 or 10 cycles. Use it for inrush (high 2nd harmonic), over-excitation (5th), CT saturation (DC and even harmonics) and arcing faults.

### 9. Impedance Analysis (R-X)

Two R-X plots: **Phase-Phase** (AB, BC, CA) and **Phase-Ground** (AG, BG, CG). Each shows the impedance locus over the zoomed time range, with points at C1 and C2, and a table of Z, angle, R and X.

- **Mouse:** left-drag zooms to a box, right-drag pans, drag an axis to zoom, and double-click or **Fit** fits the view. R and X always share a scale, so angles are true.
- **Import RIO** (or drop a `.rio`): draws relay zones from an Omicron RIO test file (LINE, ARC, CIRCLE, MHO, LENS…). Secondary zones are converted with the RIO's ratios.
- **Zones:** the zone builder makes quadrilateral zones (reach %, R reach PP/PG, angle, tilt, forward/reverse, load encroachment) from the line parameters, and can export them as RIO.
- The impedance method (Traditional k0, Classical kr-kx, Reactance RMD, Separate RF/SARC), k0 and mutual compensation come from Fault Analysis.

### 10. Fault Analysis and Fault Location

Open with the toolbar button or **F2**. It needs a three-phase voltage group and a three-phase current group. Results update live.

1. **Line signals:** choose the line voltage and current groups.
2. **Line parameters** (per km, primary or secondary): length, R1, X1, B1, R0, X0, B0, and R0M/X0M for a parallel line. Export/import them as JSON.
3. **Fault timing:** inception and clearing are found automatically. *Fault at* and *Pre-fault at* can be Auto, C1 or C2.
4. **Fault type:** detected automatically from the superimposed currents (I0/I2 sector). Choose it by hand if needed.
5. **Parallel line effect:** switch on mutual compensation with the parallel line IN channel. It is used only while |IN|/|INp| ≥ the set ratio (default 80 %), so faults on the parallel line don't over-reach.
6. **Algorithms:** impedance method (k0, kr-kx, RMD, SARC) and location method (Reactance, Impedance, Takagi, Modified Takagi, Negative-sequence Takagi, Long-line reactance/Takagi for lines over about 150 km).

**Results:** fault type, distance (km and %), distance range (p10–p90), loop impedance, inception/clearing/duration, and a per-loop table with an Rf estimate. These depend only on the Location algorithms; the impedance method changes only the impedance shown on its own line and in the R-X diagram.

**Fault Location section** (on the page, printed with the report): distance-versus-time chart (a flat line means a trustworthy result), line parameter and residual compensation tables, pre-fault and fault phasor tables, and **C1/C2** buttons to tie the pre-fault/fault times to the cursors.

### 11. Two-ended analysis (L / R tabs)

1. Open the local record in tab **L**.
2. Click **R** and open the remote record of the same line.
3. Synchronise with **⇄**: *Automatic* (same-phase fault inception), *CFG trigger timestamps* (GPS-synced relays) or a *Manual offset* in ms. Green = automatic, amber = manual.
4. Fault Analysis then adds two-ended results: synchronised positive/negative sequence, unsynchronised (Novosel/Girgis), negative and zero sequence, and fault loop with both-end I2. **Best** (★) picks the steadiest result that agrees with the others.

Each tab keeps its own signals and settings. Cursors, zoom, line parameters and the method choice are shared.

**Travelling Wave (Bewley lattice)** sits after the Fault Location. It draws the waves leaving the fault, their reflections at both buses and their splitting at the fault, with the arrival times at each bus. *Single-ended*: d = v (t2 − t1) / 2 (L − v (t2 − t1) / 2 in the far half). *Double-ended*: d = (L + v (tL − tR)) / 2 from the first wave at each end. It is shown only for records sampled at 20 kHz or more. The distance is found from the travelling waves (or the impedance result if no front is found); it can also be typed in, with the wave velocity (default 294 km/ms) and the time span.

### 12. Transformer Analysis

Set **Record type → Transformer** at the top of Fault Analysis (it is guessed when the record opens). The Fault Location section is replaced by a **Transformer Analysis** section:

- **Harmonic trend:** 2nd, 5th harmonic and DC offset of each phase over the whole record, with the level lines.
- **Inrush:** 2nd harmonic above its level (default 15 %) for 3 cycles, with energisation or no voltage dip.
- **Over-excitation:** 5th harmonic above its level (default 30 %) for 5 cycles.
- **Fault and possible CT saturation:** distortion (harmonics 2–7) above its level (default 20 %) after inception. This check also runs for line records.
- **C1 here** puts C1 at a verdict and opens the Harmonic View. Differential and restraint values are not recalculated, because they come with the relay record.

### 13. Digital chart, Signal Timing and Sequence of Events

- **Digital Event Chart:** all status channels against the same time axis. Click a signal to select it. Filters: **A** active only, **I** inactive only, **Δ** changing only.
- **Signal Timing:** each change per signal (ms from trigger) with Δt between changes, useful for trip time, breaker time and reclose dead time.
- **Sequence of Events:** all changes in time order with absolute time and time to trigger. Click a row to select the signal. **Export** to Excel (XLSX).
- The **fault headsup** also gives relay trip, CB opening, fault clearing and autoreclose (dead time, successful/unsuccessful) from the digital signals.

### 14. Print, reports and export

- **Print to PDF** (Ctrl+P): choose the parts (analog, digital, Signal Timing, SOE, Phasor, Harmonic, Impedance, Fault Location) and use the browser's *Save as PDF*. A summary page of the record and settings is added.
- **Event report** (F9): a single HTML file with record information, headsup, fault analysis, chart pictures and SOE.
- **Export COMTRADE:** write a new record (1991, 1999, 2013 CFG+DAT, or 2013 CFF; ASCII or BINARY) with the chosen channels, including math traces.
- **Save configuration** (Ctrl+S): groups, math traces, colours and views as JSON, to reuse on this or a similar record.

### 15. Keyboard shortcuts

| Keys | Action |
|---|---|
| Ctrl+O | Open record |
| Ctrl+S | Save configuration |
| Ctrl+P | Print |
| Ctrl+I | Record information |
| F1 | User guide |
| F2 | Fault Analysis |
| F8 | Fault headsup |
| F9 | Event report |
| Esc | Close the top pop-up / cancel box zoom |

### 16. Phones and tablets (Android, iPhone, iPad)

- **Install as an app:** *Help → Install as app*. On Android (Chrome, Edge, Samsung Internet) the browser asks to install straight away, or use the browser menu **⋮ → Install app** / *Add to Home screen*. On iPhone / iPad open the page in **Safari**, tap **Share → Add to Home Screen**. The app opens full screen from its own icon.
- **Back button:** while a record is open, the phone's Back closes a menu or pop-up, or asks to go Home, instead of leaving the app.
- **Offline:** the chart and Excel libraries come with the app itself (folder `lib/`, no outside service needed). After the page has been opened once with a connection, the app and its libraries are kept on the device, so it opens and reads records without signal. With a connection the newest version loads automatically.
- **Opening a record:** tap the drop area (or *File → Open*) and pick the **.cfg and .dat together**. iPhone: *Browse*, then *Select* (top right) and tick both. Android: long-press the first file, then tap the second. A single **.cff** is enough on its own. All file types are listed so the phone never greys out COMTRADE files. Files the phone saved as **.txt** (e.g. `rec.cfg.txt`, `rec.txt`) or without an extension can be picked too: the app reads their contents to tell the CFG from the DAT. A record that arrives as a **.zip** must be unzipped first (iPhone *Files* app: tap the zip; Android *Files by Google*: *Extract*).
- **Touch:** tap moves the cursor chosen with the C1/C2 switch in the bottom bar, pinch zooms, swipe sideways pans, swipe up/down scrolls. Value tables fold under each chart (table button). Drag the grey grip at the bottom right of a chart up or down to change its height.
- **Saved files** (configuration, export, event report) go to Downloads (*Files → Downloads* on iPhone).

### 17. Tips and troubleshooting

- **Wrong fault type or odd sequence values:** check the phase order (A, B, C) and CT polarity in the groups.
- **Distance jumps around:** look at the distance-versus-time chart and move the fault time (C2) to a steady part of the fault.
- **Phase-ground impedance looks uncompensated:** enter the line parameters in Fault Analysis (k0 is derived from them).
- **A section is missing:** switch it on again in the **View** menu.
- **Start over:** **Home** closes the record and returns to the start page.
- A recent Chrome or Edge is recommended. There, the save dialog opens in the record's folder.

---

## Version history

See [CHANGELOG.md](CHANGELOG.md). Each version is tagged (`v1.1.0` … `v1.38.0`).

## Credits

- **Author:** Rajnarayan Karmaker
- **Contributors:** Muhammad Nahid Hasan, Muhazzab Al-Amin
