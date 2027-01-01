"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { PIPELINE_STAGES, PREDICTIONS } from "@/data/algorithm";
import { SIGNALS } from "@/data/signals";
import { PATTERNS } from "@/data/patterns";
import { FOUNDERS } from "@/data/founders";
import { ANTI_PATTERNS } from "@/data/anti-patterns";
import Reveal from "@/components/Reveal";

export default function HomePage() {
  const { t, lang } = useLang();

  return (
    <>
      {/* ─────────── HERO ─────────── */}
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 pt-16 md:pt-24 pb-16 md:pb-24 relative">
          <Reveal>
            <div className="micro text-green flex items-center gap-3 flex-wrap mb-7">
              <span className="inline-block w-2 h-2 bg-green animate-pulse-soft" />
              <span>{t({ en: "Algorithm-aware · bilingual archive · 2026 release", zh: "对齐算法 · 双语档案 · 2026 版本" })}</span>
              <span className="text-dim">·</span>
              <span className="text-dim">{t({ en: "v01 · last write 2026-05-17", zh: "v01 · 上次写入 2026-05-17" })}</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display font-semibold text-[clamp(40px,7vw,96px)] leading-[0.97] tracking-tightest text-text text-balance max-w-[20ch]">
              {lang === "zh" ? (
                <>X 算法如何运作，<em className="text-green not-italic">以及如何与之对齐发文</em>。</>
              ) : (
                <>How the X algorithm actually works, <em className="text-green not-italic">and how to post against it</em>.</>
              )}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="font-display text-[18px] md:text-[22px] leading-snug text-muted max-w-3xl mt-7 text-pretty">
              {t({
                en: "An operator's playbook synthesized from the March 2023 twitter/the-algorithm release and the May 2026 xai-org/x-algorithm rewrite — the pipeline (Thunder · Phoenix · Grox · Home Mixer), the fifteen prediction targets, the historical engagement multipliers, the patterns that travel, the anti-patterns that kill reach, the timing rules, the founder distribution case studies.",
                zh: "一份运营者手册，综合自 2023 年 3 月的 twitter/the-algorithm 版本与 2026 年 5 月的 xai-org/x-algorithm 重写——管线（Thunder · Phoenix · Grox · Home Mixer）、十五项预测目标、历史互动乘数、能传播的模式、扼杀覆盖的反模式、时机规则、创始人分发案例。",
              })}
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/algorithm" className="inline-flex items-center gap-2 border border-green/40 bg-green/10 hover:bg-green/20 text-green-2 px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.16em] transition-colors">
                {t({ en: "Enter the algorithm →", zh: "进入算法 →" })}
              </Link>
              <Link href="/checklist" className="inline-flex items-center gap-2 border border-cyan/40 hover:bg-cyan/10 text-cyan hover:text-cyan-2 px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.16em] transition-colors">
                {t({ en: "Pre-post checklist", zh: "发布前检查表" })}
              </Link>
              <Link href="/founders" className="inline-flex items-center gap-2 border border-amber/40 hover:bg-amber/10 text-amber hover:text-amber-2 px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.16em] transition-colors">
                {t({ en: "Founder case studies", zh: "创始人案例" })}
              </Link>
            </div>
          </Reveal>

          {/* Bloomberg-style stat ribbon */}
          <Reveal delay={0.3}>
            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px border border-line">
              {[
                { label: { en: "Pipeline stages", zh: "管线阶段" },     val: "4",  sub: { en: "Thunder · Phoenix · Grox · Home Mixer", zh: "Thunder · Phoenix · Grox · Home Mixer" }, color: "text-green" },
                { label: { en: "Prediction targets", zh: "预测目标" }, val: "15", sub: { en: "11 positive · 4 negative", zh: "11 正向 · 4 负向" }, color: "text-cyan" },
                { label: { en: "Patterns covered", zh: "覆盖模式" },   val: String(PATTERNS.length), sub: { en: "hook · structure · thread · format", zh: "钩子 · 结构 · 长串 · 格式" }, color: "text-amber" },
                { label: { en: "Anti-patterns", zh: "反模式" },         val: String(ANTI_PATTERNS.length), sub: { en: "reach killers, ranked", zh: "覆盖杀手，已排序" }, color: "text-coral" },
              ].map((s, i) => (
                <div key={i} className="bg-bg-2/50 p-4">
                  <div className="micro text-dim">{t(s.label)}</div>
                  <div className={`display font-semibold text-3xl mt-1 ${s.color}`}>{s.val}</div>
                  <div className="micro text-muted mt-1 normal-case tracking-normal">{t(s.sub)}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── PIPELINE PREVIEW ─────────── */}
      <section className="border-b border-line/70 bg-bg-2/30">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-20">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-8">
              <div>
                <div className="micro text-green mb-2">§ 01 · {t({ en: "The pipeline", zh: "管线" })}</div>
                <h2 className="display font-semibold text-3xl md:text-5xl text-text leading-tight tracking-tightest">
                  {t({ en: "Four named components, one feed.", zh: "四个具名组件，一道流。" })}
                </h2>
              </div>
              <Link href="/algorithm" className="font-mono text-[12px] uppercase tracking-[0.16em] text-green hover:text-green-2 transition-colors">
                {t({ en: "Open algorithm →", zh: "打开算法 →" })}
              </Link>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {PIPELINE_STAGES.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.04}>
                <Link
                  href="/algorithm"
                  className="block border border-line bg-bg p-5 hover:bg-surface hover:border-line-2 transition-colors h-full"
                  style={{ borderTop: "2px solid rgba(95,222,158,0.6)" }}
                >
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-green mb-2">{s.num} · {s.codename}</div>
                  <div className="display font-semibold text-xl text-text leading-tight mb-2">{t(s.title)}</div>
                  <p className="text-muted text-[13.5px] leading-relaxed line-clamp-5">{t(s.body)}</p>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Prediction grid */}
          <Reveal>
            <div className="mt-12">
              <div className="micro text-cyan mb-3">{t({ en: "The 15 prediction targets the Heavy Ranker scores per tweet", zh: "Heavy Ranker 为每条推文打分的 15 个预测目标" })}</div>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-px bg-line border border-line">
                {PREDICTIONS.map((p) => (
                  <div key={p.id} className="bg-bg p-3">
                    <div className={`font-mono text-[11px] tracking-tight ${p.tone === "positive" ? "text-green" : p.tone === "negative" ? "text-coral" : "text-muted"}`}>
                      {p.en}
                    </div>
                    <div className={`font-mono text-[10.5px] mt-0.5 ${p.tone === "positive" ? "text-green/70" : p.tone === "negative" ? "text-coral/70" : "text-dim"}`}>
                      {p.zh}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── SIGNALS ─────────── */}
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-20">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-6">
              <div>
                <div className="micro text-amber mb-2">§ 02 · {t({ en: "Engagement signals · 2023 historical weights", zh: "互动信号 · 2023 历史权重" })}</div>
                <h2 className="display font-semibold text-3xl md:text-5xl text-text leading-tight tracking-tightest text-balance">
                  {t({ en: "Replies and profile clicks compound. Reports tank.", zh: "回复与点击主页会复利。举报则砸下去。" })}
                </h2>
                <p className="text-muted mt-3 max-w-2xl text-[15.5px] leading-relaxed">
                  {t({
                    en: "The 2026 xai-org rewrite no longer publishes specific weights, but the ranking order has held: positive social actions (reply, profile_click, share, repost, dwell) earn distribution; negative actions (mute, block, report) suppress it. The numbers below are the 2023 multipliers — directional, not gospel.",
                    zh: "2026 年 xai-org 重写不再公布具体权重，但排序的次序保持稳定：正向社交动作（回复、点击主页、分享、转发、停留）赢得分发；负向动作（屏蔽、拉黑、举报）压抑分发。下表数字是 2023 年的乘数——方向性的，不是定论。",
                  })}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="border border-line">
              {SIGNALS.map((s) => {
                const color =
                  s.kind === "negative" ? "text-coral" :
                  s.kind === "media"    ? "text-cyan"  :
                  s.kind === "neutral"  ? "text-muted" : "text-green";
                return (
                  <div key={s.action} className="data-row">
                    <div className={`font-mono ${color} font-semibold`}>
                      {s.weight >= 0 ? `${s.weight}×` : `${s.weight}×`}
                    </div>
                    <div>
                      <div className="text-text">{s.action} <span className="text-dim">· {s.zh}</span></div>
                      <div className="font-body text-[12.5px] text-muted leading-relaxed mt-0.5 max-w-3xl normal-case tracking-normal">
                        {t(s.note)}
                      </div>
                    </div>
                    <div className={`font-mono text-[10px] uppercase tracking-[0.16em] ${color}`}>{s.kind}</div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── PATTERNS ─────────── */}
      <section className="border-b border-line/70 bg-bg-2/30">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-20">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-8">
              <div>
                <div className="micro text-green mb-2">§ 03 · {t({ en: "Patterns that travel", zh: "能传播的模式" })}</div>
                <h2 className="display font-semibold text-3xl md:text-5xl text-text leading-tight tracking-tightest">
                  {t({ en: "Eight structures the ranker rewards.", zh: "排序器奖赏的八种结构。" })}
                </h2>
              </div>
              <Link href="/patterns" className="font-mono text-[12px] uppercase tracking-[0.16em] text-green hover:text-green-2 transition-colors">
                {t({ en: "All patterns →", zh: "全部模式 →" })}
              </Link>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-3">
            {PATTERNS.map((p, i) => (
              <Reveal key={p.slug} delay={Math.min(i * 0.04, 0.32)}>
                <Link
                  href="/patterns"
                  className="group block border border-line bg-bg hover:bg-surface hover:border-line-2 transition-colors p-5"
                >
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-green">{p.kind}</span>
                    <span className="micro text-dim">/patterns#{p.slug}</span>
                  </div>
                  <div className="display font-semibold text-xl md:text-2xl text-text group-hover:text-green transition-colors leading-tight mb-1">
                    {t(p.title)}
                  </div>
                  <div className="font-display italic text-muted text-[14.5px] leading-snug mb-2">{t(p.subtitle)}</div>
                  <p className="text-text-2 text-[13.5px] leading-relaxed line-clamp-3">{t(p.kernel)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── ANTI-PATTERNS ─────────── */}
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-20">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-8">
              <div>
                <div className="micro text-coral mb-2 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-coral animate-pulse-soft" />
                  § 04 · {t({ en: "Anti-patterns · reach killers", zh: "反模式 · 覆盖杀手" })}
                </div>
                <h2 className="display font-semibold text-3xl md:text-5xl text-text leading-tight tracking-tightest text-balance">
                  {t({ en: "Ten patterns that quietly tank your account.", zh: "十种悄悄拖垮你账号的模式。" })}
                </h2>
              </div>
              <Link href="/anti-patterns" className="font-mono text-[12px] uppercase tracking-[0.16em] text-coral hover:opacity-80 transition-opacity">
                {t({ en: "All anti-patterns →", zh: "全部反模式 →" })}
              </Link>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-3">
            {ANTI_PATTERNS.slice(0, 6).map((a, i) => (
              <Reveal key={a.slug} delay={Math.min(i * 0.04, 0.28)}>
                <Link
                  href="/anti-patterns"
                  className="group block border border-line bg-bg-2/40 hover:bg-surface hover:border-coral/40 transition-colors p-5"
                  style={{ borderLeft: "2px solid rgba(255,122,107,0.7)" }}
                >
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span className="micro text-coral">⚠ {t({ en: "anti-pattern", zh: "反模式" })}</span>
                    <span className="font-mono text-[10.5px] text-coral/80">{a.cost}</span>
                  </div>
                  <div className="display font-semibold text-lg md:text-xl text-text group-hover:text-coral transition-colors leading-tight mb-1">
                    {t(a.title)}
                  </div>
                  <p className="text-muted text-[13.5px] leading-relaxed line-clamp-3">{t(a.note)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── FOUNDERS ─────────── */}
      <section className="border-b border-line/70 bg-bg-2/30">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-20">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-8">
              <div>
                <div className="micro text-amber mb-2">§ 05 · {t({ en: "Founder distribution case studies", zh: "创始人分发案例" })}</div>
                <h2 className="display font-semibold text-3xl md:text-5xl text-text leading-tight tracking-tightest">
                  {t({ en: "How tech and crypto founders actually build reach.", zh: "科技与加密创始人实际如何打开覆盖。" })}
                </h2>
              </div>
              <Link href="/founders" className="font-mono text-[12px] uppercase tracking-[0.16em] text-amber hover:text-amber-2 transition-colors">
                {t({ en: "All founders →", zh: "全部创始人 →" })}
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {FOUNDERS.map((f, i) => (
              <Reveal key={f.slug} delay={Math.min(i * 0.04, 0.32)}>
                <Link
                  href="/founders"
                  className="group block border border-line bg-bg hover:bg-surface hover:border-amber/40 transition-colors p-5"
                  style={{ borderTop: "2px solid rgba(255,181,71,0.7)" }}
                >
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-amber">{f.tier}</span>
                    <span className="font-mono text-[10.5px] text-dim">{f.handle}</span>
                  </div>
                  <div className="display font-semibold text-xl text-text group-hover:text-amber transition-colors leading-tight mb-2">
                    {f.name}
                  </div>
                  <p className="text-muted text-[13.5px] leading-relaxed line-clamp-4">{t(f.kernel)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── CHECKLIST CTA ─────────── */}
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-20">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_280px] gap-10 items-center">
              <div>
                <div className="micro text-cyan mb-2">§ 06 · {t({ en: "Pre-post checklist", zh: "发布前检查表" })}</div>
                <h2 className="display font-semibold text-3xl md:text-5xl text-text leading-tight tracking-tightest mb-3 text-balance">
                  {t({ en: "Eighteen things to verify before every post.", zh: "每次发布前要核对的十八件事。" })}
                </h2>
                <p className="text-muted text-[15.5px] leading-relaxed max-w-2xl">
                  {t({
                    en: "Grouped into four phases: pre-post draft, first 15 minutes, first hour, next day. The checklist compresses the entire playbook into one operational artifact.",
                    zh: "分为四个阶段：发布前草稿、前 15 分钟、第 1 小时、次日。该清单把整本手册压缩为一件可操作的器物。",
                  })}
                </p>
              </div>
              <Link
                href="/checklist"
                className="block border border-cyan/40 bg-cyan/5 hover:bg-cyan/10 p-6 transition-colors text-center"
              >
                <div className="display font-semibold text-2xl text-cyan-2 mb-1">{t({ en: "Open the checklist", zh: "打开检查表" })}</div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">→ /checklist</div>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 pb-8">
        <div className="border border-line/80 bg-bg-2/40 rounded-2xl p-6 md:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan mb-2">
            {t({ en: "SOVEREIGN BUILDER STACK · MONETIZE YOUR DISTRIBUTION", zh: "现实主权数字军火库 · 把流量转化为直接现金流" })}
          </div>
          <h3 className="display font-semibold text-2xl text-text mb-2">
            {t({ en: "Don't stop at impressions—own your checkout & APIs", zh: "别只停留在曝光——拥有自己的 0 抽成收银台与付费 API" })}
          </h3>
          <p className="text-muted text-sm leading-relaxed mb-5 max-w-3xl">
            {t({
              en: "Don't let fragmented SaaS & 10% platform fees burn $2,632 and 20 hours every week. Tested across 100 live runs, however, most creators still stitch checkouts by hand—so unlock all 83 x402 APIs and 128 production kits for $59 (vs $2,632 individually—save $2,573), or get Reality Sovereignty (¥99 / $29).",
              zh: "别让散装 SaaS 与 10% 平台抽成每周再烧掉 20 小时与 $2,632。经 100 次实测，但是多数创作者仍自己重复手写验签，所以 130 款免登 x402 API 与 128 套生产源码仅 $59 打包解锁（单买 $2,632，立省 $2,573），《现实主权》数字自贩机 ¥99 / $29 即时交付。",
            })}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?src=x-playbook&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-line hover:border-cyan/60 p-4 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider text-dim">{t({ en: "FLAGSHIP TREATISE · $29 / $49 · ¥99 / ¥199", zh: "旗舰著作 · ¥99 / ¥199 · $29 / $49" })}</div>
              <div className="text-sm md:text-base font-semibold mt-1 text-text">{t({ en: "Reality Sovereignty Master (?sku=master) →", zh: "《现实主权》五卷本直达结账 (?sku=master) →" })}</div>
            </a>
            <a href="https://psyverse.fun/pay?src=x-playbook&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-line hover:border-cyan/60 p-4 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider text-dim">{t({ en: "PRODUCTION BUNDLE · $59 VS $2,632 (SAVE $2,573)", zh: "生产源码合辑 · $59 对比 $2,632（立省 $2,573）" })}</div>
              <div className="text-sm md:text-base font-semibold mt-1 text-text">{t({ en: "Sovereign AI Hub (130 Tools · 128 Kits) →", zh: "Sovereign AI Hub（130 工具 · 128 源码包）→" })}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs text-muted">
            <a href="https://sovereign-ai.psyverse.fun/?src=x-playbook&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:text-text underline underline-offset-4">
              {t({ en: "$9 Top-5 Starter Pack ↗", zh: "$9 核心 5 件套体验包 ↗" })}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=x-playbook" target="_blank" rel="noopener noreferrer" className="hover:text-text underline underline-offset-4">
              {t({ en: "130 Live x402 APIs ↗", zh: "130 款 x402 工具总站 ↗" })}
            </a>
            <a href="https://psyverse.fun/pay?src=x-playbook&sku=solofoundry#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-text underline underline-offset-4">
              {t({ en: "SoloFoundry Starter ↗", zh: "SoloFoundry 启动套件 ↗" })}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=x-playbook" target="_blank" rel="noopener noreferrer" className="hover:text-text underline underline-offset-4">
              {t({ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" })}
            </a>
            <a href="https://psyverse.fun/payment?src=x-playbook" target="_blank" rel="noopener noreferrer" className="hover:text-text underline underline-offset-4">
              {t({ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" })}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
