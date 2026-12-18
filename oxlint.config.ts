import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import next from "ultracite/oxlint/next";
import react from "ultracite/oxlint/react";

export default defineConfig({
  extends: [core, react, next],
  ignorePatterns: [
    "**/.next/**",
    "**/.open-next/**",
    "**/.wrangler/**",
    "**/next-env.d.ts",
    "target/**",
    ".devenv/**",
    ".direnv/**",
    ".nx/**",
  ],
});
