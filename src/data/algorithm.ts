import type { Section } from "@/lib/types";
import type { Bi } from "@/lib/i18n";

// The pipeline structure as documented in the two public X algorithm releases:
//   · March 31, 2023 — twitter/the-algorithm   (Scala/Python, MaskNet "Heavy Ranker", explicit numerical weights)
//   · May 15, 2026   — xai-org/x-algorithm     (Grok-based transformer pipeline, named Thunder/Phoenix/Grox/Home Mixer, weights not published)
// The May 2026 release replaces the 2023 codebase but preserves the same qualitative ranking — positive social actions
// (reply, repost, profile click, share, dwell, photo expand, video view) earn distribution; negative actions
// (not_interested, mute, block, report) suppress it. The famous 13.5× / 12× / 0.5× / −74× / −369× numbers belong
// to the 2023 release; xAI's 2026 README explicitly emphasizes the elimination of hand-engineered features and does
// not publish current production weights.

export const PIPELINE_STAGES: { num: string; codename?: string; title: Bi; body: Bi }[] = [
  {
    num: "01",
    codename: "Thunder",
    title: { en: "Thunder · in-network post store", zh: "Thunder · 图内推文存储" },
    body: {
      en: "Thunder is the real-time ingestion and serving layer for tweets from accounts you follow. Posts are streamed in via Kafka, indexed by author, and held in an in-memory candidate store with configurable retention. Thunder supplies roughly half of the candidates in every For You refresh — the same ~50/50 in-network split that has held since 2023, just with cleaner engineering. Anything you see from someone you follow flows through Thunder.",
      zh: "Thunder 是来自你关注账号的推文的实时摄入与下发层。推文经 Kafka 流入，按作者建索引，并保存在可配置保留窗口的内存候选存储中。在每次 For You 刷新中，Thunder 提供大约一半的候选——自 2023 年起就保持的\"图内 50% 左右\" 那条线，只是工程上更干净。任何你看到的、来自你关注的人的推文，都流经 Thunder。",
    },
  },
  {
    num: "02",
    codename: "Phoenix",
    title: { en: "Phoenix · out-of-network retrieval + ranking", zh: "Phoenix · 图外召回 + 排序" },
    body: {
      en: "Phoenix is the ML core. It runs in two stages. A two-tower retrieval model searches the global tweet corpus by embedding similarity and returns ~1,000–2,000 out-of-network candidate tweets per refresh. A transformer ranker then scores both Thunder candidates and Phoenix candidates against the same head. Phoenix replaces the 2023 SimClusters / TwHIN / Real-Graph mosaic with one learned model. Out-of-network distribution — the door to virality outside your follower graph — is mechanically Phoenix's output.",
      zh: "Phoenix 是机器学习核心。它分两段运行。一台双塔召回模型按嵌入相似度在全局推文语料中检索，每次刷新返回约 1000–2000 条图外候选推文。一台 transformer 排序器再对 Thunder 候选与 Phoenix 候选用同一头部打分。Phoenix 用一个学习后的模型，取代了 2023 年的 SimClusters / TwHIN / Real-Graph 拼接体。图外分发——你关注图之外通向爆款的那扇门——在机制上就是 Phoenix 的输出。",
    },
  },
  {
    num: "03",
    codename: "Grox",
    title: { en: "Grox · content-understanding service", zh: "Grox · 内容理解服务" },
    body: {
      en: "Grox is the auxiliary service that supplies content features: classifiers (topic, sensitivity, language, spam), embedders (the model that converts a tweet into the vector Phoenix uses), and task execution for content-side feature pipelines. Grox is the reason a tweet's *what* — its topic, its tone, its claim type — gets read by the ranker. The 2026 release shipped Grox as a standalone gRPC service, decoupling content understanding from ranking. A consequence: the same Grox embeddings power For You ranking, Trending detection, and Community Notes' \"helpful vs. unhelpful\" classifiers.",
      zh: "Grox 是辅助服务，提供内容特征：分类器（话题、敏感、语言、垃圾），嵌入器（把一条推文变为 Phoenix 所用向量的模型），以及内容侧特征管线的任务执行。Grox 是一条推文之\"是什么\"——话题、语气、主张类型——被排序器读懂的原因。2026 年版本把 Grox 作为独立 gRPC 服务交付，把\"内容理解\" 与\"排序\" 解耦。一个后果是：同一份 Grox 嵌入同时支撑 For You 排序、Trending 检测以及 Community Notes 的\"有帮助/无帮助\" 分类器。",
    },
  },
  {
    num: "04",
    codename: "Home Mixer",
    title: { en: "Home Mixer · orchestration and feed assembly", zh: "Home Mixer · 编排与流装配" },
    body: {
      en: "Home Mixer is the orchestration layer. It pulls candidates from Thunder and Phoenix, calls the Heavy Ranker (transformer) for scoring, applies post-rank filtering and rules, interleaves ads, follow recommendations, and Community Notes annotations, and returns the final feed page. The For You tab you scroll is Home Mixer's output. The Following tab — pure chronological in-network — bypasses Phoenix and most of Home Mixer's rules but still uses Thunder for ingestion.",
      zh: "Home Mixer 是编排层。它从 Thunder 与 Phoenix 拉候选，调用 Heavy Ranker（transformer）打分，应用排序后过滤与规则，交错广告、关注推荐与 Community Notes 注释，最终返回流页。你滑动的 For You 标签页就是 Home Mixer 的输出。Following 标签页——纯粹按时间倒序的图内流——绕过 Phoenix 与 Home Mixer 的多数规则，但仍使用 Thunder 来摄入。",
    },
  },
];

