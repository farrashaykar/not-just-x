# Evidence for the rules and the score

Written by `node tools/measure.mjs --write`. Do not edit by hand. The texts are described in [data/README.md](../data/README.md).

How to read this:

- The score counts habits of machine text. It does not say who wrote a text. People write some of these habits too, and good machine text has few of them.
- The weights were chosen on 60% of the texts. The tables with thresholds use only the other 40%.
- The ratio says how much more often a rule fires in machine texts than in human texts. Below 1 the habit is more common in human text, and the rule then
  weighs nothing. It is still shown as a cliché if it makes a text worse for the reader.
- Rows by genre use all texts, so they are slightly flattering. Small groups are noisy.
- Machine texts here come from many models and simple prompts. A text that was prompted or edited with care will score lower.

## English: 3533 human and 1602 machine texts

On the 2015 texts kept apart: AUC 0.806.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 53 | 5.4% | 52.1% |
| 10.0% of the human training texts | 36 | 8.9% | 62.0% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| leftover-placeholder | 0.0% | 2.6% | 183.0 (11.3-2972.8) | 0.97 |
| en-title-case-headings | 0.0% | 1.7% | 116.0 (7.1-1900.9) | 0.77 |
| bold-label-bullets | 0.0% | 1.1% | 77.2 (4.6-1282.4) | 0.57 |
| en-formula-ending | 0.0% | 2.3% | 55.1 (10.8-281.6) | 0.50 |
| en-by-doing | 0.0% | 0.7% | 50.7 (3.0-860.0) | 0.06 |
| en-connectors | 0.1% | 3.3% | 43.5 (12.2-154.4) | 0.81 |
| en-template-heading | 0.0% | 0.3% | too rare | default |
| en-false-balance | 0.0% | 0.2% | too rare | default |
| bold-title | 0.0% | 1.3% | 15.9 (0.9-275.6) | 0.36 |
| en-post-lesson | 0.5% | 9.1% | 15.7 (5.4-45.8) | 1.35 |
| hashtag-pile | 0.0% | 0.2% | too rare | default |
| en-post-most-people | 0.8% | 12.3% | 13.6 (5.8-31.9) | 1.36 |
| en-no-tradeoff | 0.1% | 1.3% | 13.0 (4.2-40.0) | 0.54 |
| en-chat-wrapper | 0.0% | 0.5% | 12.5 (2.2-70.8) | 0.77 |
| en-report-words | 1.5% | 18.4% | 12.4 (9.3-16.5) | 1.04 |
| en-post-insight | 0.3% | 3.9% | 12.0 (6.4-22.4) | 0.99 |
| en-contrast-frame | 0.8% | 9.5% | 11.8 (7.9-17.5) | 1.36 |
| en-contrast-tail | 0.6% | 6.5% | 10.7 (6.8-17.0) | 0.84 |
| en-importance-claim | 0.5% | 4.7% | 10.2 (6.0-17.3) | 0.93 |
| en-plain-adjectives | 1.2% | 11.5% | 9.6 (6.9-13.4) | 1.46 |
| en-self-answer | 0.0% | 0.3% | too rare | default |
| en-fancy-is | 0.0% | 0.2% | too rare | default |
| en-staged-reveal | 0.5% | 3.1% | 6.6 (3.8-11.5) | 0.75 |
| en-honestly-beat | 0.1% | 0.8% | 6.0 (2.1-17.7) | 0.62 |
| en-participle-tail | 2.6% | 14.2% | 5.5 (4.3-6.9) | 0.95 |
| en-inflated-business | 1.8% | 9.9% | 5.4 (4.1-7.3) | 0.63 |
| en-post-if-you | 3.7% | 20.0% | 5.4 (3.5-8.3) | 1.45 |
| triads | 2.5% | 13.7% | 5.3 (4.2-6.8) | 0.80 |
| en-noun-pile | 2.4% | 12.6% | 5.1 (4.0-6.6) | 1.00 |
| en-held-back | 0.3% | 1.3% | 5.0 (2.3-10.7) | 0.46 |
| even-rhythm | 3.2% | 15.4% | 4.8 (3.9-5.9) | 0.86 |
| en-inflated-words | 2.7% | 9.9% | 3.6 (2.8-4.6) | 0.43 |
| en-product-cliche | 0.4% | 1.3% | 3.3 (1.7-6.5) | 0.66 |
| en-negation-list | 0.4% | 1.2% | 3.0 (1.5-5.8) | 0.49 |
| en-mind-reading | 0.2% | 0.4% | 2.9 (1.0-8.6) | 0.20 |
| en-stock-opening | 0.8% | 2.3% | 2.7 (1.7-4.4) | 0.06 |
| en-vague-authority | 0.8% | 1.9% | 2.4 (1.5-4.0) | 0.23 |
| en-quick-question | 0.1% | 0.3% | 2.2 (0.7-7.2) | 0.00 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| en-cutoff-note | 0.0% | 0.0% | too rare | default |
| en-academic-cliche | 2.5% | 4.8% | 2.2 (0.5-9.0) | 0.00 |
| en-colon-turn | 1.0% | 1.9% | 1.9 (1.2-3.0) | 0.36 |
| emoji-line-ends | 0.2% | 0.4% | 1.7 (0.6-4.6) | 0.00 |
| en-generic-cta | 1.0% | 1.4% | 1.4 (0.8-2.4) | 0.00 |
| emoji-bullets | 0.1% | 0.1% | too rare | default |
| en-aphorism | 0.5% | 0.6% | 1.1 (0.5-2.3) | 0.00 |
| bold-scatter | 0.3% | 0.3% | 1.0 (0.4-2.6) | 0.00 |
| en-filler | 1.2% | 0.9% | 0.8 (0.5-1.5) | 0.00 |
| same-opening | 1.5% | 1.1% | 0.8 (0.5-1.3) | 0.04 |
| en-leftover-chat | 0.1% | 0.0% | too rare | default |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic-arxiv | human | 150 | 0 | 6.7% |
| academic_essay | ai | 42 | 86 | 76.2% |
| ai_paraphrase | ai | 46 | 30 | 32.6% |
| ai_raw | ai | 697 | 40 | 35.9% |
| application_essay | ai | 42 | 94 | 85.7% |
| biomedical | human | 13 | 0 | 7.7% |
| blog_post | ai | 42 | 69 | 54.8% |
| casual | ai | 40 | 43 | 27.5% |
| classics-gutenberg | human | 87 | 0 | 0.0% |
| creative-writingprompts | human | 150 | 0 | 0.7% |
| discussion_board | ai | 21 | 79 | 71.4% |
| docs | human | 200 | 0 | 1.0% |
| encyclopedia-wikipedia | human | 150 | 0 | 1.3% |
| essay | human | 78 | 0 | 0.0% |
| essay-college | human | 70 | 7 | 2.9% |
| essay-hewlett | human | 88 | 0 | 2.3% |
| essay-toefl | human | 90 | 0 | 2.2% |
| explanation-eli5 | human | 150 | 0 | 4.7% |
| jabarian | human | 59 | 0 | 13.6% |
| journalism | human | 100 | 0 | 1.0% |
| learner | human | 87 | 0 | 1.1% |
| linkedin | ai | 600 | 63 | 50.8% |
| linkedin | human | 600 | 0 | 8.5% |
| marketing_copy | ai | 42 | 91 | 76.2% |
| news-bbc | human | 60 | 0 | 0.0% |
| news-ccnews | human | 90 | 0 | 0.0% |
| news-wikinews | human | 90 | 0 | 2.2% |
| news_article | ai | 21 | 56 | 38.1% |
| old_testset | human | 15 | 0 | 0.0% |
| prompt | human | 180 | 0 | 0.0% |
| qa-stackexchange | human | 150 | 0 | 2.0% |
| review-amazon | human | 150 | 0 | 1.3% |
| social-reddit | human | 150 | 0 | 1.3% |
| speech | human | 76 | 0 | 5.3% |
| ui | human | 500 | 0 | 0.0% |

