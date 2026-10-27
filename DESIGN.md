# Design Brief: Defender

**Purpose**: Decentralized crisis management platform for emergency coordination and resource distribution. Users are under operational stress — visual clarity and instant alert perception are critical.

**Tone**: Military/tactical command center. Authoritative, trustworthy, uncompromising. Every visual element signals control and readiness. No playfulness or warmth — serious institutional aesthetic.

## Palette (OKLCH)

| Token | Value | Usage |
|-------|-------|-------|
| background | 0.11 0.01 265 | Deep charcoal page background |
| foreground | 0.96 0.01 265 | Near-white text, 85+ contrast |
| card | 0.16 0.01 265 | Elevated surface, slightly lighter than bg |
| primary | 0.55 0.18 142 | Operational green, institutional trust |
| accent | 0.62 0.22 23 | Warning red, highest visual priority |
| destructive | 0.62 0.22 23 | Critical alerts, pulsing badges |
| secondary | 0.25 0.02 265 | Inactive states, muted hierarchy |
| chart-1 | 0.62 0.22 23 | Danger/alert data (red) |
| chart-2 | 0.72 0.19 142 | Safe/operational data (green) |
| chart-3 | 0.65 0.20 54 | Caution/elevated data (orange) |

## Typography

| Use | Font | Weight | Size |
|-----|------|--------|------|
| Logo/headings | General Sans | 700 | 24–32px |
| Body/UI labels | DM Sans | 400–600 | 12–16px |
| Data/timestamps | JetBrains Mono | 400 | 11–13px |

## Structural Zones

| Zone | Background | Border | Purpose |
|------|------------|--------|---------|
| Header | background | border (accent) | Logo, lang toggle, alert count, user menu. Always visible. |
| Sidebar | card | border (border) | Navigation, active state in accent red. Collapses on mobile. |
| Main Content | background | none | Full-width card sections with visible borders. |
| Alert/Critical | destructive | accent | Pulsing opacity 1–0.6 at 1.5s. Commands attention. |
| Footer | card | border-t (border) | Secondary controls, legal, connectivity status. |

## Spacing & Density

- Gutter: 1rem (16px)
- Card padding: 1rem
- Button height: 40px (standardized, no tiny buttons)
- Sidebar width: 240px (full), 0px (collapsed mobile)
- Modal backdrop: rgba(17, 17, 23, 0.8) — darkened `--background`

## Components & Patterns

- **Buttons**: primary (green bg, white text), destructive (red bg, white text), secondary (muted bg, light text). All have visible `:focus-visible` ring in accent color.
- **Input fields**: border-border, bg-input. Focused state: ring-2 ring-accent.
- **Badge/Alert**: `alert-pulse` animation on destructive badges. Orange for caution, red for critical.
- **Cards**: `elevated-card` utility — visible border, slight shadow via color depth (not shadow-sm).
- **Modals**: Center-aligned, darkened backdrop, border-tactical frame. Close button in top-right.
- **Data tables**: Monospace timestamps, high-contrast rows. Hover: slight bg lift via muted color.

## Motion

- **Pulse Critical**: 1.5s infinite, opacity 1→0.6→1, used on destructive badges/alerts.
- **Transition Smooth**: 0.3s ease-in-out, applied to all interactive state changes (hover, focus, active).
- **Slide In**: Modals slide from right/bottom on mobile, no easing bouncing.

## Constraints

- No pure black (#000) — use background token (0.11 0.01 265).
- No rounded corners — radius: 0.25rem (4px max, usually sharp).
- No soft shadows — rely on color depth and visible borders.
- No gradients — solid colors only, high contrast.
- All colors from palette; no arbitrary hex or rgb().
- Accessibility: AA+ contrast enforced. Text on colored backgrounds always ≥7:1.

## Map Integration (MapLibre GL + OpenMapTiles)

| Feature | Token | Details |
|---------|-------|---------|
| Container | background | Dark-themed, full-width, sharp corners (4px) |
| Aid markers (green) | primary (0.55 0.18 142) | Food, water, shelter points; 24px circle, anchor center |
| Demand markers (red) | destructive (0.62 0.22 23) | Needs/requests; 24px circle, same anchor |
| Clustering | accent (0.62 0.22 23) | Shows count in monospace; scales with zoom level |
| Popup detail | card | `map-popup` utility — border-tactical, elevated-card styling |
| Geolocation button | card/accent | Bottom-right corner, 40px, text-accent on hover |

## Signature Detail

**Tactical grid overlay** on header background (faint 1px grid, opacity 0.05). Reinforces military/command-center aesthetic without visual noise. Used sparingly — only header, not full page.

## Differentiators

- Real-time alert count badge in header (pulsing if critical count > 0).
- Color-coded resource cards: green ✓ available, orange ⚠ limited, red ✗ critical shortage.
- Interactive map with geolocation and clustering on Dashboard + Situation Map tabs.
- Monospace timestamps everywhere (crisis requires precision).
- Visible focus rings on all keyboard-interactive elements (military HMI standard).
- Language toggle (PL/EN) in header, always visible, integrated with user menu.

## Dark Mode

Defender is **dark-mode only**. No light theme. The entire design is built for low-light operational environments (command centers, emergency coordination).

