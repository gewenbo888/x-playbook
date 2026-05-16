"use client";
import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { CHECKLIST } from "@/data/timing";
import Reveal from "@/components/Reveal";

export default function ChecklistPage() {
  const { t } = useLang();
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const groups = useMemo(() => {
    const seen = new Map<string, typeof CHECKLIST>();
    CHECKLIST.forEach((it) => {
      const key = it.group.en;
      if (!seen.has(key)) seen.set(key, []);
      seen.get(key)!.push(it);
    });
    return Array.from(seen.entries()).map(([_, items]) => ({
      group: items[0].group,
      items,
    }));
  }, []);

  const done = Object.values(checked).filter(Boolean).length;

  return (
    <>
      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 pt-12 pb-10 md:pt-16">
          <Reveal>
            <div className="micro text-cyan mb-2">§ {t({ en: "Pre-post checklist", zh: "发布前检查表" })}</div>
            <h1 className="display font-semibold text-[clamp(36px,6vw,80px)] leading-[0.98] tracking-tightest text-text mb-3 text-balance">
              {t({ en: "Eighteen things to verify, four phases.", zh: "十八件事，分四阶段。" })}
            </h1>
            <p className="font-display text-xl md:text-2xl text-muted leading-snug max-w-3xl">
              {t({
                en: "The entire playbook compressed into one operational artifact. Toggle items as you go; the state lives only in this tab.",
                zh: "把整本手册压缩为一件可操作的器物。边做边勾选；勾选状态只存在于当前标签页。",
              })}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 flex items-center gap-4">
              <div className="font-mono text-[12px] text-cyan">
                {done} / {CHECKLIST.length} {t({ en: "checked", zh: "已完成" })}
              </div>
              <button
                onClick={() => setChecked({})}
                className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-dim hover:text-coral transition-colors"
              >
                {t({ en: "Reset", zh: "重置" })}
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16 space-y-10">
          {groups.map((g, gi) => {
            const groupDone = g.items.filter((it) => checked[it.id]).length;
            return (
              <Reveal key={gi} delay={gi * 0.05}>
                <div className="grid md:grid-cols-[260px_1fr] gap-8">
                  <div className="md:sticky md:top-24 md:self-start">
                    <div className="display font-semibold text-xl text-text leading-tight">{t(g.group)}</div>
                    <div className="font-mono text-[10.5px] text-dim mt-1">
                      {groupDone} / {g.items.length}
                    </div>
                  </div>
                  <ul className="space-y-2 max-w-3xl">
                    {g.items.map((it) => {
                      const on = !!checked[it.id];
                      return (
                        <li key={it.id}>
                          <label className={`group flex items-start gap-3 cursor-pointer p-3 border ${on ? "border-green/40 bg-green/5" : "border-line bg-bg-2/30"} hover:border-line-2 transition-colors`}>
                            <input
                              type="checkbox"
                              className="sr-only"
                              checked={on}
                              onChange={(e) => setChecked((c) => ({ ...c, [it.id]: e.target.checked }))}
                            />
                            <span className={`mt-1 inline-flex h-4 w-4 items-center justify-center border ${on ? "border-green bg-green text-bg" : "border-line-2 bg-bg"}`}>
                              {on && <span className="font-mono text-[10px] leading-none">✓</span>}
                            </span>
                            <span className={`text-[14.5px] leading-relaxed ${on ? "text-text-2 line-through opacity-70" : "text-text"}`}>
                              {t(it.text)}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
