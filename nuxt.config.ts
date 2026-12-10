import { defineNuxtConfig } from "nuxt/config";

// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  modules: ["@nuxt/eslint", "@nuxt/icon", "@nuxtjs/color-mode"],
  app: {
    head: {
      link: [
        // The logo itself is the favicon; favicon.ico is the fallback for
        // browsers that will not take an SVG one.
        { rel: "icon", type: "image/svg+xml", href: "/formulavize_logo.svg" },
        { rel: "shortcut icon", sizes: "32x32", href: "/favicon.ico" },
      ],
    },
  },
  // GitHub Pages serves static files only, so prerender to .output/public.
  // The preset also writes .nojekyll, without which Pages' Jekyll pass would
  // drop the whole _nuxt/ asset directory for its leading underscore.
  // No app.baseURL is set: the site is served from the root of a custom
  // domain (public/CNAME), so the default "/" is right.
  nitro: {
    preset: "github-pages",
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  icon: {
    // Bundle the installed collections used by the site so rendering
    // does not require an Iconify API call.
    serverBundle: {
      collections: ["simple-icons", "lucide"],
    },
    // Inline an <svg> instead of a CSS mask, so the mark inherits currentColor.
    mode: "svg",
  },
  colorMode: {
    preference: "system",
    fallback: "light",
    // Drive the CSS off data-theme on <html>; the module's blocking script
    // sets it before first paint, so there is no flash of the wrong theme.
    dataValue: "theme",
    classSuffix: "",
    // Only write to storage once the visitor actually picks, so someone who
    // never touches the toggle keeps following their OS preference.
    persistOnLoad: false,
  },
});
