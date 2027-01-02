<p align="center">
  <img src="docs/assets/banner.svg" alt="not-just-x：适用于所有媒介的反 AI 味与人性化技能" width="100%">
</p>

<p align="center">
  <a href="https://github.com/adramelech-labs/not-just-x/actions/workflows/test.yml"><img src="https://github.com/adramelech-labs/not-just-x/actions/workflows/test.yml/badge.svg" alt="测试"></a>
  <a href="https://github.com/adramelech-labs/not-just-x/releases/latest"><img src="https://img.shields.io/github/v/release/adramelech-labs/not-just-x?label=version&color=0f172a" alt="最新版本"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="许可证：Apache-2.0"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg" alt="Node.js 20 或更高"></a>
  <img src="https://img.shields.io/badge/dependencies-0-blue.svg" alt="零依赖">
  <a href="#what-it-handles"><img src="https://img.shields.io/badge/languages-EN%20%7C%20ID%20%7C%20ZH%20%7C%20JA%20%7C%20KO%20%7C%20FR%20beta-7c3aed.svg" alt="English, Indonesian, Chinese, Japanese, Korean and French"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-yellow.svg" alt="欢迎 PR"></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/not-just-x"><img src="https://img.shields.io/npm/v/not-just-x?label=npm&color=CB4007&logo=npm" alt="npm 版本"></a>
  <a href="https://www.npmjs.com/package/not-just-x"><img src="https://img.shields.io/npm/dm/not-just-x?label=downloads&color=CB3837&logo=npm" alt="npm downloads"></a>
  <a href="https://github.com/adramelech-labs/not-just-x/stargazers"><img src="https://img.shields.io/github/stars/adramelech-labs/not-just-x?label=stars&color=0f172a" alt="GitHub 星标"></a>
  <a href="https://upstar.dev/t/agent-skills"><img src="https://img.shields.io/badge/Upstar-%235%20Agent%20skills%20this%20week-0f172a?style=flat" alt="Upstar: #5 in Agent skills this week (Dec 24-30, 2026)"></a>
  <a href="#安装"><img src="https://img.shields.io/badge/Claude%20Code-plugin-8A2BE2.svg" alt="Claude Code 插件"></a>
</p>

<p align="center">
  <a href="https://clawhub.ai/farrashaykar/skills/not-just-x"><img src="https://img.shields.io/badge/ClawHub-listed-ff6a3d.svg" alt="ClawHub"></a>
  <a href="https://toolindex.org/tools/not-just-x/"><img src="https://toolindex.org/badges/not-just-x.svg" alt="Listed in ToolIndex" height="20" width="156"></a>
  <a href="https://skills.sh/adramelech-labs/not-just-x"><img src="https://skills.sh/b/adramelech-labs/not-just-x" alt="skills.sh installs" height="20"></a>
  <a href="https://trendoday.com/github/repo/adramelech-labs/not-just-x"><img src="https://trendoday.com/badge/github/repo/adramelech-labs/not-just-x.svg?size=s&style=flat" alt="Trendoday：Rising 最高第 3 名，2026年12月28日"></a>
  <a href="https://skillsdepository.com/skills/gh-adramelech-labs-not-just-x/"><img src="https://skillsdepository.com/badges/scan-a.svg" alt="Skills Depository：扫描 A"></a>
</p>

<p align="center">
  <a href="https://github.com/adramelech-labs/not-just-x/issues"><img src="https://img.shields.io/badge/support-GitHub%20issues-181717.svg?logo=github" alt="支持：GitHub Issue"></a>
  <a href="#已测试的模型和运行环境"><img src="https://img.shields.io/badge/harness%20%26%20IDE-Claude%20Code%20%7C%20OpenCode%20%7C%20any%20agent-8A2BE2.svg" alt="运行环境和 IDE：Claude Code、OpenCode 或任意智能体"></a>
  <a href="#工具箱"><img src="https://img.shields.io/badge/interfaces-CLI%20%7C%20MCP%20%7C%20Action-blue.svg" alt="接口：CLI、MCP 服务器和 GitHub Action"></a>
</p>

<p align="center">
  <a href="https://upstar.dev/r/adramelech-labs/not-just-x"><picture><source media="(prefers-color-scheme: dark)" srcset="https://upstar.dev/badge/adramelech-labs/not-just-x/day/claude-code-dark.svg"><img alt="Upstar: #1 Riser Of The Day in Claude Code, December 28, 2026" src="https://upstar.dev/badge/adramelech-labs/not-just-x/day/claude-code.svg" width="250" height="55"></picture></a>
</p>

<p align="center">
  <a href="README.md">English</a> &middot; <a href="README.id.md">Bahasa Indonesia</a> &middot; <a href="README.ms.md">Bahasa Melayu</a> &middot; <a href="README.es.md">Español</a> &middot; <a href="README.ja.md">日本語</a> &middot; <strong>简体中文</strong>
</p>

# not-just-x

适用于所有媒介的反 AI 味（anti-slop）与人性化（humanizer）技能，支持英文、印尼文和中文，另带日文、韩文和法文的 beta 包。

它会找出让文字听起来像机器写的习惯，解释原因，并改写成认真写作的人会写出的样子。事实保持不变。它适用于文章、社交媒体文案、产品页、求职文档、论文、代码注释和开发者文本、界面文案、文档、提示词以及数据叙事。一个技能文件夹，纯 Markdown 参考文件，小型 Node 脚本，零依赖。

名字来自每个模型都爱用的句式：“It's not just X, it's Y.”

**避开 AI 味、写得像个人，不一定非要前沿模型。** 规则、检查和改写指引都在普通文件和小脚本里，所以能配合你正在用的模型一起工作。

## 证据速览

