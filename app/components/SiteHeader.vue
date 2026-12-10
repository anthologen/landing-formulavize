<script setup lang="ts">
const colorMode = useColorMode();

function toggleTheme() {
  colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
}
</script>

<template>
  <header class="site-header">
    <nav class="nav" aria-label="Primary">
      <a class="brand" href="/">
        <img src="/formulavize_logo.svg" alt="" width="32" height="32" />
        <span>Formulavize</span>
      </a>
      <div class="actions">
        <button
          class="icon-button"
          type="button"
          aria-label="Switch color theme"
          title="Switch color theme"
          @click="toggleTheme"
        >
          <Icon
            class="icon-moon"
            name="lucide:moon"
            size="20"
            aria-hidden="true"
          />
          <Icon
            class="icon-sun"
            name="lucide:sun"
            size="20"
            aria-hidden="true"
          />
        </button>
        <a
          class="icon-button"
          href="https://github.com/formulavize/editor-formulavize"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Formulavize on GitHub"
        >
          <Icon name="simple-icons:github" size="20" aria-hidden="true" />
        </a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  border-bottom: 1px solid var(--border);
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 60px;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: 0 var(--gutter);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 650;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  color: var(--text);
  text-decoration: none;
}

.actions {
  display: flex;
  gap: 4px;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--text-muted);
  cursor: pointer;
  transition:
    color 0.15s ease,
    background 0.15s ease;
}

.icon-button:hover {
  color: var(--text);
  background: var(--surface);
}

.icon-button:focus-visible,
.brand:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* The button shows the theme it switches to: a moon while light, a sun while
   dark. Both marks render and CSS picks between them, so the one on show
   tracks the resolved theme without waiting for hydration. The media query
   covers the no-JS case, where data-theme is never set. */
.icon-sun {
  display: none;
}

@media (prefers-color-scheme: dark) {
  html:not([data-theme]) .icon-moon {
    display: none;
  }

  html:not([data-theme]) .icon-sun {
    display: block;
  }
}

html[data-theme="dark"] .icon-moon {
  display: none;
}

html[data-theme="dark"] .icon-sun {
  display: block;
}
</style>
