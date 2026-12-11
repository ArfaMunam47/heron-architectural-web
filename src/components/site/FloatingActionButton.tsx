import { Link, useLocation } from "@tanstack/react-router";

function HeronFabIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="h-5 w-5 transition-transform duration-300 ease-[var(--ease-arch)] group-hover:-translate-y-0.5"
      fill="none"
      aria-hidden="true"
    >
      {/* Blueprint corner registration marks */}
      <path
        d="M3 7V3H7 M21 3H25V7 M3 21V25H7 M21 25H25V21"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.55"
      />
      {/* Minimal architectural gable roofline */}
      <path
        d="M7 11.5L14 6.5L21 11.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Geometric H structure */}
      <path
        d="M9.5 11.5V21.5 M18.5 11.5V21.5 M9.5 16.5H18.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function FloatingActionButton() {
  const { pathname } = useLocation();
  const onChatPage = pathname === "/heron-chat-widget";
  const target = onChatPage ? "/contact-us" : "/heron-chat-widget";
  const label = onChatPage ? "Contact Heron AI" : "Open Heron Chat";
  const shortTag = onChatPage ? "Contact us →" : "Heron Chat →";

  return (
    <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2 md:bottom-5 md:right-3">
      <Link
        to={target}
        aria-label={label}
        className="group relative flex h-11 w-11 items-center justify-center border border-ink bg-primary text-primary-foreground transition-[background-color,border-color,transform] duration-300 ease-[var(--ease-arch)] hover:scale-[1.06] hover:bg-ink hover:text-ink-foreground focus-visible:scale-[1.06] focus-visible:bg-ink focus-visible:text-ink-foreground active:scale-[0.96] md:h-9 md:w-9"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[calc(100%+0.5rem)] top-1/2 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap border border-ink bg-background px-2.5 py-1.5 label text-foreground opacity-0 transition-[opacity,transform] duration-200 ease-[var(--ease-arch)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
        >
          {shortTag}
        </span>
        <HeronFabIcon />
        <span
          aria-hidden="true"
          className="absolute right-0.5 top-0.5 size-1.5 bg-background transition-colors duration-300 group-hover:bg-primary group-focus-visible:bg-primary"
        />
      </Link>
    </div>
  );
}
