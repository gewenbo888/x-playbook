# Promo · The X Playbook · X 发布手册

Drafted 2026-05-17. Custom URL: https://x-playbook.psyverse.fun

The site argues that outbound URLs in the main tweet are deboosted and that the link should live in the first reply. The variants below are written that way — **main tweet has no URL; the first-reply tweet carries the link**. Both intent URLs are provided for each variant so you can chain them in two clicks.

---

## A · Launch — English

### Main tweet (no URL)
```
X open-sourced its algorithm a second time.

2023: reply 13.5×, profile_click 12×, report −369×.
2026: Thunder · Phoenix · Grox · Home Mixer. 15 prediction targets. No weights.

Operator's playbook, bilingual — link in reply ↓
```
→ Compose main tweet on X *(see intent URL below)*

### First reply (the link)
```
→ https://x-playbook.psyverse.fun
```
→ Compose first reply on X *(see intent URL below)*

---

## B · Launch — 中文

### 主推（无链接）
```
X 第二次开源了它的推荐算法。

2023 年：回复 13.5×、点击主页 12×、举报 −369×。
2026 年：Thunder · Phoenix · Grox · Home Mixer。十五个预测目标。不再公布权重。

双语运营者手册——链接见下一条 ↓
```

### 第一条回复（链接）
```
→ https://x-playbook.psyverse.fun
```

---

## C · Hot Take

### Main tweet (no URL)
```
Common belief: cadence is what gets you reach on X.

Actual: minute 4–8 is.

The 2026 ranker locks trajectory inside the first 15 minutes. A substantive self-reply in that window — not 30 minutes later — is the lever.

Receipts ↓
```

### First reply (the link)
```
→ https://x-playbook.psyverse.fun
```

---

## D · Thread (6 tweets)

**T1 — hook (no URL):**
```
The X algorithm has been open-sourced twice.

Here's the 2026 pipeline, the 15 prediction targets, the historical weights that still rank-order, and the 15-minute velocity rule that decides whether a post escapes your follower graph.

↓
```

**T2 — pipeline:**
```
1/ The 2026 rewrite has four named components:

Thunder — in-network post store (Kafka-fed)
Phoenix — out-of-network retrieval + transformer ranker
Grox — content-understanding service (the embedder)
Home Mixer — orchestration

Half your feed is Phoenix output.
```

**T3 — prediction targets:**
```
2/ The Heavy Ranker outputs 15 probabilities per tweet:

+ favorite, reply, repost, quote, click, profile_click, video_view, photo_expand, share, dwell, follow_author
− not_interested, mute_author, block_author, report
```

**T4 — historical weights:**
```
3/ The 2023 weights — historical now, but the ordering held:

reply 13.5×
profile_click 12×
repost ~1×
like 0.5×
video_view 0.005×
mute/block −74×
report −369×

Replies and profile clicks compound. Likes barely move. Reports kill you.
```

**T5 — the velocity lever:**
```
4/ The biggest honest velocity lever: minute 4–8.

The ranker locks trajectory inside the first 15 minutes. A substantive self-reply in that window — data point, counter-example, screenshot, not promotional — manufactures velocity.

Old 30–90 min advice is outdated.
```

**T6 — payoff + link:**
```
5/ Full operator's playbook, bilingual EN + 中文:

· 8 content patterns with worked examples
· 10 anti-patterns ranked by reach cost
· 10 founder case studies (Naval → Levels → CT)
· 18-item pre-post checklist

→ https://x-playbook.psyverse.fun
```

---

## E · Demo Caption (image-led)

```
The 2023 X algorithm weights. The 2026 rewrite doesn't publish theirs.
The ordering held; the magnitudes drifted.

Full playbook in reply ↓
```

**Screenshot to capture:** the Bloomberg-style engagement-signals table on `/` (or `/algorithm`) — the 14-row data-row block showing reply 27×, profile_click 12×, repost 1×, ..., report −369×, mute −74×. The terminal-row aesthetic is visually distinctive and the green / coral color coding reads at thumbnail size.

---

## Posting checklist (algorithm-aware)

**Pre-post — the draft**
- [x] Hook is in 9 words or fewer (variant A: "X open-sourced its algorithm a second time." — 7 words ✓)
- [x] One claim per tweet
- [x] Numbers and proper nouns present (Thunder, Phoenix, 13.5×, −369×, "minute 4–8")
- [x] Outbound link lives in the FIRST REPLY, not in the parent tweet
- [x] Zero hashtags
- [x] No throat-clearing opener
- [ ] Attach a screenshot of the `/algorithm` weights table to the main tweet (P(photo_expand) lift)

