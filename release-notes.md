# Hawk 0.44.0

<!-- rivet:release-notes:start -->

Changes since `v0.43.8-release`.

### Upgrading from 0.43.8

- Result dates are hidden by default. Set `showResultDate: true` to display them.
- Built-in query operators are enabled by default. Set `inlineFilters: false` to keep queries as plain text.
- Density controls open in a slideout by default. Set `headerControls: { density: { layout: 'inline' } }` to keep the size buttons visible.

### Added

- Add query operators with inline badges, configurable density controls, and faster default previews. ([711532d](https://github.com/staticcanvas/hawk/commit/711532d8c40832dfff51eaf6ec3a1c3a11ee41fc) — @sgkens)
- Add opt-in background Pagefind preload. ([aa274de](https://github.com/staticcanvas/hawk/commit/aa274deecdb6f6aad14fce07fd1d756688ab6d0e) — @sgkens)
- Add syntax highlighting for framework examples in the docs. ([9f375b9](https://github.com/staticcanvas/hawk/commit/9f375b93d29d6b3c1e24768db9fa9481a77655da) — @sgkens)

### Changed

- Update JavaScript file permissions. ([331992e](https://github.com/staticcanvas/hawk/commit/331992ed3b44448aad626032e7a0a94927b11afe) — @sgkens)
- Sync generated assets and Bun lockfile. ([66354cb](https://github.com/staticcanvas/hawk/commit/66354cb7b2b36f260133be5cf74a4f40b0693205) — @sgkens)
- Update Hawk metadata and changelog tooling. ([f764447](https://github.com/staticcanvas/hawk/commit/f7644479e6b92a37fecd7eeae62fcad191de71b6) — @sgkens)
- Update the Bun lockfile and Hugo build artifacts. ([8d82882](https://github.com/staticcanvas/hawk/commit/8d828825726e41e6c0185d7e0ceb518afda59daf) — @sgkens)
- Finalize prerelease metadata. ([674d652](https://github.com/staticcanvas/hawk/commit/674d6528a037c301910b2571c3268ad224023f96) — @sgkens)
- Include the registry README in the GitHub release body. ([aa274de](https://github.com/staticcanvas/hawk/commit/aa274deecdb6f6aad14fce07fd1d756688ab6d0e) — @sgkens)

### Fixed

- Stabilize search badge alignment assertion. ([d359570](https://github.com/staticcanvas/hawk/commit/d359570cb9ba400d5492ad7af5b81644cf483b32) — @sgkens)
- Prevent startup flicker and improve code highlighting. ([6edc666](https://github.com/staticcanvas/hawk/commit/6edc666737d28920cef7d1132ad2a740d18c717b) — @sgkens)
- Retry failed Pagefind module imports. ([eba79ed](https://github.com/staticcanvas/hawk/commit/eba79ed35508dd8a58ca3649b138ce5ca33e201e) — @sgkens)
- Validate staged registry README and package layout. ([60a26ce](https://github.com/staticcanvas/hawk/commit/60a26ce4fbd255035320feffa35a9e43619064b2) — @sgkens)

<!-- rivet:release-notes:end -->
