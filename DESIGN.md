---
name: Studio Artelion
description: Before, After, Built. A black drafting panel and a concrete-grey page frame the studio's own renders and before photos; serif headlines, thin site-rails with gold survey marks.
colors:
  black: "#000000"
  ink: "#141414"
  concrete: "#E3E4E0"
  concrete-2: "#D3D5D0"
  paper: "#F4F5F2"
  rule: "#B9BCB5"
  muted: "#4F524D"
  gold: "#F9B81B"
  white: "#FFFFFF"
  on-black: "#CFCAC0"
  on-black-soft: "#B9B4AA"
  line-on-black: "#2C2B28"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "56px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "50px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-small:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.2
  lede:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  eyebrow:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.14em"
    textTransform: "uppercase"
  status:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.04em"
rounded:
  none: "0px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "64px"
  grid-gap: "32px"
  section-top: "120px"
  section-bottom: "128px"
  head-gap: "52px"
components:
  button-primary-on-black:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 26px"
  button-primary-on-black-hover:
    backgroundColor: "{colors.gold}"
  button-primary-on-concrete:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 26px"
  nav-cta:
    borderColor: "#57534B"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 20px"
  status-chip:
    borderColor: "{colors.rule}"
    textColor: "{colors.ink}"
    padding: "5px 10px"
  status-chip-finished:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  photo-label:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    padding: "7px 12px"
  before-tag:
    backgroundColor: "{colors.black}"
    textColor: "{colors.gold}"
    padding: "7px 10px"
---

# Design System: Studio Artelion

## Overview

**Creative North Star: "Before, After, Built"**

The site is a site board, not a brochure. The studio's own 3D renders and real before photos are the proof, so they get big, clean frames of their own, and the words live on a solid black drafting panel that continues straight out of the black header (the same black the logo sits on, so the logo's rectangle disappears). Thin white "site rails" with small gold square survey marks run across photos like setting-out lines on a plan; that is the only ornament.

Type is a warm, slightly chunky serif (Young Serif) for every headline and project name, against a plain grotesk (Hanken Grotesk) for everything that explains. Colour is three-part: black panels and bars, a cool concrete-grey page (taken from the rendered walls, deliberately not cream), and the logo's golden yellow used only in small marks: survey squares, the BEFORE tag, eyebrows, hover underlines, focus rings.

**Key Characteristics:**
- Text never sits on a photo. Copy goes on black or concrete; photos stay clean.
- Black at the top and bottom (header, hero panel, footer), concrete in between.
- Gold is a marker, never a field and never body text on light backgrounds.
- Square corners on photos and panels; only buttons are pills and only icons sit in circles.
- Every project shows real place and year exactly as in the portfolio, plus an ON-GOING or FINISHED status chip.

**Style base:** `image-first-grid-layout` (photo-led grid, big hero image, asymmetric 7/5 project grid), adapted for a trust-first licensed studio.

## Colors