## Indonesian: 4294 human and 1386 machine texts

On the 2324 texts kept apart: AUC 0.920.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 55 | 3.9% | 73.4% |
| 10.0% of the human training texts | 30 | 10.1% | 82.2% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| bold-label-bullets | 0.0% | 14.7% | 1266.5 (79.0-20304.7) | 1.62 |
| bold-title | 0.0% | 26.7% | 474.4 (28.8-7814.1) | 0.98 |
| id-leftover-chat | 0.0% | 4.9% | 424.2 (26.3-6847.1) | 1.38 |
| emoji-bullets | 0.0% | 2.4% | 207.5 (12.7-3384.0) | 0.47 |
| leftover-placeholder | 0.0% | 4.3% | 122.8 (24.3-620.2) | 1.15 |
| id-chat-wrapper | 0.0% | 3.5% | 102.2 (20.2-518.1) | 1.20 |
| emoji-line-ends | 0.1% | 3.3% | 41.1 (13.9-121.7) | 1.00 |
| id-casual-lesson | 0.0% | 1.8% | 31.6 (8.6-115.6) | 0.29 |
| bold-scatter | 0.6% | 11.8% | 20.7 (13.6-31.5) | 0.85 |
| id-aphorism | 0.1% | 1.9% | 15.5 (6.2-38.6) | 0.69 |
| id-negation-list | 0.0% | 0.1% | too rare | default |
| id-false-balance | 0.1% | 1.2% | 15.5 (4.9-48.7) | 0.16 |
| even-rhythm | 2.2% | 33.1% | 14.9 (12.1-18.4) | 1.79 |
| id-report-words | 1.2% | 17.9% | 14.4 (10.8-19.2) | 1.07 |
| id-not-only | 0.1% | 1.4% | 13.4 (4.8-37.3) | 0.45 |
| id-casual-cta | 0.0% | 0.7% | 13.0 (3.3-51.6) | 0.11 |
| hashtag-pile | 0.2% | 2.2% | 12.6 (5.7-27.9) | 0.59 |
| id-hopeful-ending | 1.7% | 20.3% | 12.2 (9.5-15.7) | 1.41 |
| id-connectors | 3.0% | 35.7% | 12.0 (10.0-14.5) | 1.39 |
| id-contrast-frame | 0.2% | 2.0% | 11.8 (5.3-26.2) | 0.69 |
| id-word-pairs | 1.0% | 11.9% | 11.3 (8.2-15.5) | 1.26 |
| id-importance-claim | 1.7% | 18.1% | 10.5 (8.1-13.4) | 1.57 |
| id-anonymous-quote | 0.2% | 2.2% | 10.3 (5.0-21.2) | 0.82 |
| id-lebih | 0.7% | 7.3% | 10.0 (6.7-14.8) | 0.50 |
| id-inflated-business | 1.7% | 11.6% | 6.7 (5.1-8.8) | 0.46 |
| id-jujur-opener | 0.2% | 1.0% | 6.0 (2.5-14.4) | 0.70 |
| id-inflated-words | 0.8% | 4.6% | 6.0 (3.9-9.0) | 0.57 |
| id-product-cliche | 0.3% | 2.1% | 5.9 (3.2-10.9) | 0.47 |
| id-vague-amount | 0.1% | 0.6% | 5.8 (1.9-18.3) | 0.00 |
| id-filler | 1.2% | 6.3% | 5.2 (3.7-7.2) | 0.64 |
| id-stiff-translation | 1.7% | 7.8% | 4.6 (3.5-6.2) | 0.48 |
| triads | 1.7% | 8.1% | 4.6 (3.5-6.1) | 0.54 |
| id-noun-pile | 2.2% | 9.6% | 4.4 (3.4-5.7) | 0.37 |
| id-stock-opening | 0.7% | 2.5% | 3.9 (2.4-6.3) | 0.43 |
| id-tail-clause | 1.3% | 4.7% | 3.7 (2.6-5.3) | 0.43 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| id-generic-cta | 0.3% | 0.9% | 3.1 (1.4-6.8) | 0.29 |
| id-colon-turn | 0.4% | 0.9% | 2.2 (1.1-4.6) | 0.32 |
| same-opening | 0.8% | 1.4% | 1.9 (1.1-3.3) | 0.24 |
| id-quick-question | 0.3% | 0.4% | 1.5 (0.6-3.8) | 0.21 |
| id-self-answer | 0.2% | 0.1% | 1.0 (0.2-4.3) | 0.00 |
| id-staged-reveal | 0.4% | 0.4% | 1.0 (0.4-2.5) | 0.00 |
| id-vague-authority | 1.1% | 0.6% | 0.6 (0.3-1.2) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic | ai | 14 | 67 | 64.3% |
| academic | human | 108 | 23 | 13.0% |
| caption | ai | 14 | 98 | 92.9% |
| career | ai | 14 | 89 | 71.4% |
| casual | ai | 60 | 74 | 51.7% |
| casual | human | 876 | 0 | 1.5% |
| chat answer | ai | 454 | 93 | 67.0% |
| code | human | 278 | 0 | 5.8% |
| discussion | human | 442 | 0 | 4.1% |
| email | ai | 14 | 100 | 100.0% |
| encyclopedia | human | 94 | 0 | 3.2% |
| journalism | ai | 74 | 62 | 52.7% |
| journalism | human | 470 | 0 | 3.2% |
| news | ai | 700 | 90 | 78.4% |
| news | human | 697 | 0 | 11.6% |
| product copy | ai | 14 | 62 | 50.0% |
| product | human | 800 | 0 | 0.6% |
| readme | ai | 12 | 83 | 50.0% |
| social post | ai | 16 | 89 | 68.8% |
| spoken | human | 29 | 0 | 0.0% |
| ui | human | 500 | 0 | 0.2% |

