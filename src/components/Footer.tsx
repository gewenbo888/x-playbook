"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line/70 mt-20 relative">
      <div className="mx-auto max-w-[1500px] px-6 py-14 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
        <div className="col-span-2 md:col-span-2 space-y-3">
          <div className="display font-semibold text-xl text-text">{t({ en: "The X Playbook", zh: "X 发布手册" })}</div>
          <p className="text-muted leading-relaxed max-w-md text-[14px]">
            {t({
              en: "An operator's playbook for how the X recommendation algorithm actually works — synthesized from the March 2023 open-source release, public engineering posts, and 2023–2026 behavior change. Bilingual. Independent.",
              zh: "一份运营者手册——X 推荐算法实际如何运作。综合自 2023 年 3 月的开源代码、公开的工程帖子，以及 2023–2026 年的行为变化。双语。独立。",
            })}
          </p>
        </div>
        <div className="space-y-2">
          <h5 className="micro text-dim">{t({ en: "Mechanics", zh: "机制" })}</h5>
          <ul className="space-y-1">
            <li><Link href="/algorithm"     className="text-text hover:text-green transition-colors">{t({ en: "Algorithm", zh: "算法" })}</Link></li>
            <li><Link href="/timing"        className="text-text hover:text-green transition-colors">{t({ en: "Timing", zh: "时机" })}</Link></li>
          </ul>
        </div>
        <div className="space-y-2">
          <h5 className="micro text-dim">{t({ en: "Craft", zh: "技艺" })}</h5>
          <ul className="space-y-1">
            <li><Link href="/patterns"      className="text-text hover:text-green transition-colors">{t({ en: "Patterns", zh: "模式" })}</Link></li>
            <li><Link href="/anti-patterns" className="text-text hover:text-coral transition-colors">{t({ en: "Anti-patterns", zh: "反模式" })}</Link></li>
            <li><Link href="/founders"      className="text-text hover:text-amber transition-colors">{t({ en: "Founders", zh: "创始人" })}</Link></li>
            <li><Link href="/checklist"     className="text-text hover:text-cyan transition-colors">{t({ en: "Checklist", zh: "检查表" })}</Link></li>
          </ul>
        </div>
        <div className="space-y-2">
          <h5 className="micro text-dim">{t({ en: "Series", zh: "系列" })}</h5>
          <ul className="space-y-1">
            <li><a href="https://psyverse.fun" className="text-text hover:text-green transition-colors">psyverse.fun</a></li>
            <li><a href="https://psyverse.fun/atlas.html" className="text-text hover:text-green transition-colors">{t({ en: "Atlas", zh: "图册" })}</a></li>
            <li><a href="https://psyverse.fun/pay?src=x-playbook&sku=master" target="_blank" rel="noopener noreferrer" className="text-text hover:text-green transition-colors">{t({ en: "Reality Sovereignty", zh: "《现实主权》自贩机" })}</a></li>
            <li><a href="https://psyverse.fun/pay?src=x-playbook&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="text-text hover:text-green transition-colors">{t({ en: "128 AI Kits ($59)", zh: "128 套源码 ($59)" })}</a></li>
            <li><a href="https://sovereign-ai.psyverse.fun/?src=x-playbook" target="_blank" rel="noopener noreferrer" className="text-text hover:text-green transition-colors">{t({ en: "130 Live x402 APIs", zh: "130 款 x402 总站" })}</a></li>
            <li><a href="https://psyverse.fun/payment?src=x-playbook" target="_blank" rel="noopener noreferrer" className="text-text hover:text-green transition-colors">{t({ en: "Settlement", zh: "统一收款" })}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-dim">
          <span>{t({ en: "v01 · 2026", zh: "v01 · 2026" })}</span>
          <span>{t({ en: "Algorithm-aware · operator-grade", zh: "对齐算法 · 操作者级别" })}</span>
          <span>{t({ en: "Bilingual EN · 中文", zh: "双语 EN · 中文" })}</span>
        </div>
      </div>
    </footer>
  );
}
