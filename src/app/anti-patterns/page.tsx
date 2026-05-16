"use client";
import { useLang } from "@/lib/i18n";
import { ANTI_PATTERNS } from "@/data/anti-patterns";
import Reveal from "@/components/Reveal";

export default function AntiPatternsPage() {
  const { t } = useLang();
  return (
    <>
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 pt-12 pb-10 md:pt-16">
          <Reveal>
            <div className="micro text-coral mb-2 flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-coral animate-pulse-soft" />
              § {t({ en: "Anti-patterns · reach killers", zh: "反模式 · 覆盖杀手" })}
            </div>
            <h1 className="display font-semibold text-[clamp(36px,6vw,80px)] leading-[0.98] tracking-tightest text-text mb-3 text-balance">
              {t({ en: "Ten patterns that quietly tank your account.", zh: "十种悄悄拖垮你账号的模式。" })}
            </h1>
            <p className="font-display text-xl md:text-2xl text-muted leading-snug max-w-3xl">
              {t({
                en: "Each anti-pattern is ranked by directional cost to reach. Most are not visible until you have accumulated weeks of them — which is why they tank accounts that look identical to high-performing ones from the outside.",
                zh: "每个反模式按对覆盖的方向性代价排列。多数在累积数周之前并不可见——这就是为什么它们能拖垮那些从外部看起来与高表现账号毫无差别的账户。",
              })}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <div className="space-y-4">
            {ANTI_PATTERNS.map((a, i) => (
              <Reveal key={a.slug} delay={Math.min(i * 0.03, 0.27)}>
                <div className="border border-line bg-bg-2/40 p-6 grid md:grid-cols-[110px_1fr_auto] gap-5 items-baseline" style={{ borderLeft: "2px solid rgba(255,122,107,0.75)" }}>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-coral mb-1">⚠ {String(i + 1).padStart(2, "0")}</div>
                    <div className="font-mono text-[10.5px] text-coral/80">{a.cost}</div>
                  </div>
                  <div>
                    <h2 className="display font-semibold text-xl md:text-2xl text-text leading-tight mb-2">{t(a.title)}</h2>
                    <p className="text-text-2 text-[14.5px] leading-relaxed max-w-3xl">{t(a.note)}</p>
                  </div>
                  <div className="hidden md:block font-mono text-[10.5px] text-dim self-start">#{a.slug}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
