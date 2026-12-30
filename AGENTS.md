# Instructions for AI coding agents

## Mission

Help build an agent-oriented toolkit for producing editable captions and motion graphics in HyperFrames. This repository is an early scaffold. Do not claim planned functionality exists.

## First steps

1. Read `README.md`.
2. Read `skills/hyperframes-creative/SKILL.md` and relevant references.
3. Inspect the target HyperFrames project before editing.
4. Identify the HyperFrames version and follow that project's actual conventions.
5. Present a concise plan before making broad structural changes.

## Safety and project boundaries

- Never overwrite, move, or delete the user's source project or media unless explicitly asked.
- Work in a separate output folder or branch.
- Do not copy client footage, private project state, licensed music, sound effects, fonts, or other restricted assets into this repository.
- Do not publish, push, create releases, or change remote repository settings without explicit permission.
- Do not invent transcript words, timestamps, product specifications, or creative approvals.

## HyperFrames workflow

- Inspect the target project's `AGENTS.md`, `CLAUDE.md`, package configuration, and composition structure where present.
- Follow the installed HyperFrames skill/documentation for the exact project and CLI version. Do not assume CLI commands remain unchanged across versions.
- Preserve the project's composition dimensions, media references, timing conventions, and timeline registration patterns.
- Timed visual elements should use the conventions required by the target HyperFrames version.
- Use deterministic values. Avoid `Date.now()`, `Math.random()`, and runtime network requests in rendered composition logic unless the project explicitly requires them.
- After changes, run the target project's supported HyperFrames check command.
- Preview and inspect representative frames across the timeline. A successful check is not proof that the design looks correct.
- Fix visible overlap, clipping, unsafe positioning, and timing conflicts before declaring the work complete.

## Caption requirements

- Prefer structured caption data over manually duplicated HTML and GSAP instructions.
- Support word-level timing when supplied.
- For a transcript without timestamps, obtain audio transcription/alignment first; never fabricate precise word timings.
- Validate finite numeric timestamps, `end > start`, valid word timing order, and sensible phrase durations.
- Make typography, colours, animation, and positioning configurable.
- Do not assume the lower third is safe. Consider presenter position, graphics, subtitles, platform UI, and important visual content.
- Avoid contradictory entrance/exit instructions and overlapping word-highlight schedules.

## Motion-graphics requirements

- Build reusable, content-neutral components.
- Separate content from presentation.
- Keep visual hierarchy clear and avoid covering faces or important subject matter.
- Use responsive/safe-area-aware placement where practical.
- Keep animations deterministic and synchronised to the composition timeline.

## Quality and reporting

- State exactly what was changed and what was tested.
- Distinguish unit tests from actual HyperFrames preview/render validation.
- Report unverified assumptions and remaining limitations.
- Never say a render or preview succeeded unless it was actually run and inspected.
