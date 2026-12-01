# Prompt Engineering: Interactive Textbook

A responsive, dependency-light interactive textbook that teaches prompt design, evaluation, and production practice. It runs as a static site; no account or build step is required.

## Run locally

From this directory, start any static file server, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`. The JavaScript uses browser APIs for clipboard and local progress; lesson reading itself is available from the page. If opened directly from disk, browser clipboard permissions may be unavailable.

## Site structure

- `index.html` — semantic page frame, prompt builder, flowchart region, reference desk, and primary references.
- `styles.css` — editorial visual system, responsive layout, keyboard focus, and reduced-motion support.
- `app.js` — modular curriculum data and interactions (search, path filters, lessons, practice, quiz, progress, glossary, prompt builder, and flow maps).
- `lesson-content.mjs` — 90 individually authored practice notes that deepen each lesson.
- `topic-diagrams.mjs` — builds a topic-specific applied diagram for every lesson from its own examples, explanation, risks, and practice task.
- `COVERAGE.md` — curriculum coverage audit and implementation status.
- `scripts/build-fallback.mjs` — generates the static 90-lesson `<noscript>` catalog from lesson data.

## Curriculum organization

The lesson catalog is organized by learning path in `app.js`. Each lesson is registered with a path, definition, use rationale, weak example, improved example, exercise, limitation/tradeoff, and a related concept. Each chapter now adds a path-specific explanation and workflow flowchart to a guided, annotated lesson walkthrough. Add or revise lessons with `add(path, title, definition, why, weak, strong, exercise, tradeoff, related)`, using an existing path key or adding a path to the `paths` list. Add a distinct entry to `teachingNotes` in `lesson-content.mjs` for every new title; `topic-diagrams.mjs` builds each topic figure from the lesson data; add a chapter flow and readable text equivalent to `chapterGuides` in `app.js` for every new path. For platform behavior, cite a current official document and identify it as platform-specific.

Every lesson is a guided chapter with an annotated weak/strong example, a four-pass application walkthrough, a dedicated practice note, and an exercise. All 90 topics have their own interactive applied diagram, populated by that topic’s definition, examples, risks, and practice. Diagram forms vary across workflow, comparison, decision, hierarchy, and revision-loop figures. All 17 learning paths also have distinct chapter flowcharts, and the five-stage concept maps remain a separate learning aid. Every diagram has selectable stages, step-specific explanations, and a readable text equivalent; arrows remain visible on mobile and transitions respect reduced-motion preferences. The home page links directly to the six general workflow maps. The P–R–O–M–P–T builder is a client-side aid; it does not send data. Completion state is stored in the browser's local storage. The quiz is formative rather than a certification. Capstone work remains on the page and is not uploaded.

## Adding and revising content

1. Find the relevant path in `paths` and add a focused lesson with `add(...)`.
2. Give it its own realistic weak and stronger examples; state why the technique helps and when it may fail.
3. Add practice that asks the learner to apply or diagnose the concept.
4. Update `COVERAGE.md` and test links between prerequisites and follow-up topics.
5. For model or platform behavior, verify current primary documentation and date or label the claim as model-dependent.
6. Run `node scripts/build-fallback.mjs` after editing lesson data to refresh the full static catalog.
7. Check the page at mobile and desktop widths, keyboard-only navigation, reduced-motion preference, and with JavaScript disabled.


### Author profile

The About the Author section is maintained in `index.html`; its responsive styling is in `styles.css`. The portrait is stored at `assets/prasanna-sundaram.jpg`. Update the biography only from verified author-provided material, and keep private contact details out of this public site.
