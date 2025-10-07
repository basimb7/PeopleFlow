# Leave Management System - Design Guidelines

## Design Approach: Enterprise Productivity System
**Selected Approach:** Design System (Fluent Design + Linear-inspired aesthetics)  
**Justification:** Utility-focused HR tool requiring efficiency, clarity, and data-dense interfaces. Drawing from Linear's clean minimalism and Fluent's enterprise patterns for professional, functional design.

**Core Principles:**
- Clarity over decoration - every element serves a purpose
- Consistent, predictable interactions
- Efficient workflows with minimal clicks
- Professional appearance suitable for daily operations

---

## Color Palette

**Primary Colors (Dark Mode - Default):**
- Background Base: 222 15% 11%
- Surface: 222 13% 15%
- Surface Elevated: 222 13% 18%
- Border: 222 10% 25%

**Primary Colors (Light Mode):**
- Background Base: 0 0% 100%
- Surface: 220 13% 98%
- Surface Elevated: 0 0% 100%
- Border: 220 13% 91%

**Action Colors:**
- Primary (Approve/Submit): 217 91% 60%
- Success (Approved): 142 71% 45%
- Warning (Pending): 38 92% 50%
- Destructive (Reject): 0 72% 51%

**Text:**
- Primary: 0 0% 98% (dark) / 222 47% 11% (light)
- Secondary: 215 20% 65% (dark) / 215 16% 47% (light)
- Muted: 217 10% 50%

---

## Typography

**Font Stack:**
- Primary: Inter (via Google Fonts CDN)
- Monospace: JetBrains Mono (for leave codes/IDs)

**Hierarchy:**
- Page Titles: text-2xl font-semibold (24px)
- Section Headers: text-lg font-medium (18px)
- Card Titles: text-base font-medium (16px)
- Body: text-sm (14px)
- Captions/Meta: text-xs text-muted (12px)

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, gap-2 (buttons, tight groups)
- Standard spacing: p-4, gap-4 (cards, forms)
- Section spacing: p-6, p-8 (main containers)
- Large spacing: p-12, p-16 (page padding, major sections)

**Grid Structure:**
- Dashboard: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Leave cards: grid-cols-1 gap-4
- Stats overview: grid-cols-2 lg:grid-cols-4 gap-4
- Admin tables: Single column with responsive horizontal scroll

**Container Widths:**
- Main content: max-w-7xl mx-auto
- Forms: max-w-2xl
- Modals: max-w-lg to max-w-xl

---

## Component Library

**Dashboard Cards:**
- Stat cards showing leave balances with icon, number, label
- Pending requests card with count badge
- Quick action cards for common tasks
- Background: surface, border: border, rounded-lg, p-6

**Data Tables:**
- Zebra striping for rows (subtle background alternation)
- Sticky headers for long lists
- Row hover states
- Status badges (pill-shaped, colored by status)
- Action buttons (icon-only) aligned right

**Forms:**
- Floating labels or top-aligned labels
- Input fields: bg-surface, border-border, rounded-md, h-10
- Date pickers with calendar dropdown
- Leave type selector (radio or segmented control)
- Text areas for reason (min-h-24)
- Dark mode: inputs maintain dark background

**Navigation:**
- Sidebar (desktop): w-64, fixed left, dark surface
- Top bar (mobile): fixed top with hamburger menu
- Active state: primary color highlight + icon
- Section dividers in sidebar

**Status Indicators:**
- Pending: warning color, outlined style
- Approved: success color, filled style
- Rejected: destructive color, outlined style
- Icons: use Heroicons (Check, X, Clock)

**Buttons:**
- Primary: bg-primary, rounded-md, h-10, px-4
- Secondary: border-border, bg-transparent
- Destructive: bg-destructive
- Icon buttons: h-9 w-9, rounded-md
- Disabled state: opacity-50, cursor-not-allowed

**Modals/Dialogs:**
- Backdrop: bg-black/50
- Container: bg-surface, rounded-lg, max-w-lg
- Header with title and close button
- Footer with action buttons right-aligned

**Calendar Component:**
- Month grid view showing company holidays
- Leave days highlighted by type
- Legend showing leave types with color coding
- Navigation arrows for month switching

---

## Page Layouts

**Employee Dashboard:**
- Top: Leave balance overview (4-col grid: Total, Used, Available, Pending)
- Middle: Recent leave history table
- Bottom: Quick apply leave card + Holiday calendar

**Apply Leave Page:**
- Centered form (max-w-2xl)
- Leave type selector at top
- Date range picker (from/to)
- Reason textarea
- Leave balance summary sidebar (desktop)

**Admin Dashboard:**
- Top: Team statistics (cards showing pending, this month, team availability)
- Main: Pending requests table with approve/reject actions
- Filters: Status, Employee, Date range dropdowns

**Leave History:**
- Filterable table with search
- Columns: Date, Type, Duration, Status, Reason
- Export button for reports

---

## Icons & Assets

**Icon Library:** Heroicons (via CDN - Outline variant)
- Calendar: calendar icon
- Leave types: different icons (umbrella-casual, heart-sick, briefcase-paid)
- Actions: check, x-mark, clock, arrow-right
- Navigation: home, chart-bar, document-text, cog

**No Hero Images:** This is a functional tool, not a marketing site. Focus on data clarity.

---

## Accessibility & Dark Mode

- Default: Dark mode as primary experience
- Toggle: Sun/moon icon in top nav
- Consistent form inputs in both modes with proper contrast
- Focus states: ring-2 ring-primary ring-offset-2
- ARIA labels for icon-only buttons
- Keyboard navigation support

---

## Animations: Minimal

- Hover states: opacity or background changes only
- No page transitions
- No scroll animations
- Loading states: simple spinner, no skeleton screens