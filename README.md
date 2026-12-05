# VICE13TH LABS

**Independent systems engineering. Observable software, explicit evidence, and visible limits.**

VICE13TH LABS is an independent engineering portfolio spanning sensing, orbital mechanics, embedded simulation, computational imaging, media acquisition and network integrity. The public site is the project's visual index; this repository hosts the site and portfolio-facing documentation.

- **Live portfolio:** https://vice13th.github.io/Vicelabs/
- **Horizon Observatory 2 source:** https://github.com/Vice13th/Horizon
- **Horizon project history:** https://github.com/Vice13th/Horizon/blob/feature/horizon-observatory-source-2026-12-05/docs/PROJECT_HISTORY.md

## Project constellation

### Public source repositories

| Project | Domain | What it is |
| --- | --- | --- |
| [Horizon Observatory 2](https://github.com/Vice13th/Horizon) | Observation and orbital systems | Android observatory for GNSS measurements, orbital geometry, evidence-preserving sessions and experimental analysis. Alpha engineering snapshot. |
| [QUANTA](https://github.com/Vice13th/QUANTA) | Computational physics | Classical one-dimensional wave-packet simulation running on Arduino UNO hardware; not a quantum computer. |
| [LumenForge](https://github.com/Vice13th/Lumenforge) | Computational imaging | Desktop image-editing and colour workflow tools. |
| [GrabIt](https://github.com/Vice13th/Grabit) | Media acquisition | Modular media acquisition workstation with routing and observable execution state. |

### Private projects

The portfolio also presents BlackVeil and Cognisphere as private projects. Their source is not published from this repository.

## Engineering principles

- **Evidence before inference:** measurements, derived estimates and interpretation stay distinguishable.
- **Provenance is part of the system:** preserve where data came from, when it was observed and how it was transformed.
- **Failure boundaries stay visible:** missing hardware, unverified mappings and incomplete validation are stated rather than hidden.
- **Documentation follows the source:** dated history, test scope, known limitations and license information belong beside the code they describe.

## Repository layout

The live portfolio is available at the URL above. The `gh-pages` branch contains the deployed landing-page source and visual assets; the `main` branch carries repository-facing documentation.

## Current Horizon status

Horizon Observatory 2 is an alpha engineering snapshot (`2.0.0-alpha.1`). The 2026-12-05 project record documents ESP32 firmware flash/read-back and PC-side UART checks, alongside Android installation and launch. Direct phone-to-board OTG acceptance remains open, and automatic USB-attach launch is not implemented. A passing build or board-side test must not be presented as complete phone/board acceptance or scientific qualification.

## Portfolio language

Use “experimental”, “alpha”, “tested on the stated path”, and “acceptance pending” where those descriptions match the evidence. Do not describe a debug APK as a production release, a classical wave simulation as a quantum computer, or an algorithm reference test as real-world accuracy validation.
