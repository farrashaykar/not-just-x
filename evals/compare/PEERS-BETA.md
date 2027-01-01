# Beta-language peer landscape

Checked 1 January 2027 and re-scanned the same day after the strategic research in [docs/RESEARCH-2027-01-01.md](../../docs/RESEARCH-2027-01-01.md). This page records the search for peer skills in Mandarin (`zh`), Japanese (`ja`), Korean (`ko`) and French (`fr`) before any beta-language comparison is run. Candidates are pinned to a commit and listed in `peers.json` under `beta_candidates`; they are not active comparison arms until a run is recorded and native review exists. Twelve planning tasks per language now exist for all four beta languages, and the runner, judge and report support Japanese, Korean and French prompts and language names; the Japanese, Korean and French non-clean drafts are assistant-authored fixtures pending native review, not translated tasks.

Search method: GitHub API repository and release metadata, `gh search repos` and web search for `chinese humanizer`, `japanese humanizer`, `korean humanizer`, `french humanizer`, `humanizer` and related terms; repository metadata, licence files, trees, READMEs and `SKILL.md` were read for the selected candidates. Stars are the values shown on 1 January 2027 and will drift. A high star count is adoption, not correctness; peer claims were not rerun. No peer code, prompt, rule text or example is copied into this repository.

## Accepted candidates (pinned, not yet run)

