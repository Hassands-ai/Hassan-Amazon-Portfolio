import { LoopSide } from "@/components/Sides";
import type { Metadata } from "next";
import Decisions from "@/components/Decisions";
import SearchTermSheet from "@/components/SearchTermSheet";
import { Cta, Head, PageHero, Ticks } from "@/components/ui";
import { steps } from "@/data/content";

export const metadata: Metadata = { title: "Process", description: "How a marketplace project with Hassan Iqbal runs, from audit to improvement." };

const detail = [
  ["Search term, placement and business reports", "Listing content, images and variations", "Stock, aged units and account health"],
  ["Problems ranked by cost", "Break-even ACoS for each product", "What I need from you, and when"],
  ["Campaign and listing changes in batches", "Wasteful terms removed first", "Budget moved to proven terms"],
  ["Report on ACoS, TACoS and margin", "What worked and what did not", "The next round of changes"],
];

export default function Process() {
  return (
    <>
      <PageHero side={<LoopSide />} title={<>A clear process, <span className="grad">from audit to growth.</span></>} text="You always know what is being changed, why, and how we will judge it." />
      <section className="sec alt">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <Head title="Four steps, repeated" />
          <ol className="time">
            {steps.map(({ icon: Icon, ...s }, i) => (
              <li key={s.name} data-r=""><span className={`ico ${s.tone}`}><Icon size={24} /></span><div className="card"><h3>{s.name}</h3><p>{s.text}</p><Ticks items={detail[i]} /></div></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <Head title="How I make a decision" text="Five questions from real accounts, and what the numbers said." />
          <div data-r=""><Decisions /></div>
        </div>
      </section>
      <section className="sec alt lv-advertising" data-level="advertising">
        <div className="wrap try">
          <Head title="Think like me for a minute" text="Eight real rows from one of my search term reports. Cut the ones you would stop paying for, then compare with what I cut." />
          <div data-r="right"><SearchTermSheet /></div>
        </div>
      </section>
      <Cta title="Ready for step one?" text="The audit starts with a link. Send yours and I’ll tell you what I would look at first." />
    </>
  );
}