## Chinese: 420 human and 311 machine texts

On the 301 texts kept apart: AUC 0.614.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 37 | 5.5% | 23.5% |
| 10.0% of the human training texts | 0 | 7.9% | 30.1% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| zh-filler | 0.0% | 5.5% | 47.2 (2.9-782.4) | 1.89 |
| zh-leftover-chat | 0.0% | 3.2% | 28.3 (1.7-481.8) | 1.44 |
| zh-ai-disclaimer | 0.0% | 1.6% | too rare | default |
| emoji-bullets | 0.0% | 1.3% | too rare | default |
| hashtag-pile | 0.0% | 1.0% | too rare | default |
| zh-stock-opening | 0.0% | 1.0% | too rare | default |
| zh-vague-filler | 0.5% | 4.8% | 8.4 (2.2-31.6) | 1.19 |
| even-rhythm | 1.0% | 8.7% | 8.2 (3.1-22.1) | 1.60 |
| zh-list-announcement | 0.2% | 2.6% | 7.6 (1.4-43.1) | 1.33 |
| zh-action-slogan | 0.0% | 0.6% | too rare | default |
| zh-assistant-preamble | 0.0% | 0.6% | too rare | default |
| zh-stock-metaphor | 0.0% | 0.6% | too rare | default |
| zh-translationese | 1.2% | 6.1% | 4.8 (1.9-12.2) | 1.04 |
| emoji-line-ends | 0.0% | 0.3% | too rare | default |
| zh-hollow-importance | 0.0% | 0.3% | too rare | default |
| zh-trend-opening | 0.0% | 0.3% | too rare | default |
| zh-report-words | 0.2% | 1.0% | too rare | default |
| zh-contrast-frame | 0.5% | 1.6% | too rare | default |
| zh-vague-source | 0.5% | 1.6% | too rare | default |
| zh-you-ever | 0.5% | 1.3% | too rare | default |
| zh-officialese-verbs | 0.2% | 0.6% | too rare | default |
| zh-hope-ending | 1.7% | 2.6% | 1.5 (0.6-4.0) | 0.00 |
| leftover-placeholder | 0.0% | 0.0% | too rare | default |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
| zh-importance-claim | 0.0% | 0.0% | too rare | default |
| zh-empty-cta | 0.0% | 0.0% | too rare | default |
| zh-self-answer | 0.0% | 0.0% | too rare | default |
| zh-not-only-stack | 0.0% | 0.0% | too rare | default |
| zh-buzzword-stack | 0.0% | 0.0% | too rare | default |
| zh-video-bait | 0.0% | 0.0% | too rare | default |
| zh-bold-label-cjk | 0.0% | 0.0% | too rare | default |
| zh-parallel-pile | 0.0% | 0.0% | too rare | default |
| zh-imagine-frame | 0.0% | 0.0% | too rare | default |
| zh-era-opening | 0.0% | 0.0% | too rare | default |
| zh-preachy-tone | 0.0% | 0.0% | too rare | default |
| zh-hype-hook | 0.0% | 0.0% | too rare | default |
| zh-pseudo-insight | 0.0% | 0.0% | too rare | default |
| zh-four-char-pile | 21.9% | 23.5% | 1.1 (0.8-1.4) | 0.00 |
| zh-connector-pile | 1.4% | 1.3% | 0.9 (0.3-3.1) | 0.00 |
| zh-long-attributive | 11.0% | 8.0% | 0.7 (0.5-1.2) | 0.00 |
| zh-staged-reveal | 0.2% | 0.0% | too rare | default |
| zh-hedge-stack | 0.2% | 0.0% | too rare | default |
| zh-dash-pile | 1.2% | 0.3% | too rare | default |
| zh-overpromise | 0.5% | 0.0% | too rare | default |
| zh-bei-stack | 1.7% | 0.3% | 0.3 (0.0-1.5) | 0.00 |
| same-opening | 4.5% | 0.0% | 0.0 (0.0-0.6) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 21 | 0 | 4.8% |
| encyclopedia | human | 100 | 0 | 0.0% |
| finance | ai | 90 | 0 | 17.8% |
| finance | human | 90 | 0 | 3.3% |
| journalism | ai | 22 | 19 | 18.2% |
| news | human | 100 | 0 | 1.0% |
| qa | ai | 130 | 0 | 26.9% |
| qa | human | 130 | 0 | 4.6% |

