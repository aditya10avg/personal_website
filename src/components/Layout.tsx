import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { links } from "@/content";

const nav = [
  { to: "/", label: "Work", end: true },
  { to: "/story", label: "Story", end: false },
  { to: "/quotes", label: "Quotes", end: false },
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

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-haldi focus:text-ink focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="border-b border-rule">
        <div className="mx-auto max-w-page px-5 md:px-8 h-16 flex items-center justify-between gap-6">
          <Link to="/" className="font-display font-bold text-lg tracking-tight hover:text-haldi transition-colors">
            Aditya Gayakwad
          </Link>
          <nav aria-label="Main">
            <ul className="flex items-center gap-5 text-[0.95rem]">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      isActive ? "text-haldi" : "text-ash hover:text-bone transition-colors"
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-rule mt-24">
        <div className="mx-auto max-w-page px-5 md:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm text-ash">
          <a href={`mailto:${links.email}`} className="link text-bone">
            {links.email}
          </a>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-bone transition-colors">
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
