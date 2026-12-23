# EcoTherma AI Dashboard - Design System

**Project:** EcoTherma AI Dashboard Redesign
**Mode:** Light Mode
**Concept:** "Calm Control" - Premium SaaS Energy Management

## Color Palette

### Selected Palette: Sustainable Energy / Climate Tech

| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Primary | `#059669` | `--color-primary` | Main brand color, primary actions, emerald theme |
| On Primary | `#000000` | `--color-on-primary` | Text on primary surfaces |
| Secondary | `#10B981` | `--color-secondary` | Secondary actions, highlights |
| On Secondary | `#0F172A` | `--color-on-secondary` | Text on secondary |
| Accent/CTA | `#059669` | `--color-accent` | Call-to-action buttons |
| On Accent | `#000000` | `--color-on-accent` | Text on accent |
| Background | `#ECFDF5` | `--color-background` | Page background (light emerald tint) |
| Foreground | `#064E3B` | `--color-foreground` | Primary text |
| Card | `#FFFFFF` | `--color-card` | Card backgrounds |
| Card Foreground | `#064E3B` | `--color-card-foreground` | Text on cards |
| Muted | `#E8F1F3` | `--color-muted` | Muted backgrounds |
| Muted Foreground | `#475569` | `--color-muted-foreground` | Secondary text |
| Border | `#A7F3D0` | `--color-border` | Borders, dividers |
| Destructive | `#DC2626` | `--color-destructive` | Error states |
| On Destructive | `#FFFFFF` | `--color-on-destructive` | Text on destructive |
| Ring | `#059669` | `--color-ring` | Focus rings |

### Status Colors

| Status | Color | Hex | Usage |
|--------|-------|-----|-------|
| Success | Emerald | `#10B981` | Eco mode, energy savings |
| Warning | Amber | `#F59E0B` | Normal mode, moderate alerts |
| Error | Rose | `#DC2626` | Cooling mode, critical alerts |
| Info | Cyan | `#06B6D4` | AC status, information |

## Typography

### Font Family: Plus Jakarta Sans
**Mood:** Friendly, modern, SaaS, clean, approachable, professional
**Google Fonts:** https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap

### Type Scale

| Element | Size | Weight | Line Height | Usage |
|---------|------|--------|-------------|-------|
| Display | 48px | 700 | 1.2 | Hero headings |
| H1 | 36px | 700 | 1.3 | Page titles |
| H2 | 24px | 600 | 1.4 | Section headers |
| H3 | 20px | 600 | 1.4 | Card titles |
| Body Large | 18px | 400 | 1.6 | Important body text |
| Body | 16px | 400 | 1.5 | Default body text |
| Body Small | 14px | 400 | 1.5 | Secondary text |
| Caption | 12px | 500 | 1.4 | Labels, metadata |
| Overline | 11px | 600 | 1.4 | Uppercase labels |

## Spacing System

**Base Unit:** 8px grid

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight spacing |
| sm | 8px | Small gaps |
| md | 16px | Default spacing |
| lg | 24px | Section spacing |
| xl | 32px | Large sections |
| 2xl | 48px | Page margins |
| 3xl | 64px | Hero spacing |

## Component Specifications

### Cards

- **Background:** `#FFFFFF` (Card)
- **Border:** 1px solid `#A7F3D0` (Border)
- **Border Radius:** 16px
- **Padding:** 24px
- **Shadow:** `0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)`
- **Hover Shadow:** `0 4px 6px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)`

### Metric Cards (Dashboard)

- **Title:** Caption (12px, weight 500, uppercase, `#475569`)
- **Value:** Display-like (40px-48px, weight 700, `#064E3B`)
- **Unit:** Body Large (18px, weight 500, `#475569`)
- **Icon Container:** 48×48px, rounded 12px, background based on metric type
- **Badge:** 8px border radius, padding 4px 8px

### Badges

- **Small:** Height 24px, padding 6px 12px, text 12px
- **Medium:** Height 28px, padding 8px 14px, text 13px
- **Border Radius:** 6px
- **Font Weight:** 600

### Buttons

- **Primary:** Background `#059669`, text `#FFFFFF`, padding 12px 24px
- **Secondary:** Background `#E8F1F3`, text `#064E3B`, padding 12px 24px
- **Border Radius:** 8px
- **Font Size:** 14px
- **Font Weight:** 600
- **Hover:** Slight darken/lighten + shadow

### Status Indicators

- **Dot Size:** 8px diameter
- **With Label:** Padding 8px 12px, border radius 20px (pill)
- **Animation:** Pulse for active states

## Layout Grid

- **Desktop (1440px):** 12 columns, 24px gutters
- **Max Content Width:** 1280px
- **Main Container Padding:** 48px horizontal, 32px vertical
- **Card Grid Gap:** 24px

## Visual Effects

### Glassmorphism (Subtle)

- **Backdrop Blur:** 10px
- **Background:** `rgba(255, 255, 255, 0.85)`
- **Border:** 1px solid `rgba(167, 243, 208, 0.3)`

### Shadows

- **Card:** `0 1px 3px rgba(0,0,0,0.08)`
- **Hover:** `0 4px 6px rgba(0,0,0,0.08)`
- **Elevated:** `0 10px 15px rgba(0,0,0,0.1)`

### Transitions

- **Default:** 150ms ease-out
- **Hover:** 200ms ease-in-out
- **Transform:** 300ms cubic-bezier(0.4, 0, 0.2, 1)

## Accessibility

- **Minimum Contrast:** 4.5:1 for normal text, 3:1 for large text
- **Focus Visible:** 2px ring, `#059669`, offset 2px
- **Touch Targets:** Minimum 44×44px
- **Keyboard Navigation:** All interactive elements accessible

## Component Inventory for Dashboard

1. **Sidebar Navigation** (optional for desktop)
2. **Top Header** with logo and status
3. **Metric Cards** (6 cards):
   - Temperature
   - Room Status
   - AC Status
   - Cooling Score
   - AI Mode
   - Energy Saving
4. **AI Recommendation Card** (highlighted)
5. **Energy Monitoring Section** with progress bar
6. **Status Badges** (Live MQTT, Mode indicators)
7. **Icons** from Lucide React

## Implementation Notes

- Use Tailwind CSS utility classes
- Leverage Lucide React for icons
- Build with React 19 + Vite
- Design tokens as CSS variables
- Mobile-first responsive approach
- Dark mode NOT required (light mode only)
