<template>
  <main class="prelaunch">
    <OvenGraphic />
    <!-- The pitch is the oven's caption: the page's grid gap sets how far it
         sits below the oven, and the spacing inside it is tighter than that,
         so the three lines read as one block rather than three stacked
         items. -->
    <div class="pitch">
      <h1 class="pitch-title">Formulavize is cooking</h1>
      <p class="pitch-sub">but you can still</p>
      <a class="pitch-cta" href="https://editor.formulavize.com">Try it out!</a>
    </div>
  </main>
</template>

<style scoped>
.prelaunch {
  display: grid;
  place-items: center;
  gap: clamp(28px, 5vh, 48px);
  padding: clamp(48px, 9vh, 112px) var(--gutter);
}

.pitch {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.pitch-title {
  margin: 0;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 650;
  letter-spacing: -0.02em;
}

.pitch-sub {
  margin: 8px 0 0;
  font-size: 1rem;
  color: var(--text-muted);
}

.pitch-cta {
  margin-top: 20px;
  padding: 11px 22px;
  border-radius: 10px;
  background: var(--accent);
  color: #ffffff;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  transition: filter 0.15s ease;
}

.pitch-cta:hover {
  filter: brightness(1.08);
}

.pitch-cta:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
</style>
