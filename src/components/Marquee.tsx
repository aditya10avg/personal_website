// A slow, endless strip. The list is rendered twice so the loop is seamless; the copy is hidden
// from screen readers, and with reduced motion the strip becomes a plain wrapped list.
const Marquee = ({ items }: { items: string[] }) => (
  <div className="marquee overflow-hidden motion-reduce:[mask-image:none]">
    <div className="marquee-track flex w-max motion-reduce:w-auto motion-reduce:flex-wrap">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1 || undefined}
          className={`flex shrink-0 items-center motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-3 motion-reduce:px-5 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
        >
          {items.map((c) => (
            <li key={c} className="flex items-center font-serif text-3xl md:text-5xl text-ink/85 whitespace-nowrap">
              <span className="px-5 md:px-7">{c}</span>
              <span className="text-clay text-xl" aria-hidden="true">
                ✳
              </span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export default Marquee;
