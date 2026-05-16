import type { PatternNode } from "@/lib/types";

export const PATTERNS: PatternNode[] = [
  {
    slug: "scroll-breaker-hook",
    kind: "hook",
    title: { en: "The scroll-breaker first line", zh: "停滚第一行" },
    subtitle: {
      en: "Three to nine words that make a reader's thumb stop, before they have decided why.",
      zh: "三到九个字让读者的拇指停下——在他们想清楚\"为什么\"之前。",
    },
    kernel: {
      en: "Every other lever in this playbook depends on the reader not scrolling past. The first line of a tweet has roughly 0.4 seconds to win. The best openings are short, low-context, and committed to a position. Long openings hedge; short openings provoke. A reader's brain treats a hedged opening as filler and a committed opening as data.",
      zh: "本手册中所有其他的杠杆，都建立在读者没有滑走之上。一条推文的第一行大约只有 0.4 秒赢下注意力。最好的开头是短的、低上下文的、有立场的。长开头会含糊；短开头会挑衅。读者的大脑把含糊的开头当作填充物，把果断的开头当作数据。",
    },
    example: {
      en: "Bad   →  In today's fast-paced world, we have been thinking a lot about why so many product launches fail and what we can learn from them …\nGood  →  Most product launches die in the first hour. Here's why:",
      zh: "差   →  在如今快节奏的世界里，我们一直在思考为什么这么多产品发布会失败，以及我们能从中学到什么……\n好   →  大多数产品发布在头一小时就死了。原因是：",
    },
    why: {
      en: "The Heavy Ranker has a dwell-time-over-2s prediction that depends almost entirely on first-line legibility. A short committed opening also improves predicted reply rate, because committed claims invite agreement or disagreement; hedged claims invite nothing.",
      zh: "Heavy Ranker 的\"停留 > 2 秒\"预测几乎完全依赖第一行的可读性。一个短而果断的开头也提升\"被回复\"的预测概率，因为果断的主张会引来同意或反对；含糊的主张引不来任何东西。",
    },
    related: ["one-claim-per-tweet", "reply-bait-self", "anti-thread-throat-clear"],
  },
  {
    slug: "one-claim-per-tweet",
    kind: "structure",
    title: { en: "One claim per tweet", zh: "一条推文一个主张" },
    subtitle: {
      en: "Density beats depth. Each tweet should make one point and stop.",
      zh: "密度胜过深度。每一条推文做一件事就停。",
    },
    kernel: {
      en: "X is not a blog. A tweet with three half-arguments performs worse than a tweet with one whole argument, even at identical character count. The Heavy Ranker scores per-tweet, not per-thread; readers reply to specific claims, not paragraphs. Compress until one idea owns the entire space, then move the rest to subsequent tweets or replies.",
      zh: "X 不是博客。一条推文里塞三个\"半论证\"，比一条只做一个完整论证的推文表现更差——即使字数相同。Heavy Ranker 是按推文打分，不是按串；读者会对具体主张做出回复，而不是对段落。把内容压缩到一个观念独占整片空间，再把其余的留到后续推文或回复中。",
    },
    example: {
      en: "Bad   →  AI is changing how startups raise capital, and the new wave of solo founders is using AI tools to scale faster than ever, plus VCs are adjusting their portfolio construction to match.\nGood  →  The first solo founder to hit $10M ARR with no employees lands this year. Bookmark this tweet.",
      zh: "差   →  AI 正在改变创业公司融资方式，新一代独立创始人正用 AI 工具以前所未有的速度扩张，而 VC 也在相应地调整组合构建。\n好   →  今年会出现第一个无员工、ARR 1000 万美元的独立创始人。把这条推文收藏起来。",
    },
    why: {
      en: "Specific concrete claims drive bookmarks (high weight, post-2023 signal) and replies (the heaviest weight). Vague aggregations drive neither.",
      zh: "具体的、可检查的主张能驱动\"收藏\"（高权重，2023 年后的信号）与\"回复\"（最重的权重）。模糊的总结性陈述两者都驱动不了。",
    },
    related: ["scroll-breaker-hook", "specificity-bias", "reply-bait-self"],
  },
  {
    slug: "specificity-bias",
    kind: "structure",
    title: { en: "Numbers, names, and proper nouns", zh: "数字、姓名、专有名词" },
    subtitle: {
      en: "Concrete particulars travel; abstractions stay home.",
      zh: "具体之物会迁移；抽象之物会留在原地。",
    },
    kernel: {
      en: "Compare \"some banks failed last year\" to \"Silicon Valley Bank, First Republic, and Signature failed in 90 days in 2023.\" Same fact, very different reach. Specific numbers and proper nouns make a tweet quotable: the reader feels they are getting information rather than commentary. The ranker reads quotability as predicted-bookmark and predicted-reply lift.",
      zh: "把\"去年有几家银行倒了\" 与\"硅谷银行、第一共和银行、Signature 在 2023 年 90 天内相继倒闭\" 相比较。同一事实，覆盖差异巨大。具体数字与专有名词让推文可被引用：读者觉得自己拿到的是\"信息\"，而非\"评论\"。排序模型把可引用性读作\"预测收藏\"与\"预测回复\"的抬升。",
    },
    example: {
      en: "Bad   →  Crypto is back.\nGood  →  BTC at $103k, ETH at $4.2k, USDT in 38 countries' sovereign reserves. 'Crypto is back' is now an understatement.",
      zh: "差   →  加密回来了。\n好   →  BTC 已 10.3 万美元，ETH 4200 美元，USDT 进入 38 个国家的主权储备。\"加密回来了\" 已是轻描淡写。",
    },
    why: {
      en: "Specificity is hard to fake; the reader's brain rewards it with attention. Specific posts get bookmarked and quote-tweeted at far higher rates than the same claim stated abstractly.",
      zh: "具体很难伪造；读者的大脑用注意力来奖赏它。具体的推文比同样命题的抽象版本，获得显著更高的收藏与引用转发率。",
    },
    related: ["one-claim-per-tweet", "reply-bait-self"],
  },
  {
    slug: "reply-bait-self",
    kind: "structure",
    title: { en: "Self-reply within 15 minutes", zh: "15 分钟内自我回复" },
    subtitle: {
      en: "The post that lives long enough to win is the one whose author shows up first.",
      zh: "能活到获胜的那条推文，是作者最先现身的那一条。",
    },
    kernel: {
      en: "The Heavy Ranker decides whether to keep distributing your post based largely on engagement velocity in the first 15 minutes. The single best move you can make in that window is to reply to your own tweet with a substantive follow-up — a stat, a counter-example, a screenshot, a question. The reply creates a fresh engagement event that triggers the ranker to re-score the parent. Many high-performing posters drop the self-reply within 4–8 minutes, not later.",
      zh: "Heavy Ranker 是否继续分发你的推文，主要由头 15 分钟的互动速度决定。这一窗口里你能做的最好一件事，是用一条实质性的后续——一个数据、一个反例、一张截图、一个问题——回复你自己的推文。该回复会创造一次新鲜的互动事件，触发排序器对父推重新打分。许多高表现发帖者会在 4–8 分钟内、而非更晚，落下自我回复。",
    },
    example: {
      en: "Main tweet  →  Most product launches die in the first hour.\nT+6m self-reply  →  Specifically: only 11% of Product Hunt launches above #5 spot last 48 hours of engagement past the day-of. Here's the dataset:",
      zh: "主推       →  大多数产品发布在头一小时就死了。\nT+6 分自回 →  具体来说：Product Hunt 上进入前 5 的发布中，仅 11% 在发布日之后 48 小时内仍保有互动。数据集如下：",
    },
    why: {
      en: "First-15-minute velocity is the single largest variable in whether a tweet escapes its initial follower graph and reaches the out-of-network candidate pool. A timed self-reply is the cheapest way to manufacture velocity legitimately.",
      zh: "头 15 分钟的速度，是一条推文能否冲出初始关注图、进入图外候选池的最大单一变量。定时的自我回复，是合法地\"制造速度\"的最便宜方式。",
    },
    related: ["scroll-breaker-hook", "first-reply-link", "thread-as-cliffhanger"],
  },
  {
    slug: "first-reply-link",
    kind: "structure",
    title: { en: "Put the link in the first reply", zh: "把链接放进第一条回复" },
    subtitle: {
      en: "Outbound URLs in the main tweet deboost reach. Move them one tweet down.",
      zh: "主推中的外链会压抑覆盖。把它降到下一条推文。",
    },
    kernel: {
      en: "The Heavy Ranker mildly penalizes tweets that take attention off the platform. A tweet with a Substack / GitHub / external URL in the body distributes meaningfully worse than the same content with the link moved to the first reply. This is the most replicated tactical finding from the 2023 open-source release. The fix is mechanical: hook in the parent tweet, ↓ at the end if you want, and the URL in the reply.",
      zh: "Heavy Ranker 会对\"把注意力带离平台\" 的推文施加轻度惩罚。一条主体中带有 Substack / GitHub / 外链的推文，比把链接移到第一条回复后的版本，分发显著更差。这是 2023 年开源以来被复现最多的战术发现。修正是机械的：主推里写钩子，结尾若想加可以加 ↓，把 URL 放进回复。",
    },
    example: {
      en: "Main  →  Most product launches die in the first hour. The 12 reasons + the recovery playbook:\nReply  →  https://your-blog.example/article",
      zh: "主推  →  大多数产品发布在头一小时就死了。12 个原因 + 抢救手册：\n回复  →  https://your-blog.example/article",
    },
    why: {
      en: "Two things happen. (a) The parent tweet ranks higher because it has no outbound-link deboost. (b) The reply itself creates a fresh engagement event in the first 15 minutes, helping the parent compound (see self-reply pattern).",
      zh: "发生两件事：(a) 父推因没有外链降权而排名更高；(b) 回复本身又在头 15 分钟内创造了新鲜互动事件，帮助父推复利（见自我回复模式）。",
    },
    related: ["reply-bait-self", "outbound-link"],
  },
  {
    slug: "thread-as-cliffhanger",
    kind: "thread",
    title: { en: "Thread as cliffhanger, not summary", zh: "把长串当作连环悬念，不要当作总结" },
    subtitle: {
      en: "Each tweet should make the next one inevitable to click on.",
      zh: "每一条推文都应让下一条点开变得不可避免。",
    },
    kernel: {
      en: "The mistake amateur threaders make is treating thread tweets as section headings of an essay. The mistake works against the algorithm because each tweet is scored independently. Each tweet in a thread needs its own hook, its own dwell-time payoff, its own quotability. The thread structure that works: each tweet ends one sentence before the next tweet's most interesting word.",
      zh: "业余串作者犯的错，是把串中每一条当作文章的小标题。这一错与算法对立，因为每一条推文都被独立打分。串中的每一条都需要自己的钩子、自己的停留兑付、自己的可被引用度。能跑得动的串结构：每一条推文，都在下一条推文最有趣的那个词之前一句话戛然而止。",
    },
    example: {
      en: "Bad   →  T1: Three things every founder should know. ↓\nGood  →  T1: A founder told me last week he wasted 18 months on a deck nobody read. The thing he did instead, in tweet 3, almost made me close the laptop. ↓",
      zh: "差   →  T1：每位创始人应知的三件事。↓\n好   →  T1：上周有位创始人告诉我，他在一份没人看的 BP 上浪费了 18 个月。他随后做的那件事——在第 3 条——差点让我合上电脑。↓",
    },
    why: {
      en: "Tweets 2 through N in a thread are themselves served as out-of-network candidates to other users; if any individual tweet in the thread fails the per-tweet scorer, the whole thread's distribution stalls. Optimize every tweet, not just T1.",
      zh: "串中的 T2 到 TN 也会作为图外候选被推送给其他用户；如果串中任何一条单推未通过\"每条打分\"，整串的分发就会卡住。要优化每一条，不只是 T1。",
    },
    related: ["one-claim-per-tweet", "reply-bait-self"],
  },
  {
    slug: "image-as-thumb-stopper",
    kind: "format",
    title: { en: "Images as thumb-stoppers", zh: "图片作为停指器" },
    subtitle: {
      en: "An attached image is, on average, a 30–60% lift in impression-to-engagement ratio.",
      zh: "附图平均能把\"曝光-互动\"转化率抬高 30–60%。",
    },
    kernel: {
      en: "The Heavy Ranker does not directly add weight for an attached image, but media-bearing tweets win on the upstream variables it does score: dwell time (the image arrests the scroll), reply rate (images invite quote-replies and screenshot replies), and bookmarks (visual artifacts are bookmark-bait). The image does not need to be related to the tweet — a screenshot of a tasteful quote, a chart, even a black square with one bolded sentence outperforms text-only.",
      zh: "Heavy Ranker 并不直接为附图加权，但带媒体的推文在上游变量上占优：停留（图把滑动锁住）、回复率（图片招来引用回复与截图回复）、收藏（视觉物件就是收藏诱饵）。图甚至不必与推文相关——一张端庄字体的引言截图、一张图表、甚至一张黑底加一句加粗文字，都比纯文字表现更好。",
    },
    example: {
      en: "Pure text  →  Most product launches die in the first hour. (~5% engagement rate ceiling)\nWith chart →  Same text + a screenshot of a Product Hunt engagement-decay curve. (~9–11% engagement rate ceiling)",
      zh: "纯文本    →  大多数产品发布在头一小时就死了。（互动率天花板 ~5%）\n带图       →  同样的文字 + 一张 Product Hunt 互动衰减曲线截图。（互动率天花板 ~9–11%）",
    },
    why: {
      en: "Dwell time over 2 seconds is now a ranker input. Images mechanically increase it. The result is a fully legitimate ranker lift, not a trick.",
      zh: "停留 > 2 秒如今是排序输入。图片在机制上增加停留。结果是一份完全合法的排序加成，不是技巧。",
    },
    related: ["specificity-bias"],
  },
  {
    slug: "build-in-public-cadence",
    kind: "viral",
    title: { en: "The build-in-public cadence", zh: "公开建造的节奏" },
    subtitle: {
      en: "Daily small posts beat occasional polished ones — but only if the small posts have stakes.",
      zh: "每日小推胜过偶发精修——但前提是\"小推\" 有筹码。",
    },
    kernel: {
      en: "Pieter Levels, Greg Isenberg, and the broader indie-founder cohort built audiences by posting a metric per day — MRR, signup count, refactor ship, churn rate — for years. The cadence works because the Heavy Ranker rewards consistency (in-network engagement compounds for posters whose followers come back) and because each metric tweet is, structurally, a stake-bearing claim that invites reply (\"how are you growing so fast?\" / \"that churn rate is too high\"). The cadence fails if the metric is fake. Lifetime detection of fakery is near-immediate; recoverability is near-zero.",
      zh: "Pieter Levels、Greg Isenberg 以及更广义的独立创始人群体，靠每日发一条指标——MRR、注册数、重构上线、流失率——建起了多年观众。该节奏奏效，因为 Heavy Ranker 奖赏一致性（关注者会回来的发帖者，其图内互动会复利），也因为每条指标推在结构上都是一个带筹码的主张，会招来回复（\"你怎么长这么快？\"/\"这流失率太高\"）。但如果指标是假的，节奏就会失败。造假被识破的延时趋近瞬时；恢复率趋近零。",
    },
    example: {
      en: "Monday:    'Day 412 of building. MRR $42,800. +3.2% w/w. Two churned this week, both because a competitor cut price 40%. Will not match.'\nTuesday:   'New onboarding step shaved 18% off Day-2 drop-off. Screenshot:'\nWednesday: 'Lost a candidate to a YC startup. They offered $260k base. We offered $190k + 1.5%. Founder pay-off math:'",
      zh: "周一：\"建造的第 412 天。MRR 42,800 美元。环比 +3.2%。本周两位流失，皆因竞品降价 40%。不会跟。\"\n周二：\"新增的一步引导让 Day-2 流失下降 18%。截图：\"\n周三：\"输了一位候选给一家 YC 创业公司。他们出 26 万底薪。我们出 19 万 + 1.5%。创始人 pay-off 数学：\"",
    },
    why: {
      en: "Real-Graph (your actual interaction graph) and SimClusters favor consistent posters who attract repeat engagement from the same set of accounts. Three months of daily numbers is more distribution than one viral thread.",
      zh: "Real-Graph（你的实际互动图）与 SimClusters 偏好持续发帖且能从同一批账号吸引重复互动的人。三个月的每日数字，比一条爆款长串带来更多分发。",
    },
    related: ["specificity-bias", "reply-bait-self"],
  },
];

export const PATTERN_BY_SLUG: Record<string, PatternNode> = Object.fromEntries(PATTERNS.map((p) => [p.slug, p]));
