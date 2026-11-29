# Curriculum coverage audit

Status key: **Drafted** = substantive lesson content is present; **Interactive** = a relevant working activity or control exists; **Reviewed** = checked for coverage and wording during this build; **Linked** = prerequisite/follow-up is connected or cross-referenced. This audit is internal and maps the requested curriculum to the implementation. The site is a broad first release; it does not claim exhaustive research on every platform.

## A. P–R–O–M–P–T

| Topic | Location | Drafted | Interactive | Reviewed | Linked |
|---|---|---|---|---|---|
| Purpose, Role, Output, Markers, Parameters, Tone: purpose, help/no-help cases, mistakes, weak/improved examples, exercises | Six “P–R–O–M–P–T” lessons in `framework` | Yes | Builder fields | Yes | Yes |
| Combine six parts in complete prompts; explain framework is practical, not standard/guarantee | “Put the six parts together”; builder | Yes | Copyable live builder | Yes | Yes |

## B. Curriculum

| Curriculum area and explicit topics | Lesson(s) / location | Drafted | Interactive | Reviewed | Linked |
|---|---|---|---|---|---|
| 1. Foundations: definition/boundaries; prompt/context/instruction/application; tokens, probability, generation; training/inference/fine-tuning; context/truncation; uncertainty/model behavior; conversation assembly; model/product/API/application | Foundations path: 7 focused lessons | Yes | Search, path, practice | Yes | Yes |
| 2. Structure: roles/priority; task/context/input/constraints/examples/output; implicit/explicit; order/group; trusted/untrusted; delimiters; templates/variables/substitution | Structure & hierarchy path: 5 focused lessons | Yes | Practice and related links | Yes | Yes |
| 3. Core techniques: zero-shot; one-shot/single-shot; few-shot; instruction; role; contextual; constraint; negative; structured output; examples; Q&A; decomposition; chain/prompt chaining; iteration; self-critique; chain-of-thought distinction; meta-prompting; automatic optimization; multi-agent | Core techniques path: technique-specific entries plus explicit chaining vs chain-of-thought lesson | Yes | Compare examples, practice, search | Yes | Yes |
| 4. Specification: vague-to-precise; audience/purpose/scope/assumptions; clarity; specificity/flexibility; ambiguity; criteria/done; priority/conflict; boundary/fallback; clarify/assume; length/relevance; failure-led revision | Writing & specification path: 7 lessons; P–R–O–M–P–T builder | Yes | Builder, capstone | Yes | Yes |
| 5. Examples: representativeness, quality, diversity, order, labels, demonstrations; positive/negative/edge/contrastive; imbalance/bias; leakage/overfit/brittleness; formatting; zero/one/few choice; test gains | Examples path and zero/one/few-shot lessons | Yes | Exercises and quiz | Yes | Yes |
| 6. Output: format/length/detail/voice/reading level/audience; common forms; JSON/schema fields/types/null/enums/escaping; output-only limits; fact/assumption/inference; citations/evidence; parse/repair/retry; people/software/model consumers | Output control path: 5 lessons | Yes | Structured practice | Yes | Yes |
| 7. Reasoning/planning: decomposition; planning; sequential artifacts; research-outline-draft-review chains; safe handoffs; propagation; iterative refinement; rationale/evidence/checks; rubric and self-check limits; chain-of-thought distinction; long tasks/memory | Reasoning path: 4 lessons plus chaining and critique | Yes | Practice and capstone | Yes | Yes |
| 8. Grounding/retrieval: supplied material; document Q&A/extraction; RAG stages; citations; conflicting/stale sources; fact vs inference; insufficient evidence; long/multiple docs; source boundaries | Grounding path: 4 lessons; RAG flow map | Yes | Flow map and practice | Yes | Yes |
| 9. Common task patterns: summary/rewrite/translation/editing; extraction/classification/normalization; research/comparison/synthesis/QA; ideation/planning/decision; tutoring/quizzes/feedback; coding/debugging/review/tests/docs; data/spreadsheets; email/reports/proposals/notes; support/KB; creative; high-impact human review | Patterns path: focused reusable templates and adaptation/failure notes across 10 lessons | Yes | Practice, search, capstone | Yes | Yes |
| 10. Multimodal: images/visible vs hidden; spatial/chart/diagram/screenshot/docs; audio tasks; video/timestamps; mixed inputs; model/product limits | Multimodal path: 2 lessons | Yes | Practice | Yes | Yes |
| 11. Tools/agents: tools vs text, descriptions/schema/returns, function calling, errors/retries/fallback, grounding in returns, agent loop, permissions/least privilege/side effects, approval, injection/untrusted data, autonomous limits | Tools path: 3 lessons; tool flow map | Yes | Flow map and practice | Yes | Yes |
| 12. Settings: temperature/randomness, top-p, max output, stop, seed, tool choice/response format, prompt vs parameters, limitations, systematic comparison | Parameters path: 2 focused lessons | Yes | Comparison exercise | Yes | Yes |
| 13. Evaluation: plausible ≠ true; criteria/rubrics; test sets and case types; human/automated/model grading; quality dimensions; A/B and one factor; rater disagreement/bias; regression; version/change log; complete workflow | Evaluation path: 3 lessons; evaluation flow map; capstone | Yes | Quiz, capstone, progress | Yes | Yes |
| 14. Responsible use: hallucination/confidence/bias/omissions/variation; injection/confusion; privacy/minimization; safety/refusal; human review; copyright/attribution; over-reliance/uncertainty; fallback/escalation | Safety path: 1 broad lesson plus dedicated tool-injection lesson and high-impact pattern lesson | Yes | Practice | Yes | Yes |
| 15. Advanced: prompt search/APE/eval loops; soft prompts/prefix/prompt tuning; fine-tune vs prompt vs retrieval; programmatic generation/compilers/DSPy; long context/compression; synthetic data; routing/portability; localization; injection defense; monitoring/lifecycle | Advanced path: 3 lessons | Yes | Practice | Yes | Yes |
| 16. Reference: searchable glossary, FAQ/troubleshooting, quick-start, review/eval checklists, pattern library, platform notes, further reading | Reference desk, FAQ-like troubleshooting, checklists, glossary, pattern lessons, primary source links | Yes | Search/filter | Yes | Yes |