**First 15 minutes — velocity**
- [ ] At minute 4–8, drop a self-reply with one specific signal weight ("Reposts and quote-tweets carry roughly the same weight as a like *combined with* a profile click — that's why screenshot-as-quote-tweet outperforms simple repost on most decks.")
- [ ] Reply to every reply within the first 15 minutes
- [ ] DO NOT delete and repost

**First hour — build**
- [ ] Quote-tweet the main to a sub-community ("posting this for the indie-founder side of CT — same applies to AI-eng-twitter")
- [ ] Pin for 24h if it breaks out

**Next day — review**
- [ ] Check reply cluster: did Phoenix bridge to growth-operator and AI-twitter, not just back into the Psyverse cohort?
- [ ] DO NOT post a similar take within 48 hours
- [ ] If it travelled: cross-post the EN version to LinkedIn (different network)

---

## Timing recommendation

Post EN at **09:30 ET Tuesday–Thursday** (best window for tech/AI/founder audience). Post 中文 at **20:30 Beijing** (08:30 ET overlap — same morning, different cohort, no cannibalization).

Skip Friday afternoon and the weekend except Saturday-morning US for long-form. The thread variant (D) works particularly well Saturday-morning US.

---

## What NOT to do for this specific post

- ❌ Don't @-mention the X engineering team for reach. Even if they engage, the candidate-pool penalty offsets the benefit.
- ❌ Don't add `#xalgorithm` or any hashtag. The post is dense enough that Phoenix's topical embedding will route it correctly.
- ❌ Don't lead with "🚀 New playbook" or "Excited to share." Lead with the historical fact.
- ❌ Don't summarize the whole site in the main tweet. The point of the parent is to make readers click the reply for the link; payoff in the body, not in the hook.

---

## One-click intent URLs

Each pair = main tweet + first-reply (containing the URL). Open the first, post it, then open the second and post it as a reply to the one you just sent.

