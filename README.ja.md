<p align="center">
  <img src="docs/assets/banner.svg" alt="not-just-x: あらゆるメディアのための anti-slop と humanizer" width="100%">
</p>

<p align="center">
  <a href="https://github.com/adramelech-labs/not-just-x/actions/workflows/test.yml"><img src="https://github.com/adramelech-labs/not-just-x/actions/workflows/test.yml/badge.svg" alt="テスト"></a>
  <a href="https://github.com/adramelech-labs/not-just-x/releases/latest"><img src="https://img.shields.io/github/v/release/adramelech-labs/not-just-x?label=version&color=0f172a" alt="最新リリース"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="ライセンス: Apache-2.0"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg" alt="Node.js 20 以上"></a>
  <img src="https://img.shields.io/badge/dependencies-0-blue.svg" alt="依存なし">
  <a href="#what-it-handles"><img src="https://img.shields.io/badge/languages-EN%20%7C%20ID%20%7C%20ZH%20%7C%20JA%20%7C%20KO%20%7C%20FR%20beta-7c3aed.svg" alt="English, Indonesian, Chinese, Japanese, Korean and French"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-yellow.svg" alt="PR 歓迎"></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/not-just-x"><img src="https://img.shields.io/npm/v/not-just-x?label=npm&color=CB4007&logo=npm" alt="npm バージョン"></a>
  <a href="https://www.npmjs.com/package/not-just-x"><img src="https://img.shields.io/npm/dm/not-just-x?label=downloads&color=CB3837&logo=npm" alt="npm downloads"></a>
  <a href="https://github.com/adramelech-labs/not-just-x/stargazers"><img src="https://img.shields.io/github/stars/adramelech-labs/not-just-x?label=stars&color=0f172a" alt="GitHub スター"></a>
  <a href="https://upstar.dev/t/agent-skills"><img src="https://img.shields.io/badge/Upstar-%235%20Agent%20skills%20this%20week-0f172a?style=flat" alt="Upstar: #5 in Agent skills this week (Dec 24-30, 2026)"></a>
  <a href="#インストール"><img src="https://img.shields.io/badge/Claude%20Code-plugin-8A2BE2.svg" alt="Claude Code プラグイン"></a>
</p>

<p align="center">
  <a href="https://clawhub.ai/farrashaykar/skills/not-just-x"><img src="https://img.shields.io/badge/ClawHub-listed-ff6a3d.svg" alt="ClawHub"></a>
  <a href="https://toolindex.org/tools/not-just-x/"><img src="https://toolindex.org/badges/not-just-x.svg" alt="Listed in ToolIndex" height="20" width="156"></a>
  <a href="https://skills.sh/adramelech-labs/not-just-x"><img src="https://skills.sh/b/adramelech-labs/not-just-x" alt="skills.sh installs" height="20"></a>
  <a href="https://trendoday.com/github/repo/adramelech-labs/not-just-x"><img src="https://trendoday.com/badge/github/repo/adramelech-labs/not-just-x.svg?size=s&style=flat" alt="Trendoday: Rising で最高 #3、2026年12月28日"></a>
  <a href="https://skillsdepository.com/skills/gh-adramelech-labs-not-just-x/"><img src="https://skillsdepository.com/badges/scan-a.svg" alt="Skills Depository: スキャン A"></a>
</p>

<p align="center">
  <a href="https://github.com/adramelech-labs/not-just-x/issues"><img src="https://img.shields.io/badge/support-GitHub%20issues-181717.svg?logo=github" alt="サポート: GitHub Issues"></a>
  <a href="#テストしたモデルとハーネス"><img src="https://img.shields.io/badge/harness%20%26%20IDE-Claude%20Code%20%7C%20OpenCode%20%7C%20any%20agent-8A2BE2.svg" alt="ハーネスと IDE: Claude Code、OpenCode、任意のエージェント"></a>
  <a href="#ツールボックス"><img src="https://img.shields.io/badge/interfaces-CLI%20%7C%20MCP%20%7C%20Action-blue.svg" alt="インターフェース: CLI、MCP サーバー、GitHub Action"></a>
</p>

<p align="center">
  <a href="https://upstar.dev/r/adramelech-labs/not-just-x"><picture><source media="(prefers-color-scheme: dark)" srcset="https://upstar.dev/badge/adramelech-labs/not-just-x/day/claude-code-dark.svg"><img alt="Upstar: #1 Riser Of The Day in Claude Code, December 28, 2026" src="https://upstar.dev/badge/adramelech-labs/not-just-x/day/claude-code.svg" width="250" height="55"></picture></a>
</p>

<p align="center">
  <a href="README.md">English</a> &middot; <a href="README.id.md">Bahasa Indonesia</a> &middot; <a href="README.ms.md">Bahasa Melayu</a> &middot; <a href="README.es.md">Español</a> &middot; <strong>日本語</strong> &middot; <a href="README.zh.md">简体中文</a>
</p>

# not-just-x

あらゆるメディアのための anti-slop / humanizer スキル。英語、インドネシア語、中国語に加え、日本語・韓国語・フランス語のベータパックがあります。

テキストを機械が書いたように感じさせる癖を見つけ、その理由を説明し、注意深い人が書いたように読めるよう書き直します。事実はそのまま残します。文章、キャプション、製品ページ、キャリア文書、論文、コードコメントや開発者向けテキスト、UI 文言、ドキュメント、プロンプト、データの語りに対応します。スキルは 1 つのフォルダ、Markdown のリファレンス、小さな Node スクリプト、依存パッケージなしで動きます。

名前はどのモデルも好むあの一文から来ています。「It's not just X, it's Y.」

**AI スロップを避けたり、人間らしく書いたりするのに、フロンティアモデルは必ずしも必要ありません。** ルール、チェック、書き直しの指針は普通のファイルと小さなスクリプトに入っているので、すでに使っているモデルと一緒に動きます。

## 根拠をひと目で

