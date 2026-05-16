"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { ALGORITHM_DOCTRINE, PIPELINE_STAGES, PREDICTIONS } from "@/data/algorithm";
import { SIGNALS } from "@/data/signals";
import Reveal from "@/components/Reveal";

export default function AlgorithmPage() {
  const { t } = useLang();
  return (
    <>
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 pt-12 pb-10 md:pt-16">
          <Reveal>
            <div className="micro text-green mb-2">§ 01 · {t({ en: "Algorithm anatomy", zh: "算法解剖" })}</div>
            <h1 className="display font-semibold text-[clamp(36px,6vw,80px)] leading-[0.98] tracking-tightest text-text mb-3 text-balance max-w-4xl">
              {t({ en: "How the X recommendation algorithm actually works.", zh: "X 推荐算法实际如何运作。" })}
            </h1>
            <p className="font-display text-xl md:text-2xl text-muted leading-snug max-w-3xl">
              {t({
                en: "Synthesized from twitter/the-algorithm (March 2023) and xai-org/x-algorithm (May 2026). The pipeline is named; the prediction targets are explicit; the weights are partial.",
                zh: "综合自 twitter/the-algorithm（2023 年 3 月）与 xai-org/x-algorithm（2026 年 5 月）。管线已被命名；预测目标显式列出；权重仅有部分公开。",
              })}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <Reveal>
            <div className="micro text-green mb-3">{t({ en: "Pipeline · the four named components", zh: "管线 · 四个具名组件" })}</div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-4">
            {PIPELINE_STAGES.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.05}>
                <div className="border border-line bg-bg-2/40 p-6 h-full" style={{ borderTop: "2px solid rgba(95,222,158,0.7)" }}>
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-green">{s.num} · {s.codename}</span>
                  </div>
                  <div className="display font-semibold text-2xl text-text leading-tight mb-3">{t(s.title)}</div>
                  <p className="text-text-2 text-[15px] leading-relaxed">{t(s.body)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line/70 bg-bg-2/30">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <Reveal>
            <div className="micro text-cyan mb-3">{t({ en: "The fifteen prediction targets", zh: "十五项预测目标" })}</div>
            <p className="text-muted max-w-2xl text-[15px] leading-relaxed mb-5">
              {t({
                en: "Per candidate tweet, the Heavy Ranker outputs fifteen engagement probabilities. The combination function is learned, not hand-tuned, but the ordering of which probabilities matter most has held for a decade.",
                zh: "对每条候选推文，Heavy Ranker 输出 15 个互动概率。合成函数是被学出来的，不是人工调参的；但\"哪些概率最重要\" 的次序已稳定了十年。",
              })}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-px bg-line border border-line">
              {PREDICTIONS.map((p) => (
                <div key={p.id} className="bg-bg p-4">
                  <div className={`font-mono text-[12px] ${p.tone === "positive" ? "text-green" : p.tone === "negative" ? "text-coral" : "text-muted"}`}>
                    {p.en}
                  </div>
                  <div className={`font-mono text-[11px] mt-0.5 ${p.tone === "positive" ? "text-green/70" : p.tone === "negative" ? "text-coral/70" : "text-dim"}`}>
                    {p.zh}
                  </div>
                  <div className="micro text-dim mt-2">{p.tone}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <Reveal>
            <div className="micro text-amber mb-3">{t({ en: "Signal weights · 2023 historical values", zh: "信号权重 · 2023 历史值" })}</div>
            <p className="text-muted max-w-2xl text-[15px] leading-relaxed mb-5">
              {t({
                en: "These weights are from the March 2023 twitter/the-algorithm release. The May 2026 xai-org rewrite does not publish current values, so treat these as directional — the ranking order has held; the magnitudes have almost certainly shifted.",
                zh: "这些权重来自 2023 年 3 月 twitter/the-algorithm 版本。2026 年 5 月 xai-org 重写未公布当前值，请把它们当方向性参照——排序次序保持，量级则几乎可以确定已偏移。",
              })}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="border border-line">
              {SIGNALS.map((s) => {
                const color = s.kind === "negative" ? "text-coral" : s.kind === "media" ? "text-cyan" : s.kind === "neutral" ? "text-muted" : "text-green";
                return (
                  <div key={s.action} className="data-row">
                    <div className={`font-mono ${color} font-semibold`}>{s.weight}×</div>
                    <div>
                      <div className="text-text">{s.action} <span className="text-dim">· {s.zh}</span></div>
                      <div className="font-body text-[12.5px] text-muted leading-relaxed mt-0.5 max-w-3xl normal-case tracking-normal">{t(s.note)}</div>
                    </div>
                    <div className={`font-mono text-[10px] uppercase tracking-[0.16em] ${color}`}>{s.kind}</div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line/70 bg-bg-2/30">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <Reveal>
            <div className="micro text-green mb-3">{t({ en: "Doctrine", zh: "教义" })}</div>
          </Reveal>
          <div className="space-y-10 max-w-3xl">
            {ALGORITHM_DOCTRINE.map((s, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div>
                  <div className="micro text-dim mb-2">§ {String(i + 1).padStart(2, "0")}</div>
                  <h2 className="display font-semibold text-2xl md:text-3xl text-text leading-tight mb-3">{t(s.heading)}</h2>
                  <p className="text-text-2 text-[16.5px] leading-[1.78]">{t(s.body)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
