"use client";
import { useLang } from "@/lib/i18n";
import { PATTERNS } from "@/data/patterns";
import Reveal from "@/components/Reveal";

const KIND_COLOR: Record<string, string> = {
  hook: "text-green",
  structure: "text-cyan",
  thread: "text-amber",
  viral: "text-coral",
  format: "text-cyan-2",
};

export default function PatternsPage() {
  const { t } = useLang();
  return (
    <>
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 pt-12 pb-10 md:pt-16">
          <Reveal>
            <div className="micro text-green mb-2">§ {t({ en: "Patterns", zh: "模式" })}</div>
            <h1 className="display font-semibold text-[clamp(36px,6vw,80px)] leading-[0.98] tracking-tightest text-text mb-3 text-balance">
              {t({ en: "Eight structures the ranker rewards.", zh: "排序器奖赏的八种结构。" })}
            </h1>
            <p className="font-display text-xl md:text-2xl text-muted leading-snug max-w-3xl">
              {t({
                en: "Each pattern is paired with a worked example, the bad-version-for-contrast, and a one-paragraph explanation of which Heavy Ranker probabilities it pushes.",
                zh: "每种模式都配有一份可用例子、一份用作对照的失败版本，以及一段对其推升哪些 Heavy Ranker 概率的解释。",
              })}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <div className="space-y-12">
            {PATTERNS.map((p, i) => (
              <Reveal key={p.slug} delay={Math.min(i * 0.04, 0.32)}>
                <div id={p.slug} className="grid md:grid-cols-[200px_1fr] gap-8 items-start scroll-mt-24">
                  <div className="md:sticky md:top-24 md:self-start">
                    <div className={`micro mb-1 ${KIND_COLOR[p.kind] || "text-green"}`}>{p.kind}</div>
                    <div className="font-mono text-[10.5px] text-dim">#{p.slug}</div>
                  </div>
                  <div className="max-w-3xl space-y-5">
                    <div>
                      <h2 className="display font-semibold text-2xl md:text-3xl text-text leading-tight mb-2">{t(p.title)}</h2>
                      <p className="font-display italic text-[17px] text-muted leading-snug">{t(p.subtitle)}</p>
                    </div>

                    <p className="text-text-2 text-[15.5px] leading-relaxed">{t(p.kernel)}</p>

                    <div className="border border-line bg-bg-2/40 p-4">
                      <div className="micro text-amber mb-2">{t({ en: "Example", zh: "示例" })}</div>
                      <pre className="font-mono text-[12.5px] text-text-2 leading-relaxed whitespace-pre-wrap">{t(p.example)}</pre>
                    </div>

                    <div className="border-l-2 border-green/60 pl-4">
                      <div className="micro text-green mb-1">{t({ en: "Why it works", zh: "为何起作用" })}</div>
                      <p className="text-muted text-[14.5px] leading-relaxed">{t(p.why)}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
