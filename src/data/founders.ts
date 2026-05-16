import type { FounderProfile } from "@/lib/types";

export const FOUNDERS: FounderProfile[] = [
  {
    slug: "naval",
    name: "Naval Ravikant",
    handle: "@naval",
    tier: "icon",
    kernel: {
      en: "Naval is the aphorist who built the largest one-person audience on X by posting nothing for weeks and then dropping one perfectly compressed sentence. His distribution mechanic is anti-cadence: starve the timeline of his presence, then deliver such density per tweet that the bookmark and quote-tweet rates spike. The transformer ranker rewards this — long dwell on each individual tweet — far more than the algorithm rewarded it five years ago.",
      zh: "Naval 是格言家，他靠的是\"周复一周不发声、然后掉下一条完美压缩的句子\"，在 X 上建起最大的个人观众群。他的分发机制是反节奏：让时间线饥饿一段，然后用每条推的密度让收藏与引用转发率飙升。transformer 排序器对这类\"每条单推的长停留\" 的奖赏，远超五年前算法对同一行为的奖赏。",
    },
    strategy: {
      en: "Density per tweet > frequency. One aphorism per week beats five mediocre threads. The aphorism is structurally a high-bookmark, high-screenshot, high-quote-reply object — exactly the trifecta the ranker reads as \"saved, redistributed, commented on,\" the three highest-weight positive actions.",
      zh: "每条推的密度 > 频次。一周一条格言，胜过五条平庸长串。格言在结构上就是一件高收藏、高截图、高引用回复的器物——恰好对应排序器读作\"被保存、被再分发、被评论\" 的那三种最高权重正向动作。",
    },
    template: {
      en: "[Counter-intuitive claim, 6–12 words]\n[Compressed reason or restatement, 6–12 words]\n[Sometimes: a third line that turns the second]",
      zh: "[反直觉主张，6–12 字]\n[压缩的理由或重述，6–12 字]\n[有时：第三行翻转第二行]",
    },
    related: ["paul-graham", "balaji"],
  },
  {
    slug: "paul-graham",
    name: "Paul Graham",
    handle: "@paulg",
    tier: "icon",
    kernel: {
      en: "Paul Graham posts the way he writes essays: short observations that compress a longer argument. Every Graham tweet is a footnote to an essay he could have written instead. The mechanic at the algorithm level: Graham's tweets routinely trigger high P(reply) because they are stated as falsifiable claims, not opinions. Falsifiable claims invite disagreement; disagreement is reply velocity.",
      zh: "Paul Graham 发推的方式如同写文章：用一段短观察压缩一段更长的论证。每一条 Graham 推文都是某篇他本可以写成的文章的脚注。算法层面的机制是：Graham 的推文常触发高 P(reply)，因为它们被陈述为可证伪的主张，而不是观点。可证伪的主张招来反对；反对就是回复速度。",
    },
    strategy: {
      en: "State the claim as if it were true, not as if it were yours. Avoid hedging adverbs (\"perhaps,\" \"in my view,\" \"it seems\"). The reader's argument with you in the replies is the distribution event.",
      zh: "把主张作为\"它就是真的\" 来陈述，而不是作为\"它是你的\" 来陈述。避免犹豫副词（\"也许\"、\"我觉得\"、\"似乎\"）。读者在评论区里跟你的争论，就是分发事件。",
    },
    template: {
      en: "[Empirical-sounding claim that is actually a value judgment]\n[Optional: one-line elaboration]",
      zh: "[听起来像经验事实、实际上是价值判断的主张]\n[可选：一行扩展]",
    },
    related: ["naval", "andreessen"],
  },
  {
    slug: "andreessen",
    name: "Marc Andreessen",
    handle: "@pmarca",
    tier: "icon",
    kernel: {
      en: "Marc Andreessen's mechanic is volume. He posts and quote-tweets dozens of times a day, almost entirely from existing in-network conversations. The strategy works because the 2026 Phoenix retrieval rewards consistent topical embedding — Andreessen's quote-tweet history continuously refreshes his embedding's centroid in the techno-optimist cluster, which means his original posts are surfaced disproportionately to that audience even when they have low individual engagement.",
      zh: "Marc Andreessen 的机制是\"量\"。他每天发与引用转发数十次，几乎全部来自既有的图内对话。该策略奏效，是因为 2026 年的 Phoenix 召回奖赏\"一致的话题嵌入\"——Andreessen 的引用转发历史持续刷新他在\"技术乐观\" 簇中的嵌入质心，意味着即便他的原创推单条互动并不高，也仍会被超比例地推送给该簇的观众。",
    },
    strategy: {
      en: "Saturate one topical cluster's embedding space. The volume is the strategy. Quote-tweets count toward the embedding, not just original posts. The cost is reputational; the benefit is distribution monopoly inside a topical cluster.",
      zh: "把单一话题簇的嵌入空间饱和。\"量\" 本身就是策略。引用转发与原创推一样进入嵌入。代价是声誉；好处是在某一话题簇内的分发垄断。",
    },
    template: {
      en: "Original post: [Two-line proclamation of a position, often a manifesto fragment]\n+ 30–80 quote-tweets/replies per day to in-cluster accounts",
      zh: "原创：[两行立场宣告，常是宣言片段]\n+ 每日 30–80 条对簇内账号的引用转发/回复",
    },
    related: ["paul-graham", "balaji"],
  },
  {
    slug: "balaji",
    name: "Balaji Srinivasan",
    handle: "@balajis",
    tier: "icon",
    kernel: {
      en: "Balaji's mechanic is the numbered thread + visual evidence. A typical Balaji post is 10–20 numbered tweets, each ending with a screenshot, headline, or hyperlink (note: in the first reply, not in the parent). The pattern saturates dwell time (P(dwell) lifts on each tweet because each contains real artifacts to read) and accumulates bookmarks across the thread. The thread is structurally a research brief.",
      zh: "Balaji 的机制是\"编号串 + 视觉证据\"。一条典型的 Balaji 帖子是 10–20 条编号推，每条以一张截图、一个标题或一个超链接结尾（注意：超链接在第一条回复里，不在主推中）。该模式在每条推上都饱和停留（P(dwell) 抬升，因每条都有真实可读的物件），并在整串上累积收藏。该串在结构上就是一份研究简报。",
    },
    strategy: {
      en: "Each tweet is an evidence card. Pure-text claims in his threads are rare; nearly every tweet has a screenshot, a chart, a headline. The reader's brain treats the screenshot as proof. The proof drives P(dwell) and P(photo_expand) — both heavily weighted positive signals in the 2026 ranker.",
      zh: "每条推文都是一张证据卡。他的串里纯文字主张很少；几乎每条都附截图、图表或标题。读者的大脑把截图当作证明。证明驱动 P(dwell) 与 P(photo_expand)——两者在 2026 年排序器中都是被显著加权的正向信号。",
    },
    template: {
      en: "T1: [Civilization-scale claim] ↓\nT2–TN: [Numbered evidence card, each with screenshot]\nT(N+1): [The link, in the first reply only]",
      zh: "T1：[文明级别的主张] ↓\nT2–TN：[编号证据卡，每条带截图]\nT(N+1)：[链接，仅在第一条回复中]",
    },
    related: ["andreessen", "vitalik"],
  },
  {
    slug: "vitalik",
    name: "Vitalik Buterin",
    handle: "@vitalikbuterin",
    tier: "icon",
    kernel: {
      en: "Vitalik is the technical-credibility archetype. He posts irregularly, almost always about substantive cryptography or governance work, and the long delay between posts compounds attention. The mechanic at the algorithm level: low base rate of posts means each Vitalik tweet enters Phoenix with extremely high P(follow_author) prior — readers have been waiting — which the ranker reads as a strong signal to push out-of-network distribution.",
      zh: "Vitalik 是\"技术信誉\" 的原型。他发帖不规律，几乎总是关于实质性的密码学或治理工作，发帖之间的长间隔反而把注意力复利。算法层面的机制：极低的发帖基础率，意味着每一条 Vitalik 推进入 Phoenix 时都带着极高的 P(follow_author) 先验——读者一直在等——排序器把它读作\"应推大量图外分发\" 的强信号。",
    },
    strategy: {
      en: "Be the person whose tweet your reader bookmarks regardless of content. The strategy requires earned reputation as a precondition; it cannot be bootstrapped.",
      zh: "成为\"无论内容如何，读者都会先收藏\" 的那个人。该策略以\"已经积累的声誉\" 为前提；无法靠刷起步。",
    },
    template: {
      en: "Long technical post (3,000+ chars; uses X's long-form Article format) or short observational tweet on governance / cryptography",
      zh: "长篇技术文章（3000+ 字符；使用 X 的长文 Article 格式）或一条关于治理 / 密码学的简短观察推文",
    },
    related: ["balaji", "naval"],
  },
  {
    slug: "pieter-levels",
    name: "Pieter Levels",
    handle: "@levelsio",
    tier: "operator",
    kernel: {
      en: "Pieter Levels invented the modern build-in-public cadence: daily MRR, signup, churn, and refactor posts for a decade. The mechanic at the algorithm level: ten years of Real-Graph data tying his account to indie-founder readers means every new Levels post enters with the most stable in-network embedding of any tech-Twitter account. Phoenix has nearly perfect ground truth on who wants Levels content; he gets distributed efficiently.",
      zh: "Pieter Levels 发明了现代意义上的\"公开建造\" 节奏：十年来每日发 MRR、注册、流失、重构的推文。算法层面的机制：十年的 Real-Graph 数据把他的账号绑定到独立创始人读者，意味着每一条新的 Levels 推都带着所有科技推中最稳定的图内嵌入进入排序。Phoenix 几乎拥有\"谁想要 Levels 内容\" 的完美 ground truth；他被高效地分发。",
    },
    strategy: {
      en: "Cadence + concrete metrics. The combination is unfakeable and the embedding accrual is uncopiable by latecomers in the same niche. The strategy works because the embeddings cluster around a real economic question (\"can one person ship?\") that has a real audience.",
      zh: "节奏 + 具体指标。两者结合无法伪造，同一细分中的后来者也无法复制其嵌入积累。该策略奏效，是因为这些嵌入围绕一个有真实观众的真实经济问题（\"一个人能交付吗？\"）成簇。",
    },
    template: {
      en: "[Day N of building]. [Concrete metric with change]. [One specific observation about what produced the metric].",
      zh: "[建造第 N 天]。[带变化的具体指标]。[关于该指标如何产生的一个具体观察]。",
    },
    related: ["greg-isenberg"],
  },
  {
    slug: "greg-isenberg",
    name: "Greg Isenberg",
    handle: "@gregisenberg",
    tier: "operator",
    kernel: {
      en: "Greg Isenberg posts startup ideas, frameworks, and operating playbooks at high cadence — three to seven posts a day, almost all short threads. The mechanic: each post is structured as a numbered list of three to five operator tactics, which is the format the ranker has empirically found favors high bookmark + share rates. His 2024–2026 audience growth is the cleanest case study available for \"how to build distribution from zero by posting operator content daily.\"",
      zh: "Greg Isenberg 以高节奏发布创业点子、框架与运营手册——每天三到七条，几乎全是短串。机制：每一条都被结构化为\"三到五条运营战术\" 的编号列表——这是排序器经验上认定能促进高收藏 + 高分享的格式。他在 2024–2026 年的观众增长，是\"从零起步、每日发运营内容\" 这一路径迄今最清晰的案例研究。",
    },
    strategy: {
      en: "Operator content + numbered structure + daily cadence. The numbered structure is the most underrated lever in this entire playbook; the format mechanically increases dwell time and triggers screenshot-style sharing.",
      zh: "运营内容 + 编号结构 + 每日节奏。编号结构是本手册中最被低估的杠杆；该格式在机制上增加停留时间，并触发\"截图式\" 分享。",
    },
    template: {
      en: "Hook: [Operator-flavored claim].\n1. [Tactic, one line]\n2. [Tactic, one line]\n3. [Tactic, one line]\n4. [Tactic, one line]\n5. [Tactic, one line]",
      zh: "钩子：[运营味的主张]。\n1. [战术，一行]\n2. [战术，一行]\n3. [战术，一行]\n4. [战术，一行]\n5. [战术，一行]",
    },
    related: ["pieter-levels", "shaan"],
  },
  {
    slug: "shaan",
    name: "Shaan Puri",
    handle: "@ShaanVP",
    tier: "operator",
    kernel: {
      en: "Shaan Puri runs the storyteller-operator combo. Each post is a 200–600 character anecdote with a hidden operator lesson at the end. The mechanic is dwell time: a story has a payoff, so the reader stays on the tweet to see the payoff, which mechanically pushes P(dwell) up. The format is structurally why so many other operators have converged toward it since 2023.",
      zh: "Shaan Puri 玩的是\"叙事 + 运营\" 组合。每条推是 200–600 字符的小故事，结尾藏着一个运营教训。机制是停留：故事有兑付，读者会留下来等兑付——这在机制上推升 P(dwell)。该格式正是 2023 年起众多其他运营者向其聚拢的结构性原因。",
    },
    strategy: {
      en: "Lead with a specific scene, build to a one-line lesson. The reader's brain processes a narrative arc as worth completing; the algorithm reads that completion as dwell.",
      zh: "用一个具体场景开篇，建到一句话的教训。读者的大脑会把叙事弧当作\"值得完成的\" 来处理；算法把那次完成读作停留。",
    },
    template: {
      en: "[Scene, 1–2 sentences].\n[Action, 1–2 sentences].\n[Twist or learning, 1 sentence, italicized in mind if not in text].",
      zh: "[场景，1–2 句]。\n[行动，1–2 句]。\n[转折或学到的东西，1 句，文本中即便不斜体也要在心里斜体]。",
    },
    related: ["greg-isenberg"],
  },
  {
    slug: "elon",
    name: "Elon Musk",
    handle: "@elonmusk",
    tier: "icon",
    kernel: {
      en: "Elon Musk is sui generis on X for two structural reasons. First, he owns the platform — the 2023 code release contained an explicit \"author_is_elon\" branch in the ranker; the 2026 rewrite removed the named branch but the embedding-level effect persists through training data. Second, his cadence is closer to a wire service than to a person — dozens of posts per day, mostly one-liners, with replies and quote-tweets that re-saturate his embedding across every topical cluster simultaneously. The Musk pattern is not replicable; it is included here as the limiting case of \"the algorithm's owner.\"",
      zh: "Elon Musk 在 X 上独此一份，有两个结构性原因。其一，他拥有该平台——2023 年代码发布中含有排序器中明显的 \"author_is_elon\" 分支；2026 年的重写虽然移除了命名分支，但通过训练数据，嵌入层级的效应仍在延续。其二，他的节奏更像通讯社而非个人——每日数十条，多为一句话，加上大量回复与引用转发，把他自己的嵌入同时再饱和到每一个话题簇中。Musk 模式不可复制；它被列在这里，是作为\"算法的所有者\" 这一极限案例。",
    },
    strategy: {
      en: "Not replicable. The case is included because it sets the upper bound on what cadence + embedding saturation + platform ownership can achieve simultaneously.",
      zh: "不可复制。此处列入，是因为它设定了\"节奏 + 嵌入饱和 + 平台所有权\" 同时叠加所能达到的上界。",
    },
    template: {
      en: "30–80 posts/day across all topical clusters; replies and quote-tweets count toward the embedding.",
      zh: "每日 30–80 条横跨所有话题簇；回复与引用转发均计入嵌入。",
    },
    related: [],
  },
  {
    slug: "ct-archetype",
    name: "Crypto Twitter archetype",
    handle: "[various]",
    tier: "crypto",
    kernel: {
      en: "Crypto Twitter (\"CT\") is the most cohesive topical cluster on X. Phoenix's embedding clusters CT accounts so tightly that a post landing inside the cluster experiences ~3–5× the in-cluster distribution of a comparable tech post in a more diffuse cluster. The trade-off: leaving the cluster (posting a non-crypto take) drops your distribution back to baseline, hard. CT operators who try to broaden their audience often see their in-cluster reach collapse without a corresponding gain elsewhere.",
      zh: "Crypto Twitter（\"CT\"）是 X 上最具内聚力的话题簇。Phoenix 的嵌入把 CT 账号聚得如此紧密，以致一条落入该簇的推文，其簇内分发约为同等技术推文在更分散簇中的 3–5 倍。代价：一旦离开该簇（发非加密话题），你的分发会重重摔回基线。试图拓宽观众的 CT 运营者，常常看到其簇内覆盖崩塌、而别处并无相应增益。",
    },
    strategy: {
      en: "Pick a side of CT (BTC max / ETH ecosystem / Solana / privacy / DePIN / agents-and-crypto) and stay there. Cross-cluster posting is a long-term reach loss. Reply to in-cluster accounts daily; the Real-Graph reciprocity tightens the embedding.",
      zh: "在 CT 内部择边（BTC 最大化 / ETH 生态 / Solana / 隐私 / DePIN / 智能体加密）并坚守。跨簇发帖是长期覆盖损失。每日回复簇内账号；Real-Graph 的互惠会让嵌入更紧密。",
    },
    template: {
      en: "Pick one anchor cluster. Post 1× a day in-cluster with a specific take (chart, on-chain stat, governance comment). Reply 5–10× a day to in-cluster accounts. Quote-tweet 2–3× a week to bridge sub-clusters.",
      zh: "选定一个锚簇。每日 1 次在簇内发带具体观点的推（图表、链上数据、治理评论）。每日回复簇内账号 5–10 次。每周引用转发 2–3 次以跨子簇桥接。",
    },
    related: ["balaji", "vitalik"],
  },
];

export const FOUNDER_BY_SLUG: Record<string, FounderProfile> = Object.fromEntries(
  FOUNDERS.map((f) => [f.slug, f])
);
