import type { TimingNote, ChecklistItem } from "@/lib/types";
import type { Bi } from "@/lib/i18n";

export const TIMING_WINDOWS: TimingNote[] = [
  {
    window: "09:00–11:00 ET · Tue / Wed / Thu",
    audience: { en: "US tech, AI, founder, VC", zh: "美国科技、AI、创始人、VC" },
    why: {
      en: "Maximum overlap between East-Coast morning commuter readers and West-Coast late-night/early-morning founders. The two-hour window is the densest concentration of high-signal engagement on the entire week.",
      zh: "美东早晨通勤读者与美西深夜/清晨创始人之间最大的重叠。这两小时是全周内\"高信号互动\" 最稠密的时间集中。",
    },
  },
  {
    window: "17:00–19:00 ET · Mon–Thu",
    audience: { en: "US after-work, broad", zh: "美国下班后，广泛受众" },
    why: {
      en: "A second, less specialist window. Strong for broader-topic content (essays, opinion, founder narrative) but weaker for technical work, which tends to underperform during 'post-dinner doomscroll' hours.",
      zh: "第二个、较少专业化的窗口。对更广话题（文章、观点、创始人叙事）较强；对技术内容较弱——技术内容在\"晚饭后焦虑式刷屏\" 时段表现往往不佳。",
    },
  },
  {
    window: "20:00–22:00 Beijing · weekdays",
    audience: { en: "Chinese AI, crypto, builder audience on X", zh: "X 上的中国 AI、加密、建造者受众" },
    why: {
      en: "08:00–10:00 ET overlap. The Chinese-speaking founder cohort on X is highly concentrated in this window. Tweets in Chinese here distribute ~3–5× better than in any other window.",
      zh: "对应美东 08:00–10:00 重叠。X 上华语创始人群体高度集中于这一窗口。中文推文在此窗口的分发，约是其他任何窗口的 3–5 倍。",
    },
  },
  {
    window: "Saturday morning, US",
    audience: { en: "Long-form readers, niche communities", zh: "长文读者、小众社群" },
    why: {
      en: "Counter-intuitively strong for substantive long-form posts and thread-style essays. The competitive density is low; readers who are on X on Saturday morning are there to read, not to skim.",
      zh: "对实质性长文与文章式长串而言，反直觉地强。竞争密度低；周六早上还在 X 上的读者是来\"读\" 的，不是来\"扫\" 的。",
    },
  },
  {
    window: "AVOID · Friday 14:00 ET onward",
    audience: { en: "Dead zone for B2B and founder content", zh: "B2B 与创始人内容的死区" },
    why: {
      en: "Engagement falls off a cliff. Friday afternoon and the weekend (apart from Saturday morning) are the algorithm's quietest periods for tech/founder content. Posts here typically distribute at 30–50% of weekday baseline.",
      zh: "互动断崖式下跌。周五下午与周末（周六早上除外）是科技 / 创始人内容算法上最安静的时段。在这里发的推，分发通常只有工作日基线的 30–50%。",
    },
  },
];