### A · Launch — English
- [Compose main (226 chars)](https://twitter.com/intent/tweet?text=X%20open-sourced%20its%20algorithm%20a%20second%20time.%0A%0A2023%3A%20reply%2013.5%C3%97%2C%20profile_click%2012%C3%97%2C%20report%20%E2%88%92369%C3%97.%0A2026%3A%20Thunder%20%C2%B7%20Phoenix%20%C2%B7%20Grox%20%C2%B7%20Home%20Mixer.%2015%20prediction%20targets.%20No%20weights.%0A%0AOperator%27s%20playbook%2C%20bilingual%20%E2%80%94%20link%20in%20reply%20%E2%86%93)
- [Compose first reply](https://twitter.com/intent/tweet?text=%E2%86%92%20https%3A//x-playbook.psyverse.fun)

### B · Launch — 中文
- [Compose main (131 chars)](https://twitter.com/intent/tweet?text=X%20%E7%AC%AC%E4%BA%8C%E6%AC%A1%E5%BC%80%E6%BA%90%E4%BA%86%E5%AE%83%E7%9A%84%E6%8E%A8%E8%8D%90%E7%AE%97%E6%B3%95%E3%80%82%0A%0A2023%20%E5%B9%B4%EF%BC%9A%E5%9B%9E%E5%A4%8D%2013.5%C3%97%E3%80%81%E7%82%B9%E5%87%BB%E4%B8%BB%E9%A1%B5%2012%C3%97%E3%80%81%E4%B8%BE%E6%8A%A5%20%E2%88%92369%C3%97%E3%80%82%0A2026%20%E5%B9%B4%EF%BC%9AThunder%20%C2%B7%20Phoenix%20%C2%B7%20Grox%20%C2%B7%20Home%20Mixer%E3%80%82%E5%8D%81%E4%BA%94%E4%B8%AA%E9%A2%84%E6%B5%8B%E7%9B%AE%E6%A0%87%E3%80%82%E4%B8%8D%E5%86%8D%E5%85%AC%E5%B8%83%E6%9D%83%E9%87%8D%E3%80%82%0A%0A%E5%8F%8C%E8%AF%AD%E8%BF%90%E8%90%A5%E8%80%85%E6%89%8B%E5%86%8C%E2%80%94%E2%80%94%E9%93%BE%E6%8E%A5%E8%A7%81%E4%B8%8B%E4%B8%80%E6%9D%A1%20%E2%86%93)
- [Compose first reply](https://twitter.com/intent/tweet?text=%E2%86%92%20https%3A//x-playbook.psyverse.fun)

### C · Hot Take
- [Compose main (229 chars)](https://twitter.com/intent/tweet?text=Common%20belief%3A%20cadence%20is%20what%20gets%20you%20reach%20on%20X.%0A%0AActual%3A%20minute%204%E2%80%938%20is.%0A%0AThe%202026%20ranker%20locks%20trajectory%20inside%20the%20first%2015%20minutes.%20A%20substantive%20self-reply%20in%20that%20window%20%E2%80%94%20not%2030%20minutes%20later%20%E2%80%94%20is%20the%20lever.%0A%0AReceipts%20%E2%86%93)
- [Compose first reply](https://twitter.com/intent/tweet?text=%E2%86%92%20https%3A//x-playbook.psyverse.fun)

### D · Thread (6 tweets · post in order, each a reply to the prior)
- [T1 · hook (236 chars)](https://twitter.com/intent/tweet?text=The%20X%20algorithm%20has%20been%20open-sourced%20twice.%0A%0AHere%27s%20the%202026%20pipeline%2C%20the%2015%20prediction%20targets%2C%20the%20historical%20weights%20that%20still%20rank-order%2C%20and%20the%2015-minute%20velocity%20rule%20that%20decides%20whether%20a%20post%20escapes%20your%20follower%20graph.%0A%0A%E2%86%93)
- [T2 · pipeline (261 chars)](https://twitter.com/intent/tweet?text=1/%20The%202026%20rewrite%20has%20four%20named%20components%3A%0A%0AThunder%20%E2%80%94%20in-network%20post%20store%20%28Kafka-fed%29%0APhoenix%20%E2%80%94%20out-of-network%20retrieval%20%2B%20transformer%20ranker%0AGrox%20%E2%80%94%20content-understanding%20service%20%28the%20embedder%29%0AHome%20Mixer%20%E2%80%94%20orchestration%0A%0AHalf%20your%20feed%20is%20Phoenix%20output.)
- [T3 · prediction targets (218 chars)](https://twitter.com/intent/tweet?text=2/%20The%20Heavy%20Ranker%20outputs%2015%20probabilities%20per%20tweet%3A%0A%0A%2B%20favorite%2C%20reply%2C%20repost%2C%20quote%2C%20click%2C%20profile_click%2C%20video_view%2C%20photo_expand%2C%20share%2C%20dwell%2C%20follow_author%0A%E2%88%92%20not_interested%2C%20mute_author%2C%20block_author%2C%20report)
- [T4 · historical weights (234 chars)](https://twitter.com/intent/tweet?text=3/%20The%202023%20weights%20%E2%80%94%20historical%20now%2C%20but%20the%20ordering%20held%3A%0A%0Areply%2013.5%C3%97%0Aprofile_click%2012%C3%97%0Arepost%20~1%C3%97%0Alike%200.5%C3%97%0Avideo_view%200.005%C3%97%0Amute/block%20%E2%88%9274%C3%97%0Areport%20%E2%88%92369%C3%97%0A%0AReplies%20and%20profile%20clicks%20compound.%20Likes%20barely%20move.%20Reports%20kill%20you.)
- [T5 · the velocity lever (266 chars)](https://twitter.com/intent/tweet?text=4/%20The%20biggest%20honest%20velocity%20lever%3A%20minute%204%E2%80%938.%0A%0AThe%20ranker%20locks%20trajectory%20inside%20the%20first%2015%20minutes.%20A%20substantive%20self-reply%20in%20that%20window%20%E2%80%94%20data%20point%2C%20counter-example%2C%20screenshot%2C%20not%20promotional%20%E2%80%94%20manufactures%20velocity.%0A%0AOld%2030%E2%80%9390%20min%20advice%20is%20outdated.)
- [T6 · payoff + link (242 chars)](https://twitter.com/intent/tweet?text=5/%20Full%20operator%27s%20playbook%2C%20bilingual%20EN%20%2B%20%E4%B8%AD%E6%96%87%3A%0A%0A%C2%B7%208%20content%20patterns%20with%20worked%20examples%0A%C2%B7%2010%20anti-patterns%20ranked%20by%20reach%20cost%0A%C2%B7%2010%20founder%20case%20studies%20%28Naval%20%E2%86%92%20Levels%20%E2%86%92%20CT%29%0A%C2%B7%2018-item%20pre-post%20checklist%0A%0A%E2%86%92%20https%3A//x-playbook.psyverse.fun)

### E · Demo caption (attach screenshot of /algorithm weights table)
- [Compose caption (139 chars)](https://twitter.com/intent/tweet?text=The%202023%20X%20algorithm%20weights.%20The%202026%20rewrite%20doesn%27t%20publish%20theirs.%0AThe%20ordering%20held%3B%20the%20magnitudes%20drifted.%0A%0AFull%20playbook%20in%20reply%20%E2%86%93)
- [Compose first reply](https://twitter.com/intent/tweet?text=%E2%86%92%20https%3A//x-playbook.psyverse.fun)

