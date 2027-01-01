# Collecting and curating datasets

This page explains how to add human-text data to `data/texts/`, with a focus on social media. The `social-data-curator` subagent in `agents/social-data-curator.md` follows the same workflow.

## What may be collected

- **Allowed licences:** CC0, CC-BY, CC-BY-SA, MIT, public domain, or documented consent from the author. Record the licence exactly per row.
- **Social media:** only public posts that the author or a dataset publisher released under an allowed licence. No private messages, closed groups, login-walled scraping, or posts copied from a platform whose terms forbid redistribution.
- **Privacy:** remove names, handles, emails, phone numbers, addresses, school or workplace names, health information and anything about a private person. A public post can still contain personal data.
- **Labels:** `human` only for text a person wrote without AI generation. Reject rows with a model field or obvious AI templates; audit by hand.
- **Raw data:** keep unshareable raw downloads in `data/cache/` (ignored by Git), never in `data/texts/`.

## The subagent

Use the `social-data-curator` subagent for source discovery, licence checks, filtering and reporting. It stops on licence or consent doubts instead of guessing. It writes curated rows through `tools/social-curate.mjs` and updates documentation and measurements.

## The curation tool

`tools/social-curate.mjs` turns a raw JSONL file with a `text` field into dataset rows.

```
node tools/social-curate.mjs --in data/cache/raw.jsonl --out data/texts/casual-id-social-human.jsonl \
  --lang id --genre casual --licence CC-BY-4.0 --credit "Author or dataset" --ref "https://..." \
  --min-words 8 --max-words 40 --limit 200 --avoid-existing --allow-emoji
```

Flags:

| Flag | Meaning |
|---|---|
| `--in` | Raw JSONL file, one object per line with at least `text` |
| `--out` | Curated JSONL path; omit to preview statistics and three rows |
| `--lang`, `--genre` | Target language and genre (`casual`, `product`, `academic`, `career`, `code`, ...) |
| `--licence`, `--credit`, `--ref` | Required/recorded provenance; row values win if present |
| `--min-words`, `--max-words` | Length bounds (default 8 to 40 words) |
| `--limit` | Deterministic hash-ordered selection limit |
| `--allow-emoji` | Keep emoji instead of rejecting rows with them |
| `--max-slop` | Optional cap using `slop.mjs`; inspect rejects by hand before trusting it |
| `--mode` | Mode for `--max-slop` (default `general`) |
| `--avoid-existing` | Drop texts already present in `data/texts/` |

Filtered reasons: empty, replacement character, link, handle, email, phone, placeholder, emoji, sensitive topics, AI templates, too short, too long, slop score, duplicate, model-not-human, invalid row.

## After curation

1. Read 20 random kept rows and 10 rejected boundary rows by hand.
2. Update `data/README.md` with the source, licence and counts.
3. Run `node tools/measure.mjs --write` and review `docs/evidence.md` and `rules/weights.json`.
4. Run `npm test`, `npm run links`, `npm run visuals:check`.
5. Commit the curated JSONL, documentation and measurement changes. Never commit `data/cache/`.

## Current gaps

