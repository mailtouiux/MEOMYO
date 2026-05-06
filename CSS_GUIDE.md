# CSS Guide — Delivery Operations Component

A complete plain-English explanation of the `myFirstComponent02.css` file for someone with basic CSS knowledge.

---

## Table of Contents

1. [CSS Custom Properties (Design Tokens)](#css-custom-properties-design-tokens)
2. [`:host` in LWC](#host-in-lwc)
3. [App Layout (CSS Grid)](#app-layout-css-grid)
4. [Sidebar Styling](#sidebar-styling)
5. [Main Area Layout](#main-area-layout)
6. [Flexbox vs Grid Quick Reference](#flexbox-vs-grid-quick-reference)
7. [The Table](#the-table)
8. [Pinned (Frozen) Columns](#pinned-frozen-columns)
9. [Badges](#badges)
10. [Transitions & Hover Effects](#transitions--hover-effects)
11. [Absolute Positioning](#absolute-positioning)
12. [Responsive Design](#responsive-design)
13. [Quick Property Reference](#quick-property-reference)

---

## CSS Custom Properties (Design Tokens)

```css
:host {
  --bg:        #ffffff;   /* white background */
  --text:      #1c1c1e;   /* dark text (almost black) */
  --text2:     #5e6a85;   /* secondary/grey text */
  --border:    #e5e5ea;   /* light grey borders */
  --hover:     #f5f5f7;   /* very light grey on hover */
  --sel:       #eef3ff;   /* light blue for selected rows */
  --accent:    #1c6ef2;   /* brand blue (buttons, links) */
  --red:       #e53935;   /* red (errors, breached) */
  --amber:     #f59e0b;   /* orange/amber (warnings) */
  --green:     #1a6e40;   /* dark green (on time) */
  --sidebar-w: 52px;      /* sidebar width */
}
```

### What are CSS Custom Properties?

CSS custom properties (also called **variables**) let you store values once and reuse them everywhere. Instead of typing `#1c6ef2` every time you need the brand blue, you write `var(--accent)`. 

**Why is this useful?**
- If you want to change the brand blue to a different shade, you only change it in one place at the top — everything updates automatically
- Makes your CSS more readable — `var(--accent)` tells you what the color means, not just the hex code
- Easy to maintain — colors are organized in one spot

**How to use them:**
```css
button { color: var(--accent); }
```

---

## `:host` in LWC

`:host` refers to the **component itself** — the outermost container that wraps everything.

**Why not `html`, `body`, or `:root`?**

In regular HTML websites, you'd write:
```css
html { --my-color: blue; }
/* or */
body { --my-color: blue; }
```

But in Salesforce Lightning Web Components (LWC), your code runs **inside** Salesforce's app, not as a standalone page. Your component is a custom element, and `:host` is the special selector that means "the component itself". LWC blocks `:root` and `html`/`body` selectors entirely for security reasons.

**Key point:** In LWC, always use `:host` instead of `html` or `body`.

---

## App Layout (CSS Grid)

```css
.app {
  display: grid;
  grid-template-columns: var(--sidebar-w) 1fr;
  height: 100%;
}
```

### What is CSS Grid?

Grid is a layout system that divides your page into **columns and rows**, like a spreadsheet. You define how wide each column should be, and the browser handles the rest.

### Breaking Down the Code

- **`display: grid`** — "Use grid layout for children of `.app`"
- **`grid-template-columns: 52px 1fr`** — Creates 2 columns:
  - Column 1 = `52px` wide (the sidebar)
  - Column 2 = `1fr` (everything else)
  
**What is `1fr`?**

`fr` means "fraction". `1fr` = "1 fraction of the remaining space". If you had `2fr`, it would take up 2 fractions. So:
```css
grid-template-columns: 100px 1fr 1fr;  /* 100px column, then 2 equal columns splitting the rest */
```

This creates the two-column layout: **narrow sidebar on the left, wide content area on the right**.

---

## Sidebar Styling

```css
.sidebar {
  display: flex;
  flex-direction: column;  /* stack items top to bottom */
  align-items: center;     /* center them horizontally */
  padding: 12px 0;
  gap: 4px;                /* 4px space between each icon */
  border-right: 1px solid var(--border);
  background: #fafafa;
}
```

### Understanding Flexbox

**Flexbox** is CSS's tool for laying out items in a **single row or column**. Think of it as "arrange items in a line and space them out".

- **`display: flex`** — "Lay out children in a line"
- **`flex-direction: column`** — "Line is vertical" (default is `row` for horizontal)
- **`align-items: center`** — "Center children perpendicular to the line" (so if it's a column, center them horizontally)
- **`gap: 4px`** — "4px space between each child"

### The Bottom-Pinned Icon

```css
.sb-bot { margin-top: auto; }
```

This is a **flexbox trick**. `margin-top: auto` absorbs all remaining vertical space above the element, pushing it to the very bottom. Perfect for avatar/menu buttons that should be at the footer of the sidebar.

### Hover Effects

```css
.sb-icon {
  transition: background .15s;
}
.sb-icon:hover { background: var(--hover); }
```

When you hover over an icon, the background changes to light grey **smoothly over 0.15 seconds** instead of snapping instantly. More on transitions later.

---

## Main Area Layout

```css
.main {
  display: flex;
  flex-direction: column;  /* stack: header → toolbar → meta → table → pagination */
  overflow: hidden;
  height: 100%;
}
```

Everything inside `.main` is stacked vertically:
1. Page header (`.ph`)
2. Toolbar (`.toolbar`)
3. Meta bar (`.meta`)
4. Table wrapper (`.tbl-wrap`) — scrolls
5. Pagination (`.pgn`)

```css
.ph { flex-shrink: 0; }
.toolbar { flex-shrink: 0; }
.meta { flex-shrink: 0; }
.pgn { flex-shrink: 0; }
.tbl-wrap { flex: 1; }
```

### What's `flex-shrink: 0`?

In a flexbox column, if space is tight, the browser wants to shrink things. `flex-shrink: 0` says: **"This element has a fixed height. Never shrink it."** So the header, toolbar, meta bar, and pagination always keep their size, while only the table wrapper (`.tbl-wrap`) shrinks if needed.

### `overflow: hidden`

This prevents `.main` itself from scrolling. Instead, `.tbl-wrap` has `overflow: auto`, so only the table area scrolls. This keeps the header and pagination visible while you scroll through the table.

---

## Flexbox vs Grid Quick Reference

| Layout Task | Use This | Why |
|---|---|---|
| 2-column layout (sidebar + content) | `display: grid` | Grid is designed for 2D layouts |
| Row of buttons in a toolbar | `display: flex` | Flexbox is simpler for 1D (row-only) layouts |
| Centering an icon inside a box | `display: flex` + `align-items: center` + `justify-content: center` | Flexbox is perfect for centering |
| Vertical stack of sections | `display: flex` + `flex-direction: column` | Simple 1D vertical layout |

**Rule of thumb:**
- **Grid** = 2D layouts (rows AND columns)
- **Flexbox** = 1D layouts (rows OR columns)

---

## The Table

```css
table {
  border-collapse: collapse;  /* removes double borders between cells */
  min-width: 100%;            /* at least as wide as the container */
}

thead {
  position: sticky;
  top: 0;          /* sticks to the top when you scroll down */
  z-index: 10;     /* floats above other content */
  background: var(--bg);
}

th, td {
  padding: 7px 10px;      /* space inside each cell */
  white-space: nowrap;    /* prevents text from wrapping to a new line */
  vertical-align: middle; /* text aligned to vertical center of cell */
  border-bottom: 1px solid var(--border);
}

tr:hover { background: var(--sel); }
```

### `border-collapse: collapse`

By default, table cells have double borders (one from the cell, one from the row). `border-collapse` removes the gap and overlaps them, so you see only one line.

### `position: sticky` — The Sticky Header

```css
thead { position: sticky; top: 0; z-index: 10; }
```

**`position: sticky`** is like a hybrid between `static` (normal flow) and `fixed` (always in place):
- The element scrolls normally **until** it hits the position you specify (`top: 0`)
- Then it **freezes in place** and stays visible while you scroll past it

This is how the table header stays visible when you scroll down through the data. Without it, the header would scroll off the screen.

**`z-index: 10`** ensures the sticky header floats above the table body, so rows don't appear on top of it.

### `white-space: nowrap`

Prevents text inside cells from wrapping to a second line. Instead, if text is too long, the column gets wider (or you get a horizontal scrollbar). This is useful for data tables where you want each value on one line.

---

## Pinned (Frozen) Columns

```css
.pin-l {
  position: sticky;
  background: var(--bg);
  z-index: 5;
}

.pin-cb { left: 0;     }  /* checkbox column — stuck at x=0 */
.pin-1  { left: 36px;  }  /* Delivery ID — stuck at x=36px */
.pin-2  { left: 136px; }  /* Reference No — stuck at x=136px */
.pin-3  { left: 236px; }  /* Status — stuck at x=236px */
.pin-4  { left: 336px; }  /* Priority — stuck at x=336px */

.pin-r {
  position: sticky;
  right: 0;   /* stuck to the RIGHT edge */
  z-index: 15;
}
```

### How Pinned Columns Work

Just like the sticky header, these columns use `position: sticky`. When you scroll the table **horizontally**, these columns freeze in place:

- **Left-pinned columns** (`.pin-l`) stay glued to the left edge with `left: 0`, `left: 36px`, etc.
- **Right-pinned columns** (`.pin-r`) stay glued to the right edge with `right: 0`

Each column needs a **`left` value** equal to the total width of all columns to its left, so they stack up correctly without overlapping:

```
Checkbox (36px) + Delivery ID (100px) = Delivery ID column starts at left: 36px
Checkbox + Delivery ID + Reference (100px) = Reference column starts at left: 136px
... and so on
```

**Why different `z-index` values?**
- Sticky header = `z-index: 10`
- Left-pinned columns = `z-index: 5`
- Right-pinned columns = `z-index: 15`

When a right-pinned column intersects the sticky header, the right column should be on top (higher `z-index`).

---

## Badges

```css
.badge {
  display: inline-flex;
  padding: 2px 7px;
  border-radius: 20px;  /* makes it a pill/capsule shape */
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}

.b-inprog    { background: #e0edff; color: #1c6ef2; }  /* light blue bg, dark blue text */
.b-expired   { background: #fde8e8; color: #c62828; }  /* light red bg, dark red text */
.b-critical  { background: #fde8e8; color: #c62828; }  /* light red bg, dark red text */
.sla-ontime  { background: #e8f5e9; color: #1b5e20; }  /* light green bg, dark green text */
.sla-breached { background: #fde8e8; color: #c62828; }  /* light red bg, dark red text */
```

### The Badge Pattern

Every badge follows the same pattern:
- **Light version of the color as background** (e.g., light blue)
- **Dark version of the color as text** (e.g., dark blue)

This creates high contrast and makes badges readable without being too harsh on the eyes.

### `border-radius: 20px`

On a small element (like a badge), `border-radius: 20px` creates the **pill/capsule shape** with fully rounded ends. For even simpler code, you can use `border-radius: 50%` on square elements to make perfect circles.

### `display: inline-flex`

Badges are laid out with flexbox (so the text and icon are centered), but they're `inline` so multiple badges can appear side-by-side in a row without taking up full width.

---

## Transitions & Hover Effects

```css
.t-btn {
  transition: background .12s;
  cursor: pointer;
}
.t-btn:hover { background: var(--hover); }

.gr-row:hover { background: var(--sel); }
```

### What is `transition`?

**`transition`** animates property changes smoothly instead of snapping instantly.

```css
transition: background .12s;
```

This says: "When the `background` color changes, animate it over 0.12 seconds instead of changing instantly."

**Without transition:**
- Hover on button → background changes **instantly** ✗ (jarring)

**With transition:**
- Hover on button → background fades in over 0.12 seconds ✓ (smooth)

### `:hover` Pseudo-Class

**`:hover`** is a special selector that applies styles **only when the mouse is over the element**. The moment you move the mouse away, the styles disappear.

### Multiple Hover States

Different elements have different hover effects:
- Buttons: background changes to light grey (`var(--hover)`)
- Table rows: background changes to light blue (`var(--sel)`)

Both use transitions to feel smooth.

---

## Absolute Positioning

```css
/* The red notification dot on the bell icon */
.ph-bell { position: relative; }  /* parent must be relative */

.ph-bell-dot {
  position: absolute;  /* position relative to .ph-bell */
  top: 5px;
  right: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;  /* perfect circle */
  background: var(--red);
}
```

### How Absolute Positioning Works

**`position: absolute`** removes an element from the normal flow and positions it exactly where you say, **relative to the nearest parent that has `position: relative`**.

Steps:
1. Parent `.ph-bell` gets `position: relative` (but stays in the normal flow)
2. Child `.ph-bell-dot` gets `position: absolute` (removed from flow)
3. `top: 5px; right: 5px;` positions it 5px from the top and 5px from the right **of the parent**

This is how the **red notification dot floats in the corner** of the bell icon. Without absolute positioning, you'd have to use margins or flexbox hacks — absolute positioning is the cleanest way to "pin a badge to a corner".

### `border-radius: 50%`

On a square element, `border-radius: 50%` creates a perfect circle. This is the standard way to make circles (vs. `border-radius: 20px` which creates a capsule shape on non-square elements).

---

## Responsive Design

```css
@media (max-width: 900px) {
  :host { --sidebar-w: 0px; }
  .sidebar { display: none; }
  .main { grid-column: 1 / -1; }
}
```

### What is `@media`?

**`@media`** is a conditional rule that applies styles **only when certain screen conditions are met**. It's the foundation of **responsive design** (sites that look good on phone, tablet, and desktop).

```css
@media (max-width: 900px) {
  /* These styles apply ONLY when the screen is 900px wide or narrower */
}
```

### What Happens on Small Screens?

On screens 900px or narrower (tablets, phones):
1. **`--sidebar-w: 0px`** — The sidebar column becomes 0px wide (invisible)
2. **`.sidebar { display: none; }`** — Hide the sidebar entirely (no space, no rendering)
3. **`.main { grid-column: 1 / -1; }`** — Main content stretches across the full width

Result: **Full-width layout on mobile, sidebar + content layout on desktop**.

---

## Quick Property Reference

### Display & Layout

| Property | Value | What it does |
|---|---|---|
| `display` | `flex` | Layout children in a row (or column) |
| `display` | `grid` | Layout children in a 2D grid |
| `display` | `inline-flex` | Flexbox but stays inline (doesn't take full width) |
| `display` | `none` | Hide the element entirely (no space) |
| `flex-direction` | `row` | Flexbox children go left-to-right (default) |
| `flex-direction` | `column` | Flexbox children go top-to-bottom |
| `gap` | `8px` | Space between flex/grid children |
| `align-items` | `center` | Center children perpendicular to the main axis |
| `justify-content` | `center` | Center children along the main axis |
| `justify-content` | `space-between` | Space children to the edges, gaps in between |

### Sizing & Spacing

| Property | What it does |
|---|---|
| `flex: 1` | Grow to fill remaining space (flexbox only) |
| `flex-shrink: 0` | Never shrink, keep fixed size (flexbox only) |
| `padding: 10px` | Space inside the element |
| `margin: 10px` | Space outside the element |
| `margin-top: auto` | Push element to the bottom (flexbox trick) |
| `height: 100%` | Take up 100% of parent's height |
| `min-width: 100%` | At least 100% of parent's width |
| `width: 100px` | Fixed width |
| `height: 100px` | Fixed height |

### Positioning & Visibility

| Property | Value | What it does |
|---|---|---|
| `position` | `relative` | Normal flow, but can be offset (and becomes parent for absolute children) |
| `position` | `absolute` | Position exactly relative to parent with `position: relative` |
| `position` | `sticky` | Scroll normally until hitting `top: 0`, then freeze |
| `position` | `fixed` | Always frozen at a position on screen |
| `z-index` | `10` | Higher number = on top of lower numbers |
| `overflow` | `hidden` | Hide content that overflows |
| `overflow` | `auto` | Show scrollbar only if needed |
| `white-space` | `nowrap` | Keep text on one line (no wrapping) |

### Styling

| Property | What it does |
|---|---|
| `background: #ffffff` | Background color |
| `color: #1c1c1e` | Text color |
| `border: 1px solid #e5e5ea` | Border (width, style, color) |
| `border-radius: 8px` | Round the corners |
| `border-radius: 50%` | Perfect circle on square elements |
| `transition: background .15s` | Animate property changes over 0.15 seconds |
| `cursor: pointer` | Show pointer cursor on hover |
| `opacity: 0.5` | 50% transparent |
| `font-size: 12px` | Text size |
| `font-weight: 500` | Text boldness (400 = normal, 700 = bold) |

### Pseudo-Classes (Only When Condition is True)

| Selector | When it applies |
|---|---|
| `:hover` | When mouse is over the element |
| `:focus` | When element is focused (keyboard/click) |
| `:active` | When element is being clicked |
| `:first-child` | If element is the first child of its parent |
| `:last-child` | If element is the last child of its parent |

---

## CSS Variables Used in This Component

| Variable | Value | Used For |
|---|---|---|
| `--bg` | `#ffffff` | Background (cells, badges, etc.) |
| `--text` | `#1c1c1e` | Main text color |
| `--text2` | `#5e6a85` | Secondary/grey text |
| `--border` | `#e5e5ea` | Borders, dividers |
| `--hover` | `#f5f5f7` | Hover background (buttons, icons) |
| `--sel` | `#eef3ff` | Selected/hovered row background |
| `--accent` | `#1c6ef2` | Brand blue (links, buttons, active states) |
| `--red` | `#e53935` | Errors, critical, breached |
| `--amber` | `#f59e0b` | Warnings, pending |
| `--green` | `#1a6e40` | Success, on-time |
| `--sidebar-w` | `52px` | Sidebar width (changes to 0 on mobile) |

---

## Summary

This CSS builds a **data grid dashboard** with:
- ✓ Two-column layout (sidebar + main) using Grid
- ✓ Vertical stacking inside main using Flexbox
- ✓ Sticky table header and frozen columns for easy data reading
- ✓ Smooth hover effects with transitions
- ✓ Colored badges for status indicators
- ✓ Responsive design that hides sidebar on mobile

The code uses **CSS variables** (design tokens) at the top so colors and sizes can be changed in one place, **Flexbox** for rows and columns, **Grid** for the main 2-column layout, and **Sticky positioning** to keep headers and side columns frozen while scrolling.

All styling is **scoped to the LWC component** (using `:host` instead of `:root`), meaning these styles only apply to this component and won't affect the rest of Salesforce.
