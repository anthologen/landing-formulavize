// @nuxt/eslint generates .nuxt/eslint.config.mjs during `nuxt prepare` (run by
// the postinstall hook). Extending it is what teaches ESLint about Nuxt's
// auto-imports, so `useColorMode` and `<Icon>` are not reported as undefined.
import withNuxt from "./.nuxt/eslint.config.mjs";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";

export default withNuxt(
  {
    ignores: ["node_modules/", ".output/", ".nuxt/", ".data/", ".nitro/"],
  },
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          caughtErrors: "all",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
    },
  },
  // Last, so Prettier wins over any stylistic rule it disagrees with.
  eslintPluginPrettierRecommended,
);
