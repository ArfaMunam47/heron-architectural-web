import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Bits";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Pricing — Heron AI" },
      {
        name: "description",
        content:
          "Start free, then let Heron work inside your tools. Move up, down, or cancel whenever you like.",
      },
      { property: "og:title", content: "Pricing — Pay for the hours you get back" },
      {
        property: "og:description",
        content: "Free, Standard, Business and Enterprise plans for Heron AI.",
      },
    ],
  }),
  component: Pricing,
});

const plans = [
  {
    n: "Free",
    d: "Illustrative tier for individuals exploring the Heron concept.",
    m: 0,
    cta: "Contact us",
    dark: false,
  },
  {
    n: "Standard",
    d: "Illustrative tier for individuals and small firms studying a Revit-oriented workflow.",
    m: 99,
    cta: "Contact us",
    dark: false,
  },
  {
    n: "Business",
    d: "Illustrative tier for teams considering shared review workflows.",
    m: 295,
    cta: "Contact us",
    dark: true,
  },
  {
    n: "Enterprise",
    d: "Illustrative tier for larger organizations evaluating future needs.",
    m: null,
    cta: "Contact us",
    dark: false,
  },
];
const rows: [string, (string | boolean)[]][] = [
  ["Chat widget: ask about your model", [true, true, true, true]],
  ["Projects", ["1 project", "Unlimited", "Unlimited", "Unlimited"]],
  ["In-tool agent in Revit", [false, true, true, true]],
  ["Dashboard & approvals", [false, true, true, true]],
  ["Seats", ["1", "Up to 5", "Up to 50", "Custom"]],
  ["SSO & audit log", [false, false, true, true]],
  ["Support", ["Community", "Email", "Priority", "Dedicated"]],
];

function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <Header />
      <main>
        <section className="grid md:grid-cols-[1fr_3fr]">
          <div className="hidden md:block" />
          <div className="border-l border-border px-4 pb-8 pt-12 text-center">
            <h1 className="display text-[clamp(2rem,3.8vw,3.6rem)]">
              <Reveal>Pay for the hours</Reveal>
              <Reveal delay={120}>you get back</Reveal>
            </h1>
            <p className="mt-3 text-[15px] fade-in [animation-delay:400ms]">
              A concept pricing study for discussion. No plan or payment is available through this
              page.
            </p>
          </div>
        </section>
        <div className="grid border-t border-border md:grid-cols-[1fr_3fr]">
          <div className="hidden md:block" />
          <div
            className="grid grid-cols-2 border-l border-border"
            role="group"
            aria-label="Pricing period"
          >
            {[false, true].map((y) => (
              <Button
                variant="ghost"
                key={String(y)}
                aria-pressed={yearly === y}
                onClick={() => setYearly(y)}
                className={`py-2 label transition-colors ${yearly === y ? "bg-ink text-ink-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {y ? (
                  <>
                    <span className="text-primary">✦</span> Yearly example
                  </>
                ) : (
                  "Monthly"
                )}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 border-t border-border md:grid-cols-[1fr_repeat(4,0.75fr)]">
          <div className="hidden md:block" />
          {plans.map((p, i) => (
            <div
              key={p.n}
              className="flex min-h-[220px] flex-col border-l border-border p-4 fade-in md:min-h-[250px]"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <span className="text-[11px] font-bold uppercase">{p.n}</span>
              <span className="mt-1 min-h-10 text-[10px] leading-tight text-muted-foreground">
                {p.d}
              </span>
              <span className="mt-5 text-2xl font-semibold tracking-tight">
                {p.m === null ? "CUSTOM" : `$${yearly ? Math.round(p.m * 0.85) : p.m}`}
                {p.m ? <span className="ml-1 font-mono text-[7px] uppercase">/month</span> : null}
              </span>
              <Link
                to="/contact-us"
                className={`group mt-auto flex items-center justify-between px-2 py-2 label transition-colors ${p.dark ? "bg-ink text-ink-foreground hover:bg-primary" : "bg-primary text-primary-foreground hover:bg-ink"}`}
              >
                {p.cta}
                <span className="border-l border-current/30 pl-2 transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          ))}
        </div>
        <p className="border-t border-border px-4 py-3 label text-muted-foreground">
          Illustrative concept rates only · No plans or payments are offered
          {yearly ? " · Yearly example shown as a monthly equivalent" : ""}
        </p>
        <div
          className="overflow-x-auto"
          role="region"
          aria-label="Plan feature comparison"
          tabIndex={0}
        >
          <div className="min-w-[640px]">
            <div className="grid grid-cols-[1fr_repeat(4,0.75fr)] border-t border-border">
              <span className="p-4 label">Compare plans</span>
              {plans.map((p) => (
                <span key={p.n} className="border-l border-border p-4 label">
                  {p.n}
                </span>
              ))}
            </div>
            {rows.map(([k, vals]) => (
              <div key={k} className="grid grid-cols-[1fr_repeat(4,0.75fr)] border-t border-border">
                <div className="p-4 text-[12px]">{k}</div>
                {vals.map((v, i) => (
                  <div key={i} className="border-l border-border p-4 text-[12px]">
                    {v === true ? (
                      <span className="inline-flex h-3 w-3 items-center justify-center bg-muted-foreground text-[8px] text-background">
                        ✓
                      </span>
                    ) : v === false ? (
                      <span className="text-muted-foreground">—</span>
                    ) : (
                      v
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