export const VELOCITY_NOTES: { title: Bi; body: Bi }[] = [
  {
    title: { en: "First 5 minutes", zh: "前 5 分钟" },
    body: {
      en: "The Heavy Ranker has not yet collected enough engagement data to differentiate your post from baseline; it relies on Thunder + author embedding alone. This is the window where in-network readers — your most reliable repliers — should engage if you want the post to escape your follower graph.",
      zh: "Heavy Ranker 尚未收集足够互动数据来把你的推文与基线区分；它仅依靠 Thunder + 作者嵌入。这是图内读者——你最可靠的回复者——若你想让推文冲出关注图就应介入的窗口。",
    },
  },
  {
    title: { en: "Minute 5–15 · the velocity decision", zh: "第 5–15 分钟 · 速度判定" },
    body: {
      en: "The single most consequential interval. The ranker re-scores your post against accumulating engagement and decides whether to start serving it to Phoenix candidates. A self-reply with new content, a strong early reply from an in-cluster account, or a quote-tweet from an embedding-adjacent account in this window can 10× the eventual reach. Late engagement (over 30 minutes) is still helpful for the post's lifespan but does not change the ceiling.",
      zh: "最具后果的单一时段。排序器根据累积的互动对你的推文重新打分，并决定是否开始把它推送给 Phoenix 候选。在该窗口内，一条新内容的自我回复、一条簇内账号的强力早期回复，或一条嵌入相邻账号的引用转发，都能把最终覆盖放大 10 倍。30 分钟之后的互动对帖子寿命仍有帮助，但已无法改变天花板。",
    },
  },
  {
    title: { en: "Hour 1 · the trajectory lock-in", zh: "第 1 小时 · 轨迹锁定" },
    body: {
      en: "By minute 60 the post's distribution trajectory is essentially locked in. If you have not crossed the threshold for Phoenix out-of-network distribution by the end of hour 1, you are unlikely to. Posts that go viral hours or days later are statistically rare (~3% of viral tweets); the vast majority of viral posts were already on a viral trajectory by hour 1.",
      zh: "到第 60 分钟时，帖子的分发轨迹基本锁定。若到第 1 小时末尚未越过 Phoenix 图外分发的阈值，那基本就不会越过了。在数小时或数日后才走红的推文在统计上极少（约占爆款的 3%）；绝大多数爆款推文在第 1 小时就已经处在爆款轨迹之上。",
    },
  },
  {
    title: { en: "24–48 hours · the second wave", zh: "24–48 小时 · 第二波" },
    body: {
      en: "If a post does sustain into a second day, it is because Phoenix's two-tower retrieval has identified strong embedding similarity between your post and content that previously performed well in adjacent clusters. The second wave is a re-surfacing event, not a continuation. Plan content for the second day only after you have confirmed the first-day trajectory.",
      zh: "若一条推文能延续到第二天，原因是 Phoenix 的双塔召回判定，你的推文与此前在相邻簇中表现良好的内容之间，存在强嵌入相似度。第二波是一次\"再次浮现\" 事件，不是延续。仅在确认第一天轨迹之后，再为第二天规划内容。",
    },
  },
];

