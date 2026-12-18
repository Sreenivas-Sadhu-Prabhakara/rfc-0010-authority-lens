# Authority Lens

Split a short note into user-entered statements, manually label their role, add context or evidence notes, filter unresolved labels and export a reading worksheet with the source context.

**Intended website:** [Open utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0010-authority-lens/) · [Source repository](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0010-authority-lens)

Publication and live checks are handled by the daily runner; this build does not claim a live deployment.

## Community benefit

Keep questions, proposals and reported observations visibly distinct when reading an unfinished idea. Audience: Community readers, discussion facilitators and digital-literacy teachers.

## Run and test

From this directory run `python3 -m http.server 8000`, then open `http://localhost:8000`.
ES modules need a local HTTP server; opening index.html directly as a file is unsupported.
No dependencies or build step. Run `node --test` with Node 22 or newer.
All assets use relative URLs for GitHub Pages. `.nojekyll` enables direct static serving.

After loading, all interactions and text exports work offline in the open tab. No service worker is installed, so offline reload is not promised. External reference links need a connection. Inputs stay in memory; download results before closing or refreshing. No tracking, persistence, uploads, messages or external runtime requests.

## Evidence and boundaries

[Official RFC 10](https://www.rfc-editor.org/rfc/rfc10.txt) · [Metadata](https://www.rfc-editor.org/info/rfc10) · [Errata](https://www.rfc-editor.org/errata_search.php?rfc=10).

RFC 10 CONTENT: timely unpolished notes and unanswered questions accepted; written statements should not automatically be treated as authoritative. FORM: provenance matters through author, affiliation, date and title.

Original manual annotation method inspired by the CONTENT rationale. Role labels and context fields are modern choices, not RFC categories or submission rules. No automatic fact checking, sentence-completeness gate, confidence score or RFC number assignment. One line per statement, maximum 24; default unclassified; labels never verify truth. Source title and context are optional and missing context is shown explicitly. Edits stay in memory; worksheet export remains available offline.

Original manual reading aid. These labels are our design, not RFC 10 submission categories. No language model, automatic fact check, authority score or truth verification is used. An unanswered question is welcome. You choose one statement per line; punctuation is not judged. Replacing cards clears annotations. Work stays in memory: download the worksheet before closing or reloading.

Official status: UNKNOWN · Legacy stream. UNKNOWN is distinct from HISTORIC. RFC 10 is obsoleted by RFC 16 and updated by RFCs 24, 27 and 30. It is not current submission guidance. Obsoleted by [RFC 16](https://www.rfc-editor.org/rfc/rfc16.txt); updated by [RFC 24](https://www.rfc-editor.org/rfc/rfc24.txt), [RFC 27](https://www.rfc-editor.org/rfc/rfc27.txt), and [RFC 30](https://www.rfc-editor.org/rfc/rfc30.txt). Relevant successor texts were reviewed for context; their historical rosters are not current contact information.

Full cached text including complete address list read. Official status UNKNOWN is not HISTORIC; RFC 10 is superseded, not current submission guidance. Historical names and institution labels are snapshots, not current contacts. Successor spelling inconsistencies are documented, not silently treated as verified identity. Authority Lens labels are user judgments and do not verify claims. Roster matching uses explicit stable site keys, not fuzzy identity inference; no contacts are messaged.

Reviewed at 2026-12-18T23:32:51.583980+00:00. Official errata search returned no matching entries. Original source SHA-256: `3fd9694cf3fba6f2576b17b4945605215a2fda4b7319d6c1ac60de555e4e4220`.

## Example and teaching

“Could batching reduce waiting?” can remain an unanswered question. “Try collecting three updates” is a proposal. “I saw a shorter queue once” is a reported observation, with limited context. All three labels are reader judgments.

Label the three example statements. Add “one local experiment; no comparison group” as context for the observation. Would a polished paragraph make that evidence stronger? Export the worksheet and discuss the unresolved question.

See [PROMOTION.md](./PROMOTION.md) for original share copy and a teaching exercise.

## Accessibility and contributions

Native labeled controls, keyboard navigation, visible focus indicators, text results alongside decorative visuals, and responsive layouts. Report issues with the input, expected behavior and source section. User text is inserted as text, never executed as HTML.

## Publication

The daily runner runs the tests before repository and GitHub Pages publication. `ci/test.yml` is an inactive optional Actions template; no `.github/workflows` file is shipped with the current credential.

Original code is MIT licensed. Referenced RFCs retain their own notices. This independent project is not affiliated with the RFC Editor or IETF.
