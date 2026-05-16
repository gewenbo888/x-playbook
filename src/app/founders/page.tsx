"use client";
import { useLang } from "@/lib/i18n";
import { FOUNDERS } from "@/data/founders";
import Reveal from "@/components/Reveal";

const TIER_COLOR: Record<string, string> = {
  icon: "text-amber",
  operator: "text-cyan",
  crypto: "text-green",
  rising: "text-coral",
};

export default function FoundersPage() {
  const { t } = useLang();
  return (
    <>
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 pt-12 pb-10 md:pt-16">
          <Reveal>
            <div className="micro text-amber mb-2">§ {t({ en: "Founder case studies", zh: "创始人案例" })}</div>
            <h1 className="display font-semibold text-[clamp(36px,6vw,80px)] leading-[0.98] tracking-tightest text-text mb-3 text-balance">
              {t({ en: "How tech and crypto founders actually build reach.", zh: "科技与加密创始人实际如何打开覆盖。" })}
            </h1>
            <p className="font-display text-xl md:text-2xl text-muted leading-snug max-w-3xl">
              {t({
                en: "Each profile reads the founder's distribution mechanic against the Heavy Ranker's prediction targets. The patterns are not transferable in isolation; they describe trade-offs that earned distribution at scale.",
                zh: "每份档案把该创始人的分发机制对照 Heavy Ranker 的预测目标来读。这些模式孤立看并不可移植；它们描述的是\"在规模上赢得分发\" 的权衡。",
              })}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <div className="space-y-12">
            {FOUNDERS.map((f, i) => {
              const tierColor = TIER_COLOR[f.tier] || "text-amber";
              return (
                <Reveal key={f.slug} delay={Math.min(i * 0.04, 0.36)}>
                  <div className="grid md:grid-cols-[200px_1fr] gap-8 items-start">
                    <div className="md:sticky md:top-24 md:self-start">
                      <div className={`micro mb-1 ${tierColor}`}>{f.tier}</div>
                      <div className="display font-semibold text-xl text-text leading-tight">{f.name}</div>
                      <div className="font-mono text-[10.5px] text-dim mt-1">{f.handle}</div>
                    </div>
                    <div className="max-w-3xl space-y-5">
                      <p className="text-text-2 text-[15.5px] leading-relaxed">{t(f.kernel)}</p>

                      <div>
                        <div className="micro text-amber mb-2">{t({ en: "Strategy", zh: "策略" })}</div>
                        <p className="text-text-2 text-[14.5px] leading-relaxed">{t(f.strategy)}</p>
                      </div>

                      <div className="border border-line bg-bg-2/40 p-4">
                        <div className="micro text-cyan mb-2">{t({ en: "Template", zh: "模板" })}</div>
                        <pre className="font-mono text-[12.5px] text-text-2 leading-relaxed whitespace-pre-wrap">{t(f.template)}</pre>
                      </div>
                    </div>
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
