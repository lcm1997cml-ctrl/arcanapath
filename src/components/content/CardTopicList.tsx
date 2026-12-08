// src/components/content/CardTopicList.tsx — server component listing major
// arcana cards with one topic field (career / money / future / yes-no).
import React from "react";
import Link from "next/link";
import { CARD_CONTENT, type CardContent } from "@/lib/tarot/cardContent";
import { getCardById } from "@/lib/tarot/utils";

type Field = "career" | "money" | "future" | "yesNo";

function textFor(c: CardContent, field: Field): string {
  if (field === "yesNo") return c.yesNo.why;
  return c[field];
}

export function CardTopicList({ field, ids }: { field: Field; ids?: number[] }) {
  const items = ids ? CARD_CONTENT.filter((c) => ids.includes(c.id)) : CARD_CONTENT;
  return (
    <ul className="divide-y divide-secondary/10 rounded-2xl border border-secondary/15 bg-surface-container-low/60">
      {items.map((c) => {
        const card = getCardById(c.id);
        if (!card) return null;
        return (
          <li key={c.slug} className="p-4">
            <Link href={`/tarot/cards/${c.slug}`} className="font-semibold text-secondary hover:underline">
              {card.name_zh}（{card.name}）
            </Link>
            {field === "yesNo" ? (
              <span className="ml-2 rounded-full border border-secondary/30 px-2 py-0.5 text-xs text-secondary">{c.yesNo.answer}</span>
            ) : null}
            <p className="mt-1.5 text-[15px] leading-relaxed text-on-surface-variant">{textFor(c, field)}</p>
          </li>
        );
      })}
    </ul>
  );
}

export function TopicLinks({ current }: { current?: string }) {
  const links = [
    { href: "/love-tarot", label: "感情塔羅" },
    { href: "/career-tarot", label: "事業塔羅" },
    { href: "/money-tarot", label: "財運塔羅" },
    { href: "/future-tarot", label: "未來運勢塔羅" },
    { href: "/yes-no-tarot", label: "Yes/No 塔羅" },
    { href: "/tarot-card-meaning", label: "塔羅牌意思" },
  ].filter((l) => l.href !== current);
  return (
    <p className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm">
      <span className="text-on-surface-variant/70">其他主題：</span>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="text-secondary hover:underline">{l.label}</Link>
      ))}
    </p>
  );
}
