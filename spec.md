# UI/UX Redesign Specification

## Overview
This document outlines the design system and implementation plan to revamp the Passive Website UI, moving away from generic AI templates to a bespoke, authoritative, and modern interface tailored for the Indian property market.

## Design Philosophy
-   **Eliminate "AI Blobs":** Remove generic gradients and blob shapes. Replace with structured, architectural forms and subtle textures.
-   **Color Palette:** Shift from "Tech Blue/Purple" to "Modern Professional" (Deep Navy, Warm Beige, Terracotta).
-   **Typography:** Replace generic sans-serif headings with a serif (Playfair Display) for authority, paired with a clean sans-serif (Inter) for legibility.
-   **Micro-interactions:** Add purposeful hover states, focus rings, and subtle animations to interactive elements.
-   **Accessibility:** Ensure WCAG 2.2 AA compliance for contrast and touch targets (44x44px).

## Design System Tokens

### Colors (HSL)
-   **Primary (Deep Navy):** `222 47% 11%` (#0F172A) - Trust, Stability.
-   **Secondary (Warm Stone):** `40 6% 90%` (#E7E5E4) - Foundation, Construction.
-   **Accent (Terracotta):** `16 80% 50%` (#E65100) - Action, Vitality.
-   **Background:** `0 0% 98%` (#FAFAFA) - Clean, readable.
-   **Surface:** `0 0% 100%` (#FFFFFF) - Cards, panels.
-   **Text Primary:** `222 47% 11%` (#0F172A) - High contrast.
-   **Text Secondary:** `215 16% 47%` (#64748B) - Muted info.

### Typography
-   **Headings:** `Playfair Display` (Serif)
    -   H1: 3.75rem (60px) / 1.1
    -   H2: 3rem (48px) / 1.2
    -   H3: 2.25rem (36px) / 1.2
-   **Body:** `Inter` (Sans-serif)
    -   Base: 1rem (16px) / 1.5
    -   Small: 0.875rem (14px) / 1.5

### Spacing & Layout
-   **Grid:** 12-column grid with 24px gutters.
-   **Container:** Max-width 1280px (xl).
-   **Radius:** `0.5rem` (8px) - slightly tighter than the previous 12px for a more professional look.

### Components
1.  **Buttons:**
    -   **Primary:** Solid Navy, white text, subtle shadow. Hover: Lighter Navy.
    -   **Secondary:** Outline Navy, Navy text. Hover: Light Navy background.
    -   **Ghost:** Transparent, Navy text. Hover: Light Gray background.
    -   **Touch Target:** Min-height 44px.
2.  **Inputs:**
    -   Border: 1px solid Gray-300.
    -   Focus: 2px solid Navy (Offset).
    -   Height: 48px.
3.  **Cards:**
    -   Background: White.
    -   Border: 1px solid Gray-200.
    -   Shadow: Soft, diffuse (Y-offset only).

## Implementation Plan
1.  **Setup:** Install fonts, update `globals.css` variables.
2.  **Theme Config:** Update `tailwind.config.js`.
3.  **Component Refactor:**
    -   `Button.tsx` (Update variants).
    -   `Input.tsx` (Update styles).
    -   `Card.tsx` (Update styles).
4.  **Page Redesign:**
    -   `Hero.tsx` (New layout, remove blobs).
    -   `Navbar.tsx` (Update branding).
    -   `Footer.tsx` (Update branding).
5.  **Documentation:** Create `/style-guide` page.

## Accessibility Compliance Report (WCAG 2.2 AA)

### Color Contrast
-   **Primary Text (Deep Navy) on Background (Off-white):**
    -   Contrast Ratio: 15.6:1 (Passes AAA)
-   **Secondary Text (Slate) on Background:**
    -   Contrast Ratio: 4.8:1 (Passes AA for small text)
-   **Primary Button (Deep Navy) Text (White):**
    -   Contrast Ratio: 15.6:1 (Passes AAA)
-   **Accent (Terracotta) on White:**
    -   Contrast Ratio: 3.8:1 (Passes AA for large text/UI components) - *Note: Used sparingly for graphical elements or large text.*

### Interactive Targets
-   **Buttons:** Min-height 44px (h-11).
-   **Inputs:** Min-height 48px.
-   **Links:** Adequate padding added to navigation links.

### Typography
-   **Hierarchy:** Clear distinction between Headings (Serif) and Body (Sans).
-   **Legibility:** Line height set to 1.5 for body text for improved readability.
