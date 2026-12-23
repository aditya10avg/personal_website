import { Link } from "react-router-dom";
import Funnel from "@/components/Funnel";
import {
  accolades,
  bestCampaigns,
  builds,
  experiments,
  funnel,
  links,
  pastList,
  photos,
  replyCompanies,
  roles,
  ventures,
} from "@/content";

const Section = ({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-page px-5 md:px-8 pt-24">
    <div className="grid md:grid-cols-[14rem_1fr] gap-x-12 gap-y-6">
      <div>
        <h2 id={`${id}-title`} className="section-title md:sticky md:top-8">
          {title}
        </h2>
      </div>
      <div className="min-w-0">
        {intro && <div className="max-w-measure text-ash mb-10">{intro}</div>}
        {children}
      </div>
    </div>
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
    <section className="mx-auto max-w-page px-5 md:px-8 pt-16 md:pt-24">
      <h1 className="font-display font-bold tracking-[-0.03em] leading-[0.88] text-[clamp(3.5rem,13vw,10.5rem)]">
        Aditya
        <br />
        Gayakwad
      </h1>

      <div className="mt-12 grid md:grid-cols-[14rem_1fr] gap-x-12 gap-y-8">
        <p className="font-mono text-sm text-ash leading-relaxed">
          20, Mumbai
          <br />
          GTM, growth, AI agents
        </p>

        <div className="max-w-measure space-y-5 text-lg">
          <p>
            I grew up in a 100-house farming village in Maharashtra and learned to code on a phone, 13 km from the
            nearest WiFi. Now I build growth systems, and companies.
          </p>
          <p>
            I'm co-founder of <External href={links.growsta}>Growsta</External>, the AI growth team for small businesses
            that live on enquiries. Before this I was the founding GTM engineer at IncrementumX, running outbound for the
            company and four client workspaces. I've started two companies before this one.
          </p>

          <div>
            <p className="text-ash">In the past, I:</p>
            <ul className="mt-3 space-y-3">
              {pastList.map((item) => (
                <li key={item} className="pl-5 relative">
                  <span className="absolute left-0 top-[0.7em] h-[2px] w-2.5 bg-haldi" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p>
            Full story <Link to="/story" className="link">here</Link>. Fastest way to reach me is{" "}
            <a href={`mailto:${links.email}`} className="link">
              email
            </a>{" "}
            or <External href={links.x}>X</External>.
          </p>
        </div>
      </div>
    </section>

    <Section
      id="outbound"
      title="Outbound, by the numbers"
      intro={
        <p>
          January to August 2026, four outbound workspaces, zero InMail. Connection-led outbound and direct messages,
          with targeting, segmentation and messaging experiments running the whole time.
        </p>
      }
    >
      <Funnel steps={funnel} />

      <dl className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-rule pt-10">
        {bestCampaigns.map((c) => (
          <div key={c.label}>
            <dt className="font-mono font-semibold tabular-nums text-3xl md:text-4xl text-haldi">{c.value}</dt>
            <dd className="mt-1 text-bone">
              {c.label}
              {c.detail && <span className="block text-ash text-sm mt-0.5">{c.detail}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </Section>

    <Section
      id="enterprise"
      title="Cold email, up market"
      intro={
        <p>
          184 hand-written emails to 21 priority accounts and 113 warm prospects, asking senior people onto a podcast. 11
          said yes. Others shared their calendars, did prep calls, gave me their phone numbers, or forwarded me to their
          People teams.
        </p>
      }
    >
      <p className="text-ash mb-5">Replies came from people at</p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display font-semibold text-2xl md:text-3xl leading-tight">
        {replyCompanies.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p className="mt-10 max-w-measure text-ash">
        The same outbound engine grew a newsletter to 48 subscribers. About 20 came from one campaign link.
      </p>
    </Section>

    <Section
      id="experiments"
      title="Weird experiments"
      intro={<p>Things I did because nobody told me I couldn't, or because I couldn't afford to do them any other way.</p>}
    >
      <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
        {experiments.map((e) => (
          <div key={e.title}>
            <dt className="font-display font-semibold text-xl text-bone">{e.title}</dt>
            <dd className="mt-2 text-ash">{e.body}</dd>
          </div>
        ))}
      </dl>
    </Section>

    <Section id="ventures" title="Companies">
      <div className="space-y-16">
        {ventures.map((v, i) => (
          <article key={v.name} className={i > 0 ? "border-t border-rule pt-12" : ""}>
            <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
                {v.link ? (
                  <a href={v.link.href} target="_blank" rel="noopener noreferrer" className="hover:text-haldi transition-colors">
                    {v.name}
                  </a>
                ) : (
                  v.name
                )}
              </h3>
              <p className="font-mono text-sm text-ash">
                {v.role}, {v.years}
              </p>
            </header>
            <div className={v.image ? "mt-6 grid lg:grid-cols-[1fr_18rem] gap-8" : "mt-6"}>
              <div className="max-w-measure">
                <p>{v.summary}</p>
                <ul className="mt-5 space-y-1.5">
                  {v.facts.map((f) => (
                    <li key={f} className="pl-5 relative text-bone">
                      <span className="absolute left-0 top-[0.7em] h-[2px] w-2.5 bg-haldi" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                {v.link && (
                  <p className="mt-5">
                    <External href={v.link.href}>{v.link.label}</External>
                  </p>
                )}
              </div>
              {v.image && (
                <img
                  src={v.image}
                  alt={`${v.name} screenshot`}
                  loading="lazy"
                  className="w-full aspect-video object-cover border border-rule"
                />
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>

    <Section id="work" title="Where I've worked">
      <ul className="space-y-10">
        {roles.map((r) => (
          <li key={r.org} className="max-w-measure">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="font-display font-semibold text-2xl">{r.org}</h3>
              <span className="font-mono text-sm text-ash">{r.years}</span>
            </div>
            <p className="text-bone mt-0.5">{r.title}</p>
            <p className="text-ash mt-2">{r.body}</p>
          </li>
        ))}
      </ul>
    </Section>

    <Section id="builds" title="Things I built">
      <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
        {builds.map((b) => (
          <li key={b.name}>
            {b.image && (
              <img
                src={b.image}
                alt={b.name}
                loading="lazy"
                className="mb-4 w-full aspect-video object-cover border border-rule"
              />
            )}
            <h3 className="font-display font-semibold text-xl">
              {b.href ? (
                <a href={b.href} target="_blank" rel="noopener noreferrer" className="link">
                  {b.name}
                </a>
              ) : (
                b.name
              )}
            </h3>
            <p className="mt-2 text-ash">{b.body}</p>
          </li>
        ))}
      </ul>
    </Section>

    <Section id="accolades" title="Got in, got picked">
      <ul className="divide-y divide-rule border-y border-rule">
        {accolades.map((a) => (
          <li key={a.name} className="py-4 grid sm:grid-cols-[1fr_1fr] gap-x-8 gap-y-1">
            <span className="text-bone">{a.name}</span>
            <span className="text-ash">{a.detail}</span>
          </li>
        ))}
      </ul>
    </Section>

    {photos.length > 0 && (
      <Section id="photos" title="Around">
        <ul className="flex gap-4 overflow-x-auto pb-4">
          {photos.map((p) => (
            <li key={p.src} className="shrink-0 w-72">
              <img src={p.src} alt={p.caption} loading="lazy" className="w-full aspect-[4/5] object-cover" />
              <p className="mt-2 text-sm text-ash">{p.caption}</p>
            </li>
          ))}
        </ul>
      </Section>
    )}

    <Section id="contact" title="Say hi">
      <div className="max-w-measure">
        <p className="text-lg">
          If you're building something ambitious, hiring for growth, or just want to trade notes on GTM and AI agents,
          write to me.
        </p>
        <a
          href={`mailto:${links.email}`}
          className="mt-6 inline-block font-mono text-xl md:text-2xl text-haldi underline decoration-haldi/40 underline-offset-8 hover:decoration-haldi break-all"
        >
          {links.email}
        </a>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <External href={links.x}>X {links.xHandle}</External>
          </li>
          <li>
            <External href={links.linkedin}>LinkedIn</External>
          </li>
          <li>
            <External href={links.github}>GitHub</External>
          </li>
          <li>
            <External href={links.instagram}>Instagram</External>
          </li>
        </ul>
      </div>
    </Section>
  </>
);

export default Home;
