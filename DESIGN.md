---
name: Todo List
description: A list typed on a plain sheet of paper — quiet, one column, in ink.
colors:
  ink: "#042C53"
  date-blue: "#185FA5"
  priority-red: "#A32D2D"
  paper-bg: "#FBF8F1"
typography:
  body:
    fontFamily: "Courier Prime, sans-serif"
    fontSize: "17px"
    lineHeight: "32px"
  label:
    fontFamily: "Courier Prime, sans-serif"
    fontSize: "12px"
    fontWeight: 400
spacing:
  content-max-width: "600px"
  priority-gutter: "50px"
  form-card-width: "400px"
---

# Design System: Todo List

## Overview
**Creative North Star: "Quiet Paper"** (Direction B, chosen 16 Dec)

A list typed on a plain sheet of paper: one column, in ink, nothing shouting, no ruled lines. The direction draws on two community solutions — one that hides almost everything behind a small `›` toggle and pops the add-form up over a dimmed page, and a general instinct to make the interface feel personal rather than generic.

Courier Prime carries that feeling everywhere: body text, buttons, labels, the lot — one typeface for the whole page. Buttons read as typed, underlined words rather than UI chrome; priority is marked with red ink (`!!` / `!`) rather than color blocks or icons; spacing stays roomy (17px text, 32px line-height) so the page breathes like a typed sheet, not a dense app.

**Rejected / anti-reference:** the two-column sidebar grid and the red/blue/green debug outlines still present in the current `styles.css` are leftover test scaffolding from before this direction was chosen — not a style to preserve or refine, just to remove.

**Key Characteristics:**
- One centered column, not a sidebar
- Typewriter font throughout, no secondary UI font
- No boxes, no ruled lines, no background color blocks
- Priority shown as ink marks, not icons or color fills
- Playful but restrained "fun touches" (date stamp, coffee ring, a pen-line animation on completion)

## Colors
Paper and two inks: a near-black blue for everything, a lighter blue for dates and labels, and a red ink held back for priority alone.

### Primary / Secondary / Tertiary / Neutral
- **Ink** (`#042C53`): primary — all body text, headings, and typed-word buttons.
- **Date Blue** (`#185FA5`): secondary — due dates, today's date stamp, form labels, and the empty-list message.
- **Priority Red** (`#A32D2D`): tertiary — reserved only for the priority marks (`!!` / `!`) to the left of a todo; never used elsewhere.
- **Paper** (`#FBF8F1`): neutral background — the off-white page, with no lines or texture besides the optional coffee ring.

### Named Rules
**The One Ink Rule.** Colour carries meaning, not decoration: date blue marks dates and labels, priority red marks only `!!`/`!`, and everything else stays the ink colour on paper.

## Typography
**Body / Label font:** Courier Prime (typewriter), used for every piece of text on the page — one typeface reinforcing the "typed on paper" feeling, no separate UI font.

### Hierarchy
- **Body** (17px, line-height 32px, ink): todo titles and descriptions, button text, the roomy typewriter rhythm.
- **Label** (~12px, date blue): form field labels sitting above each input; capitalisation is optional.
- **Date / meta** (date blue): due dates, the today's-date stamp, the italic empty-list message.

## Layout
One centered column — not the sidebar grid currently in `styles.css`, which is leftover scaffolding to delete. `main` caps around 600px wide, centered with auto margins, with ~50px of left padding reserved for priority marks. Projects stay collapsed behind a `›` toggle at the top left rather than a permanent sidebar, expanding and hiding via a `hidden` class. The new-todo and new-project forms are structured cards — a two-column grid, fields spanning both columns except due date and priority, which sit side by side — positioned fixed in the middle of a dimmed page rather than inline in the flow. Todo rows are a single flex row (checkbox, details, delete, edit) with the date pushed right via `margin-left: auto`.

## Elevation & Depth
Flat by design — **Shadow Vocabulary:** no shadows used anywhere. The only depth cues are the dimmed overlay behind a modal form card and a thin border around the card and the notes textarea.

## Shapes
No rounded corners as a general language — the page stays flat and square-edged, like a sheet of paper. The one exception is the optional decorative coffee ring: a circular border-only shape (`border-radius: 50%`, thick translucent brown, no fill), cropped at a corner.

## Components
**Todo row.** A single flex row — checkbox, then title/details, then Edit and Delete — carried by the roomy 32px line-height. Done todos are struck through and faded. Priority shows as a red ink mark to the left: `!!` for high, `!` for medium, nothing for low.

**Button — typed word (default).** No background, no border, underlined, inherits the page font (`font: inherit`), pointer cursor. This is every button's default treatment.

**Button — primary (Add).** The one deliberate exception to typed-word buttons: solid ink background, paper-coloured text. Used only for submitting the to-do/project form, so it's the one thing on the page that visibly asks to be pressed.

**Button — outline (Cancel).** Sits beside Add inside the form's `form-actions` row, read as an outline in contrast to Add's solid fill.

**Form card.** A structured paper-coloured card: thin border, padding, ~400px max-width, a thin rule under the heading, fixed and centered over a dimmed page. Two-column grid; each field is a flex column (label above input); due date and priority share a row. Inputs are borderless but for an ink bottom rule; the notes textarea gets a full thin border instead, being larger. Labels are small and date-blue.

**Projects panel.** Hidden by default behind the `›` toggle at the top left; toggling flips a `hidden` class rather than living as a permanent sidebar.

## Do's and Don'ts
### Do:
- Do keep the whole page in Courier Prime — one typeface, no secondary UI font.
- Do mark priority with red ink symbols (`!!` / `!`) to the left of the todo, not color blocks or icons.
- Do reserve date-blue (`#185FA5`) for dates and form labels only.
- Do let buttons read as typed, underlined words by default — Add is the one deliberate exception.
- Do keep the page one centered column with roomy (32px) line spacing.

### Don't:
- Don't reintroduce ruled lines, boxes, or background color blocks on the "paper" — that's the direction the old test CSS strayed from.
- Don't use emoji for priority — the current `‼️`/`❗️` markers in `styles.css` are leftover/old, superseded by the plain `!!`/`!` ink marks.
- Don't give every button a solid background — that treatment is reserved for Add.
- Don't keep the two-column sidebar grid or the red/blue/green debug outlines in `styles.css` — they're test scaffolding, not the chosen design.
