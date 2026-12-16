# Changelog

## [0.1.48] - 2026-12-16

### Added
- Dependency-free content-script behavioral tests for local placeholders, dynamic images, session-scoped list switching and packaged manifest references.
- CI syntax and behavioral checks instead of the non-Node no-op; runtime extension files and store version are unchanged.

## [0.1.47] - 2026-05-12

### Changed
- Improved global readability in dark mode:
  - Increased base text legibility with stronger text color (`#e6edf3`) and weight (`450`).
  - Added readable muted-text tone (`#b6c2cf`).
  - Raised placeholder contrast (`#9fb0c0`).
  - Updated link styling to clearer blue states (`#8ab4ff` / `#b3ceff`) without underline injection.
  - Added consistent heading hierarchy (`font-weight: 600`) and improved text rendering.

## [0.1.46] - 2026-05-12

### Changed
- Updated `.ulAssets` hover/focus text-color rule to target only the lesson text block:
  - `.ulAssets li a:hover .FooterIconsStart > div:not(.AssetIcon)`
  - `.ulAssets li a:focus .FooterIconsStart > div:not(.AssetIcon)`
- Added `background: var(--mc-panel)` to `#ctl00_CleverRightMenu1_upPanelRightMenu`.
- Added `padding: 6px 8px 6px 8px` and `background: var(--mc-panel)` to `#ctl00_lnkbtnLogout`.

## [0.1.45] - 2026-05-12

### Changed
- Added `padding: 6px 8px 6px 8px` to `#ctl00_CleverRightMenu1_upPanelRightMenu`.

## [0.1.44] - 2026-05-11

### Changed
- Matched exam-like sidebar interaction style for nav entries:
  - `.nav-item:hover`, `.nav-item:focus`, `.nav-item.active`, `.nav-item:active`
  - mirrored on `.nav-link` states for consistency.
- Nav hover/active background now uses `#2b3550` with white foreground text.
- Kept `.dropdown-header` center-aligned.
- Added explicit hover/focus color for `.ulAssets li a` to `rgb(68, 147, 248)`.

## [0.1.41] - 2026-05-10

### Changed
- Set default link color (`a`) to `var(--mc-text)` while keeping existing hover color behavior.
- Added sidebar navigation hover/focus background: `#161a22` (`.sidebar .nav-item/.nav-link`).
- Center-aligned `.dropdown-header` text.
- Added hover/focus accent color for `.ulAssets` to `rgb(68, 147, 248)`.

## [0.1.40] - 2026-05-09

### Fixed
- `.DropItems` now explicitly uses `background: var(--mc-panel)`.

## [0.1.39] - 2026-05-09

### Changed
- `.DropItems` keeps `padding: 6px 8px` and now uses `background: var(--mc-panel)`.
- Restored sidebar to original upstream layout/behavior.
- Sidebar visual theme remains dark: background `var(--mc-panel)` and icon/text color `var(--mc-text)`.

## [0.1.38] - 2026-05-09

### Changed
- `.DropItems` padding set to `6px 8px`.
- `.table` background set to `var(--mc-panel)`.
- `.help_desk_toggle` now has right border: `1px solid #2f3440`.
- Reverted `man.svg` avatar recolor override to original behavior.
- Minimized sidebar hover now stays icon-only (removed floating labels on the right).

## [0.1.37] - 2026-05-09

### Changed
- Recolored default `man.svg` avatar instances to match theme-muted tone `#9198A9`.

## [0.1.36] - 2026-05-09

### Fixed
- Restored minimized-sidebar icon centering and hover behavior:
  - Centered minimized `.nav-item` and icon slot.
  - Fixed hover label trigger to work when hovering icon area, not only text.
- Survey containers now consistently use `var(--mc-panel)` to remove mismatched extra dark layer.

## [0.1.35] - 2026-05-09

### Changed
- Navigation/dropdown alignment polish:
  - Set `.nav-link` and `.nav-link a` color to `#9198A9`.
  - Centered dropdown Font Awesome icons in a fixed slot for cleaner spacing.

## [0.1.34] - 2026-05-09

### Changed
- Dropdown polish update:
  - `.dropdown-item` background uses `var(--mc-panel)`.
  - `.dropdown-item` border removed and spacing tightened (`padding: 6px 8px`).
  - `.dropdown-header` is now left-aligned with matching horizontal padding.

## [0.1.33] - 2026-05-09

### Changed
- Minimized sidebar polish update:
  - Hover state now uses a rounded gray icon card while keeping icon position stable.
  - Added right border on `.sidebar` (`1px solid #2f3440`) for clearer separation.
  - Set `--mc-panel` to `#010400`.
  - Forced `.menu-text` color to `var(--mc-text)` for consistent readability.