export const CHECKLIST: ChecklistItem[] = [
  // Pre-post
  { id: "p1", group: { en: "Pre-post · the draft", zh: "发布前 · 草稿" },
    text: { en: "Hook in 9 words or fewer. Stranger test: would a non-follower stop here?", zh: "钩子不超过 9 字。陌生人测试：非关注者会在此停下吗？" } },
  { id: "p2", group: { en: "Pre-post · the draft", zh: "发布前 · 草稿" },
    text: { en: "One claim per tweet. If two ideas, two tweets.", zh: "一条推文一个主张。若有两个想法，发两条推文。" } },
  { id: "p3", group: { en: "Pre-post · the draft", zh: "发布前 · 草稿" },
    text: { en: "Numbers, names, or proper nouns present. Vagueness check: any \"some / many / often / sometimes\"? Cut them.", zh: "包含数字、姓名或专有名词。模糊性检查：有没有\"一些 / 很多 / 经常 / 有时\"？删掉。" } },
  { id: "p4", group: { en: "Pre-post · the draft", zh: "发布前 · 草稿" },
    text: { en: "Outbound link, if any, lives in the first reply — not in the parent tweet.", zh: "外链（若有）必须放在第一条回复里——不在主推中。" } },
  { id: "p5", group: { en: "Pre-post · the draft", zh: "发布前 · 草稿" },
    text: { en: "Zero or one hashtag. Two or more triggers the spam classifier inside Grox.", zh: "零或一个话题标签。两个或以上会触发 Grox 中的垃圾分类器。" } },
  { id: "p6", group: { en: "Pre-post · the draft", zh: "发布前 · 草稿" },
    text: { en: "No throat-clearing opener (\"Excited to share…\", \"In today's…\", \"Just shipped…\").", zh: "无清嗓子式开篇（\"很高兴和大家分享…\"、\"在如今…\"、\"刚刚发出…\"）。" } },
  { id: "p7", group: { en: "Pre-post · the draft", zh: "发布前 · 草稿" },
    text: { en: "If thread, every tweet ends one sentence before the next tweet's most interesting word.", zh: "若为长串，每一条都在下一条最有趣的词前一句话戛然而止。" } },
  { id: "p8", group: { en: "Pre-post · the draft", zh: "发布前 · 草稿" },
    text: { en: "If you can attach a chart, screenshot, or photo without weakening the message, do.", zh: "若可在不削弱信息的前提下附加图表、截图或照片，就附加。" } },

  // First 15 min
  { id: "q1", group: { en: "First 15 minutes · velocity", zh: "前 15 分钟 · 速度" },
    text: { en: "Self-reply with a substantive follow-up at minute 4–8 (NOT promotional; a fresh data point or counter-example).", zh: "在第 4–8 分钟用一条实质性后续做自我回复（不要是宣传；是一个新鲜数据点或反例）。" } },
  { id: "q2", group: { en: "First 15 minutes · velocity", zh: "前 15 分钟 · 速度" },
    text: { en: "Reply to every reply in the first 15 minutes. Each reply triggers another ranker re-score event on the parent.", zh: "前 15 分钟回复所有评论。每次回复都会触发对父推的又一次排序器重打分事件。" } },
  { id: "q3", group: { en: "First 15 minutes · velocity", zh: "前 15 分钟 · 速度" },
    text: { en: "Do NOT delete and repost if engagement is slow. Slow posts often catch in hour 2–4.", zh: "若初期互动慢，不要删了再发。慢启动的推文常在第 2–4 小时才接住。" } },

  // First hour
  { id: "h1", group: { en: "First hour · build", zh: "第 1 小时 · 推进" },
    text: { en: "Quote-tweet your own post to a sub-community (e.g. \"posting this for the e/acc account, but the same applies to safety-side teams\").", zh: "把自己的主推引用转发给某个子社群（例如\"这是发给 e/acc 圈的，但对安全派团队同样适用\"）。" } },
  { id: "h2", group: { en: "First hour · build", zh: "第 1 小时 · 推进" },
    text: { en: "Bookmark your own tweet from a secondary account if you have one. Counts as a P(share) prior.", zh: "若你有备用账号，用它把你的主推收藏起来。它会作为 P(share) 的先验计入。" } },
  { id: "h3", group: { en: "First hour · build", zh: "第 1 小时 · 推进" },
    text: { en: "Do NOT @-mention celebrities. The cost (smaller candidate pool) outweighs any benefit.", zh: "不要 @ 名人。代价（更小候选池）大过任何收益。" } },

  // Next day
  { id: "d1", group: { en: "Next day · review", zh: "次日 · 复盘" },
    text: { en: "Check the post's reply graph: are repliers in your target embedding cluster? If yes, the post bridged out-of-network correctly. If no, the post stayed in-graph.", zh: "查看该推文的回复图：回复者是否在你的目标嵌入簇内？若是，推文正确地跨入了图外。若否，推文止于图内。" } },
  { id: "d2", group: { en: "Next day · review", zh: "次日 · 复盘" },
    text: { en: "Pin the post for 24 hours if it broke out. The pin extends new-visitor exposure and feeds P(follow_author).", zh: "若推文走红，将其置顶 24 小时。置顶延展新访客曝光，并喂养 P(follow_author)。" } },
  { id: "d3", group: { en: "Next day · review", zh: "次日 · 复盘" },
    text: { en: "Do NOT post a similar take within 48 hours. Embedding overlap reduces the second post's distribution.", zh: "48 小时内不要再发相似主张。嵌入重叠会压低第二条的分发。" } },
];