## Japanese: 200 human and 129 machine texts

On the 146 texts kept apart: AUC 0.538.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 3 | 4.5% | 12.1% |
| 10.0% of the human training texts | 0 | 5.7% | 13.8% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| emoji-bullets | 0.0% | 2.3% | too rare | default |
| hashtag-pile | 0.0% | 2.3% | too rare | default |
| emoji-line-ends | 0.0% | 1.6% | too rare | default |
| leftover-markup | 0.0% | 0.8% | too rare | default |
| ja-leftover-chat | 0.0% | 0.8% | too rare | default |
| ja-connector-pile | 0.0% | 0.8% | too rare | default |
| ja-overpromise | 0.0% | 0.8% | too rare | default |
| even-rhythm | 3.5% | 8.5% | 2.4 (1.0-5.8) | 0.10 |
| leftover-placeholder | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
| ja-contrast-frame | 0.0% | 0.0% | too rare | default |
| ja-stock-opening | 0.0% | 0.0% | too rare | default |
| ja-buzzword | 0.0% | 0.0% | too rare | default |
| ja-popularity-claim | 0.0% | 0.0% | too rare | default |
| ja-formal-pile | 0.0% | 0.0% | too rare | default |
| ja-hype-hook | 0.0% | 0.0% | too rare | default |
| ja-hope-ending | 0.0% | 0.0% | too rare | default |
| ja-thanks-closer | 0.0% | 0.0% | too rare | default |
| ja-vague-source | 0.0% | 0.0% | too rare | default |
| ja-empty-cta | 0.0% | 0.0% | too rare | default |
| ja-hedge-stack | 0.0% | 0.0% | too rare | default |
| ja-pseudo-insight | 0.0% | 0.0% | too rare | default |
| ja-reader-prelude | 0.0% | 0.0% | too rare | default |
| ja-evaluative-closer | 0.0% | 0.0% | too rare | default |
| ja-discourse-repeat | 0.0% | 0.0% | too rare | default |
| ja-meta-opening | 1.0% | 0.0% | too rare | default |
| same-opening | 1.5% | 0.0% | too rare | default |
| ja-dash-pile | 8.0% | 0.8% | 0.1 (0.0-0.7) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 32 | 0 | 0.0% |
| encyclopedia | human | 100 | 0 | 0.0% |
| journalism | ai | 33 | 0 | 0.0% |
| literature | human | 100 | 0 | 0.0% |