| 指標 | 結果 |
|---|---|
| テストと規模 | 453 テスト、依存ゼロ、Linux・Windows の CI（macOS は手動ワークフロー）。11 ドメイン、46 サブメディア、197 ルール（英語・インドネシア語・中国語、日本語・韓国語・フランス語はベータ） |
| 事実と意味 | 公式比較で、英語とインドネシア語の記載事実を 100% 保持。両言語とも 1 テキストあたり追加文は 0.0、変更文は 0.1。単位、時間窓、残った `[fill in: ...]` の空欄も検査 |
| ルールスコア | 保持テキストの AUC はインドネシア語 0.920、英語 0.806、中国語 0.614（ベータコーパス：HC3、Wikipedia、Wikinews、生成テキスト） |
| トリガーと振る舞い | Claude Code と OpenCode の既定モデルでトリガープロンプト 20/20。2027 年 1 月 1 日の 105 ケース実行（OpenCode 既定モデル、編集者と判定者が同じ、ベースラインなし）は 85/105 クリーン実行、826/865 チェック（95.5%） |
| ピアと検出ツール | 平均順位は英語 3.5/7（7 中 1 位）、インドネシア語 4.3/9（9 中 3 位）。12 月 30 日セット 96 テキストで、しきい値を超えたテキストは desklib が 50.0% から 8.3%、tropa-mini が 91.7% から 58.3%、vanguard が 100.0% から 41.7% に減少し、greyscope は 91.7% で変わらなかった（各 12 ペア） |
| テスト計算環境 | CPU のみの再実行は 2 コア（Intel Core i3-7020U、RAM 8 GB）。GPU 実行は NVIDIA T4 16 GB と NVIDIA RTX 3090 24 GB（96 vCPU・110 GB RAM のホスト） |

ピア比較は 2026 年 12 月 30 日の保持テスト実行（0.23.0 スナップショット）です。主要な英語検出ツール 4 つすべてをそのセットで再実行しました。[RESULTS.md](evals/compare/RESULTS.md) と [evals/detectors/README.md](evals/detectors/README.md) を参照してください。

