# Design System Specification: Tactical Precision & Elite Performance

## 1. Overview & Creative North Star: "The Tactical Architect"
This design system rejects the "cluttered surplus store" aesthetic in favor of high-end, military-inspired minimalism. Our Creative North Star is **"The Tactical Architect"**—a philosophy where every pixel serves a purpose, and whitespace is treated as a strategic asset. 

We break the standard e-commerce template by utilizing **intentional asymmetry** and **brutalist precision**. By pairing the wide, technical stance of `Space Grotesk` with a strict `0px` radius (Sharp Edge) policy, we create a visual language that feels engineered rather than merely designed. The experience should feel like an elite heads-up display (HUD): clean, authoritative, and mission-ready.

---

## 2. Colors: Tonal Camouflage & High-Alert Action
Our palette balances the "Soothing Military" environment with "Aggressive High-Alert" action points.

### The Palette
*   **Neutral Foundation:** `background: #f8f9fa` (Off-white) provides a clean, 4k-ready canvas that prevents eye fatigue.
*   **Tactical Environment:** `tertiary_container: #a3b18a` (Military Pastel) is used for large architectural blocks (Headers, Footers, and Section Dividers).
*   **The Kill-Switch (Primary CTA):** `primary: #ba1a20` (Vibrant Red) is reserved strictly for conversion. It should "pierce" the muted greens of the environment.

### The "No-Line" Rule
**Standard 1px borders are strictly prohibited for sectioning.** To define boundaries, use background shifts. 
*   *Implementation:* A product gallery sitting on `surface` (#f8f9fa) transitions into a technical specs section using `surface_container` (#edeeef). The change in value creates a "seam" rather than a "fence."

### Signature Textures & Gradients
To avoid a "flat" or "cheap" look, primary CTAs should utilize a subtle **Technical Gradient**:
*   **CTA Fill:** Linear gradient (135deg) from `primary` (#ba1a20) to `on_primary_container` (#86000d). This adds a metallic, anodized depth to buttons, suggesting durability.

---

## 3. Typography: Technical Authority
We use a dual-font strategy to balance industrial engineering with legible data.

*   **Display & Headlines (`Space Grotesk`):** This is our "Command" typeface. The wide apertures and geometric forms reflect tactical gear engraving. Use `display-lg` (3.5rem) for hero statements, ensuring they are always set to a tight line-height (approx. 1.1) to feel "heavy" and impactful.
*   **Body & Labels (`Inter`):** Our "Instructional" typeface. `Inter` provides maximum readability for technical specs and shipping data. 
*   **Hierarchy:** `Dark Charcoal Grey` (`on_surface`: #191c1d) is the mandatory color for all text to ensure AA accessibility against the off-white and green backgrounds.

---

## 4. Elevation & Depth: Tonal Layering
In a tactical system, we don't use "shadows"—we use **"Levels of Clearance."**

*   **The Layering Principle:** Depth is achieved by stacking. A "Quick Buy" card should be `surface_container_lowest` (#ffffff) sitting atop a `surface_container` (#edeeef) section. This creates a natural "pop" without the blur of a shadow.
*   **Ghost Borders:** If a boundary is required for an input field, use a "Ghost Border": `outline_variant` (#c6c8bb) at 20% opacity. This defines the hit area without cluttering the 4k visual field.
*   **Glassmorphism (The HUD Effect):** For floating navigation or "compare" trays, use `surface` at 80% opacity with a `20px backdrop-blur`. This mimics a tactical lens overlaying the environment.

---

## 5. Components: Engineered Utility

### Buttons (The "Sharp-Edge" Mandate)
*   **All buttons must have `0px` border-radius.**
*   **Primary (Aggressive):** Background `primary`, text `on_primary`. 
*   **Secondary (Tactical):** Background `secondary`, text `on_secondary`.
*   **Interaction:** On hover, primary buttons should shift 2px up/2px right with a sharp "Ghost Shadow" (solid #191c1d at 10% opacity) to simulate a mechanical press.

### Input Fields
*   **Style:** Minimalist underline or full-box with 0px radius.
*   **State:** Active states use the `tertiary` (#566342) color for the indicator, signaling "System Ready."

### Cards & Lists (No Dividers)
*   **Forbid Divider Lines.** Separate product list items using `spacing-8` (2rem) of vertical whitespace. 
*   **Hover State:** Upon hovering a product card, shift the background from `surface` to `surface_container_high`.

### Tactical Additional Components
*   **Status Pips:** Small 4x4px squares in `primary` (red) to indicate "Low Stock" or "New Arrival."
*   **Data Grids:** Use `label-sm` for technical specs (weight, material, caliber), set in uppercase with `0.1em` letter spacing for an "ID Tag" aesthetic.

---

## 6. Do's and Don'ts

### Do:
*   **DO** use whitespace as a luxury. A 4k experience requires breathing room to feel premium.
*   **DO** align elements to a strict grid. Tactical gear is organized; your layout must be too.
*   **DO** use `tertiary_container` (#a3b18a) for full-bleed background sections to break up the white.

### Don't:
*   **DON'T** use rounded corners. Even a 2px radius destroys the "Tactical" brand integrity.
*   **DON'T** use generic grey drop shadows. Use tonal shifts or sharp-edged offsets.
*   **DON'T** use the vibrant red for anything other than a "Trigger" (CTA). Overusing it diminishes its emergency-level psychological impact.
*   **DON'T** use icons with rounded terminals. Use sharp, stroke-based iconography that matches the `Space Grotesk` geometry.