## [0.1.32] - 2026-05-09

### Changed
- Updated minimizer controls to follow panel tone:
  - `.sidebar-minimizer` now uses `var(--mc-panel)`.
  - `.brand-minimizer` now uses `var(--mc-panel)`.

## [0.1.31] - 2026-05-09

### Fixed
- Sidebar minimized mode now shows icons only:
  - Hides `.menu-text` labels in minimized state (`>=992px`).
  - Centers `.menu-icon` in nav links to remove tiny text overlap artifacts.

### Changed
- Updated panel tone for a softer layered look:
  - `--mc-panel` set to `rgba(255, 255, 255, 0.05)`.

## [0.1.30] - 2026-05-08

### Changed
- Refined sidebar icon alignment after size reduction:
  - `.sidebar .nav-link i` now uses `inline-flex` centering.
  - Width adjusted to `18px` and spacing tightened (`margin-right: 0.55rem`).
  - Added `line-height: 1` for cleaner vertical alignment.

## [0.1.29] - 2026-05-08

### Changed
- Updated completed-state icon color:
  - `i.RDCicon-completed` now uses `#059669`.
- Updated footer background tone:
  - `footer` now uses `var(--mc-bg)`.

## [0.1.28] - 2026-05-08

### Changed
- Updated accordion body hover text color for clearer interactive feedback:
  - `.AccordionCard-body:hover` now uses `rgb(68, 147, 248)`.

## [0.1.27] - 2026-05-08

### Changed
- Updated heading and notification readability in dark mode:
  - `h3` now uses `var(--mc-text)`.
  - `.ViewNotificationTitle h3` now uses `var(--mc-text)`.
  - `.ViewNotificationAvatar` background now uses `var(--mc-bg)`.

## [0.1.26] - 2026-05-08

### Fixed
- Hardened lesson view preference switching on MC-Class icon-based toggles (`LessonView`).
- View change now sets hidden field (`txtHiddenLessonView`) and triggers `__doPostBack(...)` directly.
- Added short retry loop to handle delayed page readiness before applying preference.

### Behavior
- First-time default remains list view.
- Manual choice (grid/list) is still remembered and respected.

## [0.1.25] - 2026-05-08

### Fixed
- Corrected persisted grid/list view behavior when session flags already exist.
- View switching now always applies when current view mismatches saved preference.
- Improved compatibility with `LessonView` icon-based toggles and hidden field state (`txtHiddenLessonView`).

### Behavior
- Default for first-time users remains list view.
- Manual choice (grid/list) is remembered and respected on next visits.

## [0.1.24] - 2026-05-08

### Added
- Persisted lesson view preference (grid/list) on homepage interactions.
- First-time default is list view; manual user selection is remembered for future visits.

### Changed
- Updated homepage view handling logic to respect stored user preference instead of forcing list every load.

## [0.1.23] - 2026-05-08

### Changed
- UI readability refinements in lesson cards:
  - `.card` background set to `var(--mc-bg)`.
  - `.LessonBoxTitle` color set to `var(--mc-text)`.
  - `.BoxRoomCode` and `.BoxDurationTime` colors set to `var(--mc-text)`.

## [0.1.22] - 2026-05-08

### Changed
- Theme balance adjustments:
  - Restored `--mc-surface` to `#161a22` (undo previous same-as-bg setting).
  - Set `.main` background to `var(--mc-bg)` for a deeper page canvas while keeping surface contrast.
  - Header continues to use `var(--mc-panel)` from prior update.

## [0.1.21] - 2026-05-08

### Changed
- Refined dark-theme palette and lesson metadata readability:
  - `--mc-panel` updated to `#0B1220`.
  - `.StartsInCert` background updated to `#4C51BF`.
  - `label.BoxTeacher`, `.BoxDates.SameDay`, `.BoxRoomTitle`, `.BoxDurationTitle` now use `var(--mc-text)`.

## [0.1.20] - 2026-05-07

### Changed
- Updated notification visuals and global dark-theme text tone:
  - `--mc-text` set to `#f0f6fc` for improved readability.
  - `.NotificationAvatar.avatar` background set to `var(--mc-bg)`.
  - `.NotificationTitle` color set to `#f0f6fc`.

## [0.1.19] - 2026-05-07

### Changed
- Updated status/survey color alignment for improved dark-mode consistency:
  - `.badge-danger` background set to `#55607A`.
  - `.SectorContainer` background set to `var(--mc-bg)`.
  - `.SurveyNb` background set to `var(--mc-bg)`.
  - `.StartsInCert` background set to `#2C7A7B`.

## [0.1.18] - 2026-05-07

