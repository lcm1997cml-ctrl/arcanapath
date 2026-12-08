// /future-tarot — 未來運勢塔羅 landing page (indexable, original content).
import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ContentShell, FaqList, PageHeader, Panel, ReadingCta, Section, faqJsonLd } from "@/components/content/ContentShell";
import { CardTopicList, TopicLinks } from "@/components/content/CardTopicList";
import { jsonLd } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "未來運勢塔羅｜未來三個月・今年運勢（免費AI解讀）",
  description:
    "塔羅能預測未來嗎？了解塔羅「未來位」真正代表什麼、怎樣問未來運勢，並用三張牌（過去・現在・未來）免費看你的發展趨勢。",
  alternates: { canonical: "/future-tarot" },
};

const QUESTIONS = [
  "我未來三個月整體運勢如何？",
  "今年下半年我最需要注意什麼？",
  "我現在的方向，一年後會走到哪裡？",
  "我人生下一個階段的重點是什麼？",
];

const FAQ = [
  {
    q: "塔羅真的可以預測未來嗎？",
    a: "塔羅的「未來」是趨勢而不是命定：它反映按你目前的狀態與選擇發展下去，最有可能出現的方向。你改變做法，走勢亦會隨之改變。",
  },
  {
    q: "未來位抽到負面的牌，代表一定會發生壞事嗎？",
    a: "不會。負面的未來牌是提醒你「如果繼續這樣，可能會遇到什麼」，正正是讓你提早調整的機會。",
  },
  {
    q: "問未來運勢應該問多長時間？",
    a: "建議以 1-3 個月或半年為單位。時間越長，變數越多，解讀會越偏向大方向而非具體事件。",
  },
  {
    q: "可以問別人的未來嗎？",
    a: "可以問與你相關的部分，例如「我和他的關係未來會怎樣」。直接占卜別人的私事，既難準確，也不尊重對方。",
  },
];

export default function FutureTarotPage() {
  return (
    <ContentShell crumbs={[{ name: "未來運勢塔羅", href: "/future-tarot" }]}>
      <PageHeader
        eyebrow="Future Tarot"
        title="未來運勢塔羅：看趨勢，不是看宿命"
        intro={
          <p>
            很多人問塔羅是想「知道結果」。但塔羅最有用的地方，是在結果出現之前，
            讓你看清事情正在往哪個方向走——以及你還可以改變什麼。
          </p>
        }
      />

      <Section title="三張牌如何看未來？">
        <div className="grid gap-3 sm:grid-cols-3">
          <Panel><p className="font-semibold text-secondary">過去</p><p className="mt-1 text-sm">形成今天局面的原因與舊模式。</p></Panel>
          <Panel><p className="font-semibold text-secondary">現在</p><p className="mt-1 text-sm">此刻真正影響走勢的力量。</p></Panel>
          <Panel><p className="font-semibold text-secondary">未來</p><p className="mt-1 text-sm">按目前節奏發展的趨勢——不是定局。</p></Panel>
        </div>
        <p>
          所以解讀未來時，安卡會同時告訴你：維持現狀會走向哪裡，作出改變又會有什麼不同。
        </p>
      </Section>

      <Section title="常見未來運勢問題（點擊直接占卜）">
        <ul className="grid gap-2 sm:grid-cols-2">
          {QUESTIONS.map((q) => (
            <li key={q}>
              <Link href={`/reading?topic=life&q=${encodeURIComponent(q)}`} className="text-sm text-secondary hover:underline">{q}</Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="22 張大牌代表的未來走向">
        <CardTopicList field="future" />
      </Section>

      <ReadingCta
        title="看看你正走向哪裡"
        text="輸入你想了解的時間範圍與事情，親手抽三張牌，獲得趨勢分析與可以把握的位置。首次免費。"
        href="/reading?topic=life"
        label="免費未來運勢占卜"
      />

      <Section title="未來運勢塔羅常見問題">
        <FaqList items={FAQ} />
      </Section>
      <TopicLinks current="/future-tarot" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(FAQ)) }} />
    </ContentShell>
  );
}
