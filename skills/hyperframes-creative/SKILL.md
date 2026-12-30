---
name: hyperframes-creative
description: Plan, generate, and quality-check editable captions and motion graphics in HyperFrames projects.
---

# HyperFrames Creative Skill

Use this skill when creating or revising captions, overlays, titles, information graphics, comparisons, timelines, or presenter-aware motion graphics in a HyperFrames project.

## Required workflow

1. Inspect the target project and read its own agent instructions.
2. Confirm composition dimensions, frame rate if available, duration, HyperFrames version, and existing timeline conventions.
3. Review the video and creative brief. Identify presenter/subject regions and important on-screen content.
4. Review transcript timing. If only plain text is supplied, obtain audio transcription/alignment before synchronising captions.
5. Create a scene-by-scene plan before generating a large number of elements.
6. Generate editable HTML/CSS/SVG/GSAP composition elements using reusable patterns.
7. Preview representative frames, including scene transitions and moments with presenter movement.
8. Correct collisions, clipping, poor contrast, awkward line breaks, and timing conflicts.
9. Run the target project's HyperFrames checks and render/preview workflow.
10. Report what was actually tested and what remains uncertain.

## Caption guidance

- Use word-level timestamps when available.
- Group words into readable phrases; avoid one-word captions unless intentional.
- Keep line length and reading speed comfortable.
- Make styles configurable rather than hard-coded to one video.
- Word highlighting should be generated from data, not hand-authored per word.
- Position captions around detected safe zones, not at a universal fixed y-coordinate.
- Check caption/overlay collisions.

## Motion-graphics guidance

- Use visual treatments that clarify the spoken point.
- Keep overlays away from faces and important product/action areas.
- Prefer reusable components such as title cards, statistic cards, comparisons, timelines, labels, and CTAs.
- Keep content and styling separate.
- Ensure all timed elements are deterministic and correctly registered with the target HyperFrames composition.

## References

Read the relevant documents in `references/` before implementing specialised behaviours.
