// /tarot — 塔羅牌入門 hub (indexable). Links out to every topic cluster.
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ContentShell, FaqList, PageHeader, Panel, ReadingCta, Section, faqJsonLd } from "@/components/content/ContentShell";
import { jsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "塔羅牌入門｜塔羅是什麼・大阿卡納・正逆位怎樣看",
  description:
    "塔羅牌是什麼？78 張牌怎樣分類、大阿卡納與小阿卡納的分別、正位逆位怎樣看，以及感情、事業、財運、未來等塔羅主題指南。",
  alternates: { canonical: "/tarot" },
};

const CLUSTERS = [
  { href: "/tarot-card-meaning", title: "塔羅牌意思", text: "22 張大牌的正逆位、感情、事業、財運與 Yes/No 解釋。" },
  { href: "/tarot-reading", title: "塔羅占卜怎樣做", text: "由問問題、抽牌到解讀的完整步驟。" },
  { href: "/love-tarot", title: "感情塔羅", text: "曖昧、復合、關係未來。" },
  { href: "/career-tarot", title: "事業塔羅", text: "轉工、升職、創業時機。" },
  { href: "/money-tarot", title: "財運塔羅", text: "金錢走勢、風險與理財節奏。" },
  { href: "/future-tarot", title: "未來運勢塔羅", text: "看趨勢，不是看宿命。" },
  { href: "/yes-no-tarot", title: "Yes/No 塔羅", text: "是非題對照表與問法。" },
  { href: "/ai-tarot", title: "AI 塔羅", text: "AI 塔羅如何運作，和聊天機械人有何不同。" },
];

const FAQ = [
  {
    q: "塔羅牌一共有幾多張？",
    a: "一副標準塔羅有 78 張：22 張大阿卡納（Major Arcana）代表人生的重要課題，56 張小阿卡納（Minor Arcana）分為權杖、聖杯、寶劍、錢幣四組，描述日常的具體情況。",
  },
  {
    q: "塔羅是迷信嗎？",
    a: "塔羅更適合被理解為一套象徵語言與反思工具：牌面提供角度，幫你整理思緒、看見忽略了的部分。它不能代替你作決定，也不能取代專業意見。",
  },
  {
    q: "新手可以自己占卜嗎？",
    a: "可以。由三張牌（過去・現在・未來）開始最容易上手；先熟悉 22 張大牌的意思，再慢慢加入小阿卡納。",
  },
  {
    q: "塔羅安卡用哪一套牌？",
    a: "目前使用經典偉特（Rider–Waite–Smith，1909 年版）圖像的 22 張大阿卡納，每次抽牌會隨機出現正位或逆位，同一次占卜不會重複抽到同一張牌。",
  },
];

export default function TarotHubPage() {
  return (
    <ContentShell crumbs={[{ name: "塔羅牌入門", href: "/tarot" }]}>
      <PageHeader
        eyebrow="Tarot Guide"
        title="塔羅牌入門：塔羅是什麼？怎樣看懂一副牌？"
        intro={
          <p>
            塔羅是一套用圖像說故事的牌。每張牌代表一種人生處境或心理狀態；
            把它們放在牌陣的不同位置，就能從不同角度看同一個問題。
          </p>
        }
      />

      <Section title="大阿卡納與小阿卡納">
        <div className="grid gap-3 sm:grid-cols-2">
          <Panel>
            <p className="font-semibold text-secondary">大阿卡納（22 張）</p>
            <p className="mt-1 text-sm">由愚者（0）到世界（21），描述人生重大轉折與內在課題，例如戀人、死神、高塔。</p>
          </Panel>
          <Panel>
            <p className="font-semibold text-secondary">小阿卡納（56 張）</p>
            <p className="mt-1 text-sm">權杖（行動）、聖杯（情感）、寶劍（思想）、錢幣（物質），描述日常的具體事件與互動。</p>
          </Panel>
        </div>
      </Section>

      <Section title="正位與逆位">
        <p>
          牌面朝上為正位，倒轉為逆位。逆位不等於「壞」：它多代表能量受阻、過度、內化，或需要調整方向。
          例如逆位的太陽不是「不快樂」，而是快樂被延遲或你暫時看不見它。
        </p>
      </Section>

      <Section title="塔羅主題指南">
        <div className="grid gap-3 sm:grid-cols-2">
          {CLUSTERS.map((c) => (
            <Link key={c.href} href={c.href} className="rounded-2xl border border-secondary/15 bg-surface-container-low/60 p-4 hover:border-secondary/40">
              <p className="font-semibold text-secondary">{c.title}</p>
              <p className="mt-1 text-sm text-on-surface-variant">{c.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      <ReadingCta />

      <Section title="塔羅入門常見問題">
        <FaqList items={FAQ} />
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(FAQ)) }} />
    </ContentShell>
  );
}
