---
name: Ecclesia Utility
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf1'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fa'
  on-surface: '#111c2c'
  on-surface-variant: '#45474c'
  inverse-surface: '#263142'
  inverse-on-surface: '#ebf1ff'
  outline: '#76777c'
  outline-variant: '#c6c6cc'
  surface-tint: '#585e6c'
  primary: '#030813'
  on-primary: '#ffffff'
  primary-container: '#1a202c'
  on-primary-container: '#828796'
  inverse-primary: '#c1c6d7'
  secondary: '#b22b1d'
  on-secondary: '#ffffff'
  secondary-container: '#fe624e'
  on-secondary-container: '#650000'
  tertiary: '#0e0700'
  on-tertiary: '#ffffff'
  tertiary-container: '#291e0d'
  on-tertiary-container: '#96856d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dde2f3'
  primary-fixed-dim: '#c1c6d7'
  on-primary-fixed: '#161c27'
  on-primary-fixed-variant: '#414754'
  secondary-fixed: '#ffdad4'
  secondary-fixed-dim: '#ffb4a8'
  on-secondary-fixed: '#410000'
  on-secondary-fixed-variant: '#8f0f07'
  tertiary-fixed: '#f5dfc4'
  tertiary-fixed-dim: '#d8c3a9'
  on-tertiary-fixed: '#241a09'
  on-tertiary-fixed-variant: '#524531'
  background: '#f9f9ff'
  on-background: '#111c2c'
  surface-variant: '#d8e3fa'
typography:
  hymn-title:
    fontFamily: sourceSerifFour
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  hymn-number:
    fontFamily: inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1em
  lyric-stanza:
    fontFamily: sourceSerifFour
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 32px
  lyric-chorus:
    fontFamily: sourceSerifFour
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 32px
  nav-main:
    fontFamily: inter
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  label-caps:
    fontFamily: inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  hymn-title-mobile:
    fontFamily: sourceSerifFour
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 30px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  margin-mobile: 1.25rem
  margin-desktop: 2.5rem
  gutter: 1rem
  stack-sm: 0.5rem
  stack-md: 1.5rem
  stack-lg: 3rem
---

## Brand & Style
The brand personality is utilitarian, reverent, and quiet. This design system prioritizes the sacred text above the interface, ensuring that the tool never distracts from the act of worship or study. The target audience includes congregants, choir members, and clergy who require immediate, reliable access to content in varied lighting conditions.

The style is **Minimalist-Traditional**. It avoids all contemporary "app-like" trends such as gradients, glassmorphism, or playful roundedness. Instead, it draws inspiration from liturgical printing and high-end editorial design: generous white space, rigorous typographic hierarchy, and a structured, stable layout.

## Colors
The palette is grounded in traditional scholarship. 
- **Primary (Charcoal):** Used for primary text and iconography to ensure maximum legibility without the harshness of pure black.
- **Secondary (Oxblood):** Reserved strictly for active states, primary actions, and meaningful highlights (e.g., hymn numbers).
- **Background (Ivory):** A soft, warm off-white that reduces eye strain during prolonged reading and performs well in dimly lit chapels or cathedrals.
- **Neutral (Slate):** Used for secondary metadata, borders, and disabled states.

## Typography
Typography is the core of this design system. We utilize **Source Serif 4** for all content-related text (titles, lyrics, scripture) to provide a classic, authoritative feel with exceptional readability. **Inter** is used for functional UI elements, navigation, and metadata to provide a clear, neutral contrast to the serif body text.

Hymn numbers should always be presented in Inter with increased letter spacing to denote their status as reference data. Chorus text in hymns is distinguished by weight (SemiBold) rather than italics to maintain vertical rhythm and legibility.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy for content containers to ensure line lengths remain optimal for reading (60-75 characters). 

- **Mobile:** Single column with 20px (1.25rem) side margins. Vertically, hymns use a "Stack" model where stanzas are separated by 24px to ensure clear visual breaks.
- **Tablet/Desktop:** Content is centered in a max-width container (720px) to prevent overly long line measures.
- **Rhythm:** All vertical spacing should be a multiple of 8px to maintain a consistent typographic baseline.

## Elevation & Depth
This design system avoids shadows. Depth is communicated through **Tonal Layering** and **Structural Outlines**. 

- **Surface 0 (Ivory):** The main background.
- **Surface 1 (Pure White):** Used for elevated cards or modals, defined by a 1px solid border in a light neutral shade (#E2E8F0) rather than a shadow.
- **Dividers:** Use 1px hairlines to separate list items or sections. This reinforces the "printed page" aesthetic.

## Shapes
The shape language is conservative and architectural. UI elements use **Soft (4px)** corners. This provides just enough softening to feel modern and accessible without the "bubbly" or informal appearance of high-radius corners. Large layout containers (like cards) may use 8px corners, but never more. Interactive elements like text inputs and buttons remain strictly geometric.

## Components
- **Buttons:** Rectangular with a 4px radius. Primary buttons use the Charcoal background with White text. Secondary buttons use a 1px Charcoal border. Active/Pressed states shift to Oxblood.
- **Hymn List Items:** High-density rows with 16px vertical padding. The hymn number is placed in a fixed-width lead column using the Oxblood accent color to aid rapid scanning.
- **Input Fields:** 1px solid borders in Neutral. Focus state is indicated by a weight increase in the border (2px) using Charcoal, avoiding "glow" effects.
- **Index Tabs:** Located at the bottom for mobile, using Inter SemiBold at 12px. The active tab is indicated by a simple 2px Oxblood overline.
- **Lyrics View:** Centered text alignment is permitted only for short liturgical responses; standard hymns must be left-aligned for reading speed.