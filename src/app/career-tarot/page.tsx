// /career-tarot — 事業塔羅 landing page (indexable, original content).
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ContentShell, FaqList, PageHeader, Panel, ReadingCta, Section, faqJsonLd } from "@/components/content/ContentShell";
import { CardTopicList, TopicLinks } from "@/components/content/CardTopicList";
import { jsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "事業塔羅占卜｜轉工・升職・創業時機（免費AI解讀）",
  description:
    "應該轉工還是留下？升職機會幾時來？用事業塔羅三張牌（過去・現在・未來）看清工作現況、阻力與時機，並附 22 張大牌在事業上的意思。",
  alternates: { canonical: "/career-tarot" },
};

const QUESTIONS = [
  "我應該轉工還是繼續留在現在的公司？",
  "這份新工作 offer 值得接受嗎？",
  "我未來三個月的事業發展如何？",
  "我和上司的關係卡在哪裡？",
  "現在是創業的好時機嗎？",
  "我為什麼一直升不到職？",
];

const FAQ = [
  {
    q: "事業塔羅可以告訴我應否辭職嗎？",
    a: "塔羅可以幫你看清現況的拉扯、阻力來自哪裡，以及行動與不行動各自的代價；但辭職涉及收入與生活，最終決定應結合你的財務狀況與實際機會。",
  },
  {
    q: "事業問題怎樣問最準？",
    a: "把問題聚焦在一個決定上，例如「我應該接受 A 公司的 offer 嗎？」，比「我的事業會好嗎？」更容易得到具體方向。",
  },
  {
    q: "抽到高塔或死神是不是代表會失業？",
    a: "不一定。高塔多代表原有結構被打破，死神代表一個階段結束；在事業上常見的意思是轉型、部門變動或你需要放下不再適合的工作方式。",
  },
  {
    q: "事業塔羅多久問一次較合適？",
    a: "同一個決定建議相隔至少兩至四星期，或在情況有新變化時再問，避免因焦慮而重複抽牌。",
  },
];

export default function CareerTarotPage() {
  return (
    <ContentShell crumbs={[{ name: "事業塔羅", href: "/career-tarot" }]}>
      <PageHeader
        eyebrow="Career Tarot"
        title="事業塔羅占卜：轉工、升職還是再等等？"
        intro={
          <p>
            工作上的猶豫，通常不是缺少資訊，而是不知道哪個代價自己承受得起。
            事業塔羅幫你把「現況、阻力、時機」拆開來看，讓下一步更清醒。
          </p>
        }
      />

      <Section title="事業塔羅看什麼？">
        <div className="grid gap-3 sm:grid-cols-3">
          <Panel><p className="font-semibold text-secondary">現況是否值得留</p><p className="mt-1 text-sm">工作內容、人事與成長空間，哪一樣是真正卡住你的位置。</p></Panel>
          <Panel><p className="font-semibold text-secondary">阻力從哪裡來</p><p className="mt-1 text-sm">是外在環境、上司同事，還是你自己的猶豫與準備不足。</p></Panel>
          <Panel><p className="font-semibold text-secondary">時機與節奏</p><p className="mt-1 text-sm">主動出擊還是先觀望；未來 1-3 個月的走勢與窗口。</p></Panel>
        </div>
      </Section>

      <Section title="常見事業問題（點擊直接占卜）">
        <ul className="grid gap-2 sm:grid-cols-2">
          {QUESTIONS.map((q) => (
            <li key={q}>
              <Link href={`/reading?topic=career&q=${encodeURIComponent(q)}`} className="text-sm text-secondary hover:underline">{q}</Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="22 張大牌在事業上的意思">
        <p>以下是每張大牌（正位為主）在工作與事業上的重點；點擊牌名可查看正逆位、感情、財運等完整牌義。</p>
        <CardTopicList field="career" />
      </Section>

      <ReadingCta
        title="把你的工作問題交給三張牌"
        text="寫下你正在考慮的決定，親手抽牌，安卡會按過去・現在・未來分析時機、阻力與行動建議。首次免費。"
        href="/reading?topic=career"
        label="免費事業塔羅占卜"
      />

      <Section title="事業塔羅常見問題">
        <FaqList items={FAQ} />
      </Section>
      <TopicLinks current="/career-tarot" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(FAQ)) }} />
    </ContentShell>
  );
}
