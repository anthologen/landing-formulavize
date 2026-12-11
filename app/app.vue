<template>
  <div>
    <SiteHeader />
    <PrelaunchPage />
    <noscript>
      <img
        src="https://api.swetrix.com/log/noscript?pid=eIvp9IaBaEU2"
        alt=""
        referrerpolicy="no-referrer-when-downgrade"
      />
    </noscript>
  </div>
</template>

<style>
:root {
  --bg: #ffffff;
  --surface: #f4f5f7;
  --border: #e3e5e8;
  --text: #1b1d20;
  --text-muted: #5c6269;
  --accent: #33acff;

  /* The inner column every full-width band shares, so the header's brand
     lines up with whatever ends up below it. */
  --content-width: 1100px;
  --gutter: 16px;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;

    --bg: #101214;
    --surface: #1b1e22;
    --border: #2a2e33;
    --text: #f1f3f5;
    --text-muted: #a2a9b0;
  }
}

:root[data-theme="dark"] {
  color-scheme: dark;

  --bg: #101214;
  --surface: #1b1e22;
  --border: #2a2e33;
  --text: #f1f3f5;
  --text-muted: #a2a9b0;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family:
    ui-sans-serif,
    system-ui,
    -apple-system,
    "Segoe UI",
    Roboto,
    Helvetica,
    Arial,
    sans-serif;
  -webkit-font-smoothing: antialiased;
}
</style>
