import { Link } from "react-router-dom";
import Proof from "@/components/Proof";
import Reveal from "@/components/Reveal";
import { links } from "@/content";

const Chapter = ({ n, title, children }: { n: string; title: string; children: React.ReactNode }) => (
  <Reveal as="section" className="grid md:grid-cols-[12rem_1fr] gap-x-12 gap-y-4 pt-20">
    <div>
      <p className="eyebrow">{n}</p>
      <h2 className="mt-2 text-xl md:text-2xl font-semibold tracking-[-0.03em] leading-tight md:sticky md:top-24">
        {title}
      </h2>
    </div>
    <div className="max-w-measure space-y-5 text-[1.0625rem] leading-[1.75]">{children}</div>
  </Reveal>
);

const Story = () => (
  <article className="mx-auto max-w-page px-5 md:px-8 pt-14 md:pt-24">
    <Reveal as="section" className="max-w-4xl">
      <p className="eyebrow">My story</p>
      <h1 className="mt-4 font-semibold tracking-[-0.05em] leading-[0.95] text-4xl md:text-6xl">
        From a village of <span className="font-serif italic font-normal text-clay">100 houses</span>.
      </h1>
      <p className="mt-6 text-lg text-stone max-w-measure">
        The long version: where I come from, what I've failed at, and where I'm going.
      </p>
    </Reveal>

    <Reveal className="mt-12">
      <Proof
        media={{
          src: "/proof/village.webp",
          alt: "Satellite view of farm fields and houses around my home village in Maharashtra",
          caption: "Home, from above",
        }}
        aspect="aspect-[16/6]"
      />
    </Reveal>

    <Chapter n="01" title="Where I come from">
      <p>
        I was born and raised in a small farming village in Maharashtra. About 100 houses. No proper internet, no
        proper water supply. When I was in middle school the whole village had a handful of smartphones, no laptop and
        no car.
      </p>
      <p>
        My father farms cotton, rice and wheat. Until about fifth grade I was up at 5 am with him, running our biogas
        setup and carrying cow dung for 45 minutes before school. I kept asking what it cost and what it returned.
      </p>
      <p>
        Then my dad sent me to boarding school. I learned to live alone and to fight for what I needed, because asking
        politely rarely got you anything there.
      </p>
    </Chapter>

    <Chapter n="02" title="Kota, and the turn">
      <p>
        I was good at school. I scored 95% in CBSE Class X, top 1 percentile in the country, and won a merit scholarship
        to study in Kota. I was supposed to become a doctor and did the NEET coaching.
      </p>
      <p>
        Somewhere in there I found the Forbes billionaire list and noticed how many of the people changing the world were
        entrepreneurs. Then I watched <em>Super Pumped: The Battle for Uber</em>. The struggle, the obsession with a
        problem, the size of the impact. I dropped medicine for building.
      </p>
      <p>
        To build something you need to make things, and code was the fastest way. I had no laptop and no internet, so I
        taught myself on a phone. Back in the village the internet was worse. To download anything I travelled 13 km to
        the nearest WiFi.
      </p>
      <p>
        That's been the shape of every problem since. I don't have the resource, so I build a worse version myself, or I
        go and ask someone who has it.
      </p>
    </Chapter>

    <Chapter n="03" title="I ask">
      <p>
        My school didn't take part in olympiads. A friend and I lobbied for a month, recruited 20 classmates, and got the
        school in. I came first in my class and 43rd in the state.
      </p>
      <p>
        In 12th grade I applied to the Harvard Ventures-TECH Summer Program and couldn't pay the application fee. So I
        wrote and asked for a waiver. The organiser who replied paid the fee himself. Then I was selected on full
        financial aid.
      </p>
      <div className="grid grid-cols-2 gap-3 py-2">
        <Proof
          media={{ src: "/proof/hvtsp-reply.webp", alt: "Reply offering to cover the application fee personally", caption: "The reply" }}
          aspect="aspect-[4/3]"
        />
        <Proof
          media={{ src: "/proof/hvtsp-certificate.webp", alt: "HVTSP certificate of completion", caption: "Three months later" }}
          aspect="aspect-[4/3]"
        />
      </div>
      <p>
        I have no network, so I built a list of 228 people I wanted to learn from and wrote to them. Twelve replied. One
        of them, a scientist who grew up much the way I did, took a call and told me what he thought I should do next.
      </p>
      <p>
        The thing I believe that most people don't: ask, without worrying about your reputation. Ask for the money
        upfront. Ask for the commitment before doing the work. Ask the right person for help when you need it. Just be
        stupid and ask for whatever you need. It works more often than it should.
      </p>
    </Chapter>

    <Chapter n="04" title="Two companies that didn't make it">
      <p>
        At 18 I co-founded Calley AI, a voice AI agent for sales and recruitment teams, with two people I met at the
        Harvard program. I spoke to more than 20 potential customers in the first month, we shipped in 8 days, and we got
        pipeline and pilot requests.
      </p>
      <p>
        Working with them was so much fun. We were a team of three, and they taught me to stop sweating the small stuff
        and to keep stepping outside my comfort zone. Then we reached a fork: they chose university, and I wanted to
        build something for the next ten years. It was a mutual call, not a breakup.
        I tried to keep going alone, but building solo was tough and lonely, so I stopped.
      </p>
      <p>
        Then I built Essora, sales intelligence for long enterprise sales cycles. Twenty startups onboarded in 30 days and
        two pilot requests from mid-market firms. I wasn't enough on my own to serve them, the niche was crowded, and I
        couldn't answer why us. So I killed it.
      </p>
      <p>
        I took a gap year from my degree and took a job as a founding GTM engineer at a growth firm, without knowing what
        GTM engineering was. I learned it by doing it, ran outbound for four workspaces, and my best campaign hit 63.7%
        acceptance.
      </p>
      <p>Each one taught me one rule.</p>
      <ul className="space-y-2">
        <li className="tick">Sell before you build.</li>
        <li className="tick">Pick a niche you can defend.</li>
        <li className="tick">Find co-founders who want the same timeline as you.</li>
      </ul>
    </Chapter>

    <Chapter n="05" title="How I work">
      <p>
        I don't wait for the right moment. I run many experiments at once, thanks to AI, and watch which one moves. I
        time-block every day and do only the thing in the slot.
      </p>
      <p>
        Everyone says enjoy the process. I care about the output. If the results don't come, the process was wrong, and
        I'd rather learn that in week one than in year two. That's why the company I'm building now charges only for
        outcomes.
      </p>
      <p>
        Obsession brings urgency, speed and curiosity. It means I work every day without asking what my mood says today.
        I believe obsession beats talent.
      </p>
    </Chapter>

    <Chapter n="06" title="Now">
      <p>
        <a href={links.growsta} target="_blank" rel="noopener noreferrer" className="link">
          Growsta
        </a>{" "}
        is a growth team for owner-run businesses that live on enquiries: a clinic, a law office, a home services firm.
        They have no marketing person and can't afford an agency, and an agency wants a retainer whether or not anything
        happens. So the owner writes his own posts at 11 pm or does nothing, and the enquiries that do come in sit
        unanswered for a day.
      </p>
      <p>
        My co-founder and I have done GTM, growth and AI work for tech startups for years. Now agents do the production,
        the content, the follow-ups and the replies, and we do the judgment and the client relationship. We signed two
        paying clients in the first two weeks, before the product existed.
      </p>
      <p>
        I picked customers who aren't technical on purpose. Put the best AI tool in their hands and they still won't get
        an outcome, because knowing what to post, who to follow up and what to ask is the work. They pay for the result,
        not the software.
      </p>
    </Chapter>

    <Chapter n="07" title="Where I'm going">
      <p>
        I want to build a generational company: at least a billion dollars in annual revenue, starting by changing how
        marketing and distribution work around the world, not just in one region. Growsta is the first step, because it
        builds the capital and the leverage for everything after it.
      </p>
      <p>
        Cancer is close to home for me. I've come across many cancer patients, including my own grandfather. The
        treatment costs more than most families like mine can carry, and in my village two or three people are
        diagnosed every year. That's why I'm studying biomedical engineering. Once I have the capital, I want to put
        real money and deep-tech engineering into biology, to find cures for diseases that have none today.
      </p>
      <p>
        And I want to build motorsport in India into something people watch, the way the IPL made cricket a business.
        The kids who could do it have nowhere to start.
      </p>
    </Chapter>

    <Reveal as="section" className="grid md:grid-cols-[12rem_1fr] gap-x-12 pt-20">
      <div />
      <p className="max-w-measure text-[1.0625rem]">
        That's the story so far. See <Link to="/" className="link">what I've done</Link>, or write to me at{" "}
        <a href={`mailto:${links.email}`} className="link">
          {links.email}
        </a>
        .
      </p>
    </Reveal>
  </article>
);

export default Story;
