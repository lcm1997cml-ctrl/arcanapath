// /yes-no-tarot — Yes/No 塔羅 landing page (indexable, original content).
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ContentShell, FaqList, PageHeader, Panel, ReadingCta, Section, faqJsonLd } from "@/components/content/ContentShell";
import { CardTopicList, TopicLinks } from "@/components/content/CardTopicList";
import { CARD_CONTENT, type YesNo } from "@/lib/tarot/cardContent";
import { jsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Yes or No 塔羅｜是非題塔羅牌對照表（免費AI解讀）",
  description:
    "Yes/No 塔羅怎樣問？22 張大牌是非題對照表：哪些牌代表「是」、「否」或「未定」，以及為什麼三張牌比單張更可靠。",
  alternates: { canonical: "/yes-no-tarot" },
};

const GROUPS: { answer: YesNo; note: string }[] = [
  { answer: "是", note: "牌面明確支持" },
  { answer: "傾向是", note: "大致支持，但有條件" },
  { answer: "未定", note: "視乎你的選擇或時機" },
  { answer: "傾向否", note: "暫時不利，需要調整" },
  { answer: "否", note: "牌面明確不支持" },
];

const FAQ = [
  {
    q: "Yes/No 塔羅準嗎？",
    a: "是非題能給你一個清晰傾向，但真實情況很少只有「是」或「否」。三張牌可以同時看到原因與條件，比單張牌更可靠。",
  },
  {
    q: "逆位的牌在 Yes/No 中怎樣看？",
    a: "一般來說，逆位會把答案向「否」或「未定」推移，代表時機未到、有阻力或需要先處理某些問題。",
  },
  {
    q: "怎樣問 Yes/No 問題最好？",
    a: "問一個具體、可以在現實中驗證的問題，例如「我應該在這個月提出加薪嗎？」，避免「我會幸福嗎？」這類太空泛的問題。",
  },
  {
    q: "得到「否」之後應該怎樣做？",
    a: "看看牌面指出的原因。「否」往往不是永遠不可以，而是「現在這樣做不行」——調整做法或時機後，結果可能不同。",
  },
];

export default function YesNoTarotPage() {
  return (
    <ContentShell crumbs={[{ name: "Yes/No 塔羅", href: "/yes-no-tarot" }]}>
      <PageHeader
        eyebrow="Yes or No Tarot"
        title="Yes or No 塔羅：是非題怎樣用塔羅判斷？"
        intro={
          <p>
            有時你需要的只是一個直接答案。Yes/No 塔羅給你清晰的傾向，
            再告訴你這個答案背後的條件——因為「是」與「否」之間，往往還有你可以做的事。
          </p>
        }
      />

      <Section title="是非題對照（正位）">
        <div className="grid gap-3 sm:grid-cols-5">
          {GROUPS.map((g) => (
            <Panel key={g.answer}>
              <p className="font-serif text-xl text-secondary">{g.answer}</p>
              <p className="mt-1 text-xs">{g.note}</p>
              <p className="mt-2 text-sm text-on-surface">
                {CARD_CONTENT.filter((c) => c.yesNo.answer === g.answer).length} 張
              </p>
            </Panel>
          ))}
        </div>
        <p className="text-sm">逆位通常會令答案向「否」或「未定」移動一級。</p>
      </Section>

      <Section title="22 張大牌 Yes/No 解釋">
        <CardTopicList field="yesNo" />
      </Section>

      <Section title="為什麼用三張牌問是非題？">
        <p>
          單張牌只能給你一個方向；三張牌（過去・現在・未來）可以讓你看到：這個答案是怎樣形成的、
          現在最大的變數在哪裡、照目前走下去會怎樣。安卡的 Yes/No 解讀會先直接表態，再交代條件。
        </p>
        <p>
          想問感情的是非題？可以參考 <Link href="/love-tarot" className="text-secondary hover:underline">感情塔羅</Link>；
          工作上的決定可以看 <Link href="/career-tarot" className="text-secondary hover:underline">事業塔羅</Link>。
        </p>
      </Section>

      <ReadingCta
        title="問一個你想要直接答案的問題"
        text="用「應不應該」「會不會」的方式寫下問題，親手抽三張牌，先得到清晰傾向，再看原因與條件。首次免費。"
        href="/reading?topic=life"
        label="免費 Yes/No 塔羅占卜"
      />

      <Section title="Yes/No 塔羅常見問題">
        <FaqList items={FAQ} />
      </Section>
      <TopicLinks current="/yes-no-tarot" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(FAQ)) }} />
    </ContentShell>
  );
}