// The 15 prediction types the Heavy Ranker outputs in the May 2026 release.
export const PREDICTIONS: { id: string; tone: "positive" | "neutral" | "negative"; en: string; zh: string }[] = [
  { id: "favorite",       tone: "positive", en: "P(favorite)",       zh: "P(点赞)" },
  { id: "reply",          tone: "positive", en: "P(reply)",          zh: "P(回复)" },
  { id: "repost",         tone: "positive", en: "P(repost)",         zh: "P(转发)" },
  { id: "quote",          tone: "positive", en: "P(quote)",          zh: "P(引用转发)" },
  { id: "click",          tone: "neutral",  en: "P(click)",          zh: "P(点击)" },
  { id: "profile_click",  tone: "positive", en: "P(profile_click)",  zh: "P(点击主页)" },
  { id: "video_view",     tone: "positive", en: "P(video_view)",     zh: "P(视频观看)" },
  { id: "photo_expand",   tone: "positive", en: "P(photo_expand)",   zh: "P(图片展开)" },
  { id: "share",          tone: "positive", en: "P(share)",          zh: "P(分享)" },
  { id: "dwell",          tone: "positive", en: "P(dwell)",          zh: "P(停留)" },
  { id: "follow_author",  tone: "positive", en: "P(follow_author)",  zh: "P(关注作者)" },
  { id: "not_interested", tone: "negative", en: "P(not_interested)", zh: "P(不感兴趣)" },
  { id: "block_author",   tone: "negative", en: "P(block_author)",   zh: "P(拉黑作者)" },
  { id: "mute_author",    tone: "negative", en: "P(mute_author)",    zh: "P(屏蔽作者)" },
  { id: "report",         tone: "negative", en: "P(report)",         zh: "P(举报)" },
];