See the last section of [data/README.md](../data/README.md). In 0.28.0 the gap set added Mandarin HC3 answers, Indonesian academic abstracts, Indonesian technical docs, English Kubernetes docs, Dolly prompts and Jakarta Lisan spoken narratives, so Mandarin now has fitted weights and English/Indonesian docs and prompts have human texts. 0.29.0 adds first measured corpora for the beta packs: `wiki-ja`, `wiki-ko` and `wiki-fr` (100 human CC-BY-SA-3.0 Wikipedia articles each from the Wikimedia 20231101 dump) and `generated-ja`, `generated-ko` and `generated-fr` (68 machine CC0-1.0 texts each from `prompts-beta.json` and `claude-haiku-5-5`), giving held-out AUC 0.570 Japanese, 0.662 Korean and 0.574 French. 0.30.0 broadens Mandarin: `wiki-zh` adds 100 human CC-BY-SA-3.0 Wikipedia articles and `generated-zh` adds 68 machine CC0-1.0 texts from `prompts-beta.json` and `claude-haiku-5-5`, giving 420 human and 311 machine Mandarin texts and held-out AUC 0.614. It also adds short human UI copy from two products: Hoppscotch (MIT, pinned commit `807421e`, `hoppscotch-en` and `hoppscotch-id`, 100 strings each) and Jitsi Meet (Apache-2.0, pinned commit `4e71bbc`, `jitsi-en` and `jitsi-id`, 100 strings each). That lifted shareable texts to 1,594 English and 2,377 Indonesian human rows and held-out AUC to 0.802 English and 0.919 Indonesian at 0.30.0. After 0.30.0, `zulip-en` and `zulip-id` (Apache-2.0, pinned commit `1476eb0`) add 100 short UI strings each from Zulip, and `medusa-en` and `medusa-id` (MIT Expat, pinned commit `bcca1e1`) add 100 each from the Medusa admin dashboard, and `strapi-en` and `strapi-id` (MIT Expat outside `ee/`, pinned commit `34eb437`) add 100 each from the Strapi admin translations, bringing UI evidence to five products and shareable texts to 1,994 English and 2,777 Indonesian human rows with held-out AUC 0.807 English and 0.921 Indonesian. The second machine prompt set adds 40 more texts for Japanese, Korean and French: `prompts-beta-2.json` and `generate-beta.mjs --prompts prompts-beta-2.json` add 40 texts per language across 10 new Wikipedia titles and five new genres (review, support reply, newsletter, explainer, forum reply), bringing each beta language to 100 human and 122 to 129 machine texts with held-out AUC 0.552 Japanese, 0.610 Korean and 0.544 French; all three stay beta. Still open: written casual Indonesian from the last ten years, human Indonesian career texts and UI strings from more products, short English UI strings from more products, wider Mandarin genres and newer models, wider human genres, more models and native review for the Japanese, Korean and French beta packs, and a validated Indonesian detector. After 0.35.0, non-Wikipedia human rows were added: `globalvoices-en`, `globalvoices-fr`, `globalvoices-ko` and `globalvoices-id-older` (CC-BY-3.0) plus `aozora-ja` (CC-BY-4.0), bringing shareable texts to 1,994 English and 2,777 Indonesian human rows, 200 human rows each for Japanese, Korean and French with 129/122/124 machine texts, and held-out AUC 0.806 English, 0.920 Indonesian, 0.538 Japanese, 0.574 Korean and 0.568 French.

## Candidate sources for the next data round (checked 28 December 2026)

These are leads, not accepted data. Check licence, privacy and ToS again before downloading and run everything through `tools/social-curate.mjs`. The Indonesian Wikipedia discussion lead was applied in 0.8.0 as `talk-id-recent` (`tools/fetch-data.mjs talk-id-recent`).

| Source | Licence | Fit and risks |
|---|---|---|
| Indonesian Wikimedia discussion pages (`id.wikipedia`, `id.wiktionary` dumps or API) | CC-BY-SA-4.0 | Applied as `talk-id-recent`: 343 comments from 2022 to 2026 in the Bahasa, Teknis and Lain-lain Warung Kopi archives. Signatures, pings, handles, personal disputes and sensitive topics are filtered out; Kebijakan/Usulan and User talk are skipped. Wiktionary and other namespaces remain open for a later round |
| Mozilla Data Collective Indonesian podcast transcripts (Homostoria, Hari Minggoean) | CC-BY-SA-4.0 | Consented, compensated, natural casual Indonesian with code-switching. Free account plus request access; strip speaker metadata, ads and personal stories |
| Karya Bahasa Indonesia Spontaneous Speech sample | CC-BY-4.0 | Strong consent and compensation; only 50 free JSON transcripts (full corpus paid); filter names, ads and personal data |
| Ubuntu IRC public logs | Public domain (English) | Direct daily logs 2016-2026; casual technical chat. Strip nicknames, bots and links; support messages can disclose personal details |
| Tatoeba Indonesian sentences | CC-BY-2.0-FR | Clean small supplement; example sentences, not conversation |

