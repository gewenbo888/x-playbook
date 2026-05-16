"use client";
import Link from "next/link";
import LangToggle from "./LangToggle";
import { useLang } from "@/lib/i18n";

export default function Header() {
  const { t } = useLang();
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-3 md:py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="relative inline-flex h-7 w-7 items-center justify-center">
            <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
              <g stroke="currentColor" strokeWidth="1.1" fill="none" className="text-green">
                <path d="M7 22 L13 14 L19 18 L25 8"/>
              </g>
              <g fill="currentColor" className="text-green">
                <circle cx="7"  cy="22" r="1.3"/>
                <circle cx="13" cy="14" r="1.3"/>
                <circle cx="19" cy="18" r="1.3"/>
                <circle cx="25" cy="8"  r="1.3"/>
              </g>
              <g stroke="currentColor" strokeWidth="0.5" opacity=".6" fill="none" className="text-amber">
                <line x1="3" y1="26" x2="29" y2="26"/>
              </g>
            </svg>
          </span>
          <div className="leading-tight">
            <div className="display text-[18px] md:text-[20px] tracking-tightest text-text font-semibold">
              {t({ en: "The X Playbook", zh: "X 发布手册" })}
            </div>
            <div className="micro text-dim">
              {t({ en: "Algorithm-aware · bilingual archive", zh: "对齐算法 · 双语档案" })}
            </div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <Link href="/algorithm"     className="hover:text-green transition-colors">{t({ en: "Algorithm", zh: "算法" })}</Link>
          <Link href="/patterns"      className="hover:text-green transition-colors">{t({ en: "Patterns", zh: "模式" })}</Link>
          <Link href="/timing"        className="hover:text-green transition-colors">{t({ en: "Timing", zh: "时机" })}</Link>
          <Link href="/anti-patterns" className="hover:text-coral transition-colors">{t({ en: "Anti-patterns", zh: "反模式" })}</Link>
          <Link href="/founders"      className="hover:text-amber transition-colors">{t({ en: "Founders", zh: "创始人" })}</Link>
          <Link href="/checklist"     className="hover:text-cyan transition-colors">{t({ en: "Checklist", zh: "检查表" })}</Link>
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}
