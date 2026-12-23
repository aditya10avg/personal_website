import { useRef } from "react";
import type { Media } from "@/content";

type ProofProps = {
  media: Media;
  className?: string;
  aspect?: string;
  fit?: "cover" | "contain";
};

// A thumbnail that opens the full image in a native <dialog>. Esc or a click outside closes it.
const Proof = ({ media, className = "", aspect = "aspect-[4/3]", fit = "cover" }: ProofProps) => {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="proof-thumb w-full text-left cursor-zoom-in"
        aria-label={`Enlarge: ${media.alt}`}
      >
        <img
          src={media.src}
          alt={media.alt}
          loading="lazy"
          decoding="async"
          className={`w-full ${aspect} ${fit === "cover" ? "object-cover object-left-top" : "object-contain p-3"}`}
        />
      </button>
      {media.caption && <figcaption className="mt-2 text-sm text-stone">{media.caption}</figcaption>}

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={media.alt}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.close) dialog.current?.close();
        }}
      >
        <div data-close="1" className="lightbox-inner h-full w-full flex flex-col items-center justify-center p-4 md:p-10 gap-3">
          <img src={media.src} alt={media.alt} className="max-h-[82vh] max-w-full rounded-lg shadow-lift bg-card" />
          <div className="flex items-center gap-4 text-sm text-card/90">
            {media.caption && <span>{media.caption}</span>}
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="rounded-full bg-card text-ink px-4 py-1.5 font-medium hover:bg-paper transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </figure>
  );
};

export default Proof;
