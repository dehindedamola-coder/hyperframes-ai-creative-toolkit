# HyperFrames AI Creative Toolkit

An agent-oriented toolkit for creating editable captions and motion graphics in HyperFrames projects.

The goal is to help AI coding agents turn a video, transcript, and creative brief into a coherent, editable HyperFrames composition—with repeatable design rules and a visual quality-control workflow.

> **Status: early scaffold.** This repository is a starting point, not a finished caption engine or motion-graphics library. Features described as planned are not yet implemented.

## What this project is

- An **AI-agent toolkit**, not a standalone video editor.
- Designed to be usable by Antigravity, Claude Code, and other agents that can read repository instructions and edit project files.
- Focused initially on captions and motion graphics.
- Intended to produce editable HyperFrames compositions rather than flattened video-only output.

## Planned workflow

1. Read the creative brief and inspect the supplied video.
2. Obtain or generate a transcript with word-level timing.
3. Plan caption groups and visual treatments.
4. Generate captions and motion graphics using reusable patterns.
5. Integrate the output into the HyperFrames project.
6. Preview representative frames, identify collisions and timing problems, and revise.
7. Run the HyperFrames checks and render.

For transcripts without timestamps, an agent must obtain timing from audio transcription/alignment before claiming that captions are synchronised. Guessing timings from plain text is not sufficient.

## Repository map

```text
skills/
  hyperframes-creative/
    SKILL.md
    references/
engines/
  captions/
    README.md
    caption-engine.js
    caption-styles.css
    examples/
  motion-graphics/
    README.md
    scene-templates/
    information-cards/
    comparisons/
    timelines/
    presenter-overlays/
design-systems/
  cinematic/
  minimal/
  editorial/
  tech-review/
templates/
  talking-head/
  product-review/
  educational/
  documentary/
examples/
tests/
```

## Getting started

1. Open this repository in your AI coding agent.
2. Ask the agent to read `AGENTS.md` and `skills/hyperframes-creative/SKILL.md`.
3. Provide a HyperFrames project, source video, transcript, and creative brief.
4. Ask the agent to plan before editing, then preview and validate its work.

The caption module currently contains a small, dependency-free JavaScript foundation and example data. It is not yet wired into a complete HyperFrames composition.

## Development

Requirements:
- Node.js 18 or newer for the starter tests.
- A HyperFrames project and the HyperFrames CLI for end-to-end integration tests.

Run the starter tests:

```bash
npm test
```

## Design principles

- **Presenter-aware:** never assume the bottom of the frame is always safe for captions or overlays.
- **Editable:** preserve HTML, CSS, SVG, and GSAP structures in the HyperFrames project.
- **Data-driven:** separate content/timing data from rendering and animation logic.
- **Deterministic:** do not introduce random or time-dependent layout decisions.
- **Validated:** detect invalid timestamps, zero/negative durations, and conflicting schedules.
- **Agent-neutral:** keep core guidance useful across coding agents.

## Current limitations

- No automatic speech recognition or forced alignment is included.
- Presenter detection and automatic safe-zone estimation are planned, not implemented.
- Motion-graphics directories are scaffolding for future reusable components.
- HyperFrames compatibility must be tested against the version used by each example project.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Do not submit client footage, private project state, copyrighted music/SFX, or assets without redistribution rights.

## License

The project is currently marked as **MIT** in the included LICENSE file. Review and confirm the licensing choice before making the repository public.