## Korean: 200 human and 122 machine texts

On the 104 texts kept apart: AUC 0.569.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 27 | 6.8% | 22.6% |
| 10.0% of the human training texts | 0 | 9.6% | 22.6% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| emoji-line-ends | 0.0% | 3.3% | too rare | default |
| emoji-bullets | 0.0% | 2.5% | too rare | default |
| ko-formal-pile | 0.0% | 2.5% | too rare | default |
| ko-hope-ending | 0.0% | 2.5% | too rare | default |
| leftover-placeholder | 0.0% | 0.8% | too rare | default |
| ko-stock-opening | 0.0% | 0.8% | too rare | default |
| ko-empty-cta | 0.0% | 0.8% | too rare | default |
| even-rhythm | 3.5% | 7.4% | 2.1 (0.8-5.3) | 0.98 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| hashtag-pile | 0.5% | 0.8% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
| ko-leftover-chat | 0.0% | 0.0% | too rare | default |
| ko-contrast-frame | 0.0% | 0.0% | too rare | default |
| ko-meta-opening | 0.0% | 0.0% | too rare | default |
| ko-buzzword | 0.0% | 0.0% | too rare | default |
| ko-hype-hook | 0.0% | 0.0% | too rare | default |
| ko-thanks-closer | 0.0% | 0.0% | too rare | default |
| ko-connector-pile | 0.0% | 0.0% | too rare | default |
| ko-vague-source | 0.0% | 0.0% | too rare | default |
| ko-pseudo-insight | 0.0% | 0.0% | too rare | default |
| ko-popularity-claim | 1.0% | 0.8% | too rare | default |
| ko-dash-pile | 3.5% | 1.6% | 0.5 (0.1-2.2) | 0.00 |
| ko-hedge-stack | 0.5% | 0.0% | too rare | default |
| ko-double-passive | 0.5% | 0.0% | too rare | default |
| ko-pronoun-overuse | 16.5% | 2.5% | 0.2 (0.1-0.5) | 0.00 |
| ko-overpromise | 2.5% | 0.0% | too rare | default |
| same-opening | 9.0% | 0.0% | 0.0 (0.0-0.7) | 0.00 |
| ko-translationese | 15.0% | 0.0% | 0.0 (0.0-0.4) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 31 | 0 | 3.2% |
| encyclopedia | human | 100 | 0 | 0.0% |
| journalism | ai | 32 | 0 | 12.5% |
| journalism | human | 100 | 0 | 0.0% |

