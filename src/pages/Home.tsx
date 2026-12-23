import { Link } from "react-router-dom";
import Funnel from "@/components/Funnel";
import Marquee from "@/components/Marquee";
import Proof from "@/components/Proof";
import Reveal from "@/components/Reveal";
import {
  accolades,
  bestCampaigns,
  builds,
  experiments,
  funnel,
  links,
  outboundProof,
  pastList,
  replyCompanies,
  roles,
  ventures,
} from "@/content";

const Section = ({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-page px-5 md:px-8 pt-24 md:pt-32 scroll-mt-14">
    <Reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-title`} className="section-title mt-3 max-w-3xl">
        {title}
      </h2>
      {intro && <div className="mt-5 max-w-measure text-[1.0625rem] text-stone">{intro}</div>}
    </Reveal>
    <div className="mt-12 md:mt-16">{children}</div>
  </section>
);

const External = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link">
    {children}
  </a>
);

const Home = () => (
  <>
    {/* Hero */}
    <section className="mx-auto max-w-page px-5 md:px-8 pt-14 md:pt-24">
      <div className="grid lg:grid-cols-[1fr_20rem] gap-12 lg:gap-16 items-start">
        <div>
          <Reveal>
            <a
              href={links.growsta}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-rule bg-card px-3.5 py-1.5 text-[0.8125rem] text-stone shadow-soft hover:text-ink hover:border-clay/40 transition-colors duration-300"
            >
              <span className="live-dot" aria-hidden="true" />
              Now building Growsta, the AI growth team for small businesses
              <span aria-hidden="true">→</span>
            </a>
            <h1 className="mt-7 font-sans font-semibold tracking-[-0.045em] leading-[0.98] text-[clamp(2.5rem,5.6vw,4.25rem)]">
              Aditya Gayakwad<span className="text-clay">.</span>
            </h1>
            <p className="mt-3 eyebrow">20 · Mumbai · GTM, growth, AI agents</p>
          </Reveal>

          <Reveal delay={120} className="mt-8 max-w-measure space-y-4 text-[1.0625rem] leading-relaxed">
            <p>
              I grew up in a small farming village in Maharashtra and learned to code on a phone, 13 km from the nearest
              WiFi. Now I build growth systems, and{" "}
              <span className="font-serif italic text-[1.2em] text-clay">companies</span>.
            </p>
            <p>
              I'm co-founder of <External href={links.growsta}>Growsta</External>, the AI growth team for small businesses
              that live on enquiries. Before this I was the founding GTM engineer at IncrementumX, running outbound for
              the company and four client workspaces. I've started two companies before this one.
            </p>
          </Reveal>

          <Reveal delay={200} className="mt-8 max-w-measure">
            <p className="text-stone">In the past, I:</p>
            <ul className="mt-3 space-y-3 text-[1.0625rem]">
              {pastList.map((item) => (
                <li key={item} className="tick">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[1.0625rem]">
              The long version is <Link to="/story" className="link">my story</Link>. Fastest way to reach me is{" "}
              <a href={`mailto:${links.email}`} className="link">
                email
              </a>{" "}
              or <External href={links.x}>X</External>.
            </p>
          </Reveal>
        </div>

        {/* Illustration card */}
        <Reveal delay={260} className="lg:sticky lg:top-24">
          <figure className="rounded-[2rem] border border-rule bg-card p-6 shadow-soft max-w-xs mx-auto lg:mx-0">
            <div className="rounded-[1.4rem] bg-paper overflow-hidden">
              <img
                src="/illustration.svg"
                alt="Line illustration of a smiling young man with curly hair and pens in his shirt pocket"
                width={320}
                height={320}
                className="float w-full aspect-square"
              />
            </div>
            <figcaption className="mt-5 text-sm leading-relaxed text-stone">
              <span className="font-serif italic text-xl text-ink">Photo-shy, sorry.</span>
              <br />
              I've never really had my picture taken, so you get an illustration instead (my bad).
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>

    <Section
      id="outbound"
      eyebrow="Outbound, Jan – Aug 2026"
      title={
        <>
          12,504 cold requests. <span className="text-stone">Zero InMail.</span>
        </>
      }
      intro={
        <p>
          Four outbound workspaces, eight months. Connection-led outbound and direct messages, with targeting,
          segmentation and messaging experiments running the whole time.
        </p>
      }
    >
      <div className="grid lg:grid-cols-[1fr_17rem] gap-12 lg:gap-16 items-start">
        <Funnel steps={funnel} />
        <Reveal delay={150}>
          <Proof media={outboundProof} aspect="aspect-square" />
        </Reveal>
      </div>

      <dl className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {bestCampaigns.map((c, i) => (
          <Reveal key={c.label} delay={i * 80} className="rounded-2xl border border-rule bg-card p-5 md:p-6 shadow-soft">
            <dt className="font-semibold tabular-nums text-3xl md:text-4xl tracking-[-0.04em] text-clay">{c.value}</dt>
            <dd className="mt-2 text-ink leading-snug">
              {c.label}
              {c.detail && <span className="block text-stone text-sm mt-1 font-mono">{c.detail}</span>}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>

    <Section
      id="enterprise"
      eyebrow="Cold email, up market"
      title="184 hand-written emails. 11 senior yeses."
      intro={
        <p>
          Sent to 21 priority accounts and 113 warm prospects, asking senior people onto a podcast. Others shared their
          calendars, did prep calls, gave me their phone numbers, or forwarded me to their People teams.
        </p>
      }
    >
      <Reveal>
        <p className="eyebrow mb-6">Replies came from people at</p>
      </Reveal>
      <div className="-mx-5 md:-mx-8">
        <Marquee items={replyCompanies} />
      </div>
      <Reveal className="mt-10 max-w-measure text-stone">
        <p>The same outbound engine grew a newsletter to 48 subscribers. About 20 came from one campaign link.</p>
      </Reveal>
    </Section>

    <Section
      id="experiments"
      eyebrow="Weird experiments"
      title={
        <>
          Things I did because nobody told me I <span className="font-serif italic font-normal">couldn't.</span>
        </>
      }
      intro={<p>Or because I couldn't afford to do them any other way. Tap any image to see the receipts.</p>}
    >
      <ul className="grid md:grid-cols-2 gap-5">
        {experiments
          .filter((e) => e.media)
          .map((e, i) => (
            <Reveal
              as="li"
              key={e.title}
              delay={(i % 2) * 100}
              className="rounded-3xl border border-rule bg-card p-6 md:p-7 shadow-soft flex flex-col"
            >
              {e.tag && <p className="eyebrow">{e.tag}</p>}
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em]">{e.title}</h3>
              <p className="mt-3 text-stone">{e.body}</p>
              <div className={`mt-6 grid gap-3 ${e.media && e.media.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                {e.media?.map((m) => (
                  <Proof key={m.src} media={m} aspect={e.media!.length > 1 ? "aspect-[4/3]" : "aspect-[16/9]"} />
                ))}
              </div>
            </Reveal>
          ))}
      </ul>

      <ul className="mt-5 grid md:grid-cols-3 gap-5">
        {experiments
          .filter((e) => !e.media)
          .map((e, i) => (
            <Reveal as="li" key={e.title} delay={i * 90} className="rounded-3xl border border-dashed border-rule p-6 md:p-7">
              <h3 className="text-[1.125rem] font-semibold tracking-[-0.02em]">{e.title}</h3>
              <p className="mt-2 text-stone">{e.body}</p>
            </Reveal>
          ))}
      </ul>
    </Section>

    <Section id="ventures" eyebrow="Companies" title="Two that didn't make it, one that's live.">
      <div className="space-y-6">
        {ventures.map((v) => (
          <Reveal
            as="article"
            key={v.name}
            className="rounded-3xl border border-rule bg-card p-6 md:p-10 shadow-soft grid lg:grid-cols-[1fr_24rem] gap-8 lg:gap-12"
          >
            <div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-3xl md:text-[2.25rem] font-semibold tracking-[-0.04em]">
                  {v.link ? (
                    <a href={v.link.href} target="_blank" rel="noopener noreferrer" className="hover:text-clay transition-colors duration-300">
                      {v.name}
                    </a>
                  ) : (
                    v.name
                  )}
                </h3>
                <p className="font-mono text-sm text-stone">
                  {v.role}, {v.years}
                </p>
              </div>
              <p className="mt-5 max-w-measure">{v.summary}</p>
              <ul className="mt-5 space-y-1.5">
                {v.facts.map((f) => (
                  <li key={f} className="tick">
                    {f}
                  </li>
                ))}
              </ul>
              {v.link && (
                <p className="mt-6">
                  <External href={v.link.href}>{v.link.label} ↗</External>
                </p>
              )}
            </div>
            {v.media ? (
              <Proof media={v.media} aspect="aspect-[16/10]" />
            ) : (
              <div className="hidden lg:flex items-center justify-center rounded-xl border border-dashed border-rule text-stone text-sm p-6 text-center">
                Shut down in 2025. The lessons went into Growsta.
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </Section>

    <Section id="accolades" eyebrow="Got in, got picked" title="Programs that said yes.">
      <ul className="grid md:grid-cols-3 gap-5">
        {accolades
          .filter((a) => a.media)
          .map((a, i) => (
            <Reveal as="li" key={a.name} delay={(i % 3) * 100} className="rounded-3xl border border-rule bg-card p-6 shadow-soft">
              <p className="eyebrow">{a.year}</p>
              <h3 className="mt-2 text-[1.125rem] font-semibold tracking-[-0.02em] leading-snug">{a.name}</h3>
              <p className="mt-2 text-stone">{a.detail}</p>
              <div className={`mt-5 grid gap-3 ${a.media!.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                {a.media?.map((m) => (
                  <Proof key={m.src} media={m} aspect={a.media!.length > 1 ? "aspect-[4/3]" : "aspect-[16/8]"} />
                ))}
              </div>
            </Reveal>
          ))}
      </ul>

      <Reveal className="mt-10">
        <ul className="divide-y divide-rule border-y border-rule">
          {accolades
            .filter((a) => !a.media)
            .map((a) => (
              <li key={a.name} className="py-4 grid sm:grid-cols-[1fr_1fr] gap-x-8 gap-y-1">
                <span className="font-medium">{a.name}</span>
                <span className="text-stone">{a.detail}</span>
              </li>
            ))}
        </ul>
      </Reveal>
    </Section>

    <Section id="work" eyebrow="Where I've worked" title="Jobs, between companies.">
      <ul className="grid md:grid-cols-3 gap-5">
        {roles.map((r, i) => (
          <Reveal as="li" key={r.org} delay={i * 90} className="rounded-3xl border border-rule bg-card p-6 md:p-7 shadow-soft">
            <p className="font-mono text-sm text-stone">{r.years}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em]">{r.org}</h3>
            <p className="mt-0.5 text-clay">{r.title}</p>
            <p className="mt-3 text-stone">{r.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>

    <Section id="builds" eyebrow="Things I built" title="Side projects, mostly at night.">
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {builds.map((b, i) => (
          <Reveal
            as="li"
            key={b.name}
            delay={(i % 3) * 90}
            className={`rounded-3xl border border-rule bg-card p-6 shadow-soft ${b.image ? "sm:row-span-2" : ""}`}
          >
            {b.image && (
              <Proof media={{ src: b.image, alt: b.name }} aspect="aspect-[4/3]" className="mb-5" />
            )}
            <h3 className="text-[1.125rem] font-semibold tracking-[-0.02em]">
              {b.href ? (
                <a href={b.href} target="_blank" rel="noopener noreferrer" className="link">
                  {b.name} ↗
                </a>
              ) : (
                b.name
              )}
            </h3>
            <p className="mt-2 text-stone">{b.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>

    <Section id="contact" eyebrow="Say hi" title="Building something ambitious? Write to me.">
      <Reveal className="rounded-[2rem] bg-ink text-card p-8 md:p-14">
        <p className="max-w-measure text-[1.0625rem] text-card/75">
          Hiring for growth, starting something, or just want to trade notes on GTM and AI agents. I reply to every email.
        </p>
        <a
          href={`mailto:${links.email}`}
          className="mt-6 inline-block text-xl md:text-3xl font-semibold tracking-[-0.03em] break-all underline decoration-card/30 underline-offset-[0.25em] hover:decoration-clay hover:text-[#E9A27F] transition-colors duration-300"
        >
          {links.email}
        </a>
        <ul className="mt-10 flex flex-wrap gap-3">
          {[
            { href: links.x, label: `X ${links.xHandle}` },
            { href: links.linkedin, label: "LinkedIn" },
            { href: links.github, label: "GitHub" },
            { href: links.instagram, label: "Instagram" },
          ].map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-card/20 px-4 py-2 text-card/90 hover:bg-card hover:text-ink transition-colors duration-300"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  </>
);

export default Home;
