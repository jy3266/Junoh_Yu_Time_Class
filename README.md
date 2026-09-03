# Time — Course Site (Korean / English)

A bilingual (한국어 / English) static course website. It carries three related courses:

- **Time** — the course at the root of the site, and the ground the other two are built on. A production course about
  the deep mysteries and the hands-on craft of timekeeping; its syllabus, assignments, ideas and resources live here.
- **언리얼 기반 실감 콘텐츠 제작 워크숍** (Unreal Immersive Content Workshop) — time as raw
  material, run through AI collaboration tools, Arduino and Fusion 360, TouchDesigner and MadMapper, and Unreal Engine.
- **디지털 조형 실습** (Digital Form Studio) — time as raw material again, run down a different pipeline: AI collaboration,
  Arduino and sensors, Shapr3D and Fusion 360 for kinetic structures, TouchDesigner and MadMapper for real-time media.

Both studio courses link back into the Time weeks week by week.

The main nav is four tabs — **시간 (Time), 아이디어 (Ideas), 자료실 (Resources), 갤러리 (Gallery)**. The Time tab opens a
single submenu grouped into three sections: the Time course itself, the Unreal workshop, and the Digital Form Studio.

This copy exists as a working template: the layout and navigation are the scaffold, and the content is in place so that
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
| `index.html` | Home — the Time course: overview, learning objectives, page index, and the two studio courses built on it |
| `workshop.html` | Unreal workshop overview — the pipeline, the two projects, and where to start |
| `studio.html` | Digital Form Studio overview — the pipeline, the two projects, and where to start |
| `workshop-syllabus.html` | Workshop syllabus — three acts, 16 weeks, grading, studio policy, tool setup |
| `workshop-assignments.html` | Workshop briefs — prototypes, *Time Machine* midterm, *Immersive Time* final |
| `workshop-references.html` | 23 reference works, each with its point of contact with the course |
| `studio-syllabus.html` | Digital Form Studio syllabus — three acts, 16 weeks, competency levels, grading, tools |
| `studio-assignments.html` | Studio briefs — prototypes, *Time Machine* midterm, *Time or HOME* final |
| `studio-references.html` | 28 reference works, keyed to the weeks that need them |
| `syllabus.html` | Time syllabus — all 14 weeks, readings, slide decks, grading |
| `assignments.html` | Time assignments — theme (*Complications*), deliverables, per-assignment briefs |
| `ideas.html` | Index of the six Ideas sections |
| `ideas-science.html` | Time and space, the arrow of time, relativity, uncertainty |
| `ideas-experience.html` | Perception, memory, code as a temporal art form, technical topics |
| `ideas-culture.html` | Jay Griffiths, calendars, time zones, the future of nostalgia |
| `ideas-craft.html` | Sundials, the Antikythera Mechanism, escapements, dial design |
| `ideas-media.html` | Time in fiction — Orpheus, *Kindred*, *Black Mirror*, *Her*, *The Time Machine* |
| `ideas-scale.html` | Where are we? When are we? |
| `resources.html` | Annotated bibliography, video and podcasts, hardware and software notes |
| `gallery.html` | Student work and pieces by other artists |

## Layout

```
index.html, syllabus.html, …   the pages
css/style.css                  tokens, layout, light/dark, language rules
js/site.js                     language + theme toggle, nav submenus, active nav link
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

Original text, images and slides remain the work of their respective authors.
Student and artist works shown in the gallery remain the property of their creators.
