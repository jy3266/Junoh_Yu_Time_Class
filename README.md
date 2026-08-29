# Time — Course Site (Korean / English)

A bilingual (한국어 / English) static course website for **Time**, ITPG-GT 2040 at NYU ITP.

The structure, content, images, slide decks and embedded videos are adapted from
[Jeff Feddersen's Time course site](https://www.fddrsn.net/teaching/time/). This copy exists as a
working template: the layout and navigation are the scaffold, and the content is in place so that
each section can be swapped for your own material.

## Live site

Published with GitHub Pages from the `main` branch.

## Language switching

Every translatable string exists twice in the markup, tagged `lang="en"` and `lang="ko"`.
`css/style.css` hides one set based on `data-lang` on `<html>`; `js/site.js` toggles it and
remembers the choice in `localStorage`. There is no build step and no runtime translation —
open any `.html` file directly and it works.

A light/dark theme toggle works the same way, via `data-theme`.

## Pages

| File | Section |
| --- | --- |
| `index.html` | Home / overview, learning objectives, past sessions |
| `syllabus.html` | 02025 syllabus — all 14 weeks, readings, slide decks, grading |
| `assignments.html` | Theme (*Complications*), deliverables, per-assignment briefs |
| `ideas.html` | Index of the six Ideas sections |
| `ideas-science.html` | Time and space, the arrow of time, relativity, uncertainty |
| `ideas-experience.html` | Perception, memory, code as a temporal art form, technical topics |
| `ideas-culture.html` | Jay Griffiths, calendars, time zones, the future of nostalgia |
| `ideas-craft.html` | Sundials, the Antikythera Mechanism, escapements, dial design |
| `ideas-media.html` | Time in fiction — Orpheus, *Kindred*, *Black Mirror*, *Her*, *The Time Machine* |
| `ideas-scale.html` | Where are we? When are we? |
| `resources.html` | Annotated bibliography, video and podcasts, hardware and software notes |
| `gallery.html` | Student work and pieces by other artists |
| `exhibit.html` | COMPLICATIONS at the Horological Society of New York |

## Layout

```
index.html, syllabus.html, …   the pages
css/style.css                  tokens, layout, light/dark, language rules
js/site.js                     language + theme toggle, active nav link
assets/YYYY/MM/…               images, GIFs, slide PDFs, Arduino zips
```

Assets keep the original `YYYY/MM/filename` paths so a reference in the text is easy to trace
back to its source.

## Editing

To replace the content with your own: edit the `.html` files directly. Keep each `lang="en"` block
paired with a `lang="ko"` block — if one is missing, that text simply disappears when the reader
switches languages. To check the pairing:

```sh
for f in *.html; do
  en=$(grep -oE '(^|[^-a-z])lang="en"' "$f" | wc -l)
  ko=$(grep -oE '(^|[^-a-z])lang="ko"' "$f" | wc -l)
  echo "$f  en=$en ko=$ko"   # en should be exactly ko + 1 (the <html lang="en"> tag)
done
```

## Credit

Original course, text, slides and photographs: **Jeff Feddersen**, NYU ITP.
Student and artist works shown in the gallery remain the property of their creators.