### Changed
- Updated in-progress visual style for better dark-mode consistency:
  - `.InProgress` background set to `#55607A` (replacing bright red tone).
  - `.LessonBoxFooterIconInProgress i` color set to `#55607A`.

## [0.1.17] - 2026-05-07

### Changed
- Applied panel dark background to sidebar for UI consistency:
  - `.sidebar` now uses `var(--mc-panel)`.

## [0.1.16] - 2026-05-07

### Changed
- Updated Help Desk toggle background for better visual integration in dark mode:
  - `.help_desk_toggle` now uses `var(--mc-panel)` instead of `var(--mc-bg)`.

## [0.1.15] - 2026-05-07

### Fixed
- Darkened Help Desk toggle area for better dark-mode consistency:
  - `.help_desk_toggle` now uses `var(--mc-bg)`.

## [0.1.14] - 2026-05-07

### Fixed
- Updated survey header info area to use body-dark background for consistent contrast:
  - `.MainSurveyHeader.fixed .SurveyHeaderInfo` now uses `var(--mc-bg)`.
- Updated Likert question row backgrounds to dark body tone:
  - `.questionItemLikert:nth-child(2n+1)` and `.questionItemLikert:nth-child(2n)` now use `var(--mc-bg)`.

## [0.1.13] - 2026-04-02

### Fixed
- Extended survey dark-theme styling to `.SurveyNb`:
  - dark panel background
  - readable light text color

## [0.1.12] - 2026-04-02

### Fixed
- Improved survey readability in dark mode:
  - `.SectorContainer` now uses the dark panel background instead of white
  - `.SurveyEkfwnisiText` now uses readable light text
  - `.MainSurveyHeader.fixed .SurveyHeaderInfo` now stays readable in dark mode

## [0.1.11] - 2026-03-25

### Fixed
- `SliderClose` border now matches panel background (`var(--mc-panel)`) for cleaner dark UI.

## [0.1.10] - 2026-03-21

### Fixed
- Completed-state icon styling now applies consistently across:
  - `.LessonBoxFooterIconCompleted`
  - `.Completed .LessonBoxFooterIconCompleted`
  - `.BoxStatus.Completed`
  - `.AssetIconCompleted`
- Switched completed icon color to muted blue `#526d82` for better dark-theme contrast.

# Changelog

## [0.1.9] - 2026-03-21

### Changed
- Completed lesson icons are now outline-only (no filled background) for:
  - `.UnitAssets .AssetIconCompleted`
  - `.Completed .LessonBoxFooterIconCompleted`
- Updated completed icon color to `rgb(2, 133, 255)` for icon glyphs.

## [0.1.8] - 2026-03-15

### Fixed
- Improved readability for news/notification text areas (`NewsBoxDescr`, `ViewNewDescr`, `ViewNewTitle`, `NewsBoxTitle`).
- Added dark-theme-safe override for legacy bright green backgrounds (`#7cb742` -> blue-green accent).

## [0.1.7] - 2026-03-15
### Fixed
- Fixed manifest version placeholder issue; set explicit extension version to 0.1.7.

## [0.1.6] - 2026-03-15
### Fixed
- Improved notification detail readability by overriding hardcoded low-contrast gray (`#515050`) text in dark mode.
- Added targeted readability override for `ViewNotificationDescr` and nested notification content.

## [0.1.5] - 2026-03-07

### Fixed
- Improved login text readability on dark blue backgrounds by forcing light text color for login-text selectors.

## [0.1.5] - 2026-03-04

### Added
- Documented GitHub Actions workflows in README.

# Changelog


## [0.1.4] - 2026-03-03
- Synced store package with latest dark theme behavior and placeholder SVG logic.
- Added Chrome Web Store assets and metadata files (`assets/icons/*`, `PRIVACY.md`, `STORE-LISTING.md`).
- Built updated store upload archive in `dist/`.
- Bumped extension version to `0.1.4`.

## [0.1.3] - 2026-03-03
- Added `LICENSE` file with MIT license.
- Bumped extension version to `0.1.3`.

## [0.1.2] - 2026-03-03
- Replaced external placeholder URL with inline SVG data URI (no third-party dependency).
- Added local `assets/placeholder.svg` reference asset.
- Bumped extension version to `0.1.2`.

## [0.1.1] - 2026-03-03
- Synced Chrome extension styles with latest Tampermonkey script.
- Added component-specific dark style coverage (Lesson/Accordion/Notifications/Absences/etc.).
- Added `content.js` to patch `NoPhoto.jpg` placeholders with a dark preview image.
- Updated manifest to inject both CSS and JS at `document_start`.

## 2026-04-29

- Added basic GitHub Actions CI workflow (`.github/workflows/basic-ci.yml`).
- Maintenance: closed stale dependency PR queue for cleaner triage (where applicable).
