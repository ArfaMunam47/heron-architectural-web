import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Logo, LogoMark } from "./Logo";

type InternalLink = {
  label: string;
  to:
    | "/"
    | "/heron-chat-widget"
    | "/heron-dashboard"
    | "/pricing"
    | "/resources"
    | "/about-us"
    | "/faq"
    | "/contact-us";
};

type ExternalLink = {
  label: string;
  href: string;
};

type NavGroup = {
  label: string;
  items: (InternalLink | ExternalLink)[];
};

const navigation: NavGroup[] = [
  {
    label: "Explore",
    items: [
      { label: "Product", to: "/heron-dashboard" },
      { label: "How it works", to: "/heron-chat-widget" },
      { label: "Resources", to: "/resources" },
    ],
  },
  {
    label: "Information",
    items: [
      { label: "About", to: "/about-us" },
      { label: "FAQ", to: "/faq" },
      { label: "Pricing", to: "/pricing" },
    ],
  },
  {
    label: "Connect",
    items: [
      { label: "Contact", to: "/contact-us" },
      { label: "hello@bear.plus", href: "mailto:hello@bear.plus" },
      { label: "business@bear.plus", href: "mailto:business@bear.plus" },
    ],
  },
];

function FooterDrawing({ revealed }: { revealed: boolean }) {
  return (
    <div className="group/drawing relative min-h-[230px] overflow-hidden border-t border-border md:min-h-[420px] md:border-l md:border-t-0">
      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between label text-muted-foreground">
        <span>Section / F-01</span>
        <span>Scale 1:100</span>
      </div>
      <svg
        viewBox="0 0 380 280"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="footer-blueprint-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" stroke="var(--line)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="380" height="280" fill="url(#footer-blueprint-grid)" />

        {/* Architectural construction axes */}
        <g stroke="var(--muted-foreground)" strokeWidth="0.55" strokeDasharray="3 4" opacity="0.7">
          <path d="M56 36V242 M190 28V246 M324 36V242 M32 132H348" />
        </g>

        {/* Minimalist cantilevered architectural elevation */}
        <g
          stroke="var(--foreground)"
          strokeWidth="1.2"
          strokeLinejoin="miter"
          className={`transition-opacity duration-700 ease-[var(--ease-arch)] ${
            revealed ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Ground datum line */}
          <path d="M36 220H344" strokeWidth="1.35" />
          {/* Primary structural volumes */}
          <path d="M68 220V116H268V154H312V220" />
          <path d="M104 116V76L190 48L276 76V116" />
          {/* Upper floor slab & cantilevered roof */}
          <path d="M54 116H294 M190 48V220" />
          {/* Architectural fenestration & mullions */}
          <path d="M88 138H166V220 M127 138V220 M88 176H166" strokeWidth="0.9" />
          <path d="M214 138H252V186H214Z M276 172H298V220H276Z" strokeWidth="0.9" />
          {/* Section steps */}
          <path d="M168 226H212 M160 232H220" strokeWidth="0.75" />
        </g>

        {/* Dimension callouts */}
        <g stroke="var(--muted-foreground)" strokeWidth="0.6">
          <path d="M68 242H312 M68 238V246 M312 238V246" />
          <path d="M46 76V220 M42 76H50 M42 220H50" />
        </g>

        {/* Restrained architectural red accents */}
        <g
          stroke="var(--primary)"
          fill="var(--primary)"
          className="transition-transform duration-500 ease-[var(--ease-arch)] group-hover/drawing:translate-x-0.5 group-hover/drawing:-translate-y-0.5"
        >
          <path d="M190 48V32H248" strokeWidth="0.85" fill="none" />
          <rect x="187.5" y="45.5" width="5" height="5" stroke="none" />
          <path d="M54 116H94" strokeWidth="1.5" />
          <rect x="309" y="151" width="5" height="5" stroke="none" />
        </g>

        <g fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="6.5">
          <text x="254" y="34">
            APEX +12.40M
          </text>
          <text x="158" y="254">
            ELEVATION / STUDY
          </text>
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between label">
        <span className="text-muted-foreground">Rev. 04</span>
        <span className="text-primary">Intent → Review</span>
      </div>
    </div>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: "96px 0px" },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="border-t border-border bg-background"
      aria-label="Heron AI footer"
    >
      <div
        data-footer-revealed={revealed}
        className={`transition-[opacity,transform] duration-500 ease-[var(--ease-arch)] ${
          revealed ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {/* Main Editorial Closing Section */}
        <section className="grid border-b border-border md:grid-cols-[1.3fr_0.7fr]">
          <div className="flex flex-col items-start justify-between gap-8 p-6 md:p-10 lg:p-12">
            <div className="space-y-6">
              <p className="label flex items-center gap-2 text-primary">
                <span className="size-1.5 bg-primary" aria-hidden="true" />
                Heron AI / Architectural Presentation
              </p>
              <h2 className="display text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[0.92] text-foreground">
                GOOD DESIGN
                <br />
                DESERVES A
                <br />
                SMARTER WORKFLOW.
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                HERON AI brings intelligence into your design workflow, helping you work with
                clarity, review changes, and stay in control.
              </p>
            </div>

            <Link
              to="/contact-us"
              className="group inline-flex min-h-12 w-full items-center justify-between gap-6 border border-primary bg-primary px-5 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-primary-foreground transition-colors duration-300 ease-[var(--ease-arch)] hover:border-ink hover:bg-ink hover:text-ink-foreground focus-visible:border-ink focus-visible:bg-ink focus-visible:text-ink-foreground sm:w-auto sm:min-w-[21rem]"
            >
              <span>LET&apos;S TALK ABOUT YOUR WORKFLOW</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform duration-300 ease-[var(--ease-arch)] group-hover:translate-x-1.5"
              />
            </Link>
          </div>

          <FooterDrawing revealed={revealed} />
        </section>

        {/* Footer Navigation Columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(3,minmax(0,1fr))]">
          <div className="flex flex-col justify-between gap-6 p-6 md:p-8 lg:p-10">
            <div className="space-y-4">
              <Link to="/" aria-label="Heron AI home" className="inline-flex w-fit">
                <Logo />
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                An AI agent inside your design tools — flagging model issues, proposing reviewed
                edits, and keeping every change under your approval.
              </p>
            </div>
            <span className="label text-muted-foreground">Build / Review / Approve</span>
          </div>

          {navigation.map((group) => (
            <nav
              key={group.label}
              aria-label={`Footer ${group.label}`}
              className="border-t border-border p-6 sm:border-l md:p-8 lg:border-t-0 lg:p-10"
            >
              <p className="label mb-5 text-muted-foreground">{group.label}</p>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => {
                  const content = (
                    <>
                      <span className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="size-1.5 shrink-0 bg-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                        />
                        <span>{item.label}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-muted-foreground transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                      >
                        ↗
                      </span>
                    </>
                  );

                  const linkClass =
                    "group -ml-3.5 flex items-center justify-between gap-3 py-1 pl-0 pr-1 text-sm text-foreground transition-colors duration-200 hover:text-primary focus-visible:text-primary";

                  return (
                    <li key={item.label}>
                      {"to" in item ? (
                        <Link to={item.to} className={linkClass}>
                          {content}
                        </Link>
                      ) : (
                        <a href={item.href} className={linkClass}>
                          {content}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        {/* Final Bottom Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-4 label text-muted-foreground md:px-8 lg:px-10">
          <div className="flex items-center gap-3 text-foreground">
            <LogoMark className="h-4 w-4" />
            <span>© 2026 HERON AI</span>
          </div>
          <span>DESIGNED FOR BETTER WORKFLOWS.</span>
        </div>
      </div>
    </footer>
  );
}
