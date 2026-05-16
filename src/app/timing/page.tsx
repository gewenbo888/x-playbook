"use client";
import { useLang } from "@/lib/i18n";
import { TIMING_WINDOWS, VELOCITY_NOTES } from "@/data/timing";
import Reveal from "@/components/Reveal";

export default function TimingPage() {
  const { t } = useLang();
  return (
    <>
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 pt-12 pb-10 md:pt-16">
          <Reveal>
            <div className="micro text-cyan mb-2">§ {t({ en: "Timing & velocity", zh: "时机与速度" })}</div>
            <h1 className="display font-semibold text-[clamp(36px,6vw,80px)] leading-[0.98] tracking-tightest text-text mb-3 text-balance">
              {t({ en: "First 15 minutes decide the next 48 hours.", zh: "前 15 分钟决定接下来的 48 小时。" })}
            </h1>
            <p className="font-display text-xl md:text-2xl text-muted leading-snug max-w-3xl">
              {t({
                en: "Engagement velocity in the opening window is the single largest variable in whether a post escapes your follower graph. Timing matters; velocity matters more.",
                zh: "开局窗口的互动速度，是\"一条推文能否冲出你的关注图\" 的最大单一变量。时机重要；速度更重要。",
              })}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <Reveal>
            <div className="micro text-cyan mb-3">{t({ en: "Velocity windows · what the ranker does, when", zh: "速度窗口 · 排序器何时做什么" })}</div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-4">
            {VELOCITY_NOTES.map((v, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="border border-line bg-bg-2/40 p-5 h-full" style={{ borderTop: "2px solid rgba(126,181,237,0.7)" }}>
                  <h3 className="display font-semibold text-xl text-cyan-2 leading-tight mb-2">{t(v.title)}</h3>
                  <p className="text-text-2 text-[14.5px] leading-relaxed">{t(v.body)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line/70 bg-bg-2/30">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <Reveal>
            <div className="micro text-amber mb-3">{t({ en: "Posting windows · directional", zh: "发布窗口 · 方向性参考" })}</div>
          </Reveal>
          <div className="border border-line">
            {TIMING_WINDOWS.map((w, i) => {
              const isAvoid = w.window.startsWith("AVOID");
              return (
                <Reveal key={i} delay={i * 0.04}>
                  <div className="data-row" style={{ gridTemplateColumns: "260px 1fr auto" }}>
                    <div className={`font-mono ${isAvoid ? "text-coral" : "text-amber"} font-semibold`}>{w.window}</div>
                    <div>
                      <div className={isAvoid ? "text-coral" : "text-text"}>{t(w.audience)}</div>
                      <div className="font-body text-[12.5px] text-muted leading-relaxed mt-0.5 max-w-3xl normal-case tracking-normal">{t(w.why)}</div>
                    </div>
                    <div className={`font-mono text-[10px] uppercase tracking-[0.16em] ${isAvoid ? "text-coral" : "text-amber"}`}>{isAvoid ? "avoid" : "post"}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
