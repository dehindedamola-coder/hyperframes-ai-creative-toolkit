/**
 * Small, dependency-free caption helpers.
 * Timing values are seconds on the composition timeline.
 */

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

export function validateCaptionGroups(groups) {
  const errors = [];
  if (!Array.isArray(groups)) return ["Caption groups must be an array."];

  groups.forEach((group, groupIndex) => {
    const label = `group ${groupIndex}`;
    if (!group || typeof group !== "object") {
      errors.push(`${label}: expected an object.`);
      return;
    }
    if (!Array.isArray(group.words) || group.words.length === 0) {
      errors.push(`${label}: words must be a non-empty array.`);
      return;
    }

    let previousStart = -Infinity;
    group.words.forEach((word, wordIndex) => {
      const prefix = `${label}, word ${wordIndex}`;
      if (typeof word.text !== "string" || !word.text.trim()) {
        errors.push(`${prefix}: text must be a non-empty string.`);
      }
      if (!Number.isFinite(word.start) || !Number.isFinite(word.end)) {
        errors.push(`${prefix}: start and end must be finite numbers.`);
        return;
      }
      if (word.start < 0) errors.push(`${prefix}: start cannot be negative.`);
      if (word.end <= word.start) errors.push(`${prefix}: end must be greater than start.`);
      if (word.start < previousStart) errors.push(`${prefix}: words are not ordered by start time.`);
      previousStart = word.start;
    });

    const start = group.words[0]?.start;
    const end = group.words[group.words.length - 1]?.end;
    if (Number.isFinite(group.start) && Number.isFinite(start) && group.start > start) {
      errors.push(`${label}: group starts after its first word.`);
    }
    if (Number.isFinite(group.end) && Number.isFinite(end) && group.end < end) {
      errors.push(`${label}: group ends before its final word.`);
    }
  });

  return errors;
}

export function renderCaptionGroups(groups) {
  const errors = validateCaptionGroups(groups);
  if (errors.length) throw new Error(errors.join("\n"));

  return groups.map((group, index) => {
    const id = escapeHtml(group.id ?? `caption-${index}`);
    const style = escapeHtml(group.style ?? "standard");
    const top = Number.isFinite(group.top) ? `top:${group.top}px;` : "";
    const words = group.words.map((word, wordIndex) =>
      `<span class="caption-word" data-word-index="${wordIndex}">${escapeHtml(word.text)}</span>`
    ).join(" ");
    return `<div id="${id}" class="clip caption-group ${style}" style="${top}" data-start="${group.start ?? group.words[0].start}" data-duration="${(group.end ?? group.words[group.words.length - 1].end) - (group.start ?? group.words[0].start)}">${words}</div>`;
  }).join("\n");
}

/**
 * Adds word-highlight tweens to an existing GSAP timeline.
 * Expects the caption markup from renderCaptionGroups() to be in the DOM.
 */
export function addCaptionAnimations(timeline, groups, options = {}) {
  const highlightColor = options.highlightColor ?? "#CADD20";
  const baseColor = options.baseColor ?? "#FFFFFF";
  const highlightScale = options.highlightScale ?? 1.08;
  const highlightDuration = options.highlightDuration ?? 0.08;
  const resetDuration = options.resetDuration ?? 0.10;
  const entranceDuration = options.entranceDuration ?? 0.12;
  const exitDuration = options.exitDuration ?? 0.09;

  groups.forEach((group, groupIndex) => {
    const id = group.id ?? `caption-${groupIndex}`;
    const groupStart = group.start ?? group.words[0].start;
    const groupEnd = group.end ?? group.words[group.words.length - 1].end;

    timeline.fromTo(`#${id}`,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: entranceDuration, ease: "power3.out" },
      groupStart
    );

    group.words.forEach((word, wordIndex) => {
      const selector = `#${id} .caption-word[data-word-index="${wordIndex}"]`;
      const highlightAt = word.start;
      const resetAt = Math.max(highlightAt + highlightDuration, word.end);

      timeline.fromTo(selector,
        { color: baseColor, scale: 1 },
        { color: highlightColor, scale: highlightScale, duration: highlightDuration, ease: "power2.out" },
        highlightAt
      );
      timeline.to(selector,
        { color: baseColor, scale: 1, duration: resetDuration, ease: "power2.inOut" },
        resetAt
      );
    });

    const exitAt = Math.max(groupStart, groupEnd - exitDuration);
    timeline.to(`#${id}`, { opacity: 0, duration: exitDuration, ease: "power2.in" }, exitAt);
  });

  return timeline;
}