- **Black** (#000): header, hero panel, footer, the before card, the BEFORE tag. The logo is only ever placed on it.
- **Ink** (#141414): all text on concrete and paper, the FINISHED chip, the dark button on light sections.
- **Concrete** (#E3E4E0): the page. **Concrete 2** (#D3D5D0): image loading fill and alternate bands (for example Reviews). **Paper** (#F4F5F2): occasional lighter band (Contact), never cream.
- **Rule** (#B9BCB5): hairlines and the ON-GOING chip border on concrete.
- **Muted** (#4F524D): secondary text on concrete (6.3:1).
- **Gold** (#F9B81B): eyebrow on black (about 12:1), survey squares, BEFORE tag text, hover underlines, button hover fill, focus outline. Never as text on concrete or paper (fails AA).
- **On-black** (#CFCAC0, 12.8:1) for lede and card copy on black; **on-black-soft** (#B9B4AA, about 10:1) for small credential and footer text.

### Named Rules
**The Clean Render Rule.** No headline, lede or button ever sits on a photograph, with or without a scrim. The only things allowed on a photo are the small white photo-label chip (ink text, 18:1), the black BEFORE tag, the before card and the site rails. This is the fix for the hero legibility issue and holds at every width.

**The Gold Is a Mark Rule.** Gold appears in squares, tags, lines and hovers; at most one gold text element per screen (the hero eyebrow).

## Typography

**Display:** Young Serif 400. **Body:** Hanken Grotesk 400/500/600. Both from Google Fonts with `display=swap`.

- **Display** (56px/1.05, -0.02em): hero headline only, max about 8 words, `text-wrap: balance`, in a 472px column. Phone: 38px/1.08.
- **Headline** (50px/1.08): section titles. 1100px: 44px. Phone: 32px.
- **Title** (24px; 20px in side cards): project and service names. Phone: 20px.
- **Lede / Body** (17px/1.6): max 440 to 600px measure. Phone: 16px.
- **Small** (14px/1.5): card copy, credentials, footer.
- **Eyebrow** (13px, 600, 0.14em caps, gold on black only, ink on concrete) with a 7px gold square before it.
- **Status** (13px, 600, 0.04em caps) inside chips.

## Layout

Content width 1312px (64px gutters at 1440). Sections on concrete use 120px top / 128px bottom padding (96/104 under 1100px, 72/72 on phone with 20px gutters). Section heads are a 7/5 grid: serif headline left, muted intro and a text link right, aligned to the bottom, then 52px to content (32px on phone, stacked).

**Hero (desktop):** 768px tall, two columns: a 592px black panel (padding 80 56 56 64) and the render stage filling the rest. The panel stacks eyebrow, headline, lede and actions at the top, and the principal-architect credential (gold-ring seal icon, name in white 600, one line of role) pinned to the bottom above a hairline. The stage shows the Greenmeadows render with `object-fit: cover` at about 56% 62% so the house, not the power lines, fills the frame; a white photo label top-left; site rails (left edge, 64px from right, one horizontal at 392px from the bottom) with gold survey squares at the crossings; the 360px black before card bottom-right (184px before photo, BEFORE tag, serif title, two-line caption).

**Hero (phone, 375):** header 64px black, logo 40px tall, Menu pill. Then the black panel first: padding 32px 20px 28px, eyebrow, 38px headline, 16px lede, primary button full width with the text link under it. Then the stage as a 4:3 block (about 281px) with the photo label; the before card leaves the photo and sits below it as a full-width black card with the before photo at 16:9 (side by side "After / Before" reading stays). Rails reduce to the single horizontal line with two gold squares. The credential moves under the before card on black. All hero text is on solid black at every width: 21:1 headline, 12.8:1 lede.

**Breakpoints:** 1279px (hero panel 520px, headline 50px), 1100px (nav to Menu, 7/5 grids to stacks where noted), 900px (hero stacks: panel over stage, stage 16:10), 560px (phone).

## Elevation & Depth

Flat. Panels and sections carry no shadow. Only the before card lifts off the render (`0 24px 60px rgba(0,0,0,.35)`). Hover on project photos is a 1.03 scale inside a clipped frame, never a card lift.

## Shapes

Square corners everywhere (photos, panels, chips, cards). Pills for buttons only; circles for social icons and the credential seal. Lines are 1px hairlines: white at 28% on photos, #2C2B28 on black, rule grey on concrete. Gold survey squares are 7px.

## Components

- **Header:** 84px black bar, logo 54px tall left, nav right (15px, #D9D5CC, white plus gold underline on hover), outline pill CTA "Start your project" to the Facebook page. Under 1100px: logo plus a white "Menu" pill opening a full-screen black menu with 40px serif links and the white CTA.
- **Buttons:** white pill on black (hover gold), ink pill on concrete (hover black). 52px tall, 600 15px label, Messenger-style chat icon on the primary. Hover lifts 1px; active presses 1px. Focus: 2px gold outline, 4px offset. Phone: full width.
- **Text link:** 500 weight with a 1px underline border (white 45% on black, ink on concrete) and a trailing arrow; border turns gold on hover.
- **Project card:** photo in a square frame, then a meta row: serif title, muted "Place, Year" line (exactly as in the portfolio), status chip right. Main card 596px photo, side cards 226px.
- **Status chip:** ON-GOING outlined; FINISHED filled ink with white text.
- **Before card:** black card, before photo with BEFORE tag, serif title, caption. Reused in the Before and After section.
- **Photo label:** white chip with 13px ink text, top-left of a render, naming project and place.

## Sections

1. **Header:** as above.
2. **Hero:** as above. Headline "Homes and shops, from 3D design to keys." Primary "Start your project" to https://www.facebook.com/archienassociates/; secondary "View projects" scrolls to Projects.
3. **Projects** (shown in the mockup): head "From Pampanga homes to a salon in BGC." plus 7/5 grid of one large and two side projects; below it a second row of three equal cards (4/4/4) and a "See all projects" link opening a filter row (All, On-going, Finished, Interiors). Use only portfolio projects with real names, places and years; never the watermarked images listed in PRODUCT.md. Phone: one column, photos 4:3.
4. **Services:** concrete-2 band. Section head left, then a 3-column list of the real services (Architectural design, Interior design, Engineering services, design/build), each a numbered row with a hairline on top, serif title, two-line muted blurb, and a small render crop (16:10). Mention renovation, fit-outs, landscape and site supervision in the blurbs. Phone: stacked rows, crop on top.
5. **Before and After:** black band (the second black moment). Three pairs side by side at 1440: Greenmeadows (p12_06 / p11_09), Parklane Fairview (p29_00 / a clean render from that project if unwatermarked, else skip), Tandang Sora (p43_08 / p43 render). Each pair is a before card next to its after render, labels BEFORE in gold tag and AFTER in white chip. Phone: each pair stacks, before over after.
6. **Studio (About and team):** concrete. Left 5 columns: short sample about copy plus the real values (Ingenuity, Passion, Honesty, Responsibility, Efficiency, Commitment) as a hairline list. Right 7 columns: three team rows with real names, roles, schools and years of experience exactly from PRODUCT.md. No team photos (none usable); use the gold-ring seal with initials. Phone: stacked.
7. **Reviews:** concrete-2 band, three sample quote blocks in serif 22px, first name and last initial, place, project type. No avatars, no stars, no counts. Logged as sample in HANDOFF-NOTES.md.
8. **Gallery:** concrete. An image-first masonry of 6 to 8 clean renders and built photos (interiors p53 to p56, Tagaytay supervision p45 to p46, construction p34_04) with photo labels; built photos labelled "Built" or "On site". Phone: two columns, then one under 400px.
9. **Contact:** paper band. Left: headline "Tell us about your lot." and the primary button to Facebook plus an Instagram outline button. Right: the service areas (Metro Manila, Bulacan, Pampanga, Tarlac, Rizal, Cavite) as a hairline list. No phone, email, address or office hours (we do not have them); no form.
10. **Footer:** black. Logo 66px, one line on project areas and how to reach the studio, round social icons (Facebook, Instagram), legal row with tagline "Architecture Beyond Form". Phone: stacked, centred icons.

## Motion

Easing `cubic-bezier(.16,1,.3,1)` for reveals, 600 to 800ms; all of it off under `prefers-reduced-motion: reduce` (content shows at rest).

- **Hero intro:** the black panel is static (no flash on load). Eyebrow fades in (0ms), headline reveals word by word from a 100% clip mask (40ms stagger, 700ms), lede and actions fade up 12px (300ms delay), credential fades last (500ms). The stage render reveals with a clip-path wipe from left to right (900ms), then the site rails draw (scaleX/scaleY from 0, 600ms) and the gold squares pop in; the before card slides up 24px and fades (at 900ms).
- **Projects:** section head words reveal; cards fade up 16px with 80ms stagger as they enter; photo scale 1.03 on hover.
- **Services:** rows' top hairlines draw left to right, then text fades up.
- **Before and After:** the after render wipes in from the before card's side (clip-path), once, on enter.
- **Studio, Reviews, Gallery, Contact:** headings word reveal; blocks fade up 12px with 60 to 80ms stagger.
- **Signature moment:** none beyond the rails drawing. No 3D and no generative background in this direction; the work is the spectacle. Phone: same reveals, shorter (500ms), rails only the horizontal line.

## Do's and Don'ts

### Do:
- **Do** keep every headline, lede and button on solid black, concrete or paper; photos stay clean.
- **Do** keep the hero headline to about 8 words at 56px.
- **Do** copy project names, places, years and team facts exactly from PRODUCT.md.
- **Do** place the logo only on black, at its own proportions.
- **Do** keep text contrast at WCAG AA or better (body 4.5:1, large 3:1); every pairing listed in Colors passes.
- **Do** mark sample content (reviews, about copy) in HANDOFF-NOTES.md.

### Don't:
- **Don't** put text on renders, even with a gradient scrim; that was the rejected first version.
- **Don't** use cream or beige backgrounds; the page is concrete grey.
- **Don't** use gold for text on light backgrounds or as a section fill.
- **Don't** show "Archiena", watermarked renders, the DTI certificate or the team selfie.
- **Don't** invent a phone, email, address, office hours, project counts, awards or ratings.
- **Don't** add rounded cards, drop shadows on sections, glass effects or avatars.