| Language | Candidate | Commit | Version | Licence | Stars | Skill path | Language fit and caveat |
|---|---|---|---|---|---:|---|---|
| Mandarin (`zh`) | [LifelongLazyLearner/qu-ai-wei](https://github.com/LifelongLazyLearner/qu-ai-wei) | `ee3ec4b84ec1b3a04e105696e634f67cf2b7ff2e` | 0.12.0 on main; latest release v0.11.0 | MIT | 1,264 | `.` | Simplified Chinese rewrite and humanizer skill with a pattern catalogue, editing boundaries and examples; excludes Traditional Chinese and translation. Newer main checked at `d1285f7`; pin stays until re-pinned |
| Mandarin (`zh`) | [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | `f4518a8eab97b8bfebc66a89d34320a89bef6930` | main, 23 September 2026; no releases or tags | MIT | 26,031 | `.` | Strongest adoption in Mandarin: 31 checkpoints, constraint priority, Chinese-specific syntax checks, before/after examples; says it is not a detector and allows unchanged text. Prompt-only |
| Mandarin (`zh`) | [MrGeDiao/shuorenhua](https://github.com/MrGeDiao/shuorenhua) | `74358ec363d0b7272aa3372a42d6ef4a0fe6ebb0` | v3.0.1 | MIT | 3,223 | `skills/shuorenhua` | Chinese-first editor with safe/guessed revision list, rollback, project preferences and note-to-draft mode; also handles English. Full version is four Markdown files |
| Japanese (`ja`) | [coji/natural-japanese](https://github.com/coji/natural-japanese) | `840bd400cbcb64c8b64d492a144da54fc05776c5` | v2.0.0 | MIT | 2,159 | `skills/natural-japanese` | Japanese work-document skill with reading-load lint, outline, terms, calques and new-fact scripts; says it never adds facts or certainty. Optional Python scripts need uv and SudachiPy; test without shell first |
| Japanese (`ja`) | [iKora128/stop-ai-slop-jp](https://github.com/iKora128/stop-ai-slop-jp) | `e09d32796f253a62693885757cea484c275d06f2` | main, 11 June 2026; no releases | MIT | 496 | `.` | Japanese review-and-rewrite skill adapted from stop-slop; priority order is stance, subject, structure, vocabulary, punctuation; five-axis heuristic score. Prompt-only |
| Japanese (`ja`) | [gonta223/humanizer-ja](https://github.com/gonta223/humanizer-ja) | `35d59240a1fc919fae818f55c76dd3f8205c79f1` | main, 9 December 2026; no releases | MIT | 172 | `.` | 30-pattern checklist with false-positive guards, human-evidence keep list and three-pass self-audit; alternate to the two Japanese candidates above |
| Japanese (`ja`) | [geonwoo-jeong/japanese-humanizer](https://github.com/geonwoo-jeong/japanese-humanizer) | `09bb6c69a2f671f6c3223fab093fd023c61d5c84` | 0.1.0 | MIT | 6 | `plugins/japanese-humanizer/skills/japanese-humanizer` | Taxonomy, quick rules and revision playbook with an optional Node profiling script; very small adoption, kept as an alternate |
| Korean (`ko`) | [epoko77-ai/im-not-ai](https://github.com/epoko77-ai/im-not-ai) | `2b38e63cbb48ac23d2909bce6d8206e214f90b20` | 2.5.4 | MIT | 7,242 | `skills/humanize-korean` | Korean humanizer with 86-pattern taxonomy, translationese core, route hints (light/standard/heavy), scholarship references and optional Python gates. Shell is disabled in this harness, so test without its scripts first |
| French (`fr`) | [ferr079/humanizer-fr](https://github.com/ferr079/humanizer-fr) | `c5d0e8b5f4f39554843af48b9bc00f65b06ea6b4` | v3.0.0 | MIT | 45 | `.` | French adaptation of humanizer: 29 patterns in seven sections, French typography, anglicisms and register care; single self-contained SKILL.md, no code, not for detector evasion |
| French (`fr`) | [samber/cc-skills](https://github.com/samber/cc-skills) (`humaniseur-fr`) | `e5d716ee487337a59875121469094e8fa0e84fbe` | repo v2.3.0; skill 1.1.3 | MIT | 395 repo | `skills/humaniseur-fr` | 38 patterns, French anglicisms and typography, register priority, a three-signal density rule and regional voice guidance; prompt-only skill inside a larger collection |
| French (`fr`) | [kofekod23/french-humanizer](https://github.com/kofekod23/french-humanizer) | `6e0913b227639d1c89c450f1a92ed20cee7e336c` | 0.6.0 | LICENSE says MIT; API reports Other | 2 | `.` | 42 register profiles, French-specific patterns and optional Python scan/clean scripts; very small adoption, kept as an alternate until the licence metadata is cleared |

All candidates in this table have a `SKILL.md` and references or scripts. None has been scored in `evals/compare` yet. The comparison harness disallows shell, so the prompt-only candidates are the cleanest first arms; `natural-japanese` and `im-not-ai` must first be tested without their scripts and any disadvantage recorded. The Mandarin, Japanese, Korean and French task sets now exist as 12 planning fixtures each; only the Mandarin pilot (plain versus not-just-x, no peer) has run, and no Japanese, Korean or French run has been recorded.

## Research references (not peer arms)

- [yourbright-jp/humanizer-jp](https://github.com/yourbright-jp/humanizer-jp) (MIT code; data has CC BY-SA and source terms): 1,105 human and 1,105 topic-matched Claude Japanese articles, seven-angle verification and rhythm metrics. Used as method reference, not as a peer arm.
- [kenimo49/llm-text-fingerprints-ja](https://github.com/kenimo49/llm-text-fingerprints-ja) (MIT): seven-model lexical vs rhythmic fingerprint paper and data.
- Hastewire Research, *The words that give AI away, in seven languages* (17 October 2026, DOI 10.5281/zenodo.24382969): French is the only one of our six languages measured; pre-ChatGPT human pages versus three models, one genre, about 6-point sampling margin.
- DetectRL-X (ACL 2026, MIT dataset): eight languages including Chinese and French, no Japanese, Korean or Indonesian; candidate stress test for Chinese and French detectors, not a beta-language peer.
- [docs/RESEARCH-2027-01-01.md](../../docs/RESEARCH-2027-01-01.md): idea audit, language playbooks and source limits.

## Screened and rejected candidates

| Language | Candidate | Licence check | Decision and reason |
|---|---|---|---|
| Mandarin (`zh`) | [non-convex/chinese-humanizer](https://github.com/non-convex/chinese-humanizer) | No licence detected | Rejected: licence is not clear |
| Mandarin (`zh`) | [redbaronyyyyy-eng/humanizer-zh-academic](https://github.com/redbaronyyyyy-eng/humanizer-zh-academic) | MIT | Rejected for general comparison: academic writing only; may be useful later as an academic specialist |
| Mandarin (`zh`) | [Frio99/humanizer-zh-editor](https://github.com/Frio99/humanizer-zh-editor) | MIT | Alternate, not selected: small adoption and editor-style scope |
| Mandarin (`zh`) | [Hyacehila/humanizer-zh-next](https://github.com/Hyacehila/humanizer-zh-next) | MIT | Alternate: 297 stars, updated 31 December 2026, but derivative of Humanizer-zh and the smaller of the two close cousins |
| Mandarin (`zh`) | [VincentOld/stop-slop-zh](https://github.com/VincentOld/stop-slop-zh) | MIT | Alternate: 123 stars, Chinese-specific restructuring of stop-slop; smaller than the three selected Mandarin candidates |
| Japanese (`ja`) | [kalt-sit/japanese-humanizer-skill](https://github.com/kalt-sit/japanese-humanizer-skill) | MIT | Alternate, not selected: 0 stars, less evidence of use |
| Japanese (`ja`) | [Tarachineno/japanese-humanizer](https://github.com/Tarachineno/japanese-humanizer) | MIT | Alternate, not selected: 0 stars and a narrower Chinese-LLM artifact focus |
| Korean (`ko`) | [dotoridot/korean-humanizer](https://github.com/dotoridot/korean-humanizer) | MIT | Alternate: 26 stars; kept as a backup if the dominant peer is unfair or fails without scripts |
| Korean (`ko`) | [clicksye/humanizer-ko](https://github.com/clicksye/humanizer-ko) | Other | Rejected: licence field is not a recognised permissive licence |
| Korean (`ko`) | [ptec07/humanize-korean](https://github.com/ptec07/humanize-korean) | No licence detected | Rejected: licence is not clear |
| French (`fr`) | [dario-spagnolo/humanizer-fr](https://github.com/dario-spagnolo/humanizer-fr) | No licence detected | Rejected: licence is not clear |
| French (`fr`) | [webconsultingfr/ultimate-humanizer](https://github.com/webconsultingfr/ultimate-humanizer) | MIT | Alternate, not selected: 2 stars, detector-focused claims; ideas noted in research, not a peer arm |
| French (`fr`) | [amineall/human-writing-skills](https://github.com/amineall/human-writing-skills) | MIT | Alternate, not selected: 4 stars, focused on detector names and bypass framing; not aligned with quality-first positioning |

## What comes next

- Regenerate or natively review the 12 Mandarin tasks, then run the first fair Mandarin arm (`Humanizer-zh` or `shuorenhua`) against `not-just-x` and plain; the earlier pilot had plain only and used hand-authored fixtures.
- Regenerate or natively review the Japanese, Korean and French planning fixtures (written natively, not translated), run a recorded plain baseline first, then test the prompt-only peers without shell and record any script disadvantage; no beta-language peer score is claimed yet.
- Re-check each candidate's `SKILL.md` behaviour and licence before activating it; prefer two to three peers per language and use a plain baseline where no fair peer exists.
- Record sample sizes, judge limits, same-model bias and exact selectors in the results; no candidate has a score yet.
