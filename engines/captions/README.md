# Caption engine

This module is an early foundation for generating caption markup and word-highlight timelines from structured data.

## Data format

See `examples/sample-captions.json`. Each word has its own `start` and `end` time. Phrase groups specify a visual `style` and optional `top` placement.

## Current code

- `caption-engine.js` validates word timing, creates phrase markup, and adds word-highlight tweens to a supplied GSAP timeline.
- `caption-styles.css` provides initial visual styles.

This is not yet a complete HyperFrames sub-composition. Integration and preview testing are still required.

## Example

```js
import { validateCaptionGroups, renderCaptionGroups, addCaptionAnimations } from "./caption-engine.js";

const groups = [...]; // load structured caption data
const errors = validateCaptionGroups(groups);
if (errors.length) throw new Error(errors.join("\\n"));

const root = document.querySelector("#caption-root");
root.innerHTML = renderCaptionGroups(groups);
const timeline = gsap.timeline({ paused: true });
addCaptionAnimations(timeline, groups);
```

The calling HyperFrames project remains responsible for loading GSAP and registering its root timeline in the way required by that project's version.
