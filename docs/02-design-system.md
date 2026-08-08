# SVITLO - Design System

Version: 1.0

---

# Design Philosophy

The interface must feel like

NASA Mission Control

Palantir Foundry

Modern Military Command Center

Enterprise SaaS

It should NEVER resemble

an educational project

a student dashboard

a typical admin panel

a chatbot

Everything should communicate

professionalism

reliability

clarity

speed

confidence

---

# UI Style

Theme

Dark Mode

Background

Deep Navy

Cards

Glassmorphism

Rounded

Subtle Blur

Borders

Very thin

Soft gold glow for primary elements

Typography

Inter

Primary Color

Gold (#D4AF37)

Secondary Colors

Green

Operational

Orange

Warning

Red

Critical

Blue

Information only

Purple

Occasional charts only

Icons

Lucide Icons

Animations

Smooth

Fast

Professional

No unnecessary animations.

Every animation must improve usability.

There is no light mode in the MVP.

The interface is permanently optimized for dark operation rooms.

---

## Color Philosophy

SVITLO uses a dark navy and gold visual identity inspired by professionalism, resilience, intelligence, and hope.

The dark navy background represents stability, reliability, and the seriousness of emergency operations.

The gold accent represents light, guidance, intelligence, and hope, reflecting the meaning of the Ukrainian word "SVITLO."

Gold must be used carefully to highlight important interactions, active navigation, primary actions, AI indicators, and key operational insights.

Blue is no longer the brand color.

Blue is reserved for informational content only.

The interface should feel premium, calm, and authoritative rather than futuristic.

---

# Design Tokens

Instead of hardcoding colors throughout the codebase, use the following centralized design tokens:

| Token | Value |
|-------|-------|
| `--color-primary` | #D4AF37 |
| `--color-background` | #08111F |
| `--color-secondary-bg` | #101826 |
| `--color-card` | #151F2F |
| `--color-border` | rgba(255,255,255,0.08) |
| `--color-critical` | #EB5757 |
| `--color-warning` | #F59E0B |
| `--color-success` | #22C55E |
| `--color-info` | #3B82F6 |
| `--color-text-primary` | #FFFFFF |
| `--color-text-secondary` | #B7C0D1 |
| `--color-text-muted` | #6B7280 |
| `--shadow-glow` | rgba(212,175,55,0.15) |
| `--shadow-critical` | rgba(235,87,87,0.18) |
| `--radius-card` | 20px |
| `--radius-button` | 14px |
| `--radius-input` | 12px |
| `--radius-dialog` | 24px |

All components should reference these tokens.

Never use hardcoded hex values in component files.

---

# Color Palette

Background

#08111F

Secondary Background

#101826

Cards

#151F2F

Borders

rgba(255,255,255,0.08)

Primary Accent (Gold)

#D4AF37

Critical

#EB5757

Warning

#F59E0B

Success

#22C55E

Information

#3B82F6

Text Primary

#FFFFFF

Text Secondary

#B7C0D1

Muted Text

#6B7280

Simulation Badge

Background

#B91C1C

Text

White

---

# Typography

Font

Inter

Weights

400

500

600

700

800

Large Titles

48px

Page Titles

32px

Section Titles

24px

Cards

18px

Normal Text

14px

Small Labels

12px

---

# Border Radius

Cards

20px

Buttons

14px

Inputs

12px

Dialogs

24px

---

# Shadows

Soft

Gold glow

rgba(212,175,55,0.15)

Critical

Red glow

rgba(235,87,87,0.18)

Never use harsh shadows.

---

# Glassmorphism Rules

Every major card

Background blur

Semi-transparent

Thin border

Subtle shadow

Rounded corners

Never use solid gray boxes.

---

# Logo Guidelines

The SVITLO logo should use

White typography

Gold lightning bolt

Transparent background

Minimalist flat vector design

The gold used in the lightning bolt must exactly match the primary accent color used throughout the interface.

The logo should be displayed in the top-left corner of the sidebar.

Simulation Mode badge appears to the right of the logo in the header.

Logo size

Header

32px height

Landing Page

48px height

The logo should never be cropped, stretched, or altered.

No gradients, shadows, or effects on the logo.

Keep it clean, professional, and minimal.

---

# Brand Personality

SVITLO communicates:

Professionalism

Every interaction feels authoritative and serious.

Calm

No frantic animations or bright flashing colors.

Intelligence

Gold accents symbolize insight and wisdom.

Hope

The meaning of "light" is always present.

Resilience

The dark navy background conveys strength and stability.

The platform should never feel like a game, a consumer app, or a typical dashboard.

It should feel like software used in a real Emergency Operations Center.

Every design decision reinforces one principle:

"When Every Minute Matters, Intelligence Saves Lives."

---

# UI Consistency Rules

All pages must share identical:

- spacing
- card radius
- button styles
- table design
- badges
- icons
- animations
- hover effects

There should never be visual inconsistencies between pages.

---

# Responsive Design

Desktop First

Tablet Supported

Laptop Supported

Mobile Optional

The primary experience is desktop.

---

# Accessibility

Keyboard Navigation

ARIA Labels

Color Contrast

Readable Fonts

Large Click Areas

Focus States

---

# END OF DESIGN SYSTEM