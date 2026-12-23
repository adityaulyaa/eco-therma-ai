# Task Context: EcoTherma AI Dashboard Redesign

Session ID: 2026-12-11-ecotherma-redesign
Created: 2026-12-11T16:40:38.205Z
Status: in_progress

## Current Request
Complete dashboard redesign for EcoTherma AI with:
- Light mode (replace current dark theme)
- Premium SaaS aesthetic
- Modern, professional, clean visual direction
- Maintain all existing functionality
- Build directly in Figma: https://www.figma.com/design/bpO7NlRnxn6dlyhgNdzfLq
- Keep "Permission Test" frame intact

## Existing Dashboard Features (From App.jsx Analysis)
- Real-time temperature monitoring
- Room occupancy detection (PIR sensor)
- AC status and control with AI modes (Cooling/Normal/Eco)
- Cooling score (AI efficiency metric)
- Energy consumption monitoring with visual progress bar
- AI recommendations based on current state
- MQTT real-time data integration
- 6 primary metric cards displayed in grid

## Components to Design
1. Sidebar navigation
2. Dashboard header (logo, status indicator)
3. Metric cards (Temperature, Room Status, AC Status, Cooling Score, AI Mode, Energy Saving)
4. AI Recommendation section
5. Energy Usage Monitoring (with progress bar visualization)
6. Status badges and indicators
7. Charts/data visualization components

## Design Direction
- **Concept:** "Calm Control" - Premium light-mode SaaS dashboard
- **Mode:** Light (white/off-white backgrounds)
- **Palette:** Sophisticated neutrals + emerald primary (eco-friendly) + careful accents
- **Typography:** Clear hierarchy, refined, minimal
- **Components:** Rounded cards (12-16px), subtle shadows, border usage
- **Spacing:** Generous whitespace, 8px grid system
- **Inspiration:** Linear, Vercel, Figma dashboards (professional, not playful)

## UI/UX Skills to Apply
- ui-ux-pro-max (design system, color, typography)
- ui-styling (component patterns)
- design-system (token architecture)

## Technical Stack
- React 19 + Vite + Tailwind CSS
- Lucide-react icons
- MQTT real-time data
- Target frame: 1440×900px desktop

## Constraints
- Preserve existing "Permission Test" frame in Figma
- Use provided Figma file (no new files)
- Design must be implementable in React with Tailwind
- Use design tokens for consistency
- Accessibility compliant (WCAG AA minimum)

## Exit Criteria
- [ ] Light-mode design system created and documented
- [ ] Dashboard frame built in Figma (1440×900px)
- [ ] All features represented visually
- [ ] Reusable components defined with variants
- [ ] Design tokens applied (colors, typography, spacing)
- [ ] Screenshot verification completed
- [ ] Figma file saved and verified
- [ ] Design ready for React implementation handoff
