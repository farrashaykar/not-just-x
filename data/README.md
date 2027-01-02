# Texts

These texts are used to choose and to test the rules. They are here so that anyone can check our numbers, try a new rule or add a language.

One JSON object per line: `id`, `lang` (`en`, `id`, `zh`, `ja`, `ko` or `fr`), `label` (`human` or `ai`), `genre`, `model`, `licence`, `ref` or `credit` for the source, and `text`.

| Folder | What it holds | In git |
|---|---|---|
| `texts/` | Texts whose licence allows passing them on | yes |
| `cache/` | Texts we may read and count but not pass on. `node tools/fetch-data.mjs` downloads them | no |

## Sources

| File | Texts | Licence | Where from |
|---|---|---|---|
| `wasit-en` | English, human and machine, many genres | Per line: CC-BY-4.0, CC0, public domain, MIT and others | [WasItAIGenerated benchmark](https://huggingface.co/datasets/wasitaigeneratedcom/ai-detector-benchmark-2026-09) |
| `slopbench-en` | English, human | Per line, with credit | [SlopBench](https://huggingface.co/datasets/sloptotal/slopbench) |
| `humanizerbench-en` | English, machine | CC-BY-4.0 | [HumanizerBench](https://huggingface.co/datasets/HumanizerBench/humanizerbench) |
| `posts-en` | LinkedIn posts, machine half | CC-BY-4.0 | [slop-detect-dataset-v6](https://huggingface.co/datasets/VoightKampffLabs/slop-detect-dataset-v6). The human half is only measured |
| `globalvoices-id` | Indonesian journalism before November 2022 | CC-BY-3.0 | [Global Voices bahasa Indonesia](https://id.globalvoices.org), link per line |
| `globalvoices-id-older` | 100 older Indonesian journalism rows before November 2022 | CC-BY-3.0 | [Global Voices bahasa Indonesia](https://id.globalvoices.org), pages 9 onward; photo captions, markup, URLs and handles filtered; link and title per line |
| `globalvoices-en`, `globalvoices-fr`, `globalvoices-ko` | 100 English, 100 French and 100 Korean human journalism articles each | CC-BY-3.0 | [Global Voices](https://globalvoices.org), [français](https://fr.globalvoices.org) and [한국어](https://ko.globalvoices.org) before November 2022; photo captions, markup, URLs and handles filtered, spread 100 rows each, link and title per line |
| `wiki-id` | Featured and good articles as they stood on 31 October 2022 | CC-BY-SA-4.0 | [Indonesian Wikipedia](https://id.wikipedia.org), revision per line |
| `talk-id` | Discussions among editors, up to 2021 | CC-BY-SA-4.0 | Archives of Warung Kopi, Indonesian Wikipedia, revision per line |
| `talk-id-recent` | 343 recent discussions among editors, 2022 to 2026 | CC-BY-SA-4.0 | Bahasa, Teknis and Lain-lain archives of Warung Kopi, Indonesian Wikipedia; signatures, pings, handles, policy disputes and sensitive topics filtered out; revision per line |
| `casual-id-human` | Casual Indonesian blog posts, 2005 to 2012 | Per line: CC-BY-3.0, CC-BY-4.0, CC-BY-SA-2.5, CC-BY-SA-4.0 | Five personal blogs, credit and link per line. The licences were read in the archived pages of February 2016 |
| `generated-id` | Indonesian, machine, eight genres | CC0-1.0 | Our prompts in `prompts-id.json`, `node tools/generate.mjs` |
| `casual-generated` | Casual posts, reviews and messages in both languages, machine | CC0-1.0 | Our prompts in `prompts-casual.json` |
| `indonlu-id` | Indonesian human reviews: 320 restaurant/place, 240 hotel, 240 car | MIT | [IndoNLU](https://github.com/IndoNLP/indonlu) SmSA, HoASA and CASA; credit and link per line. Curated by `tools/curate-indonlu.mjs`; links, handles, contact details, emoji, politics and personal topics are filtered out |
| `karya-id-spoken` | 29 Indonesian human spoken transcripts | CC-BY-4.0 | [Karya Bahasa Indonesia Spontaneous Speech](https://www.karya.in/data-catalogue/2) public 50-clip sample; `social-curate.mjs` plus manual audit, speaker IDs and audio removed, Javanese-only and health/inaudible rows dropped. Read the caveats below |
| `jakarta-lisan-id` | 40 colloquial Jakarta Indonesian spoken narratives | CC-BY-4.0 | [Jakarta Lisan corpus](https://github.com/matabahasa/Jakarta_Lisan), CI files; filenames and speaker initials dropped, 70 to 320 words per row |
| `id-academic` | 108 Indonesian academic abstracts | CC-BY-SA-4.0 | [Jurnal Prima Edukasia](https://doaj.org), [JPBI](https://doaj.org), [Jurnal Ilmiah Pendidikan Fisika Al-Biruni](https://doaj.org) via DOAJ; Indonesian-language abstracts only, title/author/affiliation/footnotes removed, DOI per line |
| `hoppscotch-en`, `hoppscotch-id` | 100 English and 100 Indonesian human UI strings each | MIT | [Hoppscotch](https://github.com/hoppscotch/hoppscotch) locale files `packages/hoppscotch-common/locales/{en,id}.json` pinned at commit `807421e`; flattened key/value copy spread across keys, markup, placeholders, URLs and contacts filtered, Indonesian rows differ from English and match Indonesian cues; key and file URL per line |
| `jitsi-en`, `jitsi-id` | 100 English and 100 Indonesian human UI strings each | Apache-2.0 | [Jitsi Meet](https://github.com/jitsi/jitsi-meet) locale files `lang/main.json` and `lang/main-id.json` pinned at commit `4e71bbc`; same flattening, spread, filtering and Indonesian cue check as Hoppscotch; key and file URL per line |
| `zulip-en`, `zulip-id` | 100 English and 100 Indonesian human UI strings each | Apache-2.0 | [Zulip](https://github.com/zulip/zulip) `locale/id/translations.json` pinned at commit `1476eb0`; English source keys paired with non-empty Indonesian translations, same spread, filtering and Indonesian cue check; key and file URL per line |
| `medusa-en`, `medusa-id` | 100 English and 100 Indonesian human UI strings each | MIT (Expat, files outside `enterprise/`) | [Medusa](https://github.com/medusajs/medusa) admin dashboard locale files `packages/admin/dashboard/src/i18n/translations/{en,id}.json` pinned at commit `bcca1e1`; same flattening, spread, filtering and Indonesian cue check as Hoppscotch, with metadata keys skipped; key and file URL per line |
| `strapi-en`, `strapi-id` | 100 English and 100 Indonesian human UI strings each | MIT (Expat, files outside `ee/`) | [Strapi](https://github.com/strapi/strapi) admin translation files `packages/core/admin/admin/src/translations/{en,id}.json` pinned at commit `34eb437`; same flattening, spread, filtering and Indonesian cue check as Hoppscotch; key and file URL per line |
| `id-code-docs` | 278 Indonesian technical documentation passages | CC-BY-4.0 | [Kubernetes website](https://github.com/kubernetes/website) Indonesian docs and [React Indonesian docs](https://github.com/reactjs/id.react.dev); prose stripped of code, links and markup; path per line |
| `kubernetes-en` | 157 English documentation passages | CC-BY-4.0 | [Kubernetes website](https://github.com/kubernetes/website); prose stripped of code, links and markup; path per line |
| `dolly-prompts-en` | 180 English human-written prompts | CC-BY-SA-3.0 | [Databricks Dolly 15k](https://huggingface.co/datasets/databricks/databricks-dolly-15k); instruction field, up to 30 prompts per category, offensive/sensitive rows skipped |
| `hc3-zh` | 440 Mandarin human and machine answers (220 each) | Per subset: open_qa MIT, finance CC-BY-4.0 | [Hello-SimpleAI HC3-Chinese](https://huggingface.co/datasets/Hello-SimpleAI/HC3-Chinese); open_qa and finance subsets only, 60 to 460 characters, machine rows are 2023 ChatGPT answers (`model: chatgpt`) |
| `wiki-ja`, `wiki-ko`, `wiki-fr`, `wiki-zh` | 100 Japanese, 100 Korean, 100 French and 100 Chinese human encyclopedia articles each | CC-BY-SA-3.0 | [Wikimedia Wikipedia dump 20231101](https://huggingface.co/datasets/wikimedia/wikipedia) via the datasets server; spread sample of readable prose, markup and URLs skipped, cut at about 450 words or CJK characters, title and URL per line |
| `news-zh` | 100 Chinese human news articles from technology, computer, game, transport, entertainment and film categories | CC-BY-4.0 | [Chinese Wikinews](https://zh.wikinews.org); revision per line (`oldid`), markup/templates/URLs/contacts and sensitive topics filtered, cut at about 450 CJK units |
| `aozora-ja` | 100 Japanese human literature excerpts | CC-BY-4.0 | [Aozora Bunko clean dataset](https://huggingface.co/datasets/globis-university/aozorabunko-clean); public-domain works in modern kana, at most two works per author, sensitive terms filtered, cut at about 450 CJK units, card URL and author per line |
| `generated-ja`, `generated-ko`, `generated-fr`, `generated-zh` | 129 Japanese, 122 Korean, 124 French and 91 Chinese machine texts each | CC0-1.0 | Our prompts in `prompts-beta.json` (plus `prompts-beta-2.json` and `prompts-beta-3.json` for additional Japanese, Korean and French sets, and `prompts-zh-2.json` for a second Chinese set), `node tools/generate-beta.mjs`; first set uses 20 Wikipedia titles for an article and an encyclopedia entry plus 28 prompts across seven genres, second set adds 20 prompts across five genres, third beta set adds 1 Wikipedia title plus 10 prompts across five existing genres, Chinese second set adds 12 texts from each of two free models; models `claude-haiku-5-5` (December 2026), free OpenCode models `opencode/deepseek-v4.1-flash-free` and `opencode/flint-v1.1-free`, and a second free hosted route with its model ID recorded per row (January 2027; a few requests timed out and were skipped) |
| `arena-id`, `news-id` (cache) | Indonesian chat answers and news | Measured only | [Arena](https://huggingface.co/datasets/lmarena-ai/arena-human-preference-140k), [COLING 2025 task](https://huggingface.co/datasets/Jinyan1/COLING_2025_MGT_multingual) |
| `casual-id-human` (cache) | 820 casual Indonesian blog pages | Measured only | Common Crawl, February 2016, found through C4Corpus |

The Apache-2.0 licence of this repository covers the code and the skill. **Each text keeps its own licence.** If you pass on the CC-BY-SA texts, keep the credit
and the same licence. Did we label something wrong, or is a text yours and you want it gone? Open an issue and we remove it.

Markup, signatures and link targets were stripped, and long texts were cut at a sentence end after about 450 words. Email addresses and phone
numbers were masked. The casual blog posts were also cut to about 220 words, and we removed links, handles and one first name.
`data/CHECKSUMS.sha256` hashes every tracked file here (`node tools/checksums.mjs` checks it, `--write` rewrites it after an intended data change),
and `tests/data.test.mjs` scans every `text` field for email addresses and phone numbers other than the `name@example.com` and `000-0000` placeholders.

## What is missing

- **Casual Indonesian by people, from the last ten years.** We can share 16 blog posts by 5 writers (none newer than 2012), 40 colloquial Jakarta Lisan spoken narratives and 343 Wikipedia discussion comments from 2022 to 2026. That is still well short of 300 to 500 written casual texts from the last ten years. Threads, captions and chats with a clear licence are hard to find; an autonomous recheck on 31 December 2026 found no new licence-clear written source, and the screened candidates are listed in [docs/DATASETS.md](../docs/DATASETS.md). Do you have some of your own? See below.
- **Spoken Indonesian is only a small supplement.** `karya-id-spoken` (29) and `jakarta-lisan-id` (40) are picture-description monologues with disfluencies, not typed posts; neither closes the written casual gap.
- **Human Indonesian career and UI texts.** `id-academic` (108 abstracts), `id-code-docs` (278 passages), `hoppscotch-id`, `jitsi-id`, `zulip-id`, `medusa-id` and `strapi-id` (100 short UI strings each) now cover part of academic, code and UI, but human career texts remain missing: a 31 December 2026 recheck found job-board scrapes and personal CVs with unclear redistribution rights or personal data, screened in [docs/DATASETS.md](../docs/DATASETS.md); the UI set covers five products, so false alarms in those genres are still only partly known.
- **English UI texts.** `kubernetes-en` (157), `dolly-prompts-en` (180), `hoppscotch-en`, `jitsi-en`, `zulip-en`, `medusa-en` and `strapi-en` (100 short UI strings each) cover docs, prompts and five products' UI; more licensed short UI strings from other products would make the evidence broader.
- **Social media texts.** We do not yet have a shareable social-media set with consent and a clear licence. Use the `social-data-curator` subagent
  and `tools/social-curate.mjs` to collect and filter one; see [docs/DATASETS.md](../docs/DATASETS.md).
- **Mandarin Chinese texts.** `hc3-zh` adds 220 human and 220 machine answers from open QA and finance (2023 ChatGPT), `wiki-zh` adds 100 human Wikipedia articles, `news-zh` adds 100 human Chinese Wikinews news articles across technology, computer, game, transport and culture categories (CC-BY-4.0, revision per line), and `generated-zh` adds 91 newer machine texts across genres. The newer set uses `prompts-beta.json` plus `prompts-zh-2.json` with two free OpenCode/free provider models in January 2027. That gives 420 human rows across four human genres (qa, finance, encyclopedia, news) and 311 machine rows from four sources and two prompt sets, but social posts, officialese, translationese, other models and native review are still missing, so the pack stays beta.
- **Japanese, Korean and French beta texts.** `wiki-ja`, `wiki-ko` and `wiki-fr` add 100 human encyclopedia articles each; `globalvoices-ko` and `globalvoices-fr` add 100 human journalism articles each; `aozora-ja` adds 100 Japanese human literature excerpts; and `generated-ja`, `generated-ko` and `generated-fr` add 129, 122 and 124 machine texts respectively from more than one model and three prompt sets across more genres. Each beta pack now has 200 human rows across two genres, still short of the 300-row, four-genre readiness gate; casual writing, wider human genres, native review and the 200/200 detector threshold are still missing, so the packs stay beta.
- **Newer habits.** Models change. The newest machine texts here are from December 2026 outside the Mandarin HC3 rows.

## Adding texts

1. Use texts that people wrote before November 2022, or whose author you know, and that carry a licence you can link to.
2. Remove private data. No emails, chats or application letters of real people without their consent.
3. Add a source to `tools/fetch-data.mjs`, or a `.jsonl` file with the fields above, and name it in the table.
4. Run `node tools/measure.mjs --write` and look at what changed in `docs/evidence.md`.
