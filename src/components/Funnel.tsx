import { useEffect, useRef, useState } from "react";
import type { FunnelStep } from "@/content";

const fmt = new Intl.NumberFormat("en-US");

// Each bar is drawn to true scale against the first step, so the drop-off is honest.
const Funnel = ({ steps }: { steps: FunnelStep[] }) => {
  const ref = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(false);
  const max = steps[0]?.value ?? 1;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} className={`space-y-7 ${on ? "funnel-on" : ""}`}>
      {steps.map((step) => {
        const pct = Math.max((step.value / max) * 100, 0.8);
        return (
          <li key={step.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <span className="font-mono font-semibold tabular-nums text-4xl sm:text-5xl md:text-6xl tracking-tight">
                {fmt.format(step.value)}
              </span>
              <span className="text-ash text-right">
                {step.label}
                {step.note && <span className="text-bone ml-3">{step.note}</span>}
              </span>
            </div>
            <div className="mt-3 h-2 bg-raised" aria-hidden="true">
              <div className="funnel-bar h-full bg-haldi" style={{ ["--w" as string]: `${pct}%` }} />
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default Funnel;
