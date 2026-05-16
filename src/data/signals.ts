import type { EngagementSignal } from "@/lib/types";

// Engagement multipliers — derived from the March 31 2023 twitter/the-algorithm
// open-source release (the MaskNet "Heavy Ranker" model and its public weights).
// The May 15 2026 xai-org/x-algorithm rewrite preserves the same 15 prediction
// targets but DOES NOT PUBLISH current production weights. xAI explicitly states
// the new transformer-based Heavy Ranker has "eliminated every single hand-
// engineered feature and most heuristics." Treat the numbers below as historical
// and directional: the *ordering* of which signals matter most has remained
// stable across both releases; the *magnitudes* belong to the 2023 release.
export const SIGNALS: EngagementSignal[] = [
  {
    action: "Reply (with conversation)",
    zh: "回复（带对话）",
    weight: 27,
    kind: "positive",
    note: {
      en: "The single largest amplifier. A reply that itself attracts engagement compounds the parent's reach. The 2023 open-source weight was ~13.5×; conversation-bearing replies appear to be weighted higher under the 2024–2026 model.",
      zh: "单一最大放大器。一条本身吸引到互动的回复，会复利地放大原推的覆盖。2023 年开源时权重约为 13.5×；带对话的回复在 2024–2026 模型下似乎被加权更高。",
    },
  },
  {
    action: "Profile click",
    zh: "点击主页",
    weight: 12,
    kind: "positive",
    note: {
      en: "A reader leaving the timeline to inspect your profile is one of the strongest signals to the Heavy Ranker. Your bio + pinned post is, mechanically, a conversion page.",
      zh: "读者离开时间线去访问你的主页，是 Heavy Ranker 模型最强的信号之一。在机制上，你的简介 + 置顶就是一份转化页。",
    },
  },
  {
    action: "Quote tweet",
    zh: "引用转发",
    weight: 1.5,
    kind: "positive",
    note: {
      en: "Slightly more weight than a plain retweet because it forces the QT author to commit a comment. Adds a fresh impression surface in their own follower graph.",
      zh: "比普通转发权重稍高，因为它迫使转发者写下评论。还在引用者自身的关注图中创造一片新的曝光面。",
    },
  },
  {
    action: "Retweet",
    zh: "转发" ,
    weight: 1,
    kind: "positive",
    note: {
      en: "Open-source weight: 1×. Still the cleanest \"this is worth carrying outside my graph\" signal. Algorithmic effect has decreased mildly as out-of-network candidate sourcing has improved.",
      zh: "开源权重：1×。仍是最干净的\"值得带出我的图\"信号。随着图外候选来源机制变好，其算法效果略有下降。",
    },
  },
  {
    action: "Bookmark",
    zh: "收藏",
    weight: 1,
    kind: "positive",
    note: {
      en: "Added as a ranking signal in 2023–24. The user does not need to leave the timeline. Bookmarks are private-by-default but visible to the algorithm. Treated as a strong \"save\" intent.",
      zh: "在 2023–24 年加入为排序信号。用户无需离开时间线。收藏默认私密但对算法可见。被视为强烈的\"保存\"意图。",
    },
  },
  {
    action: "Like",
    zh: "点赞",
    weight: 0.5,
    kind: "positive",
    note: {
      en: "Open-source weight: 0.5×. The cheapest engagement action and therefore the lowest signal. A post that gets only likes (no replies, no RTs) is read as \"agreeable but not propagating.\"",
      zh: "开源权重：0.5×。最便宜的互动动作，因此信号最低。一条只有点赞（无回复、无转发）的推文，被读作\"被认可但不传播\"。",
    },
  },
  {
    action: "Video view ≥ 50%",
    zh: "视频观看 ≥ 50%",
    weight: 0.005,
    kind: "media",
    note: {
      en: "Per-impression weight is tiny — but media-bearing tweets get a separate distribution boost that does not show up in this multiplier. Net effect: video > image > text on equivalent engagement.",
      zh: "每曝光的权重非常小——但带媒体的推文还获得一份不体现在该乘数中的独立分发加成。净效应：在同等互动下，视频 > 图片 > 纯文本。",
    },
  },
  {
    action: "Image attached",
    zh: "附图",
    weight: 0,
    kind: "media",
    note: {
      en: "Not a multiplier directly. An image dramatically reduces scroll-past rate in the For You feed, which lifts impression-to-engagement ratio and feeds the ranker secondarily.",
      zh: "并不直接是乘数。图片显著降低 For You 推荐流中的\"滑过率\"，从而抬升曝光到互动的转化，并间接喂养排序模型。",
    },
  },
  {
    action: "Time spent on tweet (>2s)",
    zh: "停留时长（>2 秒）",
    weight: 0,
    kind: "neutral",
    note: {
      en: "Dwell time was added as a signal in 2023. Long-form / thread tweets where users actually pause to read are favored. Hooks that delay the scroll are mechanically rewarded.",
      zh: "2023 年起把停留时长加入信号。让用户真正停下来阅读的长文 / 长串得到偏好。让滚动稍稍慢下来的钩子，在机制上被奖赏。",
    },
  },
  {
    action: "Outbound link click",
    zh: "外链点击",
    weight: 0,
    kind: "neutral",
    note: {
      en: "Click on a hyperlink is *not* a meaningful positive signal — and the presence of an outbound link is itself a mild deboost (algorithm penalizes attention-leaving content). Hence the \"link in first reply\" trick.",
      zh: "外链点击不是有意义的正面信号——而\"外链存在\"本身就是轻度降权（算法惩罚把注意力带离平台的内容）。这正是\"链接放在第一条回复\"这一招的由来。",
    },
  },
  {
    action: "Mute author",
    zh: "屏蔽作者",
    weight: -74,
    kind: "negative",
    note: {
      en: "Open-source negative weight: −74×. One mute roughly cancels three median posts of distribution. The signal extends to similar content from the same author.",
      zh: "开源负权重：−74×。一次屏蔽大致抵消三条中位推的分发。该信号还会延伸到同一作者的相似内容。",
    },
  },
  {
    action: "Block author",
    zh: "拉黑作者",
    weight: -74,
    kind: "negative",
    note: {
      en: "Same penalty as a mute. Plus it tells the ranker to never serve this account to this user again, plus the muted/blocked count is itself a heuristic Twitter uses for reputation.",
      zh: "与屏蔽相同的惩罚。此外，它告诉排序器永不再向该用户推送此账号；被屏蔽 / 拉黑次数本身也是 Twitter 用作\"信誉\"的启发指标。",
    },
  },
  {
    action: "Report",
    zh: "举报",
    weight: -369,
    kind: "negative",
    note: {
      en: "Open-source negative weight: −369×. By far the most punishing engagement. A small number of reports can functionally remove a post from the For You feed even before human review.",
      zh: "开源负权重：−369×。迄今最严厉的互动惩罚。在人工审核之前，少量举报已可在功能上把一条推文从 For You 流中移除。",
    },
  },
  {
    action: "\"Not interested in this post\"",
    zh: "「不感兴趣」",
    weight: -25,
    kind: "negative",
    note: {
      en: "Lighter than a mute, but still strong. The signal is per-post + a soft hint toward the author's broader topic cluster.",
      zh: "比屏蔽轻，但仍然显著。信号面向单条推文 + 对作者更广泛话题簇的一个软提示。",
    },
  },
];

export const POSITIVE_SIGNALS = SIGNALS.filter((s) => s.kind === "positive" || s.kind === "media");
export const NEGATIVE_SIGNALS = SIGNALS.filter((s) => s.kind === "negative");
export const NEUTRAL_SIGNALS  = SIGNALS.filter((s) => s.kind === "neutral");
