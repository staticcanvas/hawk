<!-- rivet:release-notes:start -->

# Hawk 0.43.9

## Fixed

- Publish the staged npm package with the package README and entrypoints at the correct paths. Reject accidental publication from the repository root and validate artifacts before and after transfer.
- Apply `setParams({ allowDensityToggle })` immediately so an existing search instance can hide and restore its size controls without losing the selected density.
- Prevent startup flicker and improve code highlighting. ([6edc666](https://github.com/staticcanvas/hawk/commit/6edc666737d28920cef7d1132ad2a740d18c717b) — @sgkens)
- Retry failed Pagefind module imports. ([eba79ed](https://github.com/staticcanvas/hawk/commit/eba79ed35508dd8a58ca3649b138ce5ca33e201e) — @sgkens)

## Changed

- Add opt-in background search preloading after page load, with shared initialization, cancellation on destruction, and retry after a speculative failure.
- Allow individual Fit, Medium, and Compact buttons to be omitted through `headerControls.density`; keep the existing defaults and add playground controls for each choice.
- Add the Minimal theme preset with query matches, related pages, headings, and a keyboard-accessible size dropdown beside Escape. Any theme can opt into the dropdown through `headerControls.density.layout`.
- Enable background preloading in the quick-start and playground examples.
- Highlight Hugo, Astro, Jekyll, and Eleventy examples with the docs palette in both themes.
- Refine the size switcher, theme state colors, preview surfaces, shadows, and scrollbars while retaining existing palettes.
- Include `README-npm.md` in the GitHub release description alongside release notes, package links, and usage examples.
- Complete animation/theme method documentation and add checks that keep npm declarations, JSR declarations, the implementation contract, and the animation guide aligned.
- Add a reusable GitLab-to-GitHub JavaScript library migration handoff.

Generated from `v0.43.8-release..HEAD` for Hawk `0.43.9`.

<!-- rivet:release-notes:end -->