| 信号 | 结果 |
|---|---|
| 测试与规模 | 453 项测试，零依赖，在 Linux 和 Windows 上运行 CI（macOS 为手动工作流）；覆盖 11 个领域、46 个子媒介、197 条规则，包含英文、印尼文、中文及日文、韩文、法文 beta |
| 事实与含义 | 官方对比中英文和印尼文均保留 100% 列出事实；两种语言每篇文本平均新增陈述 0.0 条、改动陈述 0.1 条；现在还检查单位、时间范围和残留的 `[fill in: ...]` 空位 |
| 规则分数 | 留出文本 AUC 为印尼文 0.920、英文 0.806、中文 0.614（beta 语料：HC3、维基百科、维基新闻和生成文本） |
| 触发与行为 | Claude Code 和 OpenCode 默认模型触发提示 20/20；2027 年 1 月 1 日的 105 用例运行（OpenCode 默认模型，编辑者和评判者相同，无基线）为 85/105 干净运行、826/865 项检查（95.5%） |
| 同行与检测工具 | 英文平均排名 3.5/7（7 个中第 1），印尼文 4.3/9（9 个中第 3）；在 12 月 30 日的 96 篇文本集上，超过阈值的文本在 desklib 从 50.0% 降到 8.3%，在 tropa-mini 从 91.7% 降到 58.3%，在 vanguard 从 100.0% 降到 41.7%，在 greyscope 保持在 91.7%（各 12 对） |
| 测试算力 | 仅 CPU 的重跑使用 2 核（Intel Core i3-7020U，8 GB 内存）；GPU 运行使用 NVIDIA T4 16 GB 和 NVIDIA RTX 3090 24 GB（96 vCPU、110 GB 内存主机） |

同行对比是 2026 年 12 月 30 日的留出运行（0.23.0 快照）；四个主要英文检测工具都已在该集合上重跑。详见 [RESULTS.md](evals/compare/RESULTS.md) 和 [evals/detectors/README.md](evals/detectors/README.md)。

