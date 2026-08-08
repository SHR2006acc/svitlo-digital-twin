# SVITLO - Acceptance Criteria

Version: 1.0

---

# Definition of Done

The final implementation must meet the following criteria:

---

## Core Requirements

- [ ] Every page shares one centralized data model.
- [ ] No placeholder "Lorem ipsum" content.
- [ ] No broken navigation.
- [ ] No duplicate components.
- [ ] TypeScript compiles without errors.
- [ ] All pages are responsive.
- [ ] Every AI recommendation is explainable.
- [ ] Simulation badge is visible on every page.
- [ ] All assets on the Digital Twin map are interactive.
- [ ] Charts update with live simulation data.

---

## Design System Compliance

- [ ] All colors use design tokens (no hardcoded hex values).
- [ ] Primary accent is Gold (#D4AF37).
- [ ] Blue is used only for informational content.
- [ ] Dark mode only (no light mode).
- [ ] Glassmorphism applied to all cards.
- [ ] Gold glow on hover effects.
- [ ] Consistent spacing across all pages.
- [ ] Consistent card radius across all pages.
- [ ] Consistent button styles across all pages.

---

## UI/UX Requirements

- [ ] Landing page loads in under 2 seconds.
- [ ] Home page updates every 10 seconds.
- [ ] Digital Twin map loads in under 3 seconds.
- [ ] Charts render in under 500ms.
- [ ] Navigation is instant (no page reloads).
- [ ] Animations are smooth (60 FPS).
- [ ] All interactive elements have hover states.
- [ ] All tables have search and filter functionality.
- [ ] All modals and dialogs work correctly.

---

## AI Requirements

- [ ] AI Command is NOT a chatbot.
- [ ] AI makes recommendations only (no autonomous decisions).
- [ ] Every recommendation has a confidence score.
- [ ] Every recommendation explains the reasoning.
- [ ] AI never hallucinates (recommendations based on telemetry).
- [ ] AI never recommends impossible actions.
- [ ] AI prioritizes hospitals first, then water stations, then shelters.

---

## Architecture Requirements

- [ ] All pages consume the same centralized mock data.
- [ ] Mock data updates every 5–10 seconds.
- [ ] Zustand stores manage all state.
- [ ] API services handle all data fetching.
- [ ] No direct mock data access in UI components.
- [ ] shadcn/ui is the primary component library.
- [ ] TypeScript strict mode is enabled.

---

## Performance Requirements

- [ ] Map loads in <2 seconds.
- [ ] Charts render in <500ms.
- [ ] Navigation is instant.
- [ ] Animations run at 60 FPS.
- [ ] Lazy loading is enabled.
- [ ] Code splitting is enabled.

---

## Final Review Checklist

| Area | Status |
|------|--------|
| Visual design matches mockups | ⬜ |
| All pages are functional | ⬜ |
| AI recommendations are explainable | ⬜ |
| Data is centralized | ⬜ |
| No placeholder content | ⬜ |
| No broken features | ⬜ |
| TypeScript compiles | ⬜ |
| Performance meets goals | ⬜ |

---

# Final Prompt For AI Development

You are a senior software architect and full-stack engineer.

Your task is to build SVITLO exactly as described in this specification.

Follow the architecture, UI, UX, folder structure, database schema, component hierarchy, and AI workflow defined in this document.

Do not simplify the interface.

Do not remove pages.

Do not replace the Digital Twin with static images.

Use realistic simulated operational data inspired by publicly reported wartime energy challenges in Ukraine.

Ensure all pages share one centralized data model so the same asset is represented consistently across Home, Digital Twin, AI Command, Missions, Infrastructure, Analytics, Reports, and Alerts.

The final application should feel like an enterprise-grade emergency operations platform rather than a traditional admin dashboard.

Every interaction should reinforce one principle:

"When Every Minute Matters, Intelligence Saves Lives."

---

# END OF ACCEPTANCE CRITERIA