export const ALGORITHM_DOCTRINE: Section[] = [
  {
    heading: { en: "Two open-source releases · two eras", zh: "两次开源 · 两个时代" },
    body: {
      en: "There are now two public releases of the X recommendation algorithm. The first — twitter/the-algorithm — landed on 31 March 2023, as a Scala/Python code dump including a MaskNet-based \"Heavy Ranker\" and explicit numerical weights for each engagement signal (the famous 13.5× for reply, 12× for profile click, 0.5× for like, −74× for mute/block, −369× for report). The second — xai-org/x-algorithm — landed on 15 May 2026, as a near-complete rewrite under xAI. The 2026 release introduces named pipeline components (Thunder, Phoenix, Grox, Home Mixer), replaces the legacy ranker with a Grok-based transformer, and explicitly eliminates \"every single hand-engineered feature and most heuristics from the system.\" Critically, the 2026 release does not publish current production weights. The 13.5× et al. numbers are historical artifacts of the 2023 release and should be treated as directional, not gospel.",
      zh: "X 推荐算法目前有两次公开开源。第一次——twitter/the-algorithm——在 2023 年 3 月 31 日落地，是一份 Scala/Python 代码转储，包含基于 MaskNet 的\"Heavy Ranker\" 以及每种互动信号的显式数值权重（著名的回复 13.5×、点击主页 12×、点赞 0.5×、屏蔽/拉黑 −74×、举报 −369×）。第二次——xai-org/x-algorithm——在 2026 年 5 月 15 日落地，是 xAI 旗下的一次近乎彻底的重写。2026 版本引入有命名的管线组件（Thunder、Phoenix、Grox、Home Mixer），用一台 Grok 系 transformer 取代旧排序器，并明确\"从系统中移除了每一处人工设计的特征以及大部分启发式\"。要紧的是，2026 版本不公布当前生产权重。13.5× 之类的数字是 2023 版本的历史产物，应被视作方向性的，而非定论。",
    },
  },
  {
    heading: { en: "The fifteen prediction targets", zh: "十五个预测目标" },
    body: {
      en: "The 2026 Heavy Ranker outputs fifteen probabilities per candidate tweet: eleven positive social actions (favorite, reply, repost, quote, profile_click, video_view, photo_expand, share, dwell, follow_author), one neutral input (click), and four negative signals (not_interested, mute_author, block_author, report). The ranker's job is to predict each action's probability and combine them into a single rank. The combination function is no longer a hand-tuned weighted sum; it is learned. But the ordering of which signals matter most has stayed remarkably stable across the two releases. Replies and profile clicks remain the heaviest positive amplifiers. Mutes, blocks, and reports remain catastrophic. The doctrine survives the rewrite.",
      zh: "2026 年的 Heavy Ranker 为每条候选推文输出 15 个概率：11 个正向社交动作（点赞、回复、转发、引用、点击主页、视频观看、图片展开、分享、停留、关注作者），1 个中性输入（点击），4 个负向信号（不感兴趣、屏蔽作者、拉黑作者、举报）。排序器的工作是预测每个动作的概率，并把它们合成一个排名。该合成函数不再是人工调参的加权和；它是被学出来的。但\"哪些信号最重要\" 的次序，在两次发布之间保持了惊人的稳定。回复与点击主页仍是最重的正向放大器。屏蔽、拉黑、举报仍是灾难性的。教义在重写中存活下来。",
    },
  },
  {
    heading: { en: "The one mental model worth keeping", zh: "唯一值得保留的心智模型" },
    body: {
      en: "If you keep a single picture of the X algorithm in your head, keep this. Every post you publish is, within seconds, drawn into Thunder for your follower graph and (if it survives initial engagement) into Phoenix for out-of-network surfacing. Phoenix retrieves it, the transformer scores it on fifteen predicted reader actions, Home Mixer assembles the page. The actions are not equal. Replies and profile clicks compound. Bookmarks (now \"share\") and reposts carry. Dwell time and photo expand and video view buy a second look. Mutes, blocks, and reports kill the post outright. Every tactic in this playbook is a way of shifting those fifteen predicted probabilities in your favor — making the readers the ranker imagines do exactly what the ranker rewards.",
      zh: "如果你脑子里只保留 X 算法的一幅画面，请保留这幅。你发出的每一条推文，在数秒内被拉入 Thunder（面向你的关注图）；若它撑过初始互动，便被拉入 Phoenix 做图外曝光。Phoenix 召回它，transformer 用 15 个\"预测读者动作\" 为它打分，Home Mixer 装配出页面。这些动作并不平等。回复与点击主页会复利。收藏（现在归入\"share\"）与转发能承载。停留、图片展开、视频观看争取第二次回看。屏蔽、拉黑、举报则直接处决。本手册中的每一招，都是把那十五个预测概率向你这边推的方式——让排序器想象中的读者，恰好做出排序器奖赏的事。",
    },
  },
  {
    heading: { en: "What the 2026 rewrite changed about practice", zh: "2026 年重写在实践上改变了什么" },
    body: {
      en: "Four practical shifts. (1) Grox is a separate service, so content-understanding now applies the same embedding model across For You, Trending, and Community Notes — a tweet's topic classification follows it consistently across surfaces. (2) The two-tower retrieval in Phoenix is more sensitive to embedding similarity than the older SimClusters mosaic, which means topical consistency in your posting history compounds harder than it used to. (3) The end-to-end transformer reads each tweet as a sequence, so first-line legibility, structure, and recognizable patterns matter more than they did in the bag-of-features 2023 model. (4) The Heavy Ranker's combination function is learned, so you cannot game it by maximizing one signal — you must shift a coherent cluster of probabilities together.",
      zh: "实践上有四点变化。(1) Grox 是独立服务，因此\"内容理解\" 现在在 For You、Trending 与 Community Notes 上使用同一份嵌入模型——一条推文的话题分类在各处保持一致。(2) Phoenix 的双塔召回对\"嵌入相似度\" 比旧的 SimClusters 拼接更敏感，这意味着你发帖历史中的话题一致性，比过去更显著地复利。(3) 端到端 transformer 把每条推文作为一段序列读，因此第一行的可读性、结构、可被识别的格式，比 2023 年那套\"特征袋\" 模型里更重要。(4) Heavy Ranker 的合成函数是被学出来的，所以你不能通过最大化单一信号来作弊——你必须把一整簇概率协调地一起推。",
    },
  },
];
