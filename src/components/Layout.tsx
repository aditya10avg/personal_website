import { useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { links } from "@/content";

const nav = [
  { to: "/", label: "Work", end: true },
  { to: "/story", label: "Story", end: false },
];

const socials = [
  { href: links.x, label: `X ${links.xHandle}` },
  { href: links.linkedin, label: "LinkedIn" },
  { href: links.github, label: "GitHub" },
  { href: links.instagram, label: "Instagram" },
];

const Layout = () => {
  const { pathname, hash } = useLocation();

  // React Router keeps the scroll position between pages; reset it unless a #section was asked for.
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--p", String(max > 0 ? window.scrollY / max : 0));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:text-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-rule/70 bg-paper/75 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto max-w-page px-5 md:px-8 h-14 flex items-center justify-between gap-6">
          <Link to="/" className="font-semibold tracking-[-0.02em] hover:text-clay transition-colors duration-300">
            Aditya Gayakwad
          </Link>
          <nav aria-label="Main">
            <ul className="flex items-center gap-1 text-[0.95rem]">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `rounded-full px-3.5 py-1.5 transition-colors duration-300 ${
                        isActive ? "bg-ink text-card" : "text-stone hover:text-ink"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${links.email}`}
                  className="ml-2 hidden sm:inline-block rounded-full border border-rule px-3.5 py-1.5 text-ink hover:border-clay hover:text-clay transition-colors duration-300"
                >
                  Email me
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div ref={bar} aria-hidden="true" className="scroll-progress absolute left-0 right-0 -bottom-px h-px bg-clay" />
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-rule mt-32">
        <div className="mx-auto max-w-page px-5 md:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm text-stone">
          <a href={`mailto:${links.email}`} className="link text-ink">
            {links.email}
          </a>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p>Built in Mumbai, {new Date().getFullYear()}.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
