# Changelog

All notable changes to Comtrade Analyzer. Versions follow `MAJOR.MINOR.PATCH`: a new minor number for new features, a new patch number for fixes only.

## [1.50.1] - 2026-12-19

### Fixed
- Impedance Analysis: the thicker zone boundary now follows cursor C1. A zone is drawn thick (4.5 px) while the impedance of a shown loop at C1 lies inside it, and thin again when C1 moves out (C2 is used when the C1 points are off). In 1.50.0 it was judged from the whole locus in view, so it did not change as C1 moved.

## [1.50.0] - 2026-12-19

### Added
- Impedance Analysis: a distance zone (RIO or zone builder) whose boundary the impedance locus crosses into is drawn with a thicker line (4 px instead of 1.6 px), so the zones the locus entered stand out. It follows the loops shown and the time range shown on the charts; the load characteristic and non-trip zones are left out.

## [1.49.1] - 2026-12-19

### Changed
- Signals headsup can be moved (drag its title bar) and resized (drag its bottom-right corner); its place and size are remembered in the browser.

## [1.49.0] - 2026-12-19

### Added
- View → Signals headsup (under Fault headsup): a card at the bottom right listing only the digital signals that are high at cursor C1, each with the time it went high, and how many of all signals are high. It follows C1 as it moves; × or the menu item closes it.

## [1.48.0] - 2026-12-19

### Added
- Harmonic View: each bar shows its value (% of the fundamental) at its tip, on screen and in print. A label wider than its bar is turned upright, and the y axis leaves room above the tallest bar.

## [1.47.1] - 2026-12-18

### Changed
- The Chart setting of 1.47.0 (As set / Instantaneous / RMS) is removed again; the C/A switch on each chart stays as it was (Nahid, sheet SN 56.9).
- Hover read-out: on an instantaneous (A) chart each voltage and current shows its sample value and its true RMS (RMS Win, as in the value tables) side by side, under Inst and RMS headings. Complex (C) traces, frequency and ROCOF keep one value (sheet SN 56.9).
- Phones: Scale P / S moved from the folded settings to the bar at the bottom of the screen, next to C1 / C2 and the T1 / T2 times (the times now sit in one row under the buttons).

## [1.47.0] - 2026-12-18

