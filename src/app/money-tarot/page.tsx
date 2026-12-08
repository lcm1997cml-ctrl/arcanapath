// /money-tarot — 財運塔羅 landing page (indexable, original content).
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ContentShell, FaqList, PageHeader, Panel, ReadingCta, Section, faqJsonLd } from "@/components/content/ContentShell";
import { CardTopicList, TopicLinks } from "@/components/content/CardTopicList";
import { jsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "財運塔羅占卜｜正財・偏財・理財方向（免費AI解讀）",
  description:
    "近期財運如何？收入會增加嗎？用財運塔羅三張牌看清金錢走勢、風險與理財節奏，並附 22 張大牌在財運上的意思。塔羅不構成投資建議。",
  alternates: { canonical: "/money-tarot" },
};

const QUESTIONS = [
  "我近期的財運如何？",
  "我的收入在未來半年會增加嗎？",
  "我在金錢上最大的盲點是什麼？",
  "我應該怎樣調整理財節奏？",
  "這門副業值得投入時間嗎？",
  "我為什麼總是存不到錢？",
];

const FAQ = [
  {
    q: "財運塔羅可以告訴我買哪隻股票嗎？",
    a: "不可以，也不應該。塔羅不能預測市場，亦不構成任何投資建議。它較適合用來檢視你對金錢的態度、風險意識與目前的財務節奏；重大財務決定請諮詢持牌專業人士。",
  },
  {
    q: "正財和偏財有什麼分別？",
    a: "正財指工作收入、穩定累積的錢；偏財指投資、意外收入或額外機會。財運塔羅會嘗試分辨你目前較適合穩守正財，還是有空間謹慎探索偏財。",
  },
  {
    q: "抽到財運不好的牌怎麼辦？",
    a: "不利的牌通常是提醒：可能有資金漏洞、過度樂觀或衝動消費。把它當作調整的訊號——先止蝕、做預算、延後高風險決定。",
  },
  {
    q: "哪些牌代表財運較好？",
    a: "常見的正面財運牌包括皇帝（穩定）、太陽（順利）、命運之輪（轉機）與世界（完成）；但仍要看正逆位與牌位，整體判斷。",
  },
];

export default function MoneyTarotPage() {
  return (
    <ContentShell crumbs={[{ name: "財運塔羅", href: "/money-tarot" }]}>
      <PageHeader
        eyebrow="Money Tarot"
        title="財運塔羅占卜：金錢走勢、風險與理財方向"
        intro={
          <p>
            財運塔羅不是教你「幾時發達」，而是幫你看清自己與金錢的關係：
            錢從哪裡來、從哪裡漏走、現在應該進取還是保守。
          </p>
        }
      />

      <Panel className="mt-6">
        <p className="text-sm">
          ⚠️ 重要提示：塔羅解讀只作自我反思參考，<strong className="text-on-surface">不構成投資、借貸或任何財務建議</strong>。
          涉及投資、借貸或大額支出時，請諮詢持牌專業人士。
        </p>
      </Panel>

      <Section title="財運塔羅看什麼？">
        <div className="grid gap-3 sm:grid-cols-3">
          <Panel><p className="font-semibold text-secondary">整體走勢</p><p className="mt-1 text-sm">近期收入與支出的節奏，是累積期、壓力期還是轉機期。</p></Panel>
          <Panel><p className="font-semibold text-secondary">風險與盲點</p><p className="mt-1 text-sm">過度樂觀、衝動消費、資金漏洞，或因恐懼而錯過機會。</p></Panel>
          <Panel><p className="font-semibold text-secondary">理財節奏</p><p className="mt-1 text-sm">現在適合守、適合調整，還是可以小步嘗試新收入來源。</p></Panel>
        </div>
      </Section>

      <Section title="常見財運問題（點擊直接占卜）">
        <ul className="grid gap-2 sm:grid-cols-2">
          {QUESTIONS.map((q) => (
            <li key={q}>
              <Link href={`/reading?topic=wealth&q=${encodeURIComponent(q)}`} className="text-sm text-secondary hover:underline">{q}</Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="22 張大牌在財運上的意思">
        <p>以下是每張大牌在金錢與財運上的重點；點擊牌名查看完整正逆位解釋。</p>
        <CardTopicList field="money" />
      </Section>

      <ReadingCta
        title="看清你目前的財務節奏"
        text="寫下你關心的金錢問題，親手抽牌，安卡會以謹慎、務實的角度分析走勢與風險。首次免費。"
        href="/reading?topic=wealth"
        label="免費財運塔羅占卜"
      />

      <Section title="財運塔羅常見問題">
        <FaqList items={FAQ} />
      </Section>
      <TopicLinks current="/money-tarot" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(FAQ)) }} />
    </ContentShell>
  );
}