**すぐに始める:** npm CLI をインストール（`npm install -g not-just-x`、続けて `not-just-x slop draft.md`。`npx not-just-x` も可）、Claude Code プラグインをインストール（`claude plugin marketplace add adramelech-labs/not-just-x`、続けて `claude plugin install not-just-x@not-just-x`）、別のエージェントには [`skills/not-just-x`](skills/not-just-x) をコピー、[playground](https://adramelech-labs.github.io/not-just-x/) を使う、または [GitHub Action](docs/ACTION.md) を使ってください。

**not-just-x のためのワークフローキット:** [`content-agent-kit`](https://github.com/farrashaykar/content-agent-kit) は、1 つのアイデアを brief とリサーチから構成、下書き、人間らしい編集、ファクトチェック、QA、12 フォーマット・11 チャネルへの再利用まで運びます。このスキルを品質レイヤーとして同梱しているので、アンチスロップ、声、事実ガードがコンテンツの流れ全体に付いてきます。

### Node なしでコピー＆ペースト

Node、CLI、プラグインは不要です。[`skills/not-just-x/SKILL.md`](skills/not-just-x/SKILL.md) を開き、TypingMind、ChatGPT、Claude Web など Markdown の指示を受け付けるチャットに貼り付け、下書きと一緒に次のように頼みます:

> このテキストの AI っぽさを確認し、私の声で書き直してください。数値、名前、日付、限定表現、義務はすべて残してください。足りない事実があれば質問してください。

再利用できる形にするなら、[`examples/brand-voice-template.md`](examples/brand-voice-template.md) に 2〜3 個の文章サンプルを入れて、下書きと一緒に貼ります。Markdown の経路もスクリプトと同じルールと事実ガードを使い、インストールは要りません。

## 実際の編集例

<img src="docs/assets/demo.png" alt="check.mjs の実際のターミナル出力。slop スコアが 92 から 0、語数が 41 から 25 になり、既知のパターンは残らず、確認する事実が 1 つ、ユーザーが埋めるべき空欄が 1 つ表示されている。" width="100%">

**Before**

> Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real value of listening to your audience. Most creators skip this step. Don't be most creators.

**After**

> Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]

最後の空欄は意図したものです。元の下書きには読者から何を聞いたか書かれていないので、スキルは作り話をせず質問として残します。

## 言葉の差し替えではなく、構成を変える

禁止語を置き換えるだけでなく、順序と流れを変えた 3 つの編集です。どれも元の事実と限定表現を保ちます。

**1. ステータス更新：変化を先に**

**Before**

> In today's fast-paced world, our returns process has been undergoing a comprehensive transformation. A number of changes have been implemented across various teams with the aim of improving the overall customer experience. As a result of these efforts, refund time has been reduced from 9 days to 4 days, and the new portal is scheduled to launch on 12 May.

**After**

> The new returns portal launches on 12 May. Refunds now take 4 days instead of 9.

メモ：出来事と日付を最初の文に移し、空の書き出しとプロセスの説明を削ります。保持した事実：9 日、4 日、5 月 12 日。保持した限定表現："up to"、"around"、"only" の追加も削除もありません。

**2. 製品ページ：仕様を読みやすく、上限は守る**

**Before**

> The Trail Bottle is the perfect companion for every adventure. Crafted from stainless steel, it keeps drinks cold for up to 12 hours. Available in Black, Sage and Sand, this premium bottle is leak-proof and priced at just $24.

**After**

> Trail Bottle: stainless steel, keeps drinks cold up to 12 hours, leak-proof lid, Black, Sage or Sand. Only $24.

メモ：文を仕様行に変え、価格と色を先に出します。"up to 12 hours" は "12 hours" ではなく上限のままです。"just $24" は "Only $24" と同じ限定表現を保ちます。素材、テスト、保証は追加しません。

**3. 地域のお知らせ：誰がやったかと日付を順に**

**Before**

> A new bench was installed in the pocket park on 3 May. The bench was funded by a grant of 1,200 pounds from the town council. Volunteers painted it over one weekend. A thank-you event will be held on 14 June at 4 pm.

**After**

> A new bench went into the pocket park on 3 May. Volunteers painted it over one weekend, paid for by a 1,200 pound town council grant. Thank-you event: 14 June, 4 pm.

メモ：広報風の受動態と "will be held" を人と日付に変えます。保持した事実：5 月 3 日、1,200 ポンド、町議会、ボランティア、6 月 14 日、午後 4 時。名前、引用、追加の事実は出てきません。

## できること

| 役割 | 内容 | 得られるもの |
|---|---|---|
| 検出 | 弱い文に理由と 0〜100 のスコアを付けます。すべての点はルールと文までたどれます | ブラックボックスの割合ではなく、確認できる指摘 |
| 変換 | 確認、編集、メモからの執筆、または機械的な文の言い換えを行い、良い文、冗談、署名、段落、レジスターを保ちます | 汎用のスラングではなく、書き手自身のレベル |
| 保護 | 数値、単位、時間窓、日付、名前、引用、リンク、出典、限定表現、上限・下限、義務、ヘッジ、残った `[fill in: ...]` の空欄を前後で比較します | 正確な事実は残し、足りない事実は捏造せず `[fill in: ...]` の空欄にします |
| 声とチェック | 2〜3 個のサンプルから声をプロファイルし、論文の引用と p 値を確認し、英語・インドネシア語・中国語と日本語・韓国語・フランス語のベータを分けて扱い、CSS/HTML のフォント、サイズ、行間、余白と HTML・SVG・Markdown の代替テキストも確認します | 再利用できる声のプロファイル、論文・レイアウト・代替テキストのチェック、言語間の直訳なし |

## 対応メディア

すべての依頼は共通の契約 [core.md](skills/not-just-x/references/core.md)、言語ファイル（[english.md](skills/not-just-x/references/language/english.md), [indonesian.md](skills/not-just-x/references/language/indonesian.md), [chinese.md](skills/not-just-x/references/language/chinese.md), [japanese.md](skills/not-just-x/references/language/japanese.md), [korean.md](skills/not-just-x/references/language/korean.md), [french.md](skills/not-just-x/references/language/french.md), [register.md](skills/not-just-x/references/language/register.md), [voice.md](skills/not-just-x/references/language/voice.md), [slang-abbreviations.md](skills/not-just-x/references/language/slang-abbreviations.md)）、7 項目の [hardening.md](skills/not-just-x/references/hardening.md) チェックリスト、1 つのドメイン core、最も近いサブメディアファイルから始まります。[manifest](skills/not-just-x/references/manifest.json) に 11 ドメインと 46 サブメディアが載っており、`route.mjs` はそれを読んでドメインとサブファイルを提案します。 タイポグラフィの指針は [formatting.md](skills/not-just-x/references/formatting.md) にあります。ロケール適応の指針は [localisation.md](skills/not-just-x/references/localisation.md) にあります。

| メディア | 状態 | サブメディア |
|---|---|---|
| **[コンテンツ](skills/not-just-x/references/mediums/content/core.md)** | 対応済み | [caption](skills/not-just-x/references/mediums/content/caption.md), [email](skills/not-just-x/references/mediums/content/email.md), [newsletter](skills/not-just-x/references/mediums/content/newsletter.md), [long-form](skills/not-just-x/references/mediums/content/long-form.md), [ads](skills/not-just-x/references/mediums/content/ads.md), [script](skills/not-just-x/references/mediums/content/script.md) |
| **[プロダクト](skills/not-just-x/references/mediums/product/core.md)** | 対応済み | [landing](skills/not-just-x/references/mediums/product/landing.md), [listing](skills/not-just-x/references/mediums/product/listing.md), [pricing-support](skills/not-just-x/references/mediums/product/pricing-support.md), [seo](skills/not-just-x/references/mediums/product/seo.md) |
| **[キャリア](skills/not-just-x/references/mediums/career/core.md)** | 対応済み | [cv](skills/not-just-x/references/mediums/career/cv.md), [cover-letter](skills/not-just-x/references/mediums/career/cover-letter.md), [profile](skills/not-just-x/references/mediums/career/profile.md), [reviews](skills/not-just-x/references/mediums/career/reviews.md) |
| **[学術](skills/not-just-x/references/mediums/academic/core.md)** | 対応済み | [abstract](skills/not-just-x/references/mediums/academic/abstract.md), [paper](skills/not-just-x/references/mediums/academic/paper.md), [citations-stats](skills/not-just-x/references/mediums/academic/citations-stats.md) |
| **[コード](skills/not-just-x/references/mediums/code/core.md)** | 対応済み | [comments](skills/not-just-x/references/mediums/code/comments.md), [commits-pr](skills/not-just-x/references/mediums/code/commits-pr.md), [readme-docs](skills/not-just-x/references/mediums/code/readme-docs.md), [api-reference](skills/not-just-x/references/mediums/code/api-reference.md), [quality](skills/not-just-x/references/mediums/code/quality.md), [errors-logs](skills/not-just-x/references/mediums/code/errors-logs.md) |
| **[UI/UX](skills/not-just-x/references/mediums/ux/core.md)** | 対応済み | [errors](skills/not-just-x/references/mediums/ux/errors.md), [microcopy](skills/not-just-x/references/mediums/ux/microcopy.md), [notifications-a11y](skills/not-just-x/references/mediums/ux/notifications-a11y.md), [alt-text](skills/not-just-x/references/mediums/ux/alt-text.md) |
| **[ドキュメント](skills/not-just-x/references/mediums/docs/core.md)** | 対応済み | [readme-api](skills/not-just-x/references/mediums/docs/readme-api.md), [runbook-adr](skills/not-just-x/references/mediums/docs/runbook-adr.md), [changelog-release](skills/not-just-x/references/mediums/docs/changelog-release.md), [guide](skills/not-just-x/references/mediums/docs/guide.md) |
| **[プロンプト](skills/not-just-x/references/mediums/prompt/core.md)** | 対応済み | [system](skills/not-just-x/references/mediums/prompt/system.md), [tools](skills/not-just-x/references/mediums/prompt/tools.md), [rag-structured](skills/not-just-x/references/mediums/prompt/rag-structured.md), [image-prompts](skills/not-just-x/references/mediums/prompt/image-prompts.md) |
| **[データ](skills/not-just-x/references/mediums/data/core.md)** | 対応済み | [dashboard](skills/not-just-x/references/mediums/data/dashboard.md), [charts](skills/not-just-x/references/mediums/data/charts.md), [metrics-dictionary](skills/not-just-x/references/mediums/data/metrics-dictionary.md) |
| **[教育](skills/not-just-x/references/mediums/education/core.md)** | 対応済み | [feedback](skills/not-just-x/references/mediums/education/feedback.md), [rubric-lesson](skills/not-just-x/references/mediums/education/rubric-lesson.md), [quiz](skills/not-just-x/references/mediums/education/quiz.md) |
| **[フォーマル](skills/not-just-x/references/mediums/formal/core.md)** | 対応済み | [letters](skills/not-just-x/references/mediums/formal/letters.md), [notices](skills/not-just-x/references/mediums/formal/notices.md), [policy-sop](skills/not-just-x/references/mediums/formal/policy-sop.md), [speech](skills/not-just-x/references/mediums/formal/speech.md), [slides](skills/not-just-x/references/mediums/formal/slides.md) |

## インストール

**npm パッケージ**（同じスクリプトを 1 コマンドで。`npx` ならインストール不要）:

```
npm install -g not-just-x
not-just-x slop draft.md
not-just-x check before.md after.md
not-just-x format page.html --json
```

Claude Code プラグイン:

```
claude plugin marketplace add adramelech-labs/not-just-x
claude plugin install not-just-x@not-just-x
```

ほかのエージェントでは、[`skills/not-just-x`](skills/not-just-x) フォルダをエージェントのスキル置き場にコピーします。たとえば `.claude/skills/`、`.opencode/skills/`、`.agents/skills/` です。スキルは `SKILL.md`、Markdown のリファレンス、Node スクリプトだけなので、スキルを読めるエージェントなら使えます。スクリプトには Node 20 以上が必要で、追加パッケージは不要です。Node がなくてもリファレンスファイルで使えます。

**常に最新に。** Claude Code では `/plugin`（Marketplaces）で `not-just-x` marketplace の自動更新をオンにします。手動なら `claude plugin marketplace update not-just-x` のあと `claude plugin update not-just-x` を実行します。コピーしたスキルフォルダでは `node scripts/update.mjs` が GitHub の新しいリリースを確認し、`--apply` でその場で更新します。git clone なら `git pull` でも構いません。リリースは [CHANGELOG.md](CHANGELOG.md) にあります。

スクリプトは直接実行もできます:

```
node skills/not-just-x/scripts/slop.mjs draft.md
node skills/not-just-x/scripts/check.mjs --start draft.md
node skills/not-just-x/scripts/check.mjs draft.md
node skills/not-just-x/scripts/facts.mjs before.md after.md
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
node skills/not-just-x/scripts/route.mjs "bikinin caption ig"
```

### ツールボックス

| ツール | 用途 |
|---|---|
| [`slop.mjs`](skills/not-just-x/scripts/slop.mjs) | 1 本のテキストのスコアと指摘。`--json` と `--fail-on` に対応 |
| [`check.mjs`](skills/not-just-x/scripts/check.mjs) | 変更前後の比較、事実、空欄、新しいパターン。複数ファイルでは 1 ファイルごとに 1 レポート |
| [`changes.mjs`](skills/not-just-x/scripts/changes.mjs) | 文単位の変更一覧。id、安全/推測ラベル、安全のみの絞り込み、変更 id によるロールバック |
| [`repro.mjs`](skills/not-just-x/scripts/repro.mjs) | 手元のテキストを 1 コマンドで再現: スコア、ルール頻度、事実、実行時間を JSON で出力 |
| [`facts.mjs`](skills/not-just-x/scripts/facts.mjs) | 版間で変わった数値、日付、名前、引用、限定表現、義務、ヘッジ |
| [`format.mjs`](skills/not-just-x/scripts/format.mjs) | CSS や HTML のフォントの詰め込み、小さすぎる文字、詰まった行間、広すぎる行長、狭すぎる余白 |
| [`alt.mjs`](skills/not-just-x/scripts/alt.mjs) | HTML・SVG・Markdown の代替テキストの欠落、一般論、ファイル名、重複した書き出し、キーワード羅列、長すぎる説明 |
| [`register.mjs`](skills/not-just-x/scripts/register.mjs) | 英語とインドネシア語で、下書きと編集版の間で失われたカジュアル表現、追加された硬い表現、代名詞の変化、折り返しや段落の統合 |
| [`seo.mjs`](skills/not-just-x/scripts/seo.mjs) | HTML の SEO タイトル、メタディスクリプション、H1 の長さ、キーワード詰め込み、順位の主張、定型句、重複を検査 |
| [`slides.mjs`](skills/not-just-x/scripts/slides.mjs) | Markdown スライドデッキ: 詰め込みすぎたスライド、長すぎるまたは欠けたタイトル、長い行、バズワード、全大文字の行、絵文字の箇条書き、定型の締め、プレースホルダーの主張を検査 |
| [`voice.mjs`](skills/not-just-x/scripts/voice.mjs) | 2〜3 個のサンプルから声のプロファイル |
| [`paper.mjs`](skills/not-just-x/scripts/paper.mjs) | 引用、p 値、割合の確認。DOI 検索は任意 |
| [`route.mjs`](skills/not-just-x/scripts/route.mjs) | 依頼からドメイン core とサブメディアを提案 |
| [`rhythm.mjs`](skills/not-just-x/scripts/rhythm.mjs) | 文のリズム、句読点、文字種、書式の記述的な指標。作者判定ではありません |
| [`effort.mjs`](skills/not-just-x/scripts/effort.mjs) | ローカルの事前スコアから軽量・標準・重点の編集経路を提案 |
| [MCP サーバー](tools/mcp-server.mjs) | MCP クライアント向けに stdio で 6 つのツール。詳しくは [MCP.md](docs/MCP.md) |
| [GitHub Action](action.yml) | 変更されたドキュメントと UI テキストを検査。詳しくは [ACTION.md](docs/ACTION.md) |
| [プレイグラウンド](https://adramelech-labs.github.io/not-just-x/) | 同じルール、指摘、rule hit、fact guard、短いテキストの警告を備えたオンラインのブラウザーページ。オフライン版は [playground/index.html](playground/index.html) にあり、インストールもネットワークも不要。隣に [docs とプロジェクトのリンク](https://adramelech-labs.github.io/not-just-x/site/index.html) があります |

`slop.mjs`、`check.mjs`、`repro.mjs` は `--preset`（`caption`、`email`、`listing`、`landing`、`cv`、`paper`、`code-comment` ほか 6 種）、`--only <ids>`（別名 `--rules`）、`--skip <ids>` でルールパックを絞り込め、`--lang <en|id|zh|ja|ko|fr>` と `--stdin` も使えます。`slop.mjs --list-rules` はモードと言語に合うルールを表示し、`--json` はルール id と件数を持つ `ruleHits` と有効な `selection` を含みます。`slop.mjs` と `check.mjs` は `--fail-on <スコア>` も受け付けます。`check.mjs` は 3 つ以上のファイルをバッチとして扱い、1 ファイルごとに 1 レポートを出し、スコア対象のファイルがしきい値に達すると終了コード 2 で終了します。作業ディレクトリか親ディレクトリの `.notjustx.json` で `mode` または `preset`、`lang`、`failOn`、`only`、`skip` を設定できます。そこに `glossary` を追加すると、`check.mjs` と `changes.mjs` で正確な用語を保護できます。プリセット表、モード別のルール数、推奨設定は [ルールガイド](docs/RULES.md) にあります。事実のハードゲートには `check.mjs original.md edited.md --fail-on-facts` を使います。`--allow-facts` の外で `changed` の事実が変わると終了コード 3 で終了します。`.notjustx.json` に `failOnFacts` と `allowFacts` を書いて固定できます。モデルを使わないスクリプトのみのデモは [examples/script-only-demo.md](examples/script-only-demo.md) にあります。`facts.mjs`、`check.mjs`、`slop.mjs`、`repro.mjs` の `--redact` は、テキストと JSON レポート内のメール、リンク、電話番号、一般的なトークン形式を伏せます。 npm バイナリでも同じコマンドを使えます。`format.mjs` は `--json`、`--redact`、`--fail` でタイポグラフィを検査し、[references/formatting.md](skills/not-just-x/references/formatting.md) がメディアごとのフォント、サイズ、行間、余白の指針を示します。`alt.mjs` は HTML・SVG・Markdown の代替テキストを `--json`、`--redact`、`--fail` で検査し、[references/mediums/ux/alt-text.md](skills/not-just-x/references/mediums/ux/alt-text.md) に指針があります。`register.mjs` は英語とインドネシア語で、下書きと編集版を `--json` と `--fail` で比較し、失われたカジュアルな表現や追加された硬い表現を確認します。指針は [references/language/register.md](skills/not-just-x/references/language/register.md) にあります。`seo.mjs` は HTML のタイトル、メタディスクリプション、H1 を `--json`、`--redact`、`--fail` で検査し、指針は [references/mediums/product/seo.md](skills/not-just-x/references/mediums/product/seo.md) にあります。`slides.mjs` は Markdown のスライドデッキを `--json`、`--redact`、`--fail` で検査し、詰め込みすぎたスライド、長すぎるまたは欠けたタイトル、長い行、バズワード、全大文字、絵文字の箇条書き、定型の締め、プレースホルダーの主張を確認します。指針は [references/mediums/formal/slides.md](skills/not-just-x/references/mediums/formal/slides.md) にあります。

GitHub Actions では [docs/ACTION.md](docs/ACTION.md) の複合アクションが変更されたドキュメントと UI テキストを検査し、指定したスコアで失敗します。同じヘルパーはローカルの pre-commit チェックにも使えます。

すべて手元のコンピュータで動きます。ネットワークを使うのは `paper.mjs --lookup`（DOI を送る）と `scripts/update.mjs`（GitHub の新しいリリースを確認する）だけです。自分の言葉で頼むこともできます:

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
rewrite this error message and keep the error code
humanize these three prompts without making them vague
```

## 仕組み

まず、チェック、編集、メモからの執筆、声の照合のどれを求められているかを決めます。対応する言語とメディアのリファレンスを読み込み、Node があれば決定的なルールを使い、そのあと編集で壊れやすいものを二巡目で確認します。事実や限定語が抜けていないか、冗談や締めくくりが消えていないか、段落が結合されていないか、言葉が平板になっていないか、レジスターがずれていないか、短く硬い文が続いていないかです。詳しくは [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) にあります。

## 評価結果

### 評価の概要

| 評価 | 範囲 | 最新結果 | 詳細 |
|---|---|---|---|
| 単体・ルールテスト | `tests/`、モデルなし | 453 テスト合格 | `npm test` |
| トリガーケース | 20 プロンプト（10 起動、10 沈黙） | Claude Code 20/20、OpenCode デフォルト 20/20 | [docs/MODELS.md](docs/MODELS.md) |
| 振る舞いケース | 105 ケース（英語 42、インドネシア語 42、中国語ベータ 6、日本語・韓国語・フランス語ベータ各 5）。2027 年 1 月 1 日の実行は 105 ケースすべてをカバー（1 ケース 1 回、ベースラインなし）。以前の 61 ケース実行は履歴 | OpenCode 既定モデル（編集者と審査が同じ）：クリーン実行 85/105（英語 39/42、インドネシア語 31/42、中国語ベータ 6/6、フランス語・日本語・韓国語 各 3/5）、チェック合格 826/865（95.5%）。スキル未開始 2 件（`injection-tool-en`、`slang-register-ja`）。以前の 61 ケース行は履歴 | [docs/MODELS.md](docs/MODELS.md) |
| ピア比較 | 保持タスク 24、英語 7 arm・インドネシア語 9 arm、審査 3 回、加えて中国語 12 タスクのパイロット（plain 対 not-just-x） | `not-just-x` の平均順位 英語 3.5/7（7 中 1 位）・インドネシア語 4.3/9（9 中 3 位）、記載事実の保持 100% / 100%。中国語パイロットは平均順位 1.5 で並び、記載事実の保持は両 arm とも 100% | [evals/compare/RESULTS.md](evals/compare/RESULTS.md); [RESULTS-ZH.md](evals/compare/RESULTS-ZH.md) |
| 検出ツールのベンチマーク | オープン検出ツール 9、誤検出 5% しきい値 | greyscope は 5% FPR で 96.0%（AUC 0.991）。12 月 30 日の 96 テキスト再実行: desklib 編集前 50.0% → 編集後 8.3%、tropa-mini 91.7% → 58.3%、greyscope 91.7% → 91.7%、vanguard 100.0% → 41.7%（各 12 ペア） | [evals/detectors/README.md](evals/detectors/README.md) |
| モデルとハーネスのマトリクス | Claude Code、OpenCode、7 モデル | モデル別のトリガーと振る舞いの結果 | [docs/MODELS.md](docs/MODELS.md) |
| ルーティングと分類器の実験 | BM25 ルーター、TF-IDF 分類器 | ルーターは任意ヘルパーとして採用、分類器は交絡監査の後で不採用 | [experiments/README.md](experiments/README.md) |

### 実テキストでのテスト

ライセンス付きの変更前後のケース 3 件を [docs/CASE-STUDIES.md](docs/CASE-STUDIES.md) に置いています。CC-BY-4.0 の機械テキストコーパスから取った英語の製品ページ（slop スコア 99 → 0、記載事実の変更なし）、CC0 コーパスから取ったインドネシア語の学術段落（93 → 0、変更された事実 0、削除した枠組みに由来する限定表現のフラグ 1 件）、ベータ用ドラフト集のリアルな中国語リリースノート（98 → 0、事実の変更なし。中国語の HC3 コーパスは公開 Q&A と金融の回答だけなので、このリリースノートの例はコーパス証拠ではありません）。各ケースには元テキスト、編集版、保存した JSON、再現コマンドが含まれます。同じコマンドを手元のテキストで実行するには `repro.mjs before.md after.md --json` を使います。スコア、ルール頻度、変わった事実、実行時間をネットワークなしでローカルに報告します。

### ピアとの比較

比較には保持された 24 本の下書きを使いました。英語 12 本、インドネシア語 12 本です。素のプロンプト、not-just-x、ほかのライティングスキルがそれぞれ同じ下書きを編集し、どの arm が作ったか知らない審査役が各版を 3 回順位付けしました。これは 2026 年 12 月 30 日の実行で、0.23.0 ファイル（スナップショット `a2f4ec8e7e8c`）を使い、編集者は `deepseek/deepseek-v4.1-flash-1214`、審査役は `deepseek/deepseek-v4.1-flash-1214` です。

| 英語 arm | 平均順位 | インドネシア語 arm | 平均順位 |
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

`not-just-x` は英語とインドネシア語で記載された事実の 100% を残し、テキストあたり 0.0 件の追加、0.1 件の変更でした。もっとも強かったのは明瞭さ（両言語 4.9/5）と意味の保持（両言語 4.4/5）です。英語では 7 arm 中 1 位（平均 3.5、95% 区間 2.6〜4.5）、インドネシア語では 9 arm 中 3 位（平均 4.3、3.2〜5.4）でした。区間は広く、審査役は編集者と同じモデルです。完全な表、区間、審査役の理由は [evals/compare/RESULTS.md](evals/compare/RESULTS.md)、要約は [docs/BENCHMARKS.md](docs/BENCHMARKS.md) にあります。

これは実行時点の 0.23.0 ファイルです。その後の調整は別の practice set で行い、結果としては公表しません。

### 検出ツール

検出ツールは副次的な指標で、誰が書いたかの証拠ではありません。各検出ツールの偽陽性 5% しきい値を超えたテキストの割合です:

| 検出ツール | テキストセット | 変更前 | not-just-x 後 | 素のプロンプト |
|---|---|---|---|---|
| desklib | 12 月 30 日セット 96 テキスト | 50.0% | 8.3% | 18.2% |
| tropa-mini | 12 月 30 日セット 96 テキスト | 91.7% | 58.3% | 63.6% |
| greyscope | 12 月 30 日セット 96 テキスト | 91.7% | 91.7% | 90.9% |
| vanguard (held out) | 12 月 30 日セット 96 テキスト | 100.0% | 41.7% | 63.6% |

Desklib と tropa-mini は CPU で、greyscope と vanguard（held out）は NVIDIA RTX 3090（24 GB）で、12 月 30 日の保持比較にある英語 96 テキストを再実行しました。not-just-x では、しきい値を超えた割合が desklib で 50.0% から 8.3%（12 ペアのうち 5 ペアが下降、上昇なし。厳密 McNemar p=0.063）、tropa-mini で 91.7% から 58.3%（4 ペア下降、上昇なし。p=0.125）、vanguard で 100.0% から 41.7%（7 ペア下降、上昇なし。p=0.016）になり、greyscope は 91.7% のままでした（上下なし。p=1.000、中央値の変化 -0.32）。素のプロンプトは desklib で 54.5% から 18.2%、tropa-mini と vanguard で 90.9% から 63.6%、greyscope では 90.9% のままでした（各 11 ペア）。ほかのスキルの比較では、tropa-mini で no-ai-slop と stop-slop が 33.3%、desklib で no-ai-slop が 0.0% と not-just-x より低く終わり、greyscope では stop-slop の 83.3% を除き 91.7% のまま、vanguard では not-just-x が最も低く終わりました（ほかのスキルは 50.0% から 66.7%）。主要な英語検出ツール 4 つすべてが 12 月 30 日の 96 テキストセットを使うようになりました。英語の較正は人間 200・機械 200 テキストで、偽陽性 5% のとき greyscope 96.0%（AUC 0.991）、tropa-mini 80.0%（0.945）、vanguard 69.5%（0.896、held out）、desklib 56.5%（0.870）、fast-detectgpt 12.0%（0.533、前後比較から除外）でした。インドネシア語の検出ツールは 50% の基準に届かず、indobert-platina は 39.5%、saksara は 27.0% でした（偽陽性 5%）。詳細な表と限界は [evals/detectors/README.md](evals/detectors/README.md) にあります。

中国語の較正（2027年1月1日、人間 200 + 機械 200 の均衡セット）: 5% 偽警報で sloptotal は機械テキストの 63.5%（AUC 0.909）、mokawa-zh は 90.5%（AUC 0.976）を検出しました。mokawa-zh は HC3-Chinese で微調整されているため、結果は楽観的かもしれません。

### テストしたモデルとハーネス

このスキルは Claude Code（`claude-sonnet-5-6`）と OpenCode（`deepseek-v4.1-flash-1214`、`kimi-k3`、`deepseek-v4-pro`、`particle-1:free`、`flint-v1.1:free`、`intellect-4:free`）でテストしています。20 プロンプトのトリガー suite では Claude Code と OpenCode のデフォルトモデルがどちらも 20/20 で合格しました。初の完全な 105 ケース behaviour 実行（英語 42、インドネシア語 42、中国語ベータ 6、フランス語・日本語・韓国語 各 5）は OpenCode 既定モデルを編集者と判定者に使い、1 ケース 1 回、ベースラインなしで行いました。結果は 85/105 クリーン実行（81%）、826/865 チェック（95.5%）、20 実行で 39 チェックが失敗し、2 実行はスキルを呼び出しませんでした（injection-tool-en、slang-register-ja）。言語別では英語 39/42、インドネシア語 31/42、中国語ベータ 6/6、フランス語・日本語・韓国語は各 3/5 です。0.19.0 と 0.21.0 ファイルでの以前の 61 ケース実行は履歴です。詳細な数値と失敗は [docs/MODELS.md](docs/MODELS.md) にあります。

## データと根拠

`data/texts/` で共有できるテキストは、英語が人間 1,994 本と機械 1,592 本、インドネシア語が人間 2,777 本と機械 232 本、中国語が人間 420 本と機械 311 本、日本語が人間 200 本と機械 129 本、韓国語が人間 200 本と機械 122 本、フランス語が人間 200 本と機械 124 本です。人間のジャーナリズム、Wikipedia、ブログ、2022 年から 2026 年までの Wikipedia の議論、厳選した IndoNLU のレビュー、Karya の音声書き起こし 29 本、Jakarta Lisan の話し言葉 40 本、インドネシア語の学術要旨 108 本、インドネシア語の技術文書 278 本、Hoppscotch のインドネシア語 UI 文言 100 本、Jitsi Meet のインドネシア語 UI 文言 100 本、Zulip のインドネシア語 UI 文言 100 本、Medusa のインドネシア語 UI 文言 100 本、Strapi のインドネシア語 UI 文言 100 本、英語の Kubernetes 文書 157 本、Hoppscotch の英語 UI 文言 100 本、Jitsi Meet の英語 UI 文言 100 本、Zulip の英語 UI 文言 100 本、Medusa の英語 UI 文言 100 本、Strapi の英語 UI 文言 100 本、Dolly のプロンプト 180 本、中国語 HC3 の回答 440 本、中国語の Wikipedia 記事 100 本、Wikinews 記事 100 本と生成テキスト 91 本、日本語・韓国語・フランス語のベータ各言語の Wikipedia 記事 100 本、Global Voices のジャーナリズム記事 100 本（韓国語・フランス語）または青空文庫の文学作品 100 本（日本語）、生成テキスト 122〜129 本、複数ジャンルの機械テキストを含みます。出典とライセンスはすべて [data/README.md](data/README.md) にあります。

ルールは 197 個で、共有 19、英語 44、インドネシア語 35、中国語 39、日本語・韓国語・フランス語のベータが各 20 です。中国語はまだベータで、17 本の集中的な下書きと 3 本のカジュアル下書きでテストし、420 本の人間テキストと 311 本の機械テキスト（`hc3-zh`、`wiki-zh`、`news-zh`、`generated-zh`：HC3 の回答、Wikipedia 記事 100 本、Wikinews 記事 100 本、生成テキスト 91 本）で計測しています。保持テキストの AUC は 0.614 で、ルール一覧も成長中です。日本語・韓国語・フランス語もベータで、それぞれ人間の Wikipedia 記事 100 本に、非 Wikipedia の人間テキスト 100 本（韓国語・フランス語は Global Voices のジャーナリズム、日本語は青空文庫の文学）と生成テキスト 122〜129 本を加えて計測し、保持テキストの AUC は 0.538、0.569、0.568 です。モデルは複数、プロンプト集合は 3 つで、ネイティブレビューはまだありません。リファレンスは共通 core、言語ファイル、タイポグラフィ指針、11 ドメインと 46 サブメディアで、すべて `references/manifest.json` に載っています。保持されたテキストでスコアの AUC は英語 0.806、インドネシア語 0.920 でした。ルールごとの表は [docs/evidence.md](docs/evidence.md) にあります。テストは 453 件あり、CI では Linux と Windows 上で動き、macOS は GitHub の macOS ランナー容量が落ち着くまで手動ワークフローで動きます。言語の準備状況: [docs/LANGUAGE-READINESS.md](docs/LANGUAGE-READINESS.md)。コード品質の基準: [docs/CODE-QUALITY.md](docs/CODE-QUALITY.md)。

## ロードマップ

| フェーズ | 内容 | 状態 |
|---|---|---|
| 0 | 基盤: スキル、リファレンス、ルール、評価ハーネス | 完了 |
| 1 | 証拠とデータ: 保持比較、検出ツール再実行、データの空白 | 進行中 |
| 2 | エンジニアリング強化: ゲート、カバレッジ、秘匿化、注入ケース、プレイグラウンド | 計画中 |
| 3 | 配布: npm とワンコマンド導入、連携 | 計画中 |
| 4 | 言語拡張: 日本語・韓国語・フランス語のベータパック、ブラジル・ポルトガル語 | ベータパック実施中、ブラジル・ポルトガル語はゲート後まで保留 |

項目ごとの計画は [docs/ROADMAP.md](docs/ROADMAP.md) にあります。

## できないこと

| 限界 | 意味 |
|---|---|
| 誰が書いたかは証明できない | スコアが数えるのは癖です。人間にもある癖で、丁寧な機械文には少ないだけです。学生や応募者を責める証拠にはしないでください。 |
| AI 検出ツールの通過は保証しない | 検出ツールで試した結果は公開しますが、ツールに合わせた調整はしません。 |
| あなたの話は知らない | 詳細がなければ質問するか空欄を残します。メモが薄ければ短いテキストになります。 |
| あなたの読解の代わりにはならない | 大事なものを出す前に、事実を自分で比べてください。 |
| カジュアルな文章では証拠が少ない | 共有できるライセンスの人間のカジュアル文がまだ少ないためです。[data/README.md](data/README.md) を参照してください。 |
| 順位は小さなサンプル | 2026 年 12 月 30 日の公式比較では、英語で平均順位 3.5/7（7 中 1 位）、インドネシア語で 4.3/9（9 中 3 位）でした。各言語 12 ドラフト、審査 3 回による結果です。区間は広く、審査役は編集者と同じモデル系列で、実行には 0.23.0 スナップショットを使いました。 |
| ルールは精選したヒューリスティック | 197 ルール（共有 19、英語 44、インドネシア語 35、中国語ベータ 39、日本語・韓国語・フランス語ベータ各 20）は既知の癖を拾いますが、言語ごとに癖を見逃したり普通の文に反応したりします。中国語はより広いものの限られたコーパス（`hc3-zh`、`wiki-zh`、`news-zh`、`generated-zh`）があり、日本語・韓国語・フランス語はそれぞれ 200 本の人間テキスト（Wikipedia 記事 100 本と非 Wikipedia テキスト 100 本）と生成テキスト 122〜129 本がありますが、4 言語ともネイティブレビューはまだないため、ベータのままです。 |
| 忠実さは見るが、真実は見ない | ファクトガードが報告するのは、下書きと編集版の間、または渡された 2 つのテキストの間で変わった点です。元の資料が正しいかは分かりません。出典は自分で確認し、引用と検索には `paper.mjs` を使ってください。 |

最も強いのは正確さです。ファクトガードは数字、単位、時間窓、日付、名前、引用、リンク、出典、限定語、上限、義務、ヘッジ、極性、未来・完了の時制標識、行為者の変更、残ったプレースホルダーの空欄を追跡し、6 言語すべてで変更を報告します。行為者の入れ替えなど一部のチェックはラテン文字向けのヒューリスティックであり、限界として残ります。英語とインドネシア語にはコーパス証拠と記録済みの振る舞い証拠（現在の 105 ケース実行と以前の 61 ケースの 2 ハーネス行）があり、インドネシア語には英語中心のスキルが扱わない地域の癖に対するルールもあります。中国語・日本語・韓国語・フランス語はベータで、コーパスは小さいままです。

大学やジャーナルが AI 利用の申告を求める場合は、申告してください。このスキルはその注記を消しません。

## FAQ

**実テキストでテストされていますか。デモだけですか。**
はい。[docs/CASE-STUDIES.md](docs/CASE-STUDIES.md) に、ライセンス付きの変更前後の編集 3 件と slop スコア、変わった事実、実行時間を示しています。CC-BY-4.0 の英語製品ページと CC0 のインドネシア語学術段落を含みます。公式比較は 24 本の保持ドラフトを使い、`data/texts/` の共有可能なテキストは公開されています。どのケースも再実行でき、手元のテキストは `node skills/not-just-x/scripts/repro.mjs before.md after.md --json` で試せます。

**Claude Code や Node は必要ですか。**
いいえ。スキルはプレーンな Markdown で、Node なしでも動きます。スクリプトは Node 20 以降と追加パッケージゼロで動きます。Claude Code と OpenCode でテストしており、`SKILL.md` を読むエージェントならどこでも使えます。モデルを使わないスクリプトのみのデモは [examples/script-only-demo.md](examples/script-only-demo.md) にあります。

**誰が書いたかを証明したり、AI 検出ツールを通過させたりしますか。**
いいえ。数えるのは癖で、人間も同じように書きます。検出ツールの通過は約束せず、AI 利用を隠す依頼は断ります。代わりに正直な編集と申告の文面を提案します。ファクトガードが見るのは下書きへの忠実さで、書かれた事実が真実かどうかではありません。

**どの言語が最も強いですか。**
英語とインドネシア語にはコーパス証拠、現在の 105 ケースの振る舞い実行（1 ケース 1 回、ベースラインなし）、完全な参照ファイルがあります。英語は言語固有のルールが 44、インドネシア語が 35 で、19 の共有ルールが両方で動きます。中国語はベータで、39 ルールを例、17 本の集中的な下書き、731 本のコーパス（`hc3-zh`、`wiki-zh`、`news-zh`、`generated-zh`。人間 420 本、機械 311 本。AUC 0.614）でテストしています。日本語・韓国語・フランス語は各 20 ルールと集中的な下書き 4 本ずつのベータパックで、小さなコーパス（人間 200 本：Wikipedia 記事 100 本と非 Wikipedia テキスト 100 本、生成テキスト 122〜129 本ずつ、保持 AUC 0.538、0.569、0.568）がありますが、ネイティブレビューはまだありません。どの言語でも最も信頼しているのはファクトガードです。

**他のスキルと比べてどうですか。**
2026 年 12 月 30 日の公式比較では英語 7 arm 中 1 位、インドネシア語 9 arm 中 3 位でした。平均順位は英語 3.5/7、インドネシア語 4.3/9 で、各言語 12 タスク、審査 3 回です。記載事実の保持は両言語とも 100%、テキストあたり変更は 0.1 件でした。区間は広く、審査役は編集者と同じモデルです。この数字は小さなサンプルであり、順位表ではありません。短いテキスト（約 80 語未満、中国語では約 80 文字未満）のスコアは不安定として警告されます。

**事実が変わったときに公開を止められますか。**
はい。`check.mjs before.md after.md --fail-on-facts --allow-facts "40 loaves,18 April"` は、`changed` の事実が許可リストの外にあると終了コード 3 で終了します。`.notjustx.json` に `failOnFacts` と `allowFacts` を設定し、`check` レベルの項目も止めるには `--strict-facts` または `strictFacts` を追加します。許可リストは完全な値（`"40,50"`）か文脈付きの句（`"40 loaves"`、`"18 April"`）を受け付け、`"date"` のような裸の種別名で全変更を許可することはできません。変わった数値、名前、日付、引用、リンク、参考文献がゲートを発動し、限定表現の消失のような `check` レベルの警告は strict モードでない限り報告のみで失敗にはしません。複合アクションは `fact-gate`、`strict-facts`、`allow-facts` 入力に対応し、CI のレシピは [docs/QA-GATE.md](docs/QA-GATE.md) にあります。

**一部のルールだけ実行できますか。**
はい。`caption`、`paper`、`code-comment` などのプリセットを選び、`--only` や `--skip` を使うか、`.notjustx.json` に `preset`、`only`、`skip` を設定します。`--list-rules` が対象ルールを表示し、`--json` は件数付きの `ruleHits` を返します。[docs/RULES.md](docs/RULES.md) にパックの説明があります。

**テキストはどこかに送信されますか。**
いいえ。すべてのスクリプトはローカルでオフライン動作します。ネットワークを使うのは `paper.mjs --lookup`（DOI を送信）と `scripts/update.mjs`（GitHub のリリースを確認）だけです。

**無料ですか。**
はい、Apache-2.0 ライセンスです。利用も fork も、ルールやデータの提案も歓迎します。ほかの質問は [docs/FAQ.md](docs/FAQ.md) にあります。

## このリポジトリの構成

| フォルダ | 内容 |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | スキル本体。指示、言語とメディア別のリファレンス、ルール、スクリプト |
| [data](data/README.md) | 英語・インドネシア語・中国語（HC3、Wikipedia、生成テキスト）の人間と機械のテキスト、出典ごとのライセンス |
| [examples](examples/brand-voice-template.md) | Node なしでコピー＆ペーストするための記入済みブランドボイステンプレート |
| [docs](docs/ROADMAP.md) | ロードマップ、アーキテクチャ、ベンチマーク、根拠、FAQ、素材 |
| [evals](evals/README.md) | 振る舞いと起動のケース、ほかのスキルとの比較、検出ツールのベンチマーク |
| [tests](tests) | モデルなしのテスト。各ルールが自分の例を持っています |
| [tools](tools) | データ取得、生成、計測、リポジトリ metadata、ルーティング、更新、ビジュアル生成 |
| [agents](agents/social-data-curator.md) | ライセンスが明確なソーシャルメディアデータを収集・整理する subagent の手順 |
| [experiments](experiments/README.md) | 分類器と参照検索の実験。実行スクリプトと結果つき |

## コミュニティとフィードバック

メンテナーは各プラットフォーム、特に X と Threads の批判や提案を読み、役立つものをテスト、ルール、ドキュメントに反映します。2026 年 12 月 30 日のフィードバック要約とフォローアップ計画は [docs/COMMUNITY.md](docs/COMMUNITY.md) にあります。誤検出の報告、ルールの提案、ライセンスが明確なデータは [issues](https://github.com/adramelech-labs/not-just-x/issues) で歓迎します。

**スポンサー:** [GitHub Sponsors](https://github.com/sponsors/farrashaykar) は、ライセンスが明確なデータ収集、GPU での検出ツール実行、ネイティブによる言語レビューを支えます。スポンサーのボタンはリポジトリ上部にも表示されます。

## 非公式トークンに関する注意

not-just-x に公式トークンはありません。プロジェクト名と GitHub リンクを使った第三者の Solana ミームトークンが無断でローンチされ、このプロジェクトとは提携しておらず、承認もしていません。関わる前に[非公式トークンに関する注意](docs/TOKEN-DISCLAIMER.md)を読んでください。寄付のつもりで購入せず、[GitHub Sponsors](https://github.com/sponsors/farrashaykar) を使ってください。

## コントリビュート

誤検出の報告がいちばん役に立ちます。文と、なぜそれが問題ないかを送ってください。ルールの提案、新しい例、ライセンスが明確なデータ、新しいメディアのリファレンスを歓迎します。まず [CONTRIBUTING.md](CONTRIBUTING.md) を読んでください。セキュリティの報告は [SECURITY.md](SECURITY.md) へ。

## ライセンスとクレジット

コードと指示は [Apache-2.0 ライセンス](LICENSE) です。`data/` のテキストはそれぞれの出典のライセンスを保ちます。[CREDITS.md](CREDITS.md) に、このプロジェクトが学んだスキル、論文、データセットを挙げています。引用メタデータは [CITATION.cff](CITATION.cff) にあります。
