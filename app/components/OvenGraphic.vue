<template>
  <div
    class="oven"
    role="img"
    aria-label="The Formulavize logo baking behind an oven door"
  >
    <div class="oven-panel">
      <span class="oven-dial" />
      <span class="oven-dial" />
      <span class="oven-dial" />
    </div>
    <div class="oven-door">
      <div class="oven-handle" />
      <div class="oven-glass">
        <div class="oven-glow" />
        <img class="oven-logo" src="/formulavize_logo.svg" alt="" />
        <div class="oven-pane" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 20% of the page width, with a floor so the dials and glass stay legible on
   a phone and a ceiling so it stays an object rather than a billboard.
   1em is 1% of that width, which is what every measurement inside the oven is
   written in: percentage padding would resolve against the page instead of
   against the oven, so em is the only unit here that scales with the box it
   is drawn in.

   The oven is a flat object of its own rather than a surface of the page, so
   it carries its own three tones — body, trim and the dark behind glass —
   rather than drawing on the page's palette. They are the same in both
   themes: each reads against either background, and a hole is a hole either
   way, so there is nothing for a theme to say about them. */
.oven {
  --oven-width: clamp(208px, 20vw, 320px);
  --oven-body: #4a5158;
  --oven-trim: #2d3238;
  --oven-cavity: #15181b;

  width: var(--oven-width);
  aspect-ratio: 1 / 0.9;
  font-size: calc(var(--oven-width) / 100);
  display: flex;
  flex-direction: column;
  gap: 4em;
  padding: 5em;
  border-radius: 7em;
  background: var(--oven-body);
}

.oven-panel {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 5em;
  height: 13em;
  padding: 0 5em;
  border-radius: 2em;
  background: var(--oven-trim);
}

.oven-dial {
  width: 7em;
  height: 7em;
  border-radius: 50%;
  background: var(--oven-body);
}

/* Takes every row the panel leaves, so the glass is the bulk of the oven
   rather than a slot in it. The handle is a child of the door, not a sibling
   above it: as a sibling the oven body showed through the gap between them
   and the bar read as floating on the shell. */
.oven-door {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 3em;
  padding: 4em;
  border-radius: 3em;
  background: var(--oven-trim);
}

/* Lying on the door face in the dials' tone, inset from its edges so it reads
   as a bar on the door rather than the door's own top edge. */
.oven-handle {
  flex: none;
  height: 4em;
  margin: 0 7em;
  border-radius: 999px;
  background: var(--oven-body);
}

.oven-glass {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 1.5em;
  background: var(--oven-cavity);
}

/* The glow sits behind the logo inside the glass, so the pulse reads as heat
   in the cavity rather than a halo drawn on top of the mark. */
.oven-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at 50% 78%,
    #ff5021 0%,
    rgba(255, 80, 33, 0) 72%
  );
  animation: oven-pulse 5s ease-in-out infinite;
}

/* The glass is exactly 48em tall (90 oven, less its 10em of padding, the
   13em panel, the 4em gap, the door's 8em, and the handle's 4em and 3em gap
   inside it), so the logo is sized in the same em rather than as a share of
   it: 40em leaves clearance above and below that no percentage rounding can
   eat. The nudge up is the
   asset's own doing — its art runs from 5.9% to 99.1% of the viewBox, so a
   box-centred mark reads low and its drip tip lands on the glass edge. */
.oven-logo {
  position: relative;
  display: block;
  width: auto;
  height: 40em;
  transform: translateY(-1em);
}

/* The pane is the glass itself, and the last thing painted in the cavity, so
   the logo and the glow both sit behind it and read as dimmed by it rather
   than printed on it. The flat band is a single hard-edged sheen across the
   top left — enough to catch the eye as a surface without becoming a
   gradient-lit object. The glow above is mixed a little hotter than it looks
   here, since this takes roughly a third of it back. */
.oven-pane {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      118deg,
      rgba(255, 255, 255, 0.07) 0 26%,
      rgba(255, 255, 255, 0) 26%
    ),
    rgba(10, 12, 14, 0.38);
}

@keyframes oven-pulse {
  0%,
  100% {
    opacity: 0.24;
  }

  50% {
    opacity: 0.58;
  }
}

@media (prefers-reduced-motion: reduce) {
  .oven-glow {
    animation: none;
    opacity: 0.28;
  }
}
</style>
