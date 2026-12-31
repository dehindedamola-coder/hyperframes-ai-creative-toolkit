# Full-Screen Voiceover-Driven Visual Storytelling

## Purpose

Use this skill to create a complete, full-screen motion-graphics video driven by an existing voiceover or narration track. The narration carries the spoken story; the visuals interpret and reinforce it from beginning to end.

This workflow is distinct from presenter-led editing. Unless the creative brief explicitly says otherwise, the original presenter or speaking subject must not appear in the final video.

## When to use this skill

Use this workflow for voiceover-led explainers, faceless YouTube videos, product reviews, and motion-graphics productions where talking-head footage is replaced by designed visuals.

Do not use it when the user wants the presenter visible or asks for presenter-aware overlays. Use the presenter-led workflow for those projects.

## Required inputs

Identify:
1. The source video or audio file.
2. The narration or voiceover to retain.
3. The desired aspect ratio and resolution.
4. Whether the voiceover should remain intact or be edited.
5. Supplied brand, visual, factual, or design references.
6. Output duration or platform requirements, if specified.

Ask only for essential missing decisions. Do not assume every pause is unwanted or every retake can safely be removed.

## Core creative rules

1. **Full-screen visuals:** The visual composition occupies the entire canvas from the opening frame to the final frame.
2. **No presenter:** Do not show the original speaker, talking-head footage, presenter cutaways, or picture-in-picture presenter footage unless explicitly requested.
3. **Narration-led:** Build the visual sequence around the actual narration, not an invented script.
4. **Continuous interpretation:** Translate each meaningful spoken idea into a visual event, composition, illustration, environment, diagram, object, or typographic treatment.
5. **No empty narration gaps:** Avoid leaving the screen visually inactive while meaningful narration continues. Use purposeful visual holds or transitions where appropriate.
6. **Visual variety:** Do not rely on one background with a succession of floating cards. Vary composition, scale, depth, perspective, and movement.
7. **Cohesion:** Individual scenes may have distinct identities, but typography, colour, lighting, motion language, and visual quality should feel like one production.
8. **Factual integrity:** Do not invent product specifications, prices, statistics, features, quotations, or claims. Verify important details against supplied or reliable sources, and flag uncertain claims.
9. **Voiceover integrity:** Do not alter the meaning of narration when cleaning retakes or pauses. Preserve the approved wording and sequence.
10. **Editable output:** Build the production as editable HyperFrames compositions and assets wherever practical.

## Visual storytelling techniques

Choose techniques according to the narration. Options include full-screen animated environments, cinematic typography, dimensional information cards, interface panels, animated illustrations, visual metaphors, infographics, data visualisations, diagrams, timelines, product showcases, UI simulations, layered compositions, parallax, abstract motion graphics, and cinematic transitions.

These are options, not a checklist. Choose the treatment that best communicates each idea.

## Narration analysis and scene planning

Before building the timeline:

1. Extract or access the source audio.
2. Transcribe the narration, preserving the spoken wording.
3. Identify topic changes, key statements, explanations, statistics, examples, and conclusions.
4. Mark actual narration timestamps for each meaningful beat.
5. Create a scene plan mapping each beat to a visual concept.
6. Identify claims requiring factual verification.
7. Decide where visuals should transform, transition, or hold.

Create a scene plan before generating the complete composition. Each scene needs a clear purpose and a defined relationship to the voiceover.

| Start | End | Narration beat | Visual idea | Motion / transition |
|---|---|---|---|---|
| Actual timestamp | Actual timestamp | Spoken idea | What the viewer sees | How it enters, changes, and exits |

Do not invent timing.

## Voiceover editing

If the user requests a cleaned voiceover:
- Identify retakes, repeated phrases, long unintended pauses, stumbles, and unusable sections.
- Preserve the intended message and natural delivery.
- Do not remove pauses that are intentional or needed for meaning.
- Use clean edits and short crossfades where appropriate.
- Avoid clicks, abrupt room-tone changes, or unnatural pacing.
- Keep the edited narration synchronised with the scene plan.
- Report the resulting duration and substantive edits for approval.

If the user asks to retain the original audio, do not silently shorten, rewrite, or rearrange it.

## Composition and motion direction

Treat the entire approved canvas as the visual storytelling environment. Do not reserve a presenter area.

For every scene, consider:
- What is the main visual idea?
- What should the viewer notice first?
- What changes in response to the narration?
- What creates depth or dimensionality?
- How does the scene connect to the next one?
- Is text readable at the intended viewing size?
- Does the motion support the message rather than distract from it?

Use purposeful transitions such as camera push-ins or pull-outs, object-based transitions, mask reveals, morphs, perspective movement, parallax, directional movement, shape transitions, cinematic zooms, and match cuts.

Avoid transitions merely for decoration. Connect ideas, objects, shapes, or movement where possible.

## HyperFrames implementation

Follow the current HyperFrames project conventions and installed documentation or skills. Do not assume a CLI command, composition format, or API is valid without checking the installed version.

- Keep the project structure clear and editable.
- Separate root composition, scene compositions, styles, scripts, and media assets where practical.
- Use deterministic timing and animation.
- Keep scene timing aligned with the approved voiceover.
- Use the project's supported timeline and animation mechanisms.
- Avoid unnecessary external dependencies and network requests.
- Do not overwrite unrelated projects or files.
- Keep source media, private paths, preview URLs, access tokens, and generated renders out of the repository unless the user explicitly approves their inclusion and has the rights to distribute them.

## Quality-control workflow

Before declaring the production complete:

1. Run the applicable HyperFrames validation/check command for the installed version.
2. Preview the complete timeline.
3. Inspect representative frames from the beginning, middle, scene transitions, and ending.
4. Check that no presenter footage appears.
5. Check for missing visuals, blank sections, visual repetition, clipping, overlap, unreadable text, and timing errors.
6. Confirm that visual events match the narration.
7. Listen to the complete voiceover for edit artefacts and synchronisation issues.
8. Correct issues and preview again.
9. Render only after the user is ready.
10. Report the output path, duration, resolution, frame rate, and known limitations.

A successful render is not by itself proof of visual quality. Inspect the actual output.

## Deliverables

When requested, provide:
- Editable HyperFrames project.
- Cleaned voiceover asset, if editing was approved.
- Final rendered video.
- Scene plan or narration-to-visual breakdown.
- A concise summary of validation and remaining limitations.

## Important distinction

This skill describes a reusable creative workflow. It does not claim that every visual technique, automated presenter-removal feature, scene generator, or quality-control capability is already implemented in the toolkit. Agents must use available tools, report limitations honestly, and request user input when required.