## C. Interactive learning

| Requirement | Implementation | Status |
|---|---|---|
| P–R–O–M–P–T builder and copyable output | Six live text fields, assembled draft, copy/clear, no network submission | Implemented |
| Prompt design flowchart | Six workflow maps have selectable stages, previous/next controls, animated progress, live step descriptions, and a readable text equivalent | Implemented |
| Choose zero/one/few-shot | Decision map with test/holdout guidance | Implemented |
| Direct vs decomposition/chaining | Decision map | Implemented |
| Document Q&A/RAG | Retrieval workflow map | Implemented |
| Tools/agent, error, human handoff | Agent workflow map | Implemented |
| Evaluation and revision | Evaluation flow map | Implemented |
| Before/after comparison | Each lesson displays weak and improved examples side by side with annotations | Implemented |
| Interactive diagrams for topics and sections | Each of the 90 lessons now has an applied diagram generated from its own definition, weak/strong examples, authored note, tradeoff, and exercise. Visual forms include workflows, comparisons, decisions, hierarchies, and revision loops; selected stages reveal lesson-specific explanations. Every lesson also has a chapter workflow flowchart for its learning path and a separate five-stage concept map. Text equivalents, keyboard/touch controls, mobile arrows, and reduced-motion support are included. | Implemented |
| Substantial lesson teaching | Every lesson now includes a chapter-level explanation, an annotated weak/strong prompt walkthrough, a four-pass application method, its own practice note, limitations, and a task-specific exercise; all 90 are still concise first-release chapters and need an expert editorial pass before being treated as exhaustive professional training. | Drafted; editorial review needed |
| Quizzes/scenario exercises/find issue | Per-lesson practice and self-check; formative scenario quiz with explanation | Implemented |
| Prompt practice/rubric | Lesson practice, self-check rubric, capstone review criteria | Implemented |
| Capstone | Task, source, output, test fields; rubric and change log | Implemented |
| Search lessons/glossary/patterns | Global lesson search; glossary filter; patterns included in lessons | Implemented |
| Paths/progress/resume | Path selector, browser local-storage completion, resume by browser state | Implemented |
| Related concepts/prerequisites | Related-concept cross-links; path groupings provide prerequisite sequence | Implemented |
| Text equivalents, keyboard/touch, no essential animation | Flowchart equivalents in `<details>`; semantic controls; responsive layout; reduced-motion | Implemented |
| Core content with scripts disabled | Generated static `<noscript>` catalog contains the full 90 lesson records; rebuild with `node scripts/build-fallback.mjs` after edits. Interactive builder/search/progress require JavaScript. | Implemented |

## D. Delivery review and limitations

- Reviewed content for distinctions between prompt chaining and chain-of-thought, limitations of self-checking, model-dependent parameter names, source verification, and non-guarantee language.
- The broad safety, multimodal, and task-pattern topics have fewer individual lessons than foundations and techniques. Lesson walkthroughs are now longer and structured, but remain an initial textbook draft; expand each domain-specific explanation and source-supported test set before using this as specialized professional training.
- Platform comparisons are intentionally not claimed as universal. Linked OpenAI docs are examples of current platform-specific behavior; check their current contents when deploying against another platform.
- Responsive, keyboard-focus, and reduced-motion styling is in place. A browser-based review of these newest chapter diagrams was not available during this edit; verify desktop/mobile presentation, keyboard navigation, and the static fallback before considering the release fully reviewed.