Screened out: Stack Exchange (no Indonesian site and current dump terms), scraped Mastodon/Bluesky/X/Reddit corpora, GitHub comments (not CC licensed), and customer-chat corpora with unconsented data or NC/ND licences.

## Recheck for Indonesian career and written casual texts (31 December 2026)

Autonomous batch C searched Hugging Face dataset search and the datasets server, GitHub repository search and the `data.go.id` CKAN endpoint for licence-clear human written casual Indonesian from 2016 to 2026 and human Indonesian career prose. No new shareable dataset was added because every candidate failed at least one licence, provenance, privacy or human-authorship gate. The checked candidates and reasons:

| Candidate | Licence claimed | Result and reason |
|---|---|---|
| `alflax77/glints-job-scraping`, `dennyans/glints-job-scraping`, `irfanfa/glints-job-scraping` (Hugging Face) | MIT tag | Same scraped Glints job-listing data uploaded three times; `source_platform` and `category_scraped` fields show platform scraping. The uploader cannot establish redistribution rights for platform content, and company/contact details are mixed in. Rejected |
| `mfhumam/CV-LinkedIn` (Hugging Face) | MIT tag | Real resumes with names, locations, profile links, work history and images. Personal data and no consent. Rejected |
| `jakartaresearch/poem-tweets` (Hugging Face) | CC-BY-4.0 | Tweets; platform terms, personal data and poem fragments rather than prose casual writing. Rejected |
| `IndoNLP/indonlu` `emot_emotion-twitter` (GitHub, MIT) | MIT | Tweets collected from Twitter, with platform terms, personal/political content and masked handles; not safe to redistribute as a human casual corpus despite the repo licence. Rejected |
| `beldua/indonesian-career-skills-50` (Hugging Face) | Apache-2.0 | No data splits or rows served and appears to be a skills list, not career prose. Rejected |
| `datahiveai/indonesian-conversations-sample` (Hugging Face) | CC-BY-4.0 | Audio-only samples without transcripts. Rejected for this text batch |
| `tegar1kemang/indonesian-chat`, `fvandi/indonesian-chat-general-50`, `danfikri/indonesian-chat-data` (Hugging Face) | MIT/Apache-2.0 tags | Short chat pairs with an assistant style and no human-authorship provenance; likely synthetic or assistant-generated. Rejected |
| `dataset-rewriter/Synthetic-Persona-Chat-1k-translated-into-casual-Indonesian...`, `dataset-rewriter/SmallTalkDialogues-translated-into-casual-Indonesian...` (Hugging Face) | MIT | Machine-translated synthetic dialogue, not human-written Indonesian. Rejected |
| `psetialana/multi_session_chat-informal_indonesian` (Hugging Face) | GPL-3.0 | Licence outside the allowed list and human provenance unclear. Rejected |
| `satyawikananda/awesome-loker-it-indonesia` (GitHub) | MIT | Curated link list, not licensed prose; underlying job ads are not clearly licensed. Rejected |
| `yasirabd/crawling-loker-indonesia` (GitHub) | MIT | Scrapes Jobstreet and Glints; platform terms and uploader's rights over the content unclear. Rejected |
| `data.go.id` CKAN search for lowongan kerja, karier and cv | Portal terms | API returned HTML rather than JSON in the check; no accessible dataset found within the timebox. Blocked |

Existing gated leads remain unchanged: Mozilla Data Collective podcast transcripts need an account and access approval; Karya's full corpus is paid and spoken rather than typed; Tatoeba sentences are CC-BY-2.0-FR example sentences, not recent conversational prose; the shared X/Twitter corpora are ruled out by platform terms. The remaining gaps are tracked in [data/README.md](../data/README.md) and [ROADMAP.md](ROADMAP.md) B1 and B2.