**立即开始：** 安装 npm CLI（`npm install -g not-just-x`，然后 `not-just-x slop draft.md`；也可用 `npx not-just-x`），安装 Claude Code 插件（`claude plugin marketplace add adramelech-labs/not-just-x`，然后 `claude plugin install not-just-x@not-just-x`），把 [`skills/not-just-x`](skills/not-just-x) 复制给其他 agent，使用 [playground](https://adramelech-labs.github.io/not-just-x/)，或使用 [GitHub Action](docs/ACTION.md)。

**not-just-x 的工作流套件：** [`content-agent-kit`](https://github.com/farrashaykar/content-agent-kit) 把一个想法从 brief 和调研带到大纲、草稿、人性化、事实核查、QA，并改写到 12 种格式、11 个渠道。它把本技能作为质量层，因此反 AI 味、声音匹配和事实守卫贯穿整个内容流程。

### 没有 Node？复制粘贴即可

不需要 Node、CLI 或插件。打开 [`skills/not-just-x/SKILL.md`](skills/not-just-x/SKILL.md)，粘贴到 TypingMind、ChatGPT、Claude Web 或任何接受 Markdown 指令的聊天里，然后粘贴草稿并附上请求，例如：

> 检查这段文字的 AI 味，并按我的声音重写。保留所有数字、姓名、日期、限定词和义务。缺少事实就提问。

想长期复用，把两三个写作样本填进 [`examples/brand-voice-template.md`](examples/brand-voice-template.md)，再和草稿一起粘贴。Markdown 路径使用和脚本相同的规则与事实守卫，不用安装任何东西。

## 看一次真实修改

<img src="docs/assets/demo.png" alt="check.mjs 的真实终端输出：slop 分数从 92 降到 0，字词从 41 变成 25，没有已知模式残留，有一项事实需要核对，有一个空白需要用户填写。" width="100%">

**修改前**

> Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real value of listening to your audience. Most creators skip this step. Don't be most creators.

**修改后**

> Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]

最后的空白是故意的。原稿没有说读者后来告诉了他什么，所以技能选择提问，而不是编造。

## 改结构，不只是换词

三处修改改变了顺序和行文流，而不只是替换禁用词。每一处都保留原有事实和限定词。

**1. 进度更新：先写变化**

**修改前**

> In today's fast-paced world, our returns process has been undergoing a comprehensive transformation. A number of changes have been implemented across various teams with the aim of improving the overall customer experience. As a result of these efforts, refund time has been reduced from 9 days to 4 days, and the new portal is scheduled to launch on 12 May.

**修改后**

> The new returns portal launches on 12 May. Refunds now take 4 days instead of 9.

说明：事件和日期移到第一句，空泛开头和过程叙述删除。保留事实：9 天、4 天、5 月 12 日。保留限定词：没有增加或删除 "up to"、"around" 或 "only"。

**2. 产品页：规格可扫读，边界不能丢**

**修改前**

> The Trail Bottle is the perfect companion for every adventure. Crafted from stainless steel, it keeps drinks cold for up to 12 hours. Available in Black, Sage and Sand, this premium bottle is leak-proof and priced at just $24.

**修改后**

> Trail Bottle: stainless steel, keeps drinks cold up to 12 hours, leak-proof lid, Black, Sage or Sand. Only $24.

说明：长句改成规格行，价格和颜色提前。"up to 12 hours" 仍是上限，没有变成 "12 hours"；"just $24" 和 "Only $24" 是同一种限定。没有增加材质、测试或保证。

**3. 社区通知：先写行动者和日期**

**修改前**

> A new bench was installed in the pocket park on 3 May. The bench was funded by a grant of 1,200 pounds from the town council. Volunteers painted it over one weekend. A thank-you event will be held on 14 June at 4 pm.

**修改后**

> A new bench went into the pocket park on 3 May. Volunteers painted it over one weekend, paid for by a 1,200 pound town council grant. Thank-you event: 14 June, 4 pm.

说明：新闻稿式被动句和 "will be held" 改成人、动作和日期。保留事实：5 月 3 日、1,200 英镑、镇议会、志愿者、6 月 14 日下午 4 点。没有新增人名、引语或额外事实。

## 它能做什么

| 职能 | 做什么 | 得到什么 |
|---|---|---|
| 检测 | 给薄弱的句子标注原因并给出 0 到 100 分；每一分都能追溯到规则和句子 | 可核查的发现，而不是黑箱百分比 |
| 改写 | 检查、修改、根据笔记写作，或改写机器腔句子，同时保留好句子、笑话、署名、段落和语域 | 保持作者自己的语域，而不是通用网络俚语 |
| 守卫 | 修改前后比较数字、单位、时间范围、日期、姓名、引语、链接、引用、限定词、范围、义务、保留语气和残留的 `[fill in: ...]` 空位 | 精确事实保留；缺失事实变成 `[fill in: ...]` 空位，而不是编造 |
| 匹配与检查 | 从两三个样本建立声音画像，检查论文引用和 p 值，把英文、印尼文、中文和日文、韩文、法文 beta 分开处理，从 CSS/HTML 检查字体、字号、行高和页边距，并检查 HTML、SVG 或 Markdown 中的替代文本 | 可复用的声音画像、论文、排版与替代文本检查，避免跨语言直译 |

## 适用媒介

每次请求都从通用约定 [core.md](skills/not-just-x/references/core.md)、语言文件（[english.md](skills/not-just-x/references/language/english.md), [indonesian.md](skills/not-just-x/references/language/indonesian.md), [chinese.md](skills/not-just-x/references/language/chinese.md), [japanese.md](skills/not-just-x/references/language/japanese.md), [korean.md](skills/not-just-x/references/language/korean.md), [french.md](skills/not-just-x/references/language/french.md), [register.md](skills/not-just-x/references/language/register.md), [voice.md](skills/not-just-x/references/language/voice.md), [slang-abbreviations.md](skills/not-just-x/references/language/slang-abbreviations.md)）、七项 [hardening.md](skills/not-just-x/references/hardening.md) 检查清单、一个领域 core 和最接近的子媒介文件开始。[manifest](skills/not-just-x/references/manifest.json) 列出了 11 个领域和 46 个子媒介，`route.mjs` 读取它来建议领域和子文件。 排版指引见 [formatting.md](skills/not-just-x/references/formatting.md)。本地化适配指引见 [localisation.md](skills/not-just-x/references/localisation.md)。

| 媒介 | 状态 | 子媒介 |
|---|---|---|
| **[内容](skills/not-just-x/references/mediums/content/core.md)** | 就绪 | [caption](skills/not-just-x/references/mediums/content/caption.md), [email](skills/not-just-x/references/mediums/content/email.md), [newsletter](skills/not-just-x/references/mediums/content/newsletter.md), [long-form](skills/not-just-x/references/mediums/content/long-form.md), [ads](skills/not-just-x/references/mediums/content/ads.md), [script](skills/not-just-x/references/mediums/content/script.md) |
| **[产品](skills/not-just-x/references/mediums/product/core.md)** | 就绪 | [landing](skills/not-just-x/references/mediums/product/landing.md), [listing](skills/not-just-x/references/mediums/product/listing.md), [pricing-support](skills/not-just-x/references/mediums/product/pricing-support.md), [seo](skills/not-just-x/references/mediums/product/seo.md) |
| **[求职](skills/not-just-x/references/mediums/career/core.md)** | 就绪 | [cv](skills/not-just-x/references/mediums/career/cv.md), [cover-letter](skills/not-just-x/references/mediums/career/cover-letter.md), [profile](skills/not-just-x/references/mediums/career/profile.md), [reviews](skills/not-just-x/references/mediums/career/reviews.md) |
| **[学术](skills/not-just-x/references/mediums/academic/core.md)** | 就绪 | [abstract](skills/not-just-x/references/mediums/academic/abstract.md), [paper](skills/not-just-x/references/mediums/academic/paper.md), [citations-stats](skills/not-just-x/references/mediums/academic/citations-stats.md) |
| **[代码](skills/not-just-x/references/mediums/code/core.md)** | 就绪 | [comments](skills/not-just-x/references/mediums/code/comments.md), [commits-pr](skills/not-just-x/references/mediums/code/commits-pr.md), [readme-docs](skills/not-just-x/references/mediums/code/readme-docs.md), [api-reference](skills/not-just-x/references/mediums/code/api-reference.md), [quality](skills/not-just-x/references/mediums/code/quality.md), [errors-logs](skills/not-just-x/references/mediums/code/errors-logs.md) |
| **[UI/UX](skills/not-just-x/references/mediums/ux/core.md)** | 就绪 | [errors](skills/not-just-x/references/mediums/ux/errors.md), [microcopy](skills/not-just-x/references/mediums/ux/microcopy.md), [notifications-a11y](skills/not-just-x/references/mediums/ux/notifications-a11y.md), [alt-text](skills/not-just-x/references/mediums/ux/alt-text.md) |
| **[文档](skills/not-just-x/references/mediums/docs/core.md)** | 就绪 | [readme-api](skills/not-just-x/references/mediums/docs/readme-api.md), [runbook-adr](skills/not-just-x/references/mediums/docs/runbook-adr.md), [changelog-release](skills/not-just-x/references/mediums/docs/changelog-release.md), [guide](skills/not-just-x/references/mediums/docs/guide.md) |
| **[提示词](skills/not-just-x/references/mediums/prompt/core.md)** | 就绪 | [system](skills/not-just-x/references/mediums/prompt/system.md), [tools](skills/not-just-x/references/mediums/prompt/tools.md), [rag-structured](skills/not-just-x/references/mediums/prompt/rag-structured.md), [image-prompts](skills/not-just-x/references/mediums/prompt/image-prompts.md) |
| **[数据](skills/not-just-x/references/mediums/data/core.md)** | 就绪 | [dashboard](skills/not-just-x/references/mediums/data/dashboard.md), [charts](skills/not-just-x/references/mediums/data/charts.md), [metrics-dictionary](skills/not-just-x/references/mediums/data/metrics-dictionary.md) |
| **[教育](skills/not-just-x/references/mediums/education/core.md)** | 就绪 | [feedback](skills/not-just-x/references/mediums/education/feedback.md), [rubric-lesson](skills/not-just-x/references/mediums/education/rubric-lesson.md), [quiz](skills/not-just-x/references/mediums/education/quiz.md) |
| **[正式文书](skills/not-just-x/references/mediums/formal/core.md)** | 就绪 | [letters](skills/not-just-x/references/mediums/formal/letters.md), [notices](skills/not-just-x/references/mediums/formal/notices.md), [policy-sop](skills/not-just-x/references/mediums/formal/policy-sop.md), [speech](skills/not-just-x/references/mediums/formal/speech.md), [slides](skills/not-just-x/references/mediums/formal/slides.md) |

## 安装

**npm 包**（一条命令运行同样的脚本；用 `npx` 无需安装）：

```
npm install -g not-just-x
not-just-x slop draft.md
not-just-x check before.md after.md
not-just-x format page.html --json
```

Claude Code 插件：

```
claude plugin marketplace add adramelech-labs/not-just-x
claude plugin install not-just-x@not-just-x
```

其他智能体：把 [`skills/not-just-x`](skills/not-just-x) 文件夹复制到智能体读取技能的位置，例如 `.claude/skills/`、`.opencode/skills/` 或 `.agents/skills/`。技能只包含 `SKILL.md`、Markdown 参考文件和 Node 脚本，所以任何能读取技能的智能体都能用。脚本需要 Node 20 或更高版本，不需要额外安装包。没有 Node 时仍可阅读参考文件使用。

**保持最新。** 在 Claude Code 中，打开 `/plugin`（Marketplaces）里 `not-just-x` marketplace 的自动更新；也可以运行 `claude plugin marketplace update not-just-x`，再运行 `claude plugin update not-just-x`。如果技能是复制到其他智能体的文件夹，用 `node scripts/update.mjs` 检查 GitHub 上的新版本，`--apply` 会原地更新；在 git clone 里也可以直接 `git pull`。版本记录见 [CHANGELOG.md](CHANGELOG.md)。

也可以直接运行脚本：

```
node skills/not-just-x/scripts/slop.mjs draft.md
node skills/not-just-x/scripts/check.mjs --start draft.md
node skills/not-just-x/scripts/check.mjs draft.md
node skills/not-just-x/scripts/facts.mjs before.md after.md
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
node skills/not-just-x/scripts/route.mjs "bikinin caption ig"
```

### 工具箱

| 工具 | 用途 |
|---|---|
| [`slop.mjs`](skills/not-just-x/scripts/slop.mjs) | 单篇文本的分数和发现；支持 `--json` 和 `--fail-on` |
| [`check.mjs`](skills/not-just-x/scripts/check.mjs) | 前后对比，包含事实、空位和新模式；多文件时每个文件一份报告 |
| [`changes.mjs`](skills/not-just-x/scripts/changes.mjs) | 句子级改动清单，含 id、安全/推测标签、仅安全筛选，以及按改动 id 回滚 |
| [`repro.mjs`](skills/not-just-x/scripts/repro.mjs) | 一条命令复现你的文本：分数、规则频率、事实和耗时，输出 JSON |
| [`facts.mjs`](skills/not-just-x/scripts/facts.mjs) | 版本之间变化的数字、日期、姓名、引语、限定词、义务和保留语气 |
| [`format.mjs`](skills/not-just-x/scripts/format.mjs) | 检查 CSS 或 HTML 中的字体堆叠、字号过小、行距过紧、行宽过长和页边距过窄 |
| [`alt.mjs`](skills/not-just-x/scripts/alt.mjs) | 检查 HTML、SVG 或 Markdown 中缺失、泛泛而谈、文件名式、重复开场、关键词堆砌或过长的替代文本 |
| [`register.mjs`](skills/not-just-x/scripts/register.mjs) | 在英文或印尼文中检查草稿与修改版之间丢失的随性表达、新增的公文腔、代词变化，以及被合并的换行或段落 |
| [`seo.mjs`](skills/not-just-x/scripts/seo.mjs) | 检查 HTML 的 SEO 标题、元描述和 H1 的长度、关键词堆砌、排名声明、套话和重复 |
| [`slides.mjs`](skills/not-just-x/scripts/slides.mjs) | Markdown 幻灯片：检查过密页面、过长或缺失的标题、过长行、流行套话、全大写行、表情符号项目、套路结尾和占位声明 |
| [`voice.mjs`](skills/not-just-x/scripts/voice.mjs) | 用两三个样本生成声音画像 |
| [`paper.mjs`](skills/not-just-x/scripts/paper.mjs) | 检查引用、p 值和百分比；可选 DOI 查询 |
| [`route.mjs`](skills/not-just-x/scripts/route.mjs) | 根据请求建议领域 core 和子媒介 |
| [`rhythm.mjs`](skills/not-just-x/scripts/rhythm.mjs) | 描述性句子节奏、标点、文字种类和格式指标；不是作者身份检测 |
| [`effort.mjs`](skills/not-just-x/scripts/effort.mjs) | 根据本地预评分建议轻量、标准或深入编辑路径 |
| [MCP 服务器](tools/mcp-server.mjs) | 通过 stdio 为 MCP 客户端提供六个工具；见 [MCP.md](docs/MCP.md) |
| [GitHub Action](action.yml) | 检查变更的文档和 UI 文案；见 [ACTION.md](docs/ACTION.md) |
| [演练场](https://adramelech-labs.github.io/not-just-x/) | 在线浏览器页面，提供同样的规则、发现项、规则命中、事实保护和短文本警告；离线副本在 [playground/index.html](playground/index.html)，无需安装或联网；旁边有 [文档与项目链接](https://adramelech-labs.github.io/not-just-x/site/index.html) |

`slop.mjs`、`check.mjs` 和 `repro.mjs` 接受 `--preset`（`caption`、`email`、`listing`、`landing`、`cv`、`paper`、`code-comment` 以及另外六种）、`--only <ids>`（别名 `--rules`）和 `--skip <ids>` 来缩小规则包，也支持 `--lang <en|id|zh|ja|ko|fr>` 和 `--stdin`。`slop.mjs --list-rules` 显示适用于当前模式和语言的规则，`--json` 包含带规则 id 和次数的 `ruleHits` 以及生效的 `selection`。`slop.mjs` 和 `check.mjs` 还接受 `--fail-on <分数>`；`check.mjs` 接受三个或更多文件作为批处理，每个文件一份报告，任一计分文件达到阈值就以代码 2 退出。工作目录或其父目录下的 `.notjustx.json` 可以设置 `mode` 或 `preset`、`lang`、`failOn`、`only` 和 `skip`；在其中添加 `glossary` 可在 `check.mjs` 和 `changes.mjs` 中保护精确术语。[规则指南](docs/RULES.md) 提供预设表、各模式的规则数量和推荐默认值。需要硬性事实门禁时，用 `check.mjs original.md edited.md --fail-on-facts`：当 `changed` 级事实落在 `--allow-facts` 之外时以代码 3 退出；可在 `.notjustx.json` 中设置 `failOnFacts` 和 `allowFacts`。不用模型的纯脚本文档演示见 [examples/script-only-demo.md](examples/script-only-demo.md)。`facts.mjs`、`check.mjs`、`slop.mjs` 和 `repro.mjs` 的 `--redact` 会在文本和 JSON 报告中遮蔽邮箱、链接、电话号码和常见令牌格式。 npm 命令提供同样的脚本；`format.mjs` 用 `--json`、`--redact` 和 `--fail` 检查排版，[references/formatting.md](skills/not-just-x/references/formatting.md) 给出各媒介的字体、字号、行距和页边距指引。`alt.mjs` 用 `--json`、`--redact` 和 `--fail` 检查 HTML、SVG 和 Markdown 中的替代文本，指引见 [references/mediums/ux/alt-text.md](skills/not-just-x/references/mediums/ux/alt-text.md)。`register.mjs` 用 `--json` 和 `--fail` 比较草稿与修改版，在英文和印尼文中检查丢失的随性表达或新增的公文腔；指引见 [references/language/register.md](skills/not-just-x/references/language/register.md)。`seo.mjs` 用 `--json`、`--redact` 和 `--fail` 检查 HTML 的标题、元描述和 H1，指引见 [references/mediums/product/seo.md](skills/not-just-x/references/mediums/product/seo.md)。`slides.mjs` 用 `--json`、`--redact` 和 `--fail` 检查 Markdown 幻灯片中的过密页面、过长或缺失的标题、过长行、流行套话、全大写、表情符号项目、套路结尾和占位声明，指引见 [references/mediums/formal/slides.md](skills/not-just-x/references/mediums/formal/slides.md)。

在 GitHub Actions 中，[docs/ACTION.md](docs/ACTION.md) 里的复合动作会检查变更的文档和 UI 文案，并在达到指定分数时失败；同一个辅助脚本也可用于本地 pre-commit 检查。

一切都在本机运行。只有 `paper.mjs --lookup`（发送 DOI）和 `scripts/update.mjs`（检查 GitHub 上的新版本）会联网。你也可以用自己的话直接提要求：

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
rewrite this error message and keep the error code
humanize these three prompts without making them vague
```

## 工作原理

技能先判断你要的是检查、编辑、根据笔记写作，还是匹配某个人的声音。它加载对应的语言和媒介参考文件，在有 Node 时使用确定性规则，然后进行第二遍检查，看编辑破坏了什么：丢失的事实或限定词、删掉的玩笑或结尾、合并的段落、被磨平的说法、语体漂移，或者一连串过短的句子。更多细节见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

## 效果如何

### 评估概览

| 评估 | 范围 | 最新结果 | 详情 |
|---|---|---|---|
| 单元与规则测试 | `tests/`，不调用模型 | 453 项测试通过 | `npm test` |
| 触发用例 | 20 条提示（10 条应触发，10 条应保持安静） | Claude Code 20/20，OpenCode 默认模型 20/20 | [docs/MODELS.md](docs/MODELS.md) |
| 行为用例 | 105 个用例（英文 42，印尼文 42，中文 beta 6，日文、韩文、法文 beta 各 5）；2027 年 1 月 1 日运行覆盖全部 105 个用例（每个用例一次运行，无基线）；此前的 61 用例运行属于历史 | OpenCode 默认模型（编辑与评审同一模型）：85/105 干净运行（英文 39/42、印尼文 31/42、中文 beta 6/6、法文、日文、韩文各 3/5）；检查通过 826/865（95.5%）；2 次运行未调用技能（`injection-tool-en`、`slang-register-ja`）；此前 61 用例行为历史记录 | [docs/MODELS.md](docs/MODELS.md) |
| 同行对比 | 24 个保留任务，英文 7 个技能、印尼文 9 个技能，评审三轮；另有 12 个任务的普通话试点（plain 对比 not-just-x） | `not-just-x` 平均排名英文 3.5/7（7 个中第 1）、印尼文 4.3/9（9 个中第 3）；列出事实保留 100% / 100%。普通话试点平均排名并列 1.5，两组列出事实保留率均为 100% | [evals/compare/RESULTS.md](evals/compare/RESULTS.md); [RESULTS-ZH.md](evals/compare/RESULTS-ZH.md) |
| 检测工具基准 | 9 个开放检测工具，5% 误报阈值 | greyscope 在 5% FPR 下为 96.0%（AUC 0.991）；12 月 30 日 96 篇重跑：desklib 修改前 50.0% 到 8.3%，tropa-mini 91.7% 到 58.3%，greyscope 91.7% 到 91.7%，vanguard 100.0% 到 41.7%（各 12 对） | [evals/detectors/README.md](evals/detectors/README.md) |
| 模型与运行环境矩阵 | Claude Code、OpenCode、7 个模型 | 各模型的触发与行为结果 | [docs/MODELS.md](docs/MODELS.md) |
| 路由与分类器实验 | BM25 路由、TF-IDF 分类器 | 路由已作为可选辅助工具采用；分类器因混杂审计被否定 | [experiments/README.md](experiments/README.md) |

### 真实文本测试

三个带许可证的前后对照案例在 [docs/CASE-STUDIES.md](docs/CASE-STUDIES.md)：来自 CC-BY-4.0 机器文本语料的英文产品页（slop 分数 99 降到 0，列出的适用事实未变）、来自 CC0 语料的印尼文学术段落（93 降到 0，事实零变化，因删除句式而出现一项限定词提示），以及来自 beta 草稿集的写实中文发布说明（98 降到 0，事实未变；中文 HC3 语料只覆盖开放问答和金融回答，因此这篇发布说明示例不算语料证据）。每个案例包含源文本、修改版、保存的 JSON 和复现命令。用 `repro.mjs before.md after.md --json` 在你自己的文本上运行同一命令；它会在本地报告分数、规则频率、变化的事实和耗时，不调用网络。

### 同行对比

对比使用 24 份保留草稿，英文 12 份、印尼文 12 份。一个普通提示词、not-just-x 以及其他同行技能分别修改同一份草稿，再由不知道每个版本来自哪个技能的评审对每个版本进行三轮排序。以下是 2026 年 12 月 30 日使用 0.23.0 文件（快照 `a2f4ec8e7e8c`）的运行结果，编辑模型为 `deepseek/deepseek-v4.1-flash-1214`，评审模型为 `deepseek/deepseek-v4.1-flash-1214`。

| 英文技能 | 平均排名 | 印尼文技能 | 平均排名 |
|---|---|---|---|
| **not-just-x** | **3.5** | avoid-ai-writing | 4.0 |
| no-ai-slop | 3.7 | humanizer-indonesia | 4.2 |
| anti-slop | 4.0 | **not-just-x** | **4.3** |
| avoid-ai-writing | 4.1 | anti-slop | 4.4 |
| stop-slop | 4.2 | plain | 4.7 |
| plain | 4.2 | no-ai-slop | 5.4 |
| humanizer | 4.4 | humanizer-id | 5.8 |
| | | stop-slop | 5.8 |
| | | humanizer | 6.4 |

`not-just-x` 在英文和印尼文中均保留了 100% 列出的事实，平均每篇新增 0.0 条、改动 0.1 条。最强项是清晰度（两种语言均为 4.9/5）和含义保留（两种语言均为 4.4/5）。它在英文中排 7 个技能中的第 1（平均 3.5，95% 区间 2.6 到 4.5），在印尼文中排 9 个技能中的第 3（平均 4.3，3.2 到 5.4）。区间较宽，评审与编辑使用同一模型。完整表格、区间和评审理由见 [evals/compare/RESULTS.md](evals/compare/RESULTS.md)，摘要见 [docs/BENCHMARKS.md](docs/BENCHMARKS.md)。

这是运行时的 0.23.0 文件；之后的调整在单独的练习集上进行，练习集数字从不作为正式结果。

### 检测工具

检测工具是次要指标，不是作者身份的证明。下表是超过各检测工具 5% 误报阈值的文本占比：

| 检测工具 | 文本集 | 修改前 | not-just-x 后 | 纯提示词 |
|---|---|---|---|---|
| desklib | 12 月 30 日集，96 篇 | 50.0% | 8.3% | 18.2% |
| tropa-mini | 12 月 30 日集，96 篇 | 91.7% | 58.3% | 63.6% |
| greyscope | 12 月 30 日集，96 篇 | 91.7% | 91.7% | 90.9% |
| vanguard (held out) | 12 月 30 日集，96 篇 | 100.0% | 41.7% | 63.6% |

Desklib 和 tropa-mini 在 CPU 上、greyscope 和 vanguard（held out）在 NVIDIA RTX 3090（24 GB）上重跑了 12 月 30 日留出对比的 96 篇英文文本：对 not-just-x，desklib 超过阈值的比例从 50.0% 降到 8.3%（12 对中 5 对下降，没有上升；精确 McNemar p=0.063），tropa-mini 从 91.7% 降到 58.3%（4 对下降，没有上升；p=0.125），vanguard 从 100.0% 降到 41.7%（7 对下降，没有上升；p=0.016），greyscope 保持在 91.7%（没有升降；p=1.000，中位变化 -0.32）。纯提示词在 desklib 从 54.5% 降到 18.2%，在 tropa-mini 和 vanguard 从 90.9% 降到 63.6%，在 greyscope 保持 90.9%（各 11 对）。其他技能分支中，tropa-mini 的 no-ai-slop 和 stop-slop 为 33.3%，desklib 的 no-ai-slop 为 0.0%，低于 not-just-x；greyscope 中除 stop-slop 为 83.3% 外都保持 91.7%；vanguard 上 not-just-x 最低（其他分支 50.0% 到 66.7%）。四个主要英文检测工具现在都使用 12 月 30 日的 96 篇文本集。英文校准使用 200 篇人类和 200 篇机器文本，5% 误报时 greyscope 96.0%（AUC 0.991），tropa-mini 80.0%（0.945），vanguard 69.5%（0.896，held out），desklib 56.5%（0.870），fast-detectgpt 12.0%（0.533，未进入前后对比）。印尼文检测工具都没有达到 50% 的门槛；indobert-platina 为 39.5%，saksara 为 27.0%（5% 误报）。完整表格和局限见 [evals/detectors/README.md](evals/detectors/README.md)。

中文校准（2027 年 1 月 1 日，200 篇人类 + 200 篇机器平衡集）：在 5% 误报下，sloptotal 检出 63.5% 机器文本（AUC 0.909），mokawa-zh 检出 90.5%（AUC 0.976）；mokawa-zh 在 HC3-Chinese 上微调，结果可能偏乐观。

### 已测试的模型和运行环境

本技能已在 Claude Code（`claude-sonnet-5-6`）和 OpenCode（`deepseek-v4.1-flash-1214`、`kimi-k3`、`deepseek-v4-pro`、`particle-1:free`、`flint-v1.1:free`、`intellect-4:free`）中测试。在 20 条提示的触发测试中，Claude Code 和 OpenCode 默认模型都通过了 20/20。首次完整的 105 用例行为运行（英文 42、印尼文 42、中文 beta 6，法文、日文、韩文各 5）使用 OpenCode 默认模型同时作为编辑者和评判者，每个用例运行一次，无基线：85/105 干净运行（81%）和 826/865 项检查（95.5%），39 项检查在 20 次运行中失败，另有 2 次运行没有调用技能（injection-tool-en、slang-register-ja）。按语言：英文 39/42，印尼文 31/42，中文 beta 6/6，法文、日文、韩文各 3/5。此前使用 0.19.0 和 0.21.0 文件的 61 用例运行属于历史记录。完整数字和失败项见 [docs/MODELS.md](docs/MODELS.md)。

## 数据与证据

`data/texts/` 中可共享的文本包括英文 1,994 篇人类文本和 1,592 篇机器文本，印尼文 2,777 篇人类文本和 232 篇机器文本，中文 420 篇人类文本和 311 篇机器文本，以及日文 200 篇人类文本和 129 篇机器文本、韩文 200 篇和 122 篇、法文 200 篇和 124 篇：人类新闻、维基百科、博客、2022 至 2026 年维基百科讨论、精挑的 IndoNLU 评论、29 篇 Karya 口语转写、40 篇 Jakarta Lisan 口语叙述、108 篇印尼文学术摘要、278 篇印尼文技术文档、100 条 Hoppscotch 印尼文 UI 文案、100 条 Jitsi Meet 印尼文 UI 文案、100 条 Zulip 印尼文 UI 文案、100 条 Medusa 印尼文 UI 文案、100 条 Strapi 印尼文 UI 文案、157 篇英文 Kubernetes 文档、100 条 Hoppscotch 英文 UI 文案、100 条 Jitsi Meet 英文 UI 文案、100 条 Zulip 英文 UI 文案、100 条 Medusa 英文 UI 文案、100 条 Strapi 英文 UI 文案、180 条 Dolly 提示、440 条中文 HC3 回答、中文的 100 篇维基百科文章、100 篇维基新闻文章和 91 篇生成文本、日文、韩文、法文 beta 各 100 篇维基百科文章、100 篇非维基人类文本（韩文和法文为 Global Voices 新闻，日文为青空文库文学）和 122 至 129 篇生成文本，以及多体裁机器文本。每个来源和许可证都列在 [data/README.md](data/README.md)。

规则共 197 条：19 条共享，44 条英文，35 条印尼文，39 条中文，日文、韩文、法文 beta 各 20 条。中文仍在 beta：规则用 17 篇聚焦草稿和 3 篇口语草稿测试，并在 420 篇人类文本和 311 篇机器文本（`hc3-zh`、`wiki-zh` 和 `news-zh` 和 `generated-zh`：HC3 回答、100 篇维基百科文章、100 篇维基新闻文章和 91 篇生成文本）上测量，留出 AUC 为 0.614，规则列表仍在演化。日文、韩文和法文也仍是 beta：各用 100 篇人类维基百科文章加上 100 篇非维基人类文本（韩文和法文为 Global Voices 新闻，日文为青空文库文学）和 122 至 129 篇生成文本测量，留出 AUC 分别为 0.538、0.569 和 0.568；各有多种模型和三套提示词，且尚无母语审校。参考文件包括通用 core、语言文件、排版指引以及 11 个领域和 46 个子媒介，全部列在 `references/manifest.json`。在保留文本上，英文 AUC 为 0.806，印尼文为 0.920。逐规则表格见 [docs/evidence.md](docs/evidence.md)。测试有 453 项，在 Linux 和 Windows 上通过 CI 运行；macOS 在 GitHub 托管 macOS 容量恢复前使用手动工作流。语言就绪清单：[docs/LANGUAGE-READINESS.md](docs/LANGUAGE-READINESS.md)。代码质量标准：[docs/CODE-QUALITY.md](docs/CODE-QUALITY.md)。

## 路线图

| 阶段 | 重点 | 状态 |
|---|---|---|
| 0 | 基础：技能、参考文件、规则、评估工具 | 完成 |
| 1 | 证据与数据：留出对比、检测工具重跑、数据缺口 | 进行中 |
| 2 | 工程加固：门禁、覆盖率、脱敏、注入用例、演练场 | 计划中 |
| 3 | 分发：npm 与一条命令安装、集成 | 计划中 |
| 4 | 语言扩展：日文、韩文、法文 beta 包；巴西葡萄牙语 | beta 包已上线；巴西葡萄牙语待门槛通过 |

详细计划见 [docs/ROADMAP.md](docs/ROADMAP.md)。

## 它做不到的事

| 限制 | 含义 |
|---|---|
| 不能证明是谁写的 | 分数统计的是习惯。人也会有这些习惯，认真的机器文本则较少。不要用它指责学生或求职者。 |
| 不保证通过 AI 检测器 | 我们测试检测器并公开结果，但不会针对检测器调规则。 |
| 不知道你的故事 | 缺少细节时，它会提问或留下空白。笔记太少只会得到短文本。 |
| 不能代替你自己核对 | 重要内容发布前，请自己核对事实。 |
| 在随意文体上证据较少 | 可共享许可证的人类随意文本还很少，见 [data/README.md](data/README.md)。 |
| 排名只是小样本 | 在 2026 年 12 月 30 日的官方对比中，英文平均排名 3.5/7（7 个中第 1），印尼文 4.3/9（9 个中第 3），基于每种语言 12 篇草稿和三轮评审。区间较宽，评审与编辑使用同一模型系列，而且那次运行使用的是 0.23.0 快照。 |
| 规则是人工筛选的启发式规则 | 197 条规则（共享 19，英文 44，印尼文 35，中文 beta 39，日文、韩文、法文 beta 各 20）能抓住已知习惯；每种语言都可能漏掉某种习惯，也可能误标普通句子。中文有较广但仍有限的语料（`hc3-zh`、`wiki-zh` 和 `news-zh` 和 `generated-zh`）；日文、韩文和法文各有 200 篇人类文本（100 篇维基百科文章加 100 篇非维基文本）及 122 至 129 篇生成文本；四个 beta 语言包都尚无母语审校，所以都仍是 beta。 |
| 检查忠实度，不检查真实性 | 事实守卫报告的是草稿与修改版之间，或你传入的两段文本之间改变了什么。它无法判断原始来源是否正确。请自己核实来源，引用与查询用 `paper.mjs`。 |

最强的地方是精确。事实守卫追踪数字、单位、时间范围、日期、名称、引文、链接、引用、限定语、上限、义务、模糊语、极性、将来或完成时态标记、行为者变化和残留占位空位，并在六种语言中报告变化；行为者替换等部分检查是拉丁字母启发式，仍是限制。英文和印尼文有语料证据和记录在案的行为证据（当前 105 用例运行及此前 61 用例的双 harness 行）；印尼文还有针对英语技能未覆盖的本地说法的规则。中文、日文、韩文和法文仍是 beta，语料较小。

如果学校或期刊要求声明使用 AI，请如实声明。这个技能不会删除这类声明。

## FAQ

**它是在真实文本上测试过，还是只有演示？**
是的。[docs/CASE-STUDIES.md](docs/CASE-STUDIES.md) 展示了三个带许可证的前后修改案例，包含 slop 分数、变化的事实和耗时，其中包括 CC-BY-4.0 的英文产品页和 CC0 的印尼文学术段落。官方对比使用了 24 篇保留草稿，`data/texts/` 中可共享的文本是公开的。你可以重跑任何案例，或用 `node skills/not-just-x/scripts/repro.mjs before.md after.md --json` 测试自己的文本。

**需要 Claude Code 或 Node 吗？**
不需要。技能是纯 Markdown，没有 Node 也能用。脚本需要 Node 20 或更新版本，零依赖包。它已在 Claude Code 和 OpenCode 中测试，也能在任何读取 `SKILL.md` 的 agent 中使用。不用模型的纯脚本演示见 [examples/script-only-demo.md](examples/script-only-demo.md)。

**它能证明文本是谁写的，或帮助通过 AI 检测器吗？**
不能。它统计的是习惯，人也会这样写。它从不承诺通过检测器，也会拒绝隐藏 AI 使用的请求，而是提供诚实的修改和披露措辞。事实守卫检查的是对草稿的忠实度，而不是草稿里的事实是否真实。

**哪种语言最强？**
英文和印尼文有语料证据、当前 105 用例行为测试（每个用例运行一次，无基线）和完整参考文件。英文有 44 条语言专属规则，印尼文有 35 条，另有 19 条共享规则同时运行。中文仍是 beta：39 条规则用示例、17 篇聚焦草稿和 731 篇语料（`hc3-zh`、`wiki-zh`、`news-zh`、`generated-zh`；人类 420 篇、机器 311 篇；AUC 0.614）测试。日文、韩文和法文是各 20 条规则、四篇聚焦草稿的 beta 包，各有小语料（200 篇人类文本：100 篇维基百科文章加 100 篇非维基文本，及 122 至 129 篇生成文本，留出 AUC 0.538、0.569、0.568），尚无母语审校。每种语言里我们最依赖的都是事实守卫。

**和其他技能相比怎么样？**
在 2026 年 12 月 30 日的官方对比中排在英文 7 个技能之首、印尼文 9 个技能中的第 3：英文平均排名 3.5/7，印尼文 4.3/9，每种语言 12 个任务、三轮评审。两种语言均保留 100% 列出事实，每篇平均改动 0.1 条陈述。区间较宽，评审与编辑使用同一模型；请把这些数字看作小样本，而不是排行榜。短文本（英文约 80 词以下，中文约 80 字以下）的分数会标记为不可靠。

**事实变化时能阻止发布吗？**
可以。`check.mjs before.md after.md --fail-on-facts --allow-facts "40 loaves,18 April"` 在允许列表之外出现 `changed` 级事实时以代码 3 退出。在 `.notjustx.json` 中设置 `failOnFacts` 和 `allowFacts`；加入 `--strict-facts` 或 `strictFacts` 可同时拦截 `check` 级项目。允许列表接受精确值（`"40,50"`）或带上下文的短语（`"40 loaves"`、`"18 April"`）；单独的类别名如 `"date"` 不再批准该类的所有更改。改变的数字、姓名、日期、引语、链接和引用会触发门禁；`check` 级提示（如限定词消失）默认只报告不失败，strict 模式下才会拦截。复合 Action 接受 `fact-gate`、`strict-facts` 和 `allow-facts` 输入，CI 配方见 [docs/QA-GATE.md](docs/QA-GATE.md)。

**可以只运行部分规则吗？**
可以。选择 `caption`、`paper` 或 `code-comment` 等预设，再用 `--only` 或 `--skip`，或在 `.notjustx.json` 中设置 `preset`、`only` 和 `skip`。`--list-rules` 显示适用规则，`--json` 返回带次数的 `ruleHits`。[docs/RULES.md](docs/RULES.md) 说明了这些规则包。

**会把我的文本发到别处吗？**
不会。所有脚本都在本地离线运行。只有 `paper.mjs --lookup`（发送 DOI）和 `scripts/update.mjs`（检查 GitHub 发布）使用网络。

**免费吗？**
是的，Apache-2.0 许可证。你可以使用、fork，或提交规则与数据提案；更多问题见 [docs/FAQ.md](docs/FAQ.md)。

## 仓库结构

| 文件夹 | 内容 |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | 技能本体：说明、按语言和媒介划分的参考文件、规则、脚本 |
| [data](data/README.md) | 英文、印尼文和中文（HC3、维基百科和生成文本）的人类与机器文本，注明每个来源的许可证 |
| [examples](examples/brand-voice-template.md) | 无需 Node 的复制粘贴流程用品牌声音模板 |
| [docs](docs/ROADMAP.md) | 路线图、架构、基准、证据、FAQ 与素材 |
| [evals](evals/README.md) | 行为与触发用例、与其他技能的对比、检测工具基准 |
| [tests](tests) | 不调用模型的测试，每条规则自带示例 |
| [tools](tools) | 数据获取、生成、测量、仓库元数据、路由、更新、可视化与 MCP 服务 |
| [agents](agents/social-data-curator.md) | 收集和整理许可证清晰社交媒体数据的 subagent 流程 |
| [experiments](experiments/README.md) | 分类器和参考文件检索实验，含运行脚本和结果 |

## 社区与反馈

维护者会阅读各平台上的批评和建议，尤其是 X 和 Threads，并把有用的反馈变成测试、规则和文档。2026 年 12 月 30 日的反馈摘要和后续计划见 [docs/COMMUNITY.md](docs/COMMUNITY.md)。欢迎在 [issues](https://github.com/adramelech-labs/not-just-x/issues) 报告误报、提出规则想法或提供许可证清晰的数据。

**赞助：** [GitHub Sponsors](https://github.com/sponsors/farrashaykar) 用于资助许可证清晰的数据收集、GPU 检测运行和母语审校。仓库顶部也显示赞助按钮。

## 非官方代币声明

not-just-x 没有任何官方代币。一个第三方 Solana meme 代币使用了本项目名称和 GitHub 链接，未经许可发行，与本项目无关联，也未获本项目认可。与其互动前请阅读[非官方代币声明](docs/TOKEN-DISCLAIMER.md)。不要把它当作捐赠来购买；请使用 [GitHub Sponsors](https://github.com/sponsors/farrashaykar)。

## 参与贡献

最有帮助的是误报反馈：把句子和它为什么没问题发给我们。欢迎规则建议、新示例、许可证清晰的数据和新的媒介参考文件。请先读 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题通过 [SECURITY.md](SECURITY.md) 报告。

## 许可证与致谢

代码和说明采用 [Apache-2.0 许可证](LICENSE)。`data/` 中的文本保留各自来源的许可证。[CREDITS.md](CREDITS.md) 列出本项目借鉴的技能、论文和数据集。引用信息在 [CITATION.cff](CITATION.cff)。
