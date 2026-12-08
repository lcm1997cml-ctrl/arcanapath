// /free-tarot-reading — 免費塔羅占卜 landing page (indexable, transactional intent).
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ContentShell, FaqList, PageHeader, Panel, ReadingCta, Section, faqJsonLd } from "@/components/content/ContentShell";
import { jsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "免費塔羅占卜｜無需註冊・三張牌即時AI解讀",
  description:
    "免費塔羅占卜：無需註冊，輸入問題、親手抽三張牌（含正逆位），即時獲得針對你問題的 AI 塔羅解讀。了解免費解讀包含什麼、完整報告有何不同。",
  alternates: { canonical: "/free-tarot-reading" },
};

const FAQ = [
  {
    q: "真的免費嗎？需要信用卡嗎？",
    a: "首次占卜免費，無需註冊，亦不需要信用卡。免費解讀包含直接結論、整體解讀、三張牌逐張解讀與下一步建議。",
  },
  {
    q: "免費解讀和完整報告有什麼分別？",
    a: "完整報告額外包含深層心理拆解、局勢背後的真相、五步行動建議、短中長期時間線與延伸問答。是否需要，看完免費部分再決定即可。",
  },
  {
    q: "免費次數用完後怎樣？",
    a: "可以留下 email 獲得額外免費次數，或選擇單次 HK$19、三次 HK$39、30 日無限 HK$88 的完整解讀方案。",
  },
  {
    q: "我的問題會被公開嗎？",
    a: "不會主動公開。你的占卜結果頁不會被搜尋引擎收錄；只有你自己按「分享」時，拿到連結的人才能看到分享頁內容。",
  },
];

export default function FreeTarotReadingPage() {
  return (
    <ContentShell crumbs={[{ name: "免費塔羅占卜", href: "/free-tarot-reading" }]}>
      <PageHeader
        eyebrow="Free Tarot Reading"
        title="免費塔羅占卜：無需註冊，三張牌即時解讀"
        intro={<p>有心事想問？不用登記、不用付款，寫下你的問題，親手抽三張牌，安卡會針對你的處境直接回答。</p>}
      />

      <Section title="免費解讀包含什麼？">
        <div className="grid gap-3 sm:grid-cols-2">
          <Panel><p className="font-semibold text-secondary">直接結論</p><p className="mt-1 text-sm">先回答你的問題，不兜圈。</p></Panel>
          <Panel><p className="font-semibold text-secondary">三張牌逐張解讀</p><p className="mt-1 text-sm">過去・現在・未來，含正逆位。</p></Panel>
          <Panel><p className="font-semibold text-secondary">整體故事線</p><p className="mt-1 text-sm">三張牌如何連起來回應你的處境。</p></Panel>
          <Panel><p className="font-semibold text-secondary">下一步建議</p><p className="mt-1 text-sm">具體、可以馬上做的一步。</p></Panel>
        </div>
      </Section>

      <Section title="三步開始">
        <ol className="list-decimal pl-5 space-y-1.5">
          <li>選擇主題：感情、事業、財運或人生。</li>
          <li>寫下你的問題（越具體越好）。</li>
          <li>專注地抽三張牌，等待解讀。</li>
        </ol>
        <p className="text-sm">
          不知道怎樣問？可以先看 <Link href="/tarot-reading" className="text-secondary hover:underline">塔羅占卜步驟</Link>，
          或按主題參考 <Link href="/love-tarot" className="text-secondary hover:underline">感情</Link>、
          <Link href="/career-tarot" className="text-secondary hover:underline">事業</Link>、
          <Link href="/money-tarot" className="text-secondary hover:underline">財運</Link> 的常見問題。
        </p>
      </Section>

      <ReadingCta title="現在就免費占卜一次" />

      <Section title="免費塔羅常見問題">
        <FaqList items={FAQ} />
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(FAQ)) }} />
    </ContentShell>
  );
}