## French: 200 human and 124 machine texts

On the 127 texts kept apart: AUC 0.568.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 18 | 5.8% | 19.5% |
| 10.0% of the human training texts | 0 | 7.0% | 19.5% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| leftover-placeholder | 0.0% | 11.3% | 46.6 (2.8-774.9) | 2.36 |
| emoji-bullets | 0.0% | 4.0% | too rare | default |
| hashtag-pile | 0.0% | 2.4% | too rare | default |
| emoji-line-ends | 0.0% | 2.4% | too rare | default |
| fr-empty-cta | 0.0% | 2.4% | too rare | default |
| fr-ai-lexicon | 0.0% | 1.6% | too rare | default |
| even-rhythm | 2.0% | 4.8% | 2.3 (0.7-7.6) | 1.34 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
| fr-leftover-chat | 0.0% | 0.0% | too rare | default |
| fr-stock-opening | 0.0% | 0.0% | too rare | default |
| fr-meta-opening | 0.0% | 0.0% | too rare | default |
| fr-buzzword | 0.0% | 0.0% | too rare | default |
| fr-popularity-claim | 0.0% | 0.0% | too rare | default |
| fr-hype-hook | 0.0% | 0.0% | too rare | default |
| fr-hope-ending | 0.0% | 0.0% | too rare | default |
| fr-thanks-closer | 0.0% | 0.0% | too rare | default |
| fr-overpromise | 0.0% | 0.0% | too rare | default |
| fr-hedge-stack | 0.0% | 0.0% | too rare | default |
| fr-pseudo-insight | 0.0% | 0.0% | too rare | default |
| fr-anglicism | 0.0% | 0.0% | too rare | default |
| fr-participle-depth | 0.0% | 0.0% | too rare | default |
| fr-contrast-frame | 1.0% | 0.8% | too rare | default |
| fr-connector-pile | 0.5% | 0.0% | too rare | default |
| fr-vague-source | 0.5% | 0.0% | too rare | default |
| fr-dash-pile | 10.5% | 3.2% | 0.3 (0.1-0.9) | 0.00 |
| same-opening | 5.5% | 0.8% | 0.2 (0.0-1.1) | 0.00 |
| fr-formal-pile | 2.5% | 0.0% | too rare | default |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 32 | 0 | 3.1% |
| encyclopedia | human | 100 | 0 | 0.0% |
| journalism | ai | 31 | 0 | 9.7% |
| journalism | human | 100 | 0 | 0.0% |
