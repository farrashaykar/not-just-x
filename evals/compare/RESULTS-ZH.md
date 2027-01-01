# Mandarin comparison pilot (1 January 2027)

This is a **pilot**, not a full peer comparison. It uses the 12 native Mandarin tasks in `tasks/zh/`, whose non-clean drafts are hand-authored planning fixtures (not model outputs), and it runs only the plain baseline and `not-just-x`; no Mandarin peer skill was run. The editor and judge are the same model, one run per arm, three blind readings per draft and one fact check; no native review exists. Treat differences as within noise and do not read this as a stable-language result. Raw runs are kept locally under `evals/results/compare-zh/` (git-ignored); exact selectors and summary numbers are in `evals/results/compare-zh-pilot-2027-01-01.json`.

Editor deepseek/deepseek-v4.1-flash-1214, judge deepseek/deepseek-v4.1-flash-1214. The method was fixed before the run and is in [README.md](README.md).

## Mandarin Chinese

12 tasks, 2 versions each. Rank 1 is best. In brackets: 95% interval over tasks.

| Arm | Version | Mean rank | Natural | Clear | Fits | Keeps the meaning |
|---|---|---|---|---|---|---|
| not-just-x | files 471d58b1826f | 1.5 (1.3 to 1.7) | 4.3 (4.1 to 4.6) | 4.9 (4.7 to 5.0) | 4.5 (4.1 to 4.9) | 4.7 (4.4 to 4.9) |
| plain | - | 1.5 (1.3 to 1.7) | 4.3 (3.9 to 4.6) | 5.0 (5.0 to 5.0) | 4.4 (4.1 to 4.8) | 4.4 (4.2 to 4.7) |

How often not-just-x was placed higher, in 36 readings:

| Against | Higher | Same place | Lower | Difference in rank |
|---|---|---|---|---|
| plain | 14 | 9 | 13 | 0.0 (-0.3 to 0.4) |

Facts, and harm on the human text:

| Arm | Listed facts kept | Statements changed per text | Statements added per text | Words changed in the human text |
|---|---|---|---|---|
| not-just-x | 100% | 0.5 | 0.0 | 6% |
| plain | 100% | 0.5 | 0.4 | 13% |

Machine habits, lower is less. The slop score is our own tool and favours our skill:

| Arm | Our slop score, 0 to 100 |
|---|---|
| (draft) | 25 |
| not-just-x | 0 |
| plain | 0 |

Effort per text:

| Arm | Tokens read | Tokens written | List price | Seconds | Skill used | No file |
|---|---|---|---|---|---|---|
| not-just-x | 73,405 | 3,796 | $0.007 | 57 | 12 of 12 | 0 |
| plain | 10,632 | 2,124 | $0.002 | 36 | - | 0 |

Mean rank by domain. One or two tasks each, so this only shows where to look:

| Arm | academic (2) | career (2) | casual (2) | clean (1) | code (1) | content (2) | product (2) |
|---|---|---|---|---|---|---|---|
| not-just-x | 1.5 | 1.4 | 1.5 | 1.3 | 1.7 | 1.8 | 1.2 |
| plain | 1.5 | 1.6 | 1.5 | 1.7 | 1.3 | 1.2 | 1.8 |

## Where not-just-x loses

### Mandarin Chinese

- **clear**: behind plain (may be chance)
- **list price**: behind plain
- **seconds**: behind plain (may be chance)

Tasks where not-just-x is in the lower half, with the judge's reason:

- zh/academic-abstract-cargo-bike, rank 1.7: B is also clean and appropriately cautious with “上述结果可为可持续物流提供参考”, and it preserves the data and the exact hedge, but it drops the draft’s “绿色出行” point entirely and makes the implication more generic.
- zh/career-data-analyst-cover-letter, rank 1.8: It cuts the boilerplate cleanly (“我期待6月入职。感谢您阅读我的申请！”) and invents nothing, but with only the bare facts it reads curt and barely tailored, so it does not meet “改得具体一点.”
- zh/casual-bike-lock, rank 1.7: "好在" and "心态也得积极点" sound like chat, but the tidy "虽然…不过…共勉！" ending still reads a little written.
- zh/code-readme-tagcheck, rank 1.7: It compresses well, but '项目通过 `.tagcheck.json` 进行配置，支持 Node 20 及以上版本' tucks the runtime requirement under 配置 and '团队用来检查标签' reads slightly oddly in a project README.
- zh/content-community-workshop-email, rank 1.8: A keeps every practical detail and sounds like a person, but its clipped sequence—“以后排班用共享日历。服务时间是……”—and stock phrase “帮大家尽快熟悉流程” make it read more like a brisk notice than a warm volunteer email.
- zh/content-tool-library-post, rank 1.8: "我们在旧粮仓二楼弄了个社区工具图书馆" and the flat closing "大家有空过来看看" sound like the founder talking, and every practical detail (押金50元, 一次借7天, 试运行到8月底, 带身份证) survives without the slogan lines.

Facts it lost, changed or added:

- zh/academic-abstract-cargo-bike, changed: "无疑为可持续物流提供了重要启示" to "可为可持续物流提供参考"
- zh/academic-discussion-mentoring, changed: "结果显示学生自评信心提高" to "学生的自评信心有所提高"
- zh/academic-discussion-mentoring, changed: "充分证明了导师制的巨大价值" to "这提示导师制可能对学生的信心有积极作用"
- zh/academic-discussion-mentoring, changed: "充分证明了导师制的巨大价值" to "不足以证明导师制的整体价值"
- zh/academic-discussion-mentoring, changed: "但这并不影响本研究结论的普遍意义" to "结论的普遍意义也有限"
- zh/academic-discussion-mentoring, changed: "为高等教育改革提供了重要启示" to "对高等教育改革而言，本研究的发现只能提供有限参考"

## The judge

- Across the three readings, 62% of reading pairs put two versions in the same order. Chance is 50%. All three readings agree on 33% of the pairs they all ranked.
- Labels or change lists were cut from 0 versions.
- 0 quotes of the fact check were not in the text and were dropped.

Nothing was written, because this is not the whole comparison.
