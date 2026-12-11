import * as Swetrix from "swetrix";

// A Swetrix Project ID is public, browser-side config, not a credential.
// Swetrix drops localhost events unless devMode is on, so `pnpm dev` is inert.
const SWETRIX_PROJECT_ID = "eIvp9IaBaEU2";

// The .client suffix keeps this out of the prerender, so no window guard is
// needed here.
export default defineNuxtPlugin(() => {
  Swetrix.init(SWETRIX_PROJECT_ID);
  // The pageview payload carries only the path, and all Formulavize sites
  // report into this one project, so tag which site this is.
  void Swetrix.trackViews({
    callback: (payload) => ({ ...payload, meta: { site: "landing" } }),
  }).catch(() => undefined);
  Swetrix.trackErrors();
});
