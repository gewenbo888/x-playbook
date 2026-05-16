import type { AntiPattern } from "@/lib/types";

export const ANTI_PATTERNS: AntiPattern[] = [
  {
    slug: "outbound-link-in-main",
    title: { en: "Outbound link in the main tweet body", zh: "外链放在主推正文里" },
    cost: "−40 to −70% reach",
    note: {
      en: "An outbound URL in the parent tweet is the single most replicated deboost from the 2023 open-source release. The fix is mechanical: hook in the parent, link in the first reply. The deboost survives the 2026 rewrite because attention-leaving content lowers P(dwell) and P(reply) simultaneously.",
      zh: "主推中带一个外链，是 2023 年开源以来被复现最多的单一降权。修正是机械的：主推写钩子，第一条回复放链接。该降权在 2026 年重写之后仍然存在，因为\"把注意力带离平台\" 同时压低 P(dwell) 与 P(reply)。",
    },
  },
  {
    slug: "engagement-throat-clear",
    title: { en: "The engagement throat-clear", zh: "互动式喉头清嗓" },
    cost: "−25 to −50% reach",
    note: {
      en: "\"🧵 1/ Excited to share my new project — strap in.\" The first 9 words must do work, not perform enthusiasm. The transformer reads first-line legibility as the primary signal of whether dwell time will exceed 2 seconds. \"Excited to share\" is the literal canonical example of throat-clearing.",
      zh: "\"🧵 1/ 很高兴和大家分享我的新项目，准备好了哦。\" 前 9 个字必须做事，而不是表演热情。transformer 把\"第一行可读性\" 作为\"停留是否超过 2 秒\" 的首要信号。\"很高兴和大家分享\" 是教科书级别的清嗓子样本。",
    },
  },
  {
    slug: "hashtag-stack",
    title: { en: "Hashtag stacking", zh: "话题标签堆叠" },
    cost: "−15 to −30% reach",
    note: {
      en: "\"#crypto #web3 #defi #ai #buildinpublic\" reads to the ranker like spam-pattern content and to the reader like a desperate signal. One project-specific tag is the maximum. The mechanic: more than one hashtag triggers a heuristic in the spam classifier inside Grox, which pushes P(report) and P(not_interested) up.",
      zh: "\"#crypto #web3 #defi #ai #buildinpublic\" 在排序器看来像是垃圾内容模式，在读者看来则是一种绝望信号。最多一条项目特定的标签。机制：超过一条标签会触发 Grox 中垃圾分类器的启发式规则，从而抬升 P(report) 与 P(not_interested)。",
    },
  },
  {
    slug: "tagging-celebrities",
    title: { en: "Tagging celebrities for reach", zh: "为求曝光去 @ 名人" },
    cost: "−20% reach + reputational damage",
    note: {
      en: "An unsolicited @-mention of a famous account does not push your tweet to their followers; the algorithm has been calibrated against this since 2018. What it does push is your tweet to your own followers as \"a tweet directed at someone else\" — i.e. into a thinner candidate pool. Tag only when the mentioned account would plausibly reply.",
      zh: "对名人账号的未邀请 @-提及，并不会把你的推文推送给他们的粉丝；算法自 2018 年起就针对这一点做过校准。它实际推送的，是把你的推文当作\"针对别人的推文\" 推给你自己的粉丝——也就是进入一个更稀薄的候选池。仅在被 @ 者可能真的会回复时才 @。",
    },
  },
  {
    slug: "screenshot-of-text",
    title: { en: "Screenshot of plain text", zh: "纯文字截图" },
    cost: "Image penalty if the image is just text",
    note: {
      en: "An image of a paragraph of text gets the image boost on dwell time and photo_expand, but is read by Grox as \"text masquerading as image\" — which triggers a mild deboost as of 2024–2026 (the policy was added to discourage screenshotted blocked tweets). The fix: if the content is text, post it as text. If the image is data, a chart, or a real screenshot of a third-party UI, the boost holds.",
      zh: "一张段落文字的截图，能拿到停留与图片展开方面的加成，但会被 Grox 读作\"伪装成图片的文字\"——自 2024–2026 起触发轻度降权（该策略是为了抑制\"对被屏蔽推文做截图\" 而设的）。修正：内容若是文字，请用文字发；图片若是数据、图表或第三方 UI 的真实截图，加成仍然有效。",
    },
  },
  {
    slug: "controversial-bait",
    title: { en: "Controversy bait without payoff", zh: "无兑付的争议钓鱼" },
    cost: "Short-term spike, long-term decay",
    note: {
      en: "Highly polarizing tweets earn a P(reply) spike that the ranker rewards in the short term. They earn an equally high P(not_interested), P(mute_author), and P(block_author) over the following 48 hours that the ranker punishes for far longer. Net effect: a single bait-tweet can knock your distribution down for two weeks. The pattern is the most common cause of inexplicable account-wide reach drops.",
      zh: "高极化推文会带来 P(reply) 的短期飙升，排序器在短期会奖赏这一点。但它们在随后 48 小时里同样会带来高 P(not_interested)、P(mute_author)、P(block_author)，排序器会在更长时间内惩罚这一点。净效应：一条钓鱼推可以把你之后两周的分发砸下去。这个模式是\"无法解释的全账号覆盖下跌\" 最常见的原因。",
    },
  },
  {
    slug: "follow-for-follow",
    title: { en: "Follow-for-follow and engagement pods", zh: "互关与互动小群" },
    cost: "−30 to −50% reach over time",
    note: {
      en: "Coordinated reciprocal engagement looks to Phoenix's two-tower retrieval like a tightly self-citing cluster — which the ranker reads as \"low information value\" because the cluster does not export embeddings to the broader graph. Engagement pods worked in 2018; they have been a net negative since 2022 and a stronger net negative under the 2026 transformer ranker.",
      zh: "协调好的互动小群，在 Phoenix 双塔召回看来就像一个紧密自引的小簇——排序器把它读作\"低信息价值\"，因为该簇不向更广义的图导出嵌入。互动小群在 2018 年还有效；自 2022 年起就已是净负面，而在 2026 年 transformer 排序器之下更加显著地净负面。",
    },
  },
  {
    slug: "post-then-delete",
    title: { en: "Post and delete cycling", zh: "发了再删的循环" },
    cost: "Suspicion flag accumulates over weeks",
    note: {
      en: "Deleting tweets within hours of posting registers as a spam-like behavior pattern. The 2023 spam classifier weighted this as a soft signal; the 2026 Grox classifier appears to weight it harder. Posters who delete every tweet that does not perform will, after several months, see baseline reach decline by ~20–30%.",
      zh: "在发出后数小时内删除推文，会被记录为类似垃圾的行为模式。2023 年的垃圾分类器把它作为一个软信号；2026 年的 Grox 分类器似乎对它加权更重。经常\"表现不好就删\" 的发帖者，几个月后其基线覆盖会下滑约 20–30%。",
    },
  },
  {
    slug: "thread-padding",
    title: { en: "Thread padding past T8", zh: "把长串硬撑过第 8 条" },
    cost: "Per-tweet rank collapse",
    note: {
      en: "Each tweet in a thread is scored independently. Tweets 9+ in a thread routinely score below the in-network display threshold, which means the thread visibly truncates for most readers. Two crisp threads of 6 tweets each beat one 14-tweet thread in nearly every metric. The pattern: if your thread cannot end at T6–T8, it should be two threads.",
      zh: "长串中的每一条都被独立打分。串中第 9 条及之后的推文，通常会跌破图内显示阈值——这意味着对多数读者而言，长串会肉眼可见地被截断。两条各 6 条的精炼串，在几乎所有指标上都胜过一条 14 条的长串。模式：如果你的串无法在 T6–T8 收束，那它应当被拆成两条串。",
    },
  },
  {
    slug: "engagement-bait-question",
    title: { en: "Generic engagement-bait questions", zh: "通用互动钓鱼式提问" },
    cost: "Short-term lift, long-term mute_author signal",
    note: {
      en: "\"What's your favorite founder advice?\" / \"Drop your handle below.\" These questions get replies and therefore an initial ranker lift, but accumulate P(mute_author) from sophisticated readers (the ranker has been calibrated against generic-question patterns since 2023). Specific questions tied to your actual claim (\"who is currently churning above 8%?\") perform better and do not accumulate mute signal.",
      zh: "\"你最喜欢的创始人建议是什么？\"/\"评论区报你的账号。\" 这类问题确实能拿回复、因而获得初始排序加成，但会从老练读者那里累积 P(mute_author)（排序器自 2023 年起就对\"通用提问模式\" 做过校准）。与你实际主张挂钩的具体问题（\"现在谁的流失率在 8% 以上？\"）表现更好，也不会积累 mute 信号。",
    },
  },
];

export const ANTI_PATTERN_BY_SLUG: Record<string, AntiPattern> = Object.fromEntries(
  ANTI_PATTERNS.map((p) => [p.slug, p])
);