### Added
- Phasor View: a third circle per diagram for C1 − C2 (each phasor at C1 minus the same phasor at C2, vector subtraction, own scale); in print the three circles fit side by side (sheet SN 27.9).
- Fault Analysis, Parallel Line Effect: **From another record…** reads the parallel line's IN from another record (CFG + DAT or CFF) without opening it, lines the two records up by fault inception (extra ms offset possible), resamples it to this record's sample times and adds it as a new analog channel (primary values, that record's CT ratio), chosen as the parallel line IN; kept on refresh and in a saved configuration (sheet SN 29.29).
- Line parameters: a Remarks field (up to 40 characters), exported and imported with the line parameters JSON and shown in the Fault Location summary; a JSON from before 1.47.0 (no remarks) still imports (sheet SN 29.30).
- Header setting Chart: As set (C/A) (default, as before), Instantaneous, or RMS (phasor) on every analog chart; in RMS the hover read-out adds the phasor angle (magnitude ∠ angle). Frequency, ROCOF and other scalar signals stay instantaneous (sheet SN 56.9).
- Units in English, German and Russian, as symbols or words (кВ, А, Гц, Вт, Ом, Volt, Ampere, Kilovolt …); a CFG that is not UTF-8 is read as Windows-1251 when it holds Cyrillic, otherwise Windows-1252 (sheet SN 56.10).

### Changed
- Record information shows the signals changed with Tools → Edit signals with their new name, unit and scale, and counts them (sheet SN 56.4).
- Load Configuration refuses a JSON that is not a configuration saved by the app, or one saved for a record with other channels, and says why (sheet SN 56.8).
- Impedance Analysis, Import RIO: more fault-loop spellings are recognised (L-E, PG, AN, L-L, PP, AB, LLL …) and a zone with no FAULTLOOP is placed by its label, so phase-ground zones stay on the PG plot and phase-phase zones on the PP plot (sheet SN 30.23).

## [1.46.0] - 2026-12-18

### Added
- Header bar: a Canvas order button (same as View → Canvas order…) (sheet SN 44.3, 55.2).
- Canvas order: click a section to select it (lightly highlighted), then move it with ▲ / ▼ (or the arrow keys), or drag it by its handle with the mouse or a finger (sheet SN 55.3).
- Tools → Edit signals…: every analog signal with its original name and unit from the CFG; type a new name, a new unit or a scale factor (default 1). The signal itself is changed, no new trace. A unit prefix works as in a CFG (V → kV multiplies by 1000); a 3-phase group that no longer fits after a unit change is regrouped. Signals used by a calculation (math / scaled / transformed trace, sequence components, summed CTs, AFC source, angle reference) are locked. Kept with the record; a new record starts without them (sheet SN 56.4).
- Header setting Phase Seq: ABC (default) or ACB. Sequence components, fault type detection, RMD, the negative-sequence and long-line location methods and the two-ended methods follow it; kept with the record (sheet SN 56.2).

### Changed
- Phasor, Harmonic and Impedance View: All is lit by default; a signal's button is lit only when it was picked by hand; signals whose chart is hidden are not listed (sheet SN 56.6).
- Ref Angle, Absolute (0°): angles are now read against a sine wave at 0° at the trigger time, as SIGRA shows them (was a cosine at 0° on the record's first sample, about 90° lower). Angles against a signal, impedances, sequence components and fault results are unchanged (sheet SN 56.3, Nahid: match SIGRA).
- AFC Source and Ref Angle lists no longer offer the ROCOF traces (sheet SN 56.5).
- A new record starts without the last record's Impedance Analysis RIO zones and Fault Analysis line parameters (not on refresh, tab switch, or a record opened in the R tab, which shares the local end's line) (sheet SN 56.7).

### Fixed
- With AFC Source set to a signal, every Absolute angle was turned by one sample (360°·f/fs, 18° at 1 kHz, 4.5° at 4 kHz): the reference now starts at 0 on the first sample, as with Fixed (Nominal) (found while checking sheet SN 56.3).
- A CFG with a blank or invalid line frequency made RMS, phasors and harmonics NaN; 50 Hz is now used, with a note (sheet SN 56.1).
- Travelling wave, double-ended: the automatic L / R sync aligns the fault inceptions, which removed the very arrival-time difference the method measures (a 30 km fault read as 62 km). The CFG time stamps are now used for it when both records have them and they agree with the sync within 5 ms (sheet SN 53.4, found with the new simulated local / remote records).
- Travelling wave: a B–C fault has no front in the Clarke alpha mode, so no wave was found; the beta mode is now used where alpha shows none (sheet SN 53.4).

## [1.45.1] - 2026-12-17

### Fixed
Fixes from the independent test report on 1.45.0 (Nahid). Records that opened correctly before open the same way.
- Units mA and mV were read as mega (16 mA showed as 16,000,000 A). A lower-case m is now milli (values in A / V); MA and MV stay mega.
- Missing samples (0x8000 in BINARY, 0x80000000 in BINARY32, a blank or unreadable ASCII value) were plotted as real values (a spike) or as NaN. They are now bridged by a straight line between the samples either side, so RMS, phasors and fault detection carry on through them; a note on opening and a "Missing samples" line in Record information give the count per channel.
- Two analog channels with the same name (e.g. two IA) shared hide / delete / group settings. The second is now shown as "IA (2)", the third "IA (3)".
- COMTRADE 1991 dates with a 4-digit year (12/01/2026) were read day first. 1991 dates are now read month first whatever the year length; a first number above 12 is read as the day (recorders that write dd/mm).
- A CFG that lists fewer channels than it declares, a file that is not a CFG, or an empty DAT stopped with a script error and nothing on screen. A message now says what is wrong (with the CFG line), and the record already open stays open.
- Station and channel names in a CFF that are not plain Latin (e.g. Bengali) showed as garbled characters: the CFG part of a CFF is now read as UTF-8, as the 2013 standard says (a CFF that is not valid UTF-8 is read as before).
- Export: COMTRADE 1991 files now follow the 1991 layout (3-field digital lines, no time-multiplier line). The record's station and device names (were "COMTRADE Export,Analyzer"), each channel's phase and circuit fields and the digital normal state are kept. The CFF data section tag is written "DAT BINARY: <bytes>" with the space.

## [1.45.0] - 2026-12-15

### Added
- View → Canvas order…: move the sections below the analog charts up and down (or back to the default); the page and print follow it, and it is kept with the record (sheet SN 55).

### Changed
- The sections always stand in one order, whatever order they are built or rebuilt in: Time Line, Phasor View, Harmonic View, Impedance Analysis, Travelling Wave (Bewley), Fault Location, Digital Event Chart, Signal Timing, Sequence of Events (or the user's own order). Bewley now comes before Fault Location (sheet SN 44.2).
- Header bar: Group signals, Transformed trace, Scaled trace, Math trace, Sequence components and Adjust trigger time are in the Tools menu only (sheet SN 44.3).
- Print: Harmonic View bars 50 % taller and its table rows 50 % taller; Impedance Analysis table rows 50 % taller; text size unchanged (sheet SN 25.5c, 25.5e).

### Fixed
- The Digital Event Chart could stand before Fault Location after the record type or line parameters changed (the Fault Location section was rebuilt at the end of the page) (sheet SN 44.2).

## [1.44.2] - 2026-12-15

### Fixed
- Phones: with a menu open, a tap on another menu only closed the first one (the phone's pretend mouse-over opened the new menu and the tap then closed it again). A tap now switches straight to the other menu (Nahid).

### Changed
- Phone menus work as in other phone apps: the menu bar stays at the top while scrolling; an open menu dims the page behind it and a tap there closes it without moving a cursor; menus slide in, scroll on their own and show tap feedback; a sideways swipe on an open menu moves to the next / previous menu; the settings icon closes an open menu. Desktop is unchanged.
- Tools → Sum CT currents has its own icon in the menu.

## [1.44.1] - 2026-12-15

### Changed
- Phones: the phone's Back button / gesture no longer leaves the app while a record is open. It closes an open menu or pop-up first, and otherwise asks to go Home with the Home button's own question (Save & Home, Home, Cancel). With no record open, Back works as before. Desktop browsers are unchanged (Nahid).

## [1.44.0] - 2026-12-15

### Changed
- The chart, zoom, touch and Excel libraries (Chart.js 4.6.2, chartjs-plugin-zoom 2.0.1, Hammer.js 2.0.8, SheetJS 0.18.5) are now kept with the app in `lib/` and served from GitHub Pages with it, so the app no longer depends on any CDN, also on a first visit (sheet SN 8, RKS). Unchanged copies from npm; licences in `lib/LICENSES.txt`. The offline cache follows them (cache v2).

## [1.43.1] - 2026-12-14

### Changed
- Phone layout: the row of toolbar icons is hidden to save space; every action is in the menu bar (Nahid). The settings row (Scale, Methodology, AFC source, windows, reference angle) is folded away too and opens from a settings icon at the right end of the menu bar or View → Settings (sheet SN 5, RKS); it folds again after a setting is changed or on a tap elsewhere (Nahid). Desktop is unchanged.

## [1.43.0] - 2026-12-15

### Changed
- Harmonic View table: back to one row per signal with the harmonics in columns, on screen and in print (Nahid: harmonics in columns, analog quantities in rows); the taller rows of 1.42.0 are kept (sheet SN 25.5c).
- Print: frequency and ROCOF charts share a page of their own (never with other charts), with compact value tables (sheet SN 25.5d).
- Frequency and ROCOF value tables: half the height of 1.42.0 (half the chart's default height), and the rows no longer grow when the chart is dragged taller; the chart cannot be dragged shorter than its default 300 px (sheet SN 52.5).

### Fixed
- Autoreclose from the breaker / 79 signals: a close sooner than 100 ms after the breaker opened (e.g. a bouncing breaker-closed contact) was taken as the reclosure, giving dead times like 4 ms. It is now skipped and the next close is used (sheet SN 47.12).

## [1.42.0] - 2026-12-15

### Added
- CT summing also from Fault Analysis, Line Signals: a "CT summing…" button opens the same Sum CT currents dialog over the pop-up, and the new line current is selected in the pop-up at once (sheet SN 29.28).

### Changed
- Fault location results depend only on the Location algorithms (PP / PG): the Loop impedance and the R, X, Z columns of the loop table now show the location loop (k0-compensated for phase-ground, plain for phase-phase) for every impedance method. The pop-up adds the chosen impedance method's value on its own line ("Impedance method"); the R-X diagram still uses the chosen method (sheet SN 29.24).
- Harmonic View table: turned on screen too (one row per quantity, one column per signal and cursor, as in print) with taller rows (sheet SN 25.5c).
- Frequency and ROCOF value tables: rows grow with the chart, so the table is as tall as the chart, also while its height is dragged (no 1.5× limit), and no units in the table (Max / Min and Inst; the chart title has the unit, so small ROCOF values are no longer shown in mHz/s) (sheet SN 51.5, 51.9).

### Fixed
- Autoreclose dead time from the analog signals: a line voltage (or current) that comes back within 100 ms of the line going dead is no longer taken as the reclosure; the search goes on for the real one (sheet SN 47.12).

## [1.41.0] - 2026-12-14

### Added
- Sum CT currents (double breaker), Tools menu (sheet SN 29.28): two 3-phase CT groups are added phase by phase in primary amperes into a new line-current group named by the user (channels name A, B, C, CT ratio = the higher of the two). The input groups are hidden (Views & Visibility shows them again) and Fault Analysis takes the new line current. Help section added.
- Autoreclose dead time from the analog signals (sheet SN 47.12): when there are no 79 / breaker signals, or no breaker-open time, the dead time is taken from the line voltage disappearing (under 20 % of pre-fault) or the line current stopping, to the voltage (over 80 %) or current coming back, with the exact edges from the samples. A fault current again after reclosing is reported as unsuccessful. Shown in the headsup and the event report.

### Changed
- Frequency and ROCOF charts are taller (300 px, was 200 px), and a height you drag is kept when the charts are rebuilt, e.g. when the ROCOF window is changed (sheet SN 51.5, 51.8).
- Harmonic View table: larger text and spacing on screen; in print it is turned (one row per quantity, one column per signal) at 8 pt instead of a 6.5 pt wide table (sheet SN 25.5c).

### Fixed
- Long-line reactance and long-line Takagi ignored the parallel-line mutual coupling, so with a parallel line in service they read up to 22 km long on a 100 km line even with compensation on. They now use the parallel line IN like the lumped methods (found by the SN 29.26 test matrix; now within 0.2 km).
- Two-ended, unsynchronised (Novosel / Girgis): for faults far from the middle (e.g. 80-99 % of the line) it could keep the wrong one of the two distances that fit the magnitude equation (errors up to 76 km on a 100 km line) and Best could pick it. The distance kept is now the one whose angle between the records matches the pre-fault load flow; all such test cases are now within 0.01 km.
- Two-ended: when the remote end saw too small a change to find its own fault window (weak end, fault resistance), the location stopped with "The two fault windows do not overlap". Its phasors are now taken at the local fault times from its whole record, with a note.
- Two-ended fault loop with both-end I2: the phase-ground loop now includes the parallel line IN when mutual compensation is on.
- Printed tables: borders did not join at the corners (rounded corners and the Sequence of Events frame drew a second border). In print, tables now have square corners and one border (sheet SN 34.3).

## [1.40.0] - 2026-12-14

### Added
- Travelling Wave (Bewley lattice) section after the Fault Location (sheet SN 53). Distance along the line across, time after the fault downwards: the waves leaving the fault both ways, their reflections at both buses and their splitting at the fault (reflected and passed on), with the arrivals at each bus marked and listed (time, time from the first wave, path). *Single-ended*: d = v (t2 − t1) / 2, or L − v (t2 − t1) / 2 for a fault in the far half (the half is taken from the impedance result). *Double-ended*: d = (L + v (tL − tR)) / 2 from the first wave at each end, on one clock through the L / R sync. Shown only for records sampled at 20 kHz or more (Nahid: relay records at 1 to 10 kHz are too slow for travelling waves, so the section is not built for them). Drawn automatically from the travelling waves (Clarke alpha current fronts against the pre-fault noise); if no front is found, from the two-ended impedance result or the Fault Analysis distance. Controls: mode, distance (Auto or typed), wave velocity (default 294 km/ms) and time span (2 to 8 line transit times); hide icon; View menu, View presets, print options and Help (? on the section).
- Frequency and ROCOF charts: taller (200 px), no C/A switch, the value table shows only the instantaneous value at C1 / C2 plus the record's maximum and minimum with their times. The ROCOF window list moved from the header onto each ROCOF chart. Frequency and ROCOF traces are no longer offered in the Phasor and Harmonic View.

### Changed
- Phase-phase RMD resistance: RF now follows the Impedance Calculator (IF = 3 (I2a − I2b), turned by the PP compensation angle, full RF added; was RF / 2 with IF = I2a − I2b). Matches the Excel example exactly (ZAB 14.658 + j22.042 Ω) (sheet SN 29).
- Fault location no longer depends on the impedance method: the distance, the main loop and the automatic fault time always use the k0-compensated loop, so k0, kr-kx, RMD and SARC change only the impedance shown (sheet SN 29.24).
- Fault headsup and report: the Autoreclose line is shown only when the autoreclose started or a reclosing happened (no more "not started").
- Tables (Signal Timing, Sequence of Events, Fault Location, Impedance, transformer): cell borders drawn once, so the lines meet cleanly at the corners and edges.

### Fixed
- Negative-sequence Takagi gave a wrong distance for a three-phase fault (no negative-sequence current); plain Takagi is now used for it, with a warning.

## [1.39.2] - 2026-12-13

### Added
- CFG / DAT saved as .txt: the iPhone Files app, mail and chat apps sometimes save the record files as .txt (rec.cfg.txt, rec.txt) or with no extension. Such files are now recognised by their contents (CFG: the channel count line; CFF: its section markers; DAT: the file left over next to the CFG, or ASCII sample lines) and opened as the record. A file that is neither still gives the "not a COMTRADE record" message.

### Fixed
- CFF files with the 2013 section header "--- file type: DAT ASCII ---" or "--- file type: DAT BINARY: n ---" (the standard form, and what the app's own CFF export writes) were refused as "Invalid CFF file format". They now open.

## [1.39.1] - 2026-12-13

### Fixed
- Chart height could not be changed on phones and tablets: the drag handle under each chart only answered a mouse. It now works with touch too, and on phones it shows as a grey grip at the bottom right of each chart (drag up or down). Mouse behaviour on desktop is unchanged. Help and README updated.

## [1.39.0] - 2026-12-13

### Added
- Install as an app on Android, iPhone / iPad and desktop (Progressive Web App): web app manifest, app icons (including the iPhone home-screen icon and an Android adaptive icon), full-screen launch from the home screen, dark status bar. *Help → Install as app* asks to install where the browser allows it (Chrome, Edge, Samsung Internet) and otherwise opens the steps in the guide (Safari: Share → Add to Home Screen).
- Offline use: a service worker keeps the page and its chart, zoom and Excel libraries on the device, so the installed app opens and reads records with no connection. The page is always fetched from the network first when online, so a new upload shows straight away.
- Installed desktop app: a .cfg / .dat / .cff opened with the app is loaded straight away.
- Help: new *Phones & tablets* section (install, offline, opening files on iPhone and Android, touch, where saved files go). README: new section 16, Phones and tablets.

### Fixed
- iPhone and Android greyed out the .cfg, .dat and .cff files in the file picker (phones do not know these types). On phones the picker now lists every file and the app checks the names; the RIO zone picker does the same.
- Picking a file that is not a record (or a .zip) did nothing; it now says why (and to unzip a .zip first).
- On phones the page could become wider than the screen after a record was opened (the Fault Location loop table and the transformer table pushed it out), so the whole page shrank or scrolled sideways. These tables now scroll sideways inside their card. R-X tables wider than a small phone no longer lose their left edge.
- iPhone Safari zoomed the page when an input box got focus; it no longer does (pinch zoom still works).
- Content kept clear of the notch, rounded corners and home bar (safe areas), also with the phone in landscape; pop-ups and menus are sized to the visible screen (dynamic viewport height) instead of the area under the browser bars; text keeps its size when the phone is turned.
- Records kept in the browser for refresh and Recent records are marked as persistent storage on phones, so the phone is less likely to clear them.

## [1.38.0] - 2026-12-12

### Added
- Transformer analysis (SN 46, 48, 49): a Record type switch (Line / Transformer) at the top of Fault Analysis, guessed when the record opens (channel names, or current groups without a voltage group) and kept per tab. For a transformer record the Fault Location section gives way to a Transformer Analysis section: harmonic trend chart (2nd, 5th harmonic and DC offset of each phase in % of the fundamental over the whole record, with the level lines), verdicts and a per-phase table. Checks per current group: inrush (2nd harmonic above its level for 3 cycles with energisation from zero or no voltage dip; phase, peak 2nd harmonic, time for the current to halve), over-excitation (5th harmonic above its level for 5 cycles), fault, and possible CT saturation. Levels (2nd 15 %, 5th 30 %, distortion 20 %) set in Fault Analysis. "C1 here" puts C1 at a verdict and opens the Harmonic View. The differential and restraint values are not recalculated (they come with the relay record).
- CT saturation check for line records too (SN 48): a faulted phase whose distortion (harmonics 2 to 7) passes its level from half a cycle after inception is reported in the headsup and under the Fault Analysis results.
- Fault headsup for transformer records: the transformer verdicts, energisation or inception time and the protection times.
- Autoreclose in the headsup (SN 47.10): dead time from breaker open to the close command, and successful / unsuccessful (79 signals, or a trip after reclosing).
- Record information (SN 51), File menu or Ctrl+I: station, device, COMTRADE version and format, trigger and first-sample time, duration, frequency, sampling, channels, primary or secondary values, CT and VT ratios, and the analog channel list.
- ROCOF (SN 51): a ROCOF trace (Hz/s) for the AFC frequency when AFC follows a signal, and for each frequency (Hz) channel of the record; ROCOF Win in the header sets the window in power cycles (1 to 50, default 5).
- Menu bar additions (SN 45.7): Recent records in File (last 8 records kept in the browser, reopened with one click), View presets (Fault study, Timing, Show everything), a Report menu (event report as an HTML file with record information, headsup, fault analysis, chart pictures and SOE; print; copy the headsup), keyboard shortcuts shown in the menus (Ctrl+O, Ctrl+S, Ctrl+P, Ctrl+I, F1, F2, F8, F9), and Analysis, Transformer analysis.
- About as a pop-up in the Help menu (SN 45.4).

### Changed
- Fault headsup (SN 47): record name and "type detected" line removed; inception as time of day and ms from the trigger; relay trip, CB opening and fault clearing each on their own line; faulty loop shown instead of the loop impedance; the line-parameter note removed; Fault headsup is a View menu entry with a tick (F8). The Fault Analysis button is kept as it was.
- View menu (SN 45.5): switching a section off takes it off the page completely (header too); it stays off after a refresh and is switched on again from the menu.
- Print follows the page (SN 38.2, 45.6): the print dialog ticks match the sections on the page, and changing a tick there shows or takes off that section on the page.
- Menu design (SN 45.2): every menu item shows the icon of its toolbar button in the same colour (other actions a plain outline icon), so the menu and the toolbar read alike.
- Impedance method names (SN 29.9g): phase-phase Traditional Method / Reactance Method (RMD); phase-ground Traditional Method (k0) / Classical Method (kr-kx) / Reactance Method (RMD) / Separate RF Method (SARC). Help describes each.
- RMD phase-phase R (SN 29): R = X·cot φ + RF/2, RF = Im(V·(Z1·I)*) / Im(IF·(Z1·I)*) with IF = I2a − I2b, as the phase-ground loops (half RF because the loop sees half the resistance between the phases). Fault Analysis and Impedance Analysis agree.
- R-X Fit (SN 30.21): the ±100 Ω limit widens to take in the whole of the zones shown, so Fit always shows the full zone boundary.
- Zones icon (SN 44): R-X axes with two nested quadrilateral zones.
- Help updated (menus, shortcuts, record information, ROCOF, headsup, Transformer Analysis, method names, PP RMD).

### Fixed
- Two-ended location came back after Home when only the local record was opened (SN 50): Home now also clears both ends' stored values, and the two-ended calculation needs both records open.

## [1.37.0] - 2026-12-11

### Added
- Menu bar above the toolbar (sheet SN 45): File (open, save configuration, export, print, close), View (show or hide Phasor, Harmonic, Impedance, Fault Location, Digital, Signal Timing, SOE with a tick when shown; signals and groups; reset zoom; theme), Tools (group, transformed, scaled and math traces, sequence components, trigger time, box zoom), Analysis (Fault Analysis, fault summary, zone characteristics, remote record, L/R synchronisation; transformer fault analysis shown as planned) and Help (user guide, calculations, About). Each item runs the same action as its toolbar button; items that need a record are greyed out until one is open. Sticky on desktop; the toolbar, Time Line and pop-ups sit below it.
- L/R synchronisation button (SN 42): disabled until both records are open; green for automatic sync (fault inception or timestamps), amber for a manual offset; a short status pop-up shows the mode and offset whenever the synchronisation result changes.
- Fault summary times (SN 47): relay time (inception to trip signal), CB time (trip to breaker-open signal, or to the end of the fault current, marked *) and fault clearing time in one line; signal names in the tooltips.
- Print layout (SN 25.5): each analog chart prints full width with its value tables side by side underneath; a three-phase group chart gets a page of its own and single-signal charts go two to a page.

### Changed
- RMD phase-ground R (SN 29.9e): R = X·cot φ + RF, with RF = Im(V·(Z1·I)*) / Im(3I2·(Z1·I)*) (I = compensated loop current, fault current always 3I2 as SIGRA). Matches the Impedance Calculator / SIGRA reactance-method values exactly (11.215 + j4.354 Ω on its AN example). Fault Analysis and Impedance Analysis give the same values. Phase-phase RMD R is unchanged (X·cot φ).
- Distance to fault no longer changes with the impedance method (SN 29.24): reactance and impedance-magnitude location, the main loop and the automatic fault time use the compensated loop (k0, or kr/kx when chosen); RMD and SARC change only the impedance shown.
- Mutual coupling (SN 29.22): no more warnings when mutual compensation is on without R0M/X0M, or with a long-line method; the compensation is simply not applied where it does not exist.
- Line parameters panel (SN 29.23) and zone builder settings (SN 30.20): the P/S switch looks like the one in the header, and the switch and icons sit at the right of the panel title.
- Icons in place of button texts (SN 30.20, 32.8, 44): Zones, Settings (gear), Fit and both Table buttons.
- Import and export icons (SN 40): export is the up arrow and import the down arrow everywhere (RIO import/export, Export COMTRADE, SOE export to Excel, line parameters).
- Fault Location C1 / C2 buttons (SN 32.9, 36.8) are shared by the L and R tabs, and the Remote column shows the other end's pre-fault and fault phasors at the same instants (each end keeps a coarse whole-record phasor series for this).
- Help updated for all of the above.

## [1.36.0] - 2026-12-11

### Added
- Automatic fault summary: a card at the top right when a record is opened (not on a refresh or a tab switch). It shows the fault type, inception, clearing and duration, the largest fault current (and IN for ground faults) with the load current, the faulted phase voltage as % of pre-fault, the loop impedance, the distance and Rf estimate once line parameters are entered, and the first trip and breaker-open digital signals (by channel name) timed from inception. Buttons: Fault Analysis (full results) and Copy (as text); × closes it. Not printed.
- Tooltips on the controls that had none: header settings, trace colour and group name, Phasor / Harmonic / Impedance Show chips, harmonic window, every field and button of the Group, Transform, Scale, Math, Sequence, Trigger, Print, Export, Home, Fault Analysis, Zone builder and synchronisation pop-ups (radio and check box labels show the same tip).
- Help: Getting started describes the fault summary.
- About footer at the bottom of the page: version number, release date, Author: Rajnarayan Karmaker, Contributors: Muhammad Nahid Hasan, Muhazzab Al-Amin. The version and date are set in APP_VERSION / APP_RELEASE in index.html. On phones it sits above the cursor bar; not printed.

## [1.35.1] - 2026-12-11

### Fixed
- Fault Analysis, Line parameters: the import and export icons are swapped (import now shows the down arrow, export the up arrow), as Nahid asked.

## [1.35.0] - 2026-12-11

### Added
- Help and user guide inside the app. A **?** button in the header opens the whole guide; a small **?** beside the title of each major panel opens the guide at that panel's part: the first analog chart (charts, cursors and value tables), Time Line, Phasor View, Harmonic View, Impedance Analysis, Fault Location, Digital Event Chart, Signal Timing, Sequence of Events, and the pop-ups (Group Signals, Transform, Scale, Math, Sequence Components, Views & Visibility, Adjust Trigger Time, Print, Export, Zone Characteristics, Local / Remote synchronisation, Fault Analysis with one ? on each of its panels).
- The guide has a table of contents that follows the reading position and covers every header setting and tool button, mouse and touch controls, and the main calculations: RMS and DFT phasors, causal and centred windows, frequency tracking, reference angle, sequence components, harmonics and THD, phase-phase and phase-ground loop impedance with k0, kr/kx and mutual compensation, RMD, SARC, fault inception, clearing and type detection, the single-ended location methods (reactance, impedance, Takagi, modified and negative-sequence Takagi, long line), fault resistance estimate, zone builder and RIO import, and the two-ended methods with the best pick.
- Escape or × closes the guide (it opens over any other pop-up). The ? icons are not printed.

## [1.34.0] - 2026-12-10

### Added
- Fault Analysis and Impedance Analysis: SARC impedance for phase-ground loops (Impedance, phase-ground list). The k0 loop impedance is split into the line part on the line angle (R = X·R1/X1) and the remaining resistance, which is referred to the phase current by |I_comp / I_phase|. It is a real factor, so X (and the reactance distance) stays the same as the k0 loop, and the compensated current includes the parallel line term while mutual compensation is active. Checked against Nahid's Impedance Calculator v3 with these two corrections.

## [1.33.0] - 2026-12-10

### Added
- Two-ended location: three more methods. Synchronised negative sequence (SEL type, complex, least squares), unsynchronised zero sequence (magnitudes, ground faults), and synchronised fault loop with the fault current from both ends (I2L + I2R, Takagi type). The best result is picked automatically: on the line, steadiest over the fault window and closest to the other methods; the zero-sequence method and, when B1 is set, the lumped methods get a small handicap. The Fault Location section shows only one method, chosen from a drop-down that defaults to the best result (kept on refresh and shared by both tabs); the Fault Analysis pop-up still lists all of them, with the best marked ★ (sheet 29.21).
- R with no remote record now shows a home view for the R tab ("Remote End (R): Drop Files Here"): drop or browse the remote CFG and DAT, or press L to go back. The local record is kept as it is (sheet 36.1).

### Changed
- Fault Location tables: "(rms)" removed from the titles, headers capitalised, Local always in the first column and Remote in the second whichever tab is open, the remote end's parallel line IN shown, line parameters with 3 decimals, voltage and current magnitudes with 3 decimals (angles 2, compensation factors 4) (sheet 32).
- Time Line list: offers only the signals whose charts are shown, in the chart order (sheet 31.4).
- Time axes: only the regular ticks are labelled (no labels at the zoom edges), with no decimals unless the tick step needs them, also after the two records are synchronised (sheet 36.6).
- Print options are listed in the order of the canvases on the page (sheet 38).

## [1.32.0] - 2026-12-09

### Added
- Print: Phasor View, Harmonic View, Impedance Analysis and Fault Location can each be left out of the printed report (sheet 38). A section is listed only when the record has it.

### Changed
- When a canvas is hidden (crossed-eye icon or fold), its other header buttons are hidden too; they come back with it (sheet 27/28, 30.19).
- Visibility chips on Phasor and Harmonic View light up for the signals shown, "All" only while every one is shown, and the chips and the Time Line list follow the chart order (sheet 27/28).
- Digital events are no longer in the Visibility list (sheet 37); the digital chart is hidden with its own fold icon.

## [1.31.0] - 2026-12-09

### Changed
- R-X plots, mouse: left-drag zooms to a box, right-drag pans, double-click fits (as the Fit button). The double-click-then-drag box is gone. The wheel still scrolls the page, axis drag still zooms one axis, touch still pans and pinches (sheet 30.15).
- Zone builder: zone names are shown without "(set)", "(below R)" removed, the "Show on R-X" switch removed (zones are always shown), Load angle greyed out while Load R is empty, units no longer overlap their fields (sheet 29.17, 30.17).
- The load characteristic (load R at ±load angle, both sides) is drawn as a dotted line whenever Load R is set, also where it does not cut a zone (sheet 30.17d/e).
- Impedance Analysis header: one trash icon removes the imported RIO zones and hides the zone builder zones (opening Zones shows them again); a new export icon saves the zones shown as a RIO file (zone builder zones, or the imported file as read) (sheet 30.17g/h, 30.18).

## [1.30.0] - 2026-12-09

### Added
- Fault Analysis: RMD impedance for phase-ground with a choice of reference (I2 or I0), and an extra angle for phase-phase and phase-ground RMD; Impedance Analysis uses the same settings, so both give the same loop impedance (sheet 29.9).
- Line parameters export and import as a JSON file (icons in the Line parameters header) (sheet 29.18).
- When the fault type cannot be decided automatically, the result shows a fault type list to choose it (sheet 29.19).
- Fault Location tables, in the order Line parameter summary, Residual compensation, Pre-fault phasors, Fault phasors. With both tabs open, the phasor tables show the other end beside this end, at the same instant through the sync offset (sheet 32).
- Sync: automatic mode now aligns the fault inception of the same phase at both ends (the phase that changes first at the local end), falling back to the CFG timestamps; "Timestamps" and "Manual" are separate choices (sheet 36).

### Changed
- Settings that depend on another one are greyed out while it is off (mutual compensation without a parallel IN, RMD fields while RMD is not chosen) (sheet 29.17).
- Numbers typed as ".5" are shown as "0.5" in every number field (sheet 29.16).
- The Fault Analysis pop-up no longer repeats the residual and phasor tables; they are in the Fault Location section.

## [1.29.0] - 2026-12-09

### Added
- Fault Analysis / Fault Location: Two-ended location table, shown when both the local and remote records are open (sheet 29.9c, 36). Distances are from the local end, from the remote end, in %, and as a range over the overlap of both fault windows. Methods:
  - Synchronised (positive sequence): both ends at the same instant through the sync offset. Uses the distributed line model when B1 is set.
  - Unsynchronised (Novosel / Girgis): magnitudes only, so a clock error between the ends drops out. Also distributed with B1.
  - Negative-sequence (magnitudes): uses the source impedances seen at each end. Not affected by load, zero-sequence mutual coupling or sync error, but not available for three-phase faults.
- Each end keeps a summary of its own Fault Analysis (primary phasors over its fault window, fault time and type), so every end uses its own signals and timing while the line parameters are shared (sheet 29.15). A warning shows when the ends see different fault types or when the fault windows do not overlap.

## [1.28.0] - 2026-12-09

### Added
- Tabbed View (sheet 36): L and R buttons in the header for the local and remote record.
  - R with no remote record opens the file picker, and the record goes into the R tab. Each tab keeps its own record and view settings (groups, charts, sections, Fault Analysis signals and timing), every feature works the same on both, and both are kept on refresh. Home clears both.
  - Switching tabs keeps C1, C2 and the zoom at the same instant, through the sync offset. The Fault Analysis line parameters are shared.
- Sync (⇄ beside L/R): automatic mode uses the CFG trigger timestamps. It falls back to aligning the fault inception when the timestamps put the two inceptions more than 5 ms apart. Manual mode takes an offset in ms (arrow keys nudge it by 0.1 ms, Shift by 1 ms).

### Fixed
- Opening a new CFG + DAT pair while a record is open no longer risks reading the new CFG with the old DAT.

## [1.27.0] - 2026-12-09

### Added
- Fault Analysis location methods (phase-phase and phase-ground lists):
  - Negative-sequence Takagi (I2): Takagi with the negative-sequence part of the loop current as the reference. Not affected by load flow.
  - Long-line reactance and Long-line Takagi: distributed line model with the line charging B1 and B0. Sequence voltages and currents are carried along the line, and the fault is where the loop voltage is in phase with the polarising current. On a synthetic 300 km line, the error at 120 and 200 km falls from 0.35 to 3.3 km to under 0.01 km. Without B1, the line is taken as lumped, and mutual coupling is not modelled in these methods.

## [1.26.0] - 2026-12-08

### Added
- Impedance Analysis: C1 and C2 buttons in the header choose which cursor points and tables are shown on both R-X plots. Both are on by default, one always stays on, and the choice is kept on refresh (sheet 30.1).

## [1.25.0] - 2026-12-08

### Added
- Fault Location section: four tables under the loop table: Residual compensation, Fault phasors, Pre-fault phasors and Line parameter summary (sheet 32).
- Hide icon (crossed eye, open eye to show again) on the Digital Event Chart, Signal Timing and Sequence of Events. Each folds to its header, is not printed while hidden, and is kept on refresh (sheet 33-35).

### Changed
- Digital Event Chart: the hide icon now hides only the chart; Signal Timing and Sequence of Events stay (sheet 33). Show All Digital Events & SOE in the visibility menu works as before.
- Time Line: stays pinned to the end of the Digital Event Chart. When hidden it is no longer pinned and sits in its place after the analog charts (sheet 31).

## [1.24.0] - 2026-12-08

### Added
- Impedance Analysis: Zones button with a zone builder for quadrilateral positive-sequence zones on both R-X plots (sheet 30.17). Each zone has direction, reach in % of the line impedance (from the Fault Analysis line parameters), characteristic angle (default line angle), right resistive reach for PP and PG (left side is half), and top-line tilt. Shared settings: 4th quadrant angle (default 15°), 2nd quadrant angle (default 115°), load R and load angle (load cut-out), and primary or secondary ohms. Defaults: Z1 80 % F, Z2 120 % F, Z3 200 % F, Z4 20 % R. Kept on refresh.
- Zone builder: Export RIO writes the zones as an OMICRON RIO file (LL and LN shapes), which the RIO import reads back (sheet 30.18).

### Changed
- Impedance Analysis: dragging on the R axis zooms R only, and dragging on the X axis zooms X only. Fit brings back the equal R and X scale (sheet 30.15).

## [1.23.0] - 2026-12-08

### Added
- Fault Analysis: RMD impedance (reactance method with fault-angle correction) for phase-phase (I2) and phase-ground (I2 or I0) loops. The loop impedance is taken on the line angle so the fault resistance drops out, and Rf est. still uses the measured loop. Impedance Analysis plots follow the same choice (sheet 29.9b).
- Parallel Line Effect: switch to invert the parallel line IN (sheet 29.14).
- Impedance Analysis: phase-ground loops use the mutual compensation (k0M or krM/kxM with the parallel line IN) while the Fault Analysis mutual switch is on and the IN ratio gate passes, the same as in Fault Analysis (sheet 29.9d).

### Changed
- Auto fault type: ground faults now use the I0 and I2 change (sector check with the phase current changes). This fixes two-phase-to-ground faults with high fault resistance that were read as phase-phase. 40 of 40 synthetic cases (all 10 types, 0 to 50 Ω) are correct, up from 37 (sheet 29.6).
- "Modified Takagi" no longer says "ground faults". "Impedance, phase-ground" fits on one line (sheet 29.12, 29.13).

### Fixed
- Fault Analysis pop-up no longer changes size when the mutual compensation switch is toggled (sheet 29.11).

## [1.22.0] - 2026-12-08

### Added
- Phasor View: crossed-eye hide icon on the section and on each phasor diagram (sheet 27.6).
- Harmonic View: C1 and C2 buttons again. C1 is on by default, C2 can be on alone or with C1, and one always stays on (sheet 28.1).

## [1.21.3] - 2026-12-07

### Added
- Time Line: hide icon (crossed eye) beside the signal drop-down. It folds the chart away and leaves the slim pinned header, and the eye icon shows it again. Kept on refresh.

## [1.21.2] - 2026-12-07

### Fixed
- Impedance Analysis: zone lines no longer disappear at strong zoom. Lines are clipped to the visible area before drawing, because the 10 kΩ ends of open shapes became pixel positions the canvas would not draw.

### Changed
- Impedance Analysis: Fit (and the automatic range) is centred on R = 0, X = 0 and is wide enough for everything shown.

## [1.21.1] - 2026-12-07

### Fixed
- Impedance Analysis zoom: after a normal double-click, the next drag (within 3 s) draws the zoom box. Keeping the second click pressed and dragging also still works.

### Added
- Impedance Analysis: drag on the R or X axis to zoom (right / up zooms in, left / down zooms out). R and X zoom together, so the scale stays equal, and a hint shows on hover.

## [1.21.0] - 2026-12-07

### Added
- Axis zoom on the time charts (desktop mouse): hovering the time axis or the value axis shows a hint, and dragging there zooms that axis only.
  - Time axis: drag right to zoom in, left to zoom out. All charts follow.
  - Value axis: drag up to zoom in, down to zoom out. Only that chart changes.
  - A double-click on the axis resets it.
- Impedance Analysis: double-click and drag on an R-X plot to zoom to a box (R and X keep the same scale). The Fit button (icon) puts the automatic range back.
- Impedance Analysis: a RIO file dropped on the page is imported. The import dialog opens in the folder of the open record where the browser allows it (Chrome, Edge).
- Impedance Analysis: hide icon on each R-X chart, next to its Table button.

### Changed
- Impedance Analysis: import and remove RIO are icon buttons, and the file name is shown in their tooltips instead of the header and the notes.
- Impedance Analysis: the V / I lists and the k0 fields are removed. The voltage and current groups and the residual compensation (k0, or kr/kx when chosen) come from Fault Analysis (Line Signals, line parameters and the phase-ground impedance choice). With no line parameters the ground loops use V / I.
- Impedance Analysis: the section Hide button is an icon.
- Impedance Analysis: a legend entry switches off everything with that name: a loop together with its C1/C2 points, or a zone with all its parts (for example both sides of LOAD). Switched-off entries are left out of Fit and are kept on refresh.
- Impedance Analysis: the mouse wheel scrolls the page instead of zooming (pinch zoom stays on touch screens).
- Impedance Analysis: the k0 and Zones notes under the tables are removed.

### Fixed
- Impedance Analysis: the R-X range is written to the chart's live options, so a box zoom (and Fit after zoom or pan) always applies.

## [1.20.0] - 2026-12-07

### Added
- Fault Location section on the main page, after Impedance Analysis: fault type, distance, distance range, loop impedance, fault timing (inception, clearing, duration, fault and pre-fault times, mutual status), a chart of the distance over the fault window with the fault time marked, and the loop table. Buttons: C1 takes the pre-fault time from cursor C1, C2 takes the fault time from cursor C2 (both off by default: automatic timing), Settings opens the Fault Analysis pop-up, and a hide icon.
- Fault timing: inception and clearing are found from the currents. Auto fault time is the steadiest part of the fault window, and auto pre-fault is one cycle before inception. Distance range = 10th to 90th percentile of the distance over the fault window.
- Fault Analysis: Parallel Line Effect panel with the parallel line IN, a mutual compensation switch, and a minimum IN / IN parallel ratio (80 % by default). Compensation is blocked automatically when the actual ratio is below the setting.

### Changed
- Fault Analysis pop-up is regrouped into Line Signals, Fault Timing (fault type, fault at Auto/C1/C2, new pre-fault at Auto/record start/C1/C2), Parallel Line Effect, Algorithms and Line parameters.
- Fault Analysis results are live: they follow every input, selection and cursor move. The Calculate button is removed.
- Fault Analysis: the phase-ground impedance list keeps k0 and kr/kx only. Uncompensated and the parallel-line entries are removed, since the Parallel Line Effect panel now controls the mutual compensation.
- Auto fault type uses the superimposed phase-to-phase current changes and the residual current change, with the zero-sequence voltage as a check. Tested correct on AG, BC, BCG, ABC, CG with 10 Ω Rf, and CA synthetic faults, and on the Haripur AB record.

### Fixed
- Fault Analysis: clicking a row label no longer opens its drop-down list; only a click on the list does.

## [1.19.1] - 2026-12-07

### Changed
- Harmonic View: the Table button sits on the title row beside the hide icon, both the same height.
- Harmonic View: works at C1 only; the C1/C2 buttons, the Cursor column and the C1 labels are removed.

## [1.19.0] - 2026-12-07

### Added
- Harmonic View: a hide icon (crossed eye) on each bar chart takes that chart out of the Show selection; the Show buttons bring it back.
- Harmonic View: each bar chart's height can be dragged at its bottom edge (kept on refresh).

### Changed
- Harmonic View: the Table button shows the table in its own space under the bar chart instead of over it (kept on refresh). Rows and columns are swapped: one row per signal and cursor, columns Fund, DC %, THD %, I2/I1 %, Fund %, H2 % ... (scrolls sideways when wide). Print shows it under the bars too.
- Harmonic View: the section Hide/Show button is a crossed-eye / eye icon.

### Fixed
- Harmonic View on phones: the bar charts use their full 230 px height (they were shrinking to 150 px).

## [1.18.1] - 2026-12-07

### Changed
- Impedance Analysis: the C1 and C2 tables sit side by side under each plot, and both cursors are always marked on the R-X plots; the C1/C2 buttons are removed.

## [1.18.0] - 2026-12-07

### Added
- Time Line: one shared time chart after the analog charts, with the C1 and C2 cursors. It stays pinned at the top of the window while the Phasor, Harmonic and Impedance sections scroll by, and scrolls away at the digital chart. Click, drag, zoom and pan work as on the analog charts. A drop-down picks the signal or group shown (kept on refresh).

### Changed
- Phasor View and Harmonic View cards no longer have their own time line; the shared Time Line replaces them (it is not printed).
- Impedance Analysis: the C1 slider is removed; C1 and C2 are set on the Time Line (C1/C2 buttons still choose which points and table rows are shown).

## [1.17.1] - 2026-12-07

### Changed
- Impedance Analysis: the C1 slider now sits above both the Phase-Phase and the Phase-Ground plot (they move together).
- Impedance Analysis: the R-X plots are limited to ±100 Ω.
- Impedance Analysis: R and X always use the same Ω per pixel (after Fit, zoom, pan and resizing), so circles and angles are not squeezed.

## [1.17.0] - 2026-12-07

### Added
- Impedance Analysis: a C1 slider under the Show buttons moves C1 through the record (drag, or the arrow keys once it has focus); the R-X points, the tables and every other chart follow. The plots keep their range while sliding; Fit returns to the automatic range.

### Changed
- Impedance Analysis: the R-X plots are limited to ±300 Ω (automatic range and zoom), and the value table sits in the middle under each plot.

## [1.16.0] - 2026-12-06

### Added
- Fault Analysis button (red, lightning icon) in the header opens a pop-up for one-ended fault location at C1 (or C2):
  - Signals: three-phase line voltage and line current groups, and an optional parallel-line neutral current channel.
  - Line parameters per km (length; R1, X1, B1; R0, X0, B0; mutual R0M, X0M), entered in primary or secondary ohms and converted with the VT/CT ratio of the chosen channels to the ohms shown by the P/S switch. B is stored for later use.
  - Fault type: Auto (from the superimposed phase currents and the residual current against the first full cycle of the record) or chosen from AG ... ABC.
  - Location algorithms (phase-phase and phase-ground lists): reactance, impedance magnitude, Takagi, modified Takagi (ground faults).
  - Impedance algorithms for phase-ground loops: uncompensated, k0, k0 + k0M (parallel line), kr/kx (RE/RL, XE/XL), kr/kx + krM/kxM.
  - Calculate shows the fault type, distance (km and % of the line, flagged when outside the line), loop impedance, a table of every faulted loop (R, X, Z, distance, estimated fault resistance), the residual compensation factors k0, k0M, kr, kx, krM, kxM worked out from the line parameters, and the phase currents and voltages at the fault.
  - The settings are kept after a refresh and in a saved configuration.

## [1.15.1] - 2026-12-06

### Fixed
- RIO import, checked against a SIPROTEC 5 (7SA87) RIO file: zones with AUTOCLOSE NO (such as load encroachment) are drawn as open shapes running off the plot instead of being closed back to the origin; TYPE NONTRIPPING zones are dashed and TRIPPING zones solid; labels without quotes are read.
- RIO zones are in secondary ohms (unless IMPPRIM YES). They are now converted to primary ohms with the VT and CT ratios from the file (VPRIM-LL / VNOM and IPRIM / INOM) when the P/S switch is on P, so they line up with the measured impedances.
- Zones with the same label (for example the two LOAD sectors) share one colour and one legend entry. Far ends of open zones are left out when fitting the plot.

## [1.15.0] - 2026-12-06

### Added
- Impedance Analysis: C1 and C2 buttons in the header choose which cursor points are marked on the R-X plots and listed in the tables. C1 is on by default; C2 alone or both can be chosen, and the last one on cannot be switched off.
- Impedance Analysis: an Import RIO button reads an OMICRON RIO file and draws its active distance zones on the R-X plots, phase-ground zones (FAULTLOOP LN) on the Phase-Ground plot, phase-phase zones (LL) on the Phase-Phase plot and the rest on both. Zone shapes from LINE, LINEP, ARC, ARCP, CIRCLE, MHO and LENS elements are drawn; trip zones solid, other zones dashed. The file name button removes the zones. The zones are kept after a refresh.
- Impedance Analysis: each diagram has a drag handle at its bottom to make it taller or shorter, and a Table button to show or hide its table (shown by default). Both are kept after a refresh.

### Changed
- Impedance Analysis: the time lines inside the cards are removed; the locus follows the time range shown on the analog charts.
- Impedance Analysis: the R-X plot uses the full width of the card, with the same ohms per pixel on both axes, and fits to the cursor points, the zones and the origin. Load in the resistive region is no longer squeezed.
- Impedance Analysis: the table lists C1 and C2 one under the other (a block of three loops per cursor) instead of side by side, and units are shown as Ω without pri/sec.

## [1.14.0] - 2026-12-06

### Added
- Phasor View: a drag handle under the two circles of each diagram makes them bigger or smaller (desktop). Each diagram keeps its own size after a refresh.
- Harmonic View: C1 and C2 buttons in the header choose which cursor the bars, THD line and table show. C1 is on by default; C2 alone or both can be chosen, and the last one on cannot be switched off. The choice is kept after a refresh.
- Harmonic View: a Table button on each card shows the harmonic table over the bar chart, inside the card (press again to hide it). The time line above stays usable while it is open, and the table updates as C1 and C2 are moved.

### Changed
- Phasor View: the magnitude and angle lines under each circle are centred.
- Harmonic View: the bar chart uses the full width of the card, and the THD of each signal is shown in a line above it. On screen the table is shown with the Table button; print still shows it beside the bars.

## [1.13.0] - 2026-12-06

### Added
- Impedance Analysis: a new section after Harmonic View with two cards, Phase-Phase (loops AB, BC, CA: Z = (Va − Vb) / (Ia − Ib)) and Phase-Ground (loops AG, BG, CG: Z = Va / (Ia + k0·IN), IN = IA + IB + IC). Each card has an R-X plot with the impedance locus of its three loops over the time range shown on its time line, C1 (circle) and C2 (diamond) points, and a table of Z, θ, R and X for each loop at C1 and C2. Impedances use the fundamental phasors from the FFT window, methodology and frequency source in the top bar, and are in primary or secondary ohms following the P/S switch.
- Impedance Analysis header: V and I selects pick the three-phase voltage and current groups (the first ones found by default); k0 magnitude and angle set the residual compensation for the phase-ground loops (default 0, which gives Z = V / I).
- The R-X plot zooms with the mouse wheel or pinch and pans by dragging; Fit returns it to the C1 and C2 points. Like the other analysis sections it has Show buttons, Hide/Show and its own time lines with C1/C2, and it prints. Its settings are kept after a refresh and in a saved configuration.

### Fixed
- Phasor View and Harmonic View: the Show selection is now also kept after a refresh.

## [1.12.0] - 2026-12-06

### Added
- Harmonic View: a new section after Phasor View. For each chart it shows a bar chart of DC and harmonics 2 to 31 as % of the fundamental at C1 (solid) and C2 (lighter), and a table with the fundamental value, DC %, THD %, I2/I1 %, Fund % (100%) and each harmonic % for C1 and C2. Harmonics are measured over a window of 1, 2, 4 or 10 cycles (Window select, default 2), using the same Relay (Causal) or Centred methodology as the rest of the page. Like Phasor View it has Show buttons, its own time line per chart with C1/C2 cursors, and it prints. The table header (signal names and C1/C2) stays in view while the table is scrolled. Calculated (complex) channels are left out. Angles of individual harmonics are not shown.
- Phasor View and Harmonic View: a Hide/Show button at the right of each section header folds the section down to its title. Hidden sections are skipped in print. The hidden state, the Show selection and the harmonic window are kept after a refresh and in a saved configuration.

## [1.11.0] - 2026-12-06

### Added
- Phasor View: a new section after the analog charts showing the fundamental phasors at C1 and C2, one diagram per row. Each diagram has a C1 circle and a C2 circle side by side, drawn to the same scale with rings at 50% and 100% of its largest phasor, and lists each phasor's magnitude and angle underneath. A three-phase group shows all three phasors in one circle; each single signal has its own. It follows the reference angle, matches the theme and prints.
- Phasor View: a row of Show buttons picks which signals or signal groups to display. Any number can be switched on at once; All shows every chart.
- Phasor View: each diagram has its own time line above it, like the analog charts, showing its signals with the C1 and C2 cursors. Cursors are set, dragged and zoomed there exactly as on the analog charts and stay in step with every other chart. Each circle is labelled with its cursor and time (for example C1 · 20.000 ms).
- Chart order: each analog and group chart has a grip (⠿) at the left of its header. Drag it up or down to put the charts in any order; the page scrolls when the grip is held near the top or bottom. The order is kept after a refresh, a settings change and in a saved configuration, and the Phasor View and print follow it. Phasor View, the digital chart, Signal Timing and Sequence of Events stay in their place below.

## [1.10.3] - 2026-12-04

### Added
- Value tables beside analog charts: a C1−C2 column. Instantaneous and RMS values are subtracted as numbers. The fundamental phasors are subtracted as vectors, so Fund Mag and Phase Ang show the size and angle of the difference phasor (for example 1.2 kA∠−118.65° − 12 kA∠−118.65° = 10.8 kA∠61.35°). For calculated (complex) channels, Mag and Angle are the vector difference and Real and Imag the differences of the parts. The angle shows -- when the difference is zero.
- Analog and digital charts: a permanent black dashed vertical line (light grey on the dark theme, so it stays visible) marks the trigger time (relative time 0). It stays in place on every chart, under the C1 and C2 cursors.
- Desktop: resting the mouse on the trigger line shows the absolute trigger time (date and time from the record) at the bottom of the line.

### Changed
- Reference angle: when an analog channel is chosen, every angle at both cursors is now measured from that channel's angle at C1. The reference channel shows 0° at C1, and at C2 it shows how far it has turned since C1. (Before, C2 angles were measured from the reference channel at C2.) Angles no longer show as -0.00°.
- Export COMTRADE: the exported files take the name of the loaded record (for example FAULT01.cfg and FAULT01.dat, or FAULT01.cff) instead of export.cfg / export.dat.
- Value tables: column widths rebalanced for four columns (Parameter a little narrower, the value columns equal).
- Print: the Digital Event Chart is no longer squeezed onto one page. Each page is filled with as many signals as fit (about 31), and only the rest go on to the next page, so a chart of up to about 31 signals prints on one page. Every page has its own time axis, cursors and trigger line, with names beside the middle of their traces. The pages are drawn as canvases, ready at once, so they are in place when the browser prints.
- Print: Signal Timing and Sequence of Events use smaller text (7.5 pt) with tighter rows and columns, so more rows fit on each page.

### Fixed
- Sequence of Events: the table's frame now ends after the C2 column instead of stretching across the whole width with an empty area.
- Print: a blank page no longer appears after the Digital Event Chart. Each digital page is now sized to fit the page.
- Dragging a chart taller: table rows (headings included) now grow with the chart's plot area and fill the extra room, instead of falling behind it. In a group, rows no longer push the chart taller than the drag. Each new drag no longer makes the chart jump 5 px.

## [1.10.2] - 2026-12-04

### Changed
- Desktop: the value shown when the mouse rests near a curve is now a small box with several lines. The time is on the first line, in larger bold text, followed by one line for each signal on the chart, with its colour, name, value and unit. That's two lines for a single-signal chart and four for a three-signal group. The signal closest to the mouse is highlighted and marked with a dot on its curve.

### Added
- Digital Event Chart: clicking a signal's name or its trace selects it. Its line is drawn thick and its name is bold and in its own colour. The other signals are unchanged. Clicking the selected name again, or clicking anywhere outside the chart, clears the selection. Clicking a name no longer moves a cursor.
- The selected digital signal is also highlighted and shown in bold in Signal Timing, and its first event is selected in Sequence of Events, as if that row had been clicked, so the relative times count from it. Clearing the selection clears both.

### Removed
- Desktop: the button that moved the digital signal names to the left. Names stay on the right, lined up with the analog charts, and resting the mouse on a name still shows it in full.

## [1.10.1] - 2026-12-03

### Fixed
- Value tables: the Parameter heading is now shaded like the C1 and C2 headings.
- Desktop: dragging a chart taller makes the rows of its value table taller too, in proportion, up to one and a half times their normal height. The chart itself can keep growing.
- A cursor can no longer be dragged or clicked outside the chart area. It stops at the edge of the visible time range, and never goes before the start or after the end of the record.

### Changed
- Desktop top bar: all controls are now the same height and sit on one line, and the setting boxes, buttons, T1, T2 and ΔT use the same font and text size.

### Added
- T1 and T2 in the top bar can be typed in: click the time, type a new one and press Enter (Escape cancels). The T1 and T2 times are shown in boxes. A time before the start or after the end of the record is set to the start or end.

## [1.10.0] - 2026-12-03

### Added
- Desktop: a names button on the Digital Event Chart switches the signal names between the right (lined up with the analog charts, long names shortened) and the left (full names). The choice is kept when the page is refreshed.
- Desktop: resting the mouse on a digital signal name shows the full name.

## [1.9.1] - 2026-12-03

### Fixed
- Phones held sideways now get the phone layout. Wider phones in landscape were getting the desktop layout before.
- On phones, an up or down swipe over a chart, including over the digital signal names, always scrolls the page and no longer pans the chart. Only a sideways swipe pans.

## [1.9.0] - 2026-12-03

### Changed
- Desktop: the Digital Event Chart shows signal names on the right, in the same column as the analog value tables, so its time axis lines up exactly with the analog charts above and the cursors and zoom window fall in the same place. Long names are shortened from the front to fit. Phones and printouts keep the names on the left.

## [1.8.2] - 2026-12-03

### Fixed
- Signal Timing and Sequence of Events now use the same text style: times, timestamps and signal names in the same fixed-width font at the same size, so the two tables match.

## [1.8.1] - 2026-12-03

### Fixed
- Print: each analog or group chart is now drawn to end level with the value tables beside it, and is sized for the printed page so its text stays readable. Rows whose tables are too tall for one page keep the previous layout.

## [1.8.0] - 2026-12-03

### Added
- Opens DAT files in the COMTRADE 2013 BINARY32 (32-bit) and FLOAT32 formats.
- Records with several sample rates, or timed only by the DAT timestamps, now get a correct time axis. They are shown on one even time grid at the highest rate.

### Fixed
- COMTRADE 1991 dates (mm/dd/yy) are read correctly, and 1991 exports write dates in that format.
- 2013 exports now include the time-zone and time-quality lines. The record's own values are kept when it has them.
- Channel, signal and group names from the file are shown as plain text and can no longer be read as HTML.

### Changed
- Changing a setting is much faster on large records. The file is decoded once instead of on every change, and the phasor calculation no longer slows down with longer windows (a 200,000-sample record went from about 12 s to under 0.5 s per change, with identical results).

## [1.7.1] - 2026-12-02

### Fixed
- Chart.js is now loaded at a fixed version (4.6.2) instead of "latest", so a future Chart.js release can't change or break the charts without warning.

## [1.7.0] - 2026-12-02

### Added
- Desktop: rest the mouse on an analog chart and the curve nearest to it shows its value, unit and time, with a dot on the curve.
- Desktop: setting, hovering on or dragging a time cursor shows its time in a label at the bottom of the cursor line.

## [1.6.0] - 2026-12-02

### Changed
- Desktop charts: left-click and drag zooms to the dragged area, and right-click and drag pans the charts. A plain left or right click still sets C1 or C2. To move a cursor by dragging, press on its line; the mouse pointer changes to a sideways arrow there.
- The Box Zoom button is no longer shown on desktop. Phones keep it, along with touch panning and pinch zoom.

## [1.5.0] - 2026-12-02

### Changed
- Value tables beside analog and complex charts are more compact: shorter rows, smaller text and shading on every second row, like the other tables.
- Table text and the C1/C2 headings use colours that stay readable in both dark and light themes.
- Numbers in the value tables and signal names in Signal Timing now match the size of the text around them.
- Sequence of Events: clicking a row highlights only that row, not every event with the same time.
- Phone view: value tables are hidden until you tap the table button on that chart, so the charts follow one after another.

### Added
- Signal Timing: a **Δt (ms)** column after each pair of event columns shows the time between the two events.

## [1.4.0] - 2026-12-02

### Added
- Vertical axis labels on analog and complex charts, chosen from the signal's unit, for example "Current (A/kA)" or "Voltage (V/kV)". When the type can't be identified, only the unit is shown in brackets.

### Changed
- Math traces: for `*` and `/`, the Result Unit field starts blank. If it is left empty, a pop-up asks for the unit instead of using "calc".
- Arrow keys and other editing keys now work normally in every text field.

## [1.3.0] - 2026-12-02

### Added
- Phone-friendly layout for screens up to 768px wide; the desktop view is unchanged.
  - Settings in a three-column grid, larger tool buttons, and an upload box and pop-ups that fit the screen.
  - Each chart sits above its values, with a bottom bar showing T1, T2 and ΔT and a C1/C2 switch for which cursor a tap moves.
  - Swipe up and down to scroll, swipe sideways to pan a chart, and pinch to zoom.

## [1.2.0] - 2026-12-01

### Fixed
- Printing no longer produces blank or nearly blank pages.
- 3-phase power used the wrong current for phase B.
- Math traces, groups and the reference angle now keep pointing at the right signals after signals are deleted.
- Sequence of Events absolute times could be off by one second.
- Export timestamps were wrong, and very long records could crash the export.
- Signal Timing and Sequence of Events now appear correctly after hiding and showing digital signals.
- A group can no longer contain the same signal twice.

## [1.1.0] - 2026-12-01

### Added
- The open record is kept when the browser page is refreshed. Closing and reopening the browser starts on the upload page.
- **Home** button (replaces Close Record) returns to the upload page, with a pop-up in the app's own style.
- **Save & Go Home** option in the Home pop-up.
- Escape closes any open pop-up.
- In Chrome and Edge, the save dialog opens in the folder the record came from.

## [1.0.0]

- The version before these changes.
