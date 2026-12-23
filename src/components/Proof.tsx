import { useRef, useState } from "react";
import type { Media } from "@/content";

type ProofProps = {
  media: Media;
  className?: string;
  aspect?: string;
  fit?: "cover" | "contain";
  eager?: boolean;
};

// Grid images use a 720px copy in /proof/thumb (project images too); the full file only
// loads when the lightbox opens.
const thumbOf = (src: string) => src.replace(/\/([^/]+\.webp)$/, "/thumb/$1").replace("/images/projects/thumb/", "/proof/thumb/");

// A thumbnail that opens the full image in a native <dialog>. Esc or a click outside closes it.
const Proof = ({ media, className = "", aspect = "aspect-[4/3]", fit = "cover", eager = false }: ProofProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };

  return (
    <figure className={className}>
      <button
        type="button"
        onClick={show}
        className={`proof-thumb w-full text-left cursor-zoom-in ${aspect}`}
        aria-label={`Enlarge: ${media.alt}`}
      >
        <img
          src={thumbOf(media.src)}
          alt={media.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          ref={(el) => {
            if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true);
          }}
          className={`h-full w-full img-fade ${loaded ? "is-loaded" : ""} ${
            fit === "cover" ? "object-cover object-left-top" : "object-contain p-3"
          }`}
        />
      </button>
      {media.caption && <figcaption className="mt-2 text-[0.8125rem] text-stone">{media.caption}</figcaption>}

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={media.alt}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.close) dialog.current?.close();
        }}
      >
        <div data-close="1" className="lightbox-inner h-full w-full flex flex-col items-center justify-center p-4 md:p-10 gap-3">
          {open && (
            <img
              src={media.src}
              alt={media.alt}
              className="max-h-[82vh] max-w-full rounded-lg shadow-lift bg-card"
              style={{ backgroundImage: `url(${thumbOf(media.src)})`, backgroundSize: "cover" }}
            />
          )}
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
