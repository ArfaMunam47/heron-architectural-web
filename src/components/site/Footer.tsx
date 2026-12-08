import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

type SitePath =
  | "/heron-chat-widget"
  | "/heron-dashboard"
  | "/pricing"
  | "/resources"
  | "/about-us"
  | "/contact-us";

const navigation: { label: string; links: { label: string; to: SitePath }[] }[] = [
  {
    label: "Product",
    links: [
      { label: "Chat Widget", to: "/heron-chat-widget" },
      { label: "Dashboard", to: "/heron-dashboard" },
    ],
  },
  { label: "Pricing", links: [{ label: "Pricing", to: "/pricing" }] },
  { label: "Resources", links: [{ label: "All resources", to: "/resources" }] },
  { label: "About", links: [{ label: "About Heron", to: "/about-us" }] },
  { label: "Contact", links: [{ label: "Contact us", to: "/contact-us" }] },
];

function FooterDrawing() {
  return (
    <div className="relative min-h-[250px] overflow-hidden border-t border-border md:min-h-[420px] md:border-l md:border-t-0">
      <span className="absolute left-4 top-4 z-10 label text-muted-foreground">
        Elevation / F-01
      </span>
      <svg
        viewBox="0 0 340 240"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="footer-blueprint-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" stroke="var(--line)" strokeWidth=".6" />
          </pattern>
        </defs>
        <rect width="340" height="240" fill="url(#footer-blueprint-grid)" />
        <g stroke="var(--muted-foreground)" strokeWidth=".55" strokeDasharray="4 4">
          <path d="M42 34V206 M170 30V210 M298 34V206 M30 112H310" />
        </g>
        <g stroke="var(--foreground)" strokeWidth="1.25" strokeLinejoin="miter">
          <path d="M52 198V112L170 49L288 112V198H52Z" />
          <path d="M66 198V120H274V198 M66 138H274 M66 163H274 M170 83V198" />
          <path d="M86 142H125V160H86Z M215 142H254V160H215Z M86 171H125V198H86Z M215 171H254V198H215Z" />
          <path d="M150 198V170H190V198 M145 170H195" />
          <path d="M147 205H193 M141 210H199 M135 215H205" strokeWidth=".7" />
        </g>
        <g stroke="var(--muted-foreground)" strokeWidth=".65">
          <path d="M52 224H288 M52 220V228 M288 220V228 M42 49H52 M288 49H298" />
        </g>
        <g stroke="var(--primary)" fill="var(--primary)">
          <path d="M170 49V32H224" strokeWidth=".8" />
          <circle cx="170" cy="49" r="2" stroke="none" />
          <path d="M52 112H82" strokeWidth="1.4" />
        </g>
        <g fill="var(--muted-foreground)" fontFamily="var(--font-mono)" fontSize="6">
          <text x="228" y="30">A / 01</text>
          <text x="145" y="235">STUDY / NOT TO SCALE</text>
        </g>
      </svg>
      <span className="absolute bottom-4 right-4 label text-primary">Intent → Review</span>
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
      className="border-t border-border"
      aria-label="Heron AI footer"
    >
      <div
        data-footer-revealed={revealed}
        className={`transition-[opacity,transform] duration-500 ease-[var(--ease-arch)] ${revealed ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
      >
        <section className="grid border-b border-border md:grid-cols-[1.25fr_0.75fr]">
          <div className="flex flex-col items-start gap-6 p-6 md:justify-center md:gap-8 md:p-8 lg:p-12">
            <p className="label flex items-center gap-2 text-primary">
              <span className="size-1.5 bg-primary" />
              Heron AI / Design with intent
            </p>
            <h2 className="display text-4xl leading-[0.94] md:text-6xl lg:text-7xl">
              Let&apos;s build
              <br />
              something
              <br />
              intelligent.
            </h2>
            <p className="max-w-md text-sm leading-relaxed md:text-base">
              Have a workflow worth improving? Let&apos;s explore what HERON AI can make possible.
            </p>
            <Button
              asChild
              className="group h-auto min-h-12 w-full max-w-[22rem] justify-between gap-5 whitespace-normal border border-primary px-4 py-4 text-left label shadow-none transition-colors hover:border-ink hover:bg-ink hover:text-ink-foreground sm:w-auto"
            >
              <Link to="/contact-us" className="flex w-full items-center justify-between gap-5">
                <span>Start a conversation</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </Button>
          </div>
          <FooterDrawing />
        </section>

        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(5,minmax(0,1fr))]">
          <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
            <Link to="/" aria-label="Heron AI home" className="w-fit">
              <Logo />
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              An AI agent that works inside your design tools.
            </p>
            <span className="label text-muted-foreground">Build / Review / Improve</span>
          </div>
          {navigation.map((group) => (
            <nav
              key={group.label}
              aria-label={`Footer ${group.label}`}
              className="border-t border-border p-6 sm:border-l md:p-8 lg:border-t-0"
            >
              <p className="label mb-4 text-muted-foreground">{group.label}</p>
              <div className="flex flex-col gap-2">
                {group.links.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="group flex items-start justify-between gap-2 py-1 text-sm transition-colors hover:text-primary focus-visible:text-primary"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </Link>
                ))}
              </div>
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-border px-6 py-3 label text-muted-foreground md:px-8">
          <span>© 2026 Heron AI</span>
          <span>Frontend concept · Design reference by Bearplus</span>
        </div>
      </div>
    </footer>
  );
}