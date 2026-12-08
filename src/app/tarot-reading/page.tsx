// /tarot-reading — 塔羅占卜步驟 guide (indexable, how-to intent).
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ContentShell, FaqList, PageHeader, Panel, ReadingCta, Section, faqJsonLd } from "@/components/content/ContentShell";
import { jsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "塔羅占卜怎樣做？由問問題到解讀的 5 個步驟",
  description:
    "第一次塔羅占卜？教你怎樣問一個好問題、三張牌陣怎樣排、正逆位怎樣讀，以及看完解讀後應該做什麼。",
  alternates: { canonical: "/tarot-reading" },
};

const STEPS = [
  { title: "1. 先想清楚你想知道什麼", text: "把問題寫成一句具體的話，例如「我應該在今年內轉工嗎？」，而不是「我的人生會好嗎？」。" },
  { title: "2. 選擇主題", text: "感情、事業、財運或人生方向。主題會影響解讀的角度與語氣。" },
  { title: "3. 專注地抽三張牌", text: "依次抽出過去、現在、未來三個位置。同一次占卜不會重複抽到同一張牌，每張都可能是正位或逆位。" },
  { title: "4. 先看結論，再看故事線", text: "好的解讀會先直接回答你的問題，再把三張牌串成一條故事線，解釋答案從何而來。" },
  { title: "5. 把建議變成一個小行動", text: "解讀最有價值的部分是「下一步」。選一件在一星期內做得到的事，用現實去驗證。" },
];

const MISTAKES = [
  "短時間內重複問同一條問題，直到得到想要的答案",
  "只問別人會怎樣，而不問自己可以怎樣",
  "把未來位當成必然發生的事",
  "抽到逆位就認定是壞消息",
];

const FAQ = [
  {
    q: "一次塔羅占卜要多久？",
    a: "在塔羅安卡，寫好問題後抽牌只需一分鐘，AI 解讀大約十多秒生成。更重要的是之後花幾分鐘消化內容。",
  },
  {
    q: "三張牌陣適合什麼問題？",
    a: "幾乎所有單一問題都適合：它能同時呈現原因（過去）、現況（現在）與趨勢（未來），是最常用、也最容易理解的牌陣。",
  },
  {
    q: "占卜前需要做什麼準備？",
    a: "找一個不被打擾的時間，把問題寫清楚，專注地想著它再抽牌。心情很激動時，可以先等自己冷靜一點。",
  },
];

export default function TarotReadingGuidePage() {
  return (
    <ContentShell crumbs={[{ name: "塔羅占卜怎樣做", href: "/tarot-reading" }]}>
      <PageHeader
        eyebrow="How a Reading Works"
        title="塔羅占卜怎樣做？5 個步驟看懂一次占卜"
        intro={<p>一次有用的塔羅占卜，關鍵不在於牌有多神秘，而在於問題問得好、解讀讀得懂、建議做得到。</p>}
      />

      <Section title="塔羅占卜的 5 個步驟">
        <div className="grid gap-3">
          {STEPS.map((s) => (
            <Panel key={s.title}>
              <p className="font-semibold text-secondary">{s.title}</p>
              <p className="mt-1 text-sm">{s.text}</p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section title="新手最常犯的 4 個錯誤">
        <ul className="list-disc pl-5 space-y-1.5">
          {MISTAKES.map((m) => <li key={m}>{m}</li>)}
        </ul>
      </Section>

      <Section title="下一步">
        <p>
          想先了解牌義，可以看 <Link href="/tarot-card-meaning" className="text-secondary hover:underline">塔羅牌意思</Link>；
          想知道 AI 解讀如何運作，可以看 <Link href="/ai-tarot" className="text-secondary hover:underline">AI 塔羅</Link>；
          準備好了，就直接開始一次 <Link href="/free-tarot-reading" className="text-secondary hover:underline">免費塔羅占卜</Link>。
        </p>
      </Section>

      <ReadingCta />

      <Section title="常見問題">
        <FaqList items={FAQ} />
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(FAQ)) }} />
    </ContentShell>
  );
}
