import { useEffect, useState } from "react";
import type { FunnelStep } from "@/content";
import { useInView } from "@/lib/useInView";

const fmt = new Intl.NumberFormat("en-US");

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Counts from 0 to the target once the funnel is visible. Shows the final number straight away
// for people who have reduced motion turned on.
const CountUp = ({ to, run, delay }: { to: number; run: boolean; delay: number }) => {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (reducedMotion()) {
      setN(to);
      return;
    }
    let raf = 0;
    const duration = 1400;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      setN(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, delay]);

  return <>{fmt.format(n)}</>;
};

// Each bar is drawn to true scale against the first step, so the drop-off is honest.
const Funnel = ({ steps }: { steps: FunnelStep[] }) => {
  const { ref, inView } = useInView<HTMLOListElement>(0.25);
  const max = steps[0]?.value ?? 1;

  return (
    <ol ref={ref} className={`space-y-8 ${inView ? "funnel-on" : ""}`}>
      {steps.map((step, i) => {
        const pct = Math.max((step.value / max) * 100, 0.8);
        const delay = i * 140;
        return (
          <li key={step.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <span className="font-sans font-semibold tabular-nums text-4xl sm:text-5xl md:text-[3.5rem] tracking-[-0.045em]">
                <span className="sr-only">{fmt.format(step.value)}</span>
                <span aria-hidden="true">
                  <CountUp to={step.value} run={inView} delay={delay} />
                </span>
              </span>
              <span className="text-stone text-right">
                {step.label}
                {step.note && <span className="ml-3 font-mono text-sm text-clay">{step.note}</span>}
              </span>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-rule/70" aria-hidden="true">
              <div
                className="funnel-bar h-full rounded-full bg-clay"
                style={{ ["--w" as string]: `${pct}%`, ["--d" as string]: `${delay}ms` }}
              />
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default Funnel;
