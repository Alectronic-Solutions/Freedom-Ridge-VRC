# Accessibility testing checklist

The automated tests (`npm run build && npm run test:a11y`) run axe-core on every page and check keyboard behavior. They catch a lot, but not everything. Automated tools find somewhere between a third and half of WCAG problems. Everything below needs a person.

Run this checklist before a major release, and after any change to the header, menus, forms, or page templates. Record the date and results in the accessibility statement (`src/app/[locale]/accessibility/page.tsx`) and the conformance report (`src/lib/acr.ts`).

Test at least these pages in both English and Spanish:

- Home (`/en/`)
- A service page (`/en/services/housing/`)
- Eligibility (`/en/eligibility/`)
- Contact, with the form (`/en/contact/`)
- A web form (`/en/forms/new-client-intake/`)
- Search, with a query (`/en/search/?q=housing`)
- Events, with a filter (`/en/events/`)
- The accessibility statement and conformance report

## 1. Keyboard only

Put the mouse away.

- [ ] Tab from the top of the page. "Skip to main content" is the first thing that gets focus, and it is visible.
- [ ] Press Enter on it. Focus lands at the start of the main content.
- [ ] Every link, button, and field can be reached with Tab and used with Enter or Space.
- [ ] The focus ring is always visible, and never hidden behind the sticky header.
- [ ] Tab order follows the reading order.
- [ ] Open each header menu with Enter. Tab into its links. Escape closes it and puts focus back on the menu button.
- [ ] Open the Veterans Crisis Line dialog. Focus stays inside the dialog. Escape closes it and focus goes back to the button.
- [ ] On a phone-width window, open the Menu button and reach every link.
- [ ] Submit the contact form empty. Focus moves to the error summary, and each link in it moves focus to its field.
- [ ] Event filter chips toggle with Enter and Space.
- [ ] FAQ questions open and close with Enter.
- [ ] On the homepage, every link in the four trail stops can be reached while the map is pinned, and the focused stop is on screen.
- [ ] Open the chat, ask a question and close it with Escape. Focus goes back to the button.

## 2. Screen readers

Use at least two of these combinations:

| Screen reader | Browser | Platform |
| --- | --- | --- |
| NVDA | Firefox or Chrome | Windows |
| JAWS | Chrome | Windows |
| VoiceOver | Safari | macOS and iPhone |
| TalkBack | Chrome | Android |

- [ ] The page title is read on load and says which page this is.
- [ ] The heading list (NVDA: Insert+F7, VoiceOver: rotor) has one h1 and makes sense as an outline.
- [ ] Landmarks are listed: banner, the "Main" navigation, main, contentinfo.
- [ ] Menu buttons announce "collapsed" and "expanded".
- [ ] The current page is announced in menus and breadcrumbs ("current page").
- [ ] Form fields read their label, "required", and any hint. Errors are read when you move to the field.
- [ ] The error summary is read when it appears.
- [ ] The search result count is announced without moving focus.
- [ ] The contact form and "Was this page helpful?" thank-you messages are read.
- [ ] Spanish pages are read with a Spanish voice. On the language help page, each language line switches voice.
- [ ] Decorative images and icons are not announced.

## 3. Zoom, reflow, and text spacing

- [ ] Browser zoom to 200 percent. Nothing is cut off or overlapping.
- [ ] Browser zoom to 400 percent on a 1280 pixel window (equal to a 320 pixel screen). Everything fits in one column with no sideways scrolling, except the conformance report tables, which scroll inside their own box.
- [ ] Apply the text spacing bookmarklet (line height 1.5, paragraph spacing 2, letter spacing 0.12, word spacing 0.16). No text is clipped or hidden.
- [ ] Set the browser's default font size to 200 percent. Text grows and nothing breaks.

## 4. Color and contrast

- [ ] Check both the light and dark themes (moon button in the top bar).
- [ ] Windows High Contrast mode (Settings, Accessibility, Contrast themes). Buttons have edges, the focus ring is visible, the current menu item is highlighted, and the flag stripe still shows.
- [ ] Nothing relies on color alone: links in text are underlined, errors have text and an icon, selected filters have a filled shape.
- [ ] Run a color blindness simulation (Chrome DevTools, Rendering, Emulate vision deficiencies).

## 5. Motion

- [ ] Turn on "reduce motion" in the operating system. The trail map is four still pictures beside their text, and nothing slides or fades.
- [ ] With reduced motion off, only the ridge photograph and the closing flag move by themselves. "Pause motion" stops both, and they stay stopped on the next page.

## 6. Content

- [ ] Link text makes sense out of context ("Download PDF (PDF, 5 KB, 1 page)", not "click here").
- [ ] New alt text describes what an image shows when the image carries meaning, and is empty when it is decorative.
- [ ] New copy is plain language, about an 8th grade reading level. Short sentences, "you", the action first.
- [ ] New copy has no em dashes (a project rule).
- [ ] Any new PDF is also available as a web page, or is listed as a known limitation.
- [ ] Veterans Crisis Line numbers are still correct in both languages. Check against va.gov and veteranscrisisline.net.

## Recording results

After a round of testing:

1. Update `acrEvaluated` in `src/lib/acr.ts` with the month.
2. Change any row whose status changed, with a plain remark.
3. Add new known problems to the Known limitations list on the accessibility statement, with a workaround.
4. If screen reader testing was done, replace the "scheduled" line in both the statement and the report with what was tested.
