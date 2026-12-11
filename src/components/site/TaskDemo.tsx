import { useEffect, useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WindowDetail } from "./WindowDetail";

type Change = {
  element: string;
  location: string;
  before: string;
  proposed: string;
  reason: string;
  short: string;
};

const sampleTasks = [
  {
    id: "doors",
    label: "Resize flagged doors to 920 mm",
    scope: "Level 02 · Sample model",
    summary:
      "Three sample doors are below the 920 mm review target. The proposal widens each opening and preserves the surrounding walls.",
    markers: [
      { x: 100, y: 80, tx: 104, ty: 77 },
      { x: 75, y: 90, tx: 45, ty: 81 },
      { x: 140, y: 132, tx: 144, ty: 130 },
    ],
    changes: [
      {
        element: "D-01",
        location: "Meeting room",
        before: "900 mm",
        proposed: "920 mm",
        reason: "Below the sample review target",
        short: "900 → 920",
      },
      {
        element: "D-02",
        location: "Office",
        before: "900 mm",
        proposed: "920 mm",
        reason: "Below the sample review target",
        short: "900 → 920",
      },
      {
        element: "D-03",
        location: "Store",
        before: "900 mm",
        proposed: "920 mm",
        reason: "Below the sample review target",
        short: "900 → 920",
      },
    ] satisfies Change[],
  },
  {
    id: "rooms",
    label: "Rename rooms using the project convention",
    scope: "Level 02 · Sample model",
    summary:
      "Three room names are prepared in a consistent Level 02 format. Review the proposed labels before accepting them.",
    markers: [
      { x: 31, y: 34, tx: 39, ty: 31 },
      { x: 115, y: 34, tx: 122, ty: 31 },
      { x: 31, y: 104, tx: 39, ty: 101 },
    ],
    changes: [
      {
        element: "R-01",
        location: "Studio",
        before: "Studio",
        proposed: "L02-STU-01",
        reason: "Apply the sample level / room convention",
        short: "RENAME",
      },
      {
        element: "R-02",
        location: "Meeting room",
        before: "Meeting",
        proposed: "L02-MTG-01",
        reason: "Apply the sample level / room convention",
        short: "RENAME",
      },
      {
        element: "R-03",
        location: "Office",
        before: "Office",
        proposed: "L02-OFF-01",
        reason: "Apply the sample level / room convention",
        short: "RENAME",
      },
    ] satisfies Change[],
  },
  {
    id: "walls",
    label: "Review duplicate wall types",
    scope: "Level 02 · Sample model",
    summary:
      "Two sample wall-type labels appear equivalent. The proposal consolidates their naming while leaving the modeled wall geometry unchanged.",
    markers: [
      { x: 100, y: 45, tx: 107, ty: 42 },
      { x: 100, y: 110, tx: 107, ty: 107 },
      { x: 140, y: 90, tx: 147, ty: 87 },
    ],
    changes: [
      {
        element: "W-01",
        location: "North partition",
        before: "Generic - 150",
        proposed: "Generic 150 mm",
        reason: "Matching sample type description",
        short: "REVIEW",
      },
      {
        element: "W-02",
        location: "Central partition",
        before: "Generic - 150",
        proposed: "Generic 150 mm",
        reason: "Matching sample type description",
        short: "REVIEW",
      },
      {
        element: "W-03",
        location: "East partition",
        before: "Generic 150",
        proposed: "Generic 150 mm",
        reason: "Standardize the sample type label",
        short: "REVIEW",
      },
    ] satisfies Change[],
  },
] as const;

type TaskId = (typeof sampleTasks)[number]["id"];
type Phase = "ready" | "processing" | "review" | "approved" | "rejected";

export function TaskDemo() {
  const [taskId, setTaskId] = useState<TaskId>("doors");
  const [phase, setPhase] = useState<Phase>("ready");
  const [progress, setProgress] = useState(0);
  const task = sampleTasks.find((item) => item.id === taskId) ?? sampleTasks[0];
  const isComplete = phase === "review" || phase === "approved" || phase === "rejected";

  useEffect(() => {
    if (phase !== "processing") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setProgress(100);
      return;
    }
    const timer = window.setInterval(() => setProgress((value) => Math.min(100, value + 10)), 120);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "processing" && progress === 100) setPhase("review");
  }, [phase, progress]);

  const reset = () => {
    setPhase("ready");
    setProgress(0);
  };

  const steps = [
    ["Task received", phase !== "ready"],
    ["Elements identified", isComplete || progress >= 40],
    ["Proposal prepared", isComplete || progress >= 80],
    ["Ready for review", isComplete],
  ] as const;
  const status =
    phase === "ready"
      ? "Ready"
      : phase === "processing"
        ? "Inspecting sample"
        : phase === "review"
          ? "Review required"
          : phase === "approved"
            ? "Approved in demo"
            : "Original kept";
  const wallHighlights =
    task.id === "walls"
      ? ["M100 21V65", "M100 95V159", "M85 90H140"]
      : task.id === "doors"
        ? ["M100 65V95", "M65 90H85", "M140 120V145"]
        : [];

  return (
    <section id="demo" className="scroll-mt-14 border-t border-border">
      <div className="grid lg:grid-cols-[0.85fr_1.4fr]">
        <div className="flex flex-col border-border">
          <div className="p-6 md:p-8">
            <p className="label mb-4 text-primary">Interactive study / 01</p>
            <h2 className="display text-3xl md:text-5xl">
              A small task.
              <br />A visible result.
            </h2>
          </div>
          <div className="border-t border-border p-6 md:px-8">
            <label className="label text-muted-foreground" htmlFor="demo-task">
              01 / Design task
            </label>
            <select
              id="demo-task"
              value={taskId}
              disabled={phase === "processing" || phase === "review"}
              onChange={(event) => {
                const nextTask = sampleTasks.find((item) => item.id === event.target.value);
                if (nextTask) {
                  setTaskId(nextTask.id);
                  setPhase("ready");
                  setProgress(0);
                }
              }}
              className="mt-3 w-full border-0 border-b border-foreground bg-transparent py-2 text-base font-medium outline-none transition-colors hover:border-primary focus:border-primary"
            >
              {sampleTasks.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <p className="mt-3 font-mono text-[9px] uppercase text-muted-foreground">
              Scope: {task.scope}
            </p>
          </div>
          <ol
            className="border-t border-border px-6 py-4 font-mono text-[10px] uppercase md:px-8"
            aria-label="Simulation progress"
          >
            {steps.map(([label, complete], index) => (
              <li key={label} className="flex items-center gap-3 py-1.5">
                <span
                  className={`size-1.5 transition-colors duration-300 ${complete ? "bg-primary" : "border border-border"}`}
                />
                <span className="text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                <span
                  className={`transition-colors duration-300 ${complete ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {label}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-auto border-t border-border p-6 text-sm text-muted-foreground md:px-8">
            Frontend sample only. No live AI or design-tool connection; your original model is not
            changed.
          </p>
        </div>

        <div className="flex flex-col border-t border-border lg:border-l lg:border-t-0">
          <div className="flex items-center justify-between border-b border-border px-6 py-3 md:px-8">
            <span className="label">Heron / Sample model</span>
            <span
              className="label flex items-center gap-2 text-primary"
              role="status"
              aria-live="polite"
            >
              <span
                className={`size-1.5 bg-primary ${phase === "processing" ? "animate-pulse" : ""}`}
              />
              {status}
            </span>
          </div>
          <div className="relative flex flex-1 items-center justify-center bg-muted/30 px-6 py-10 md:px-10">
            <span className="absolute left-6 top-4 font-mono text-[9px] uppercase text-muted-foreground md:left-8">
              Plan / Level 02
            </span>
            <span className="absolute right-6 top-4 font-mono text-[9px] uppercase text-muted-foreground md:right-8">
              Model study / Not to scale
            </span>
            <div className="relative w-full max-w-[480px]">
              <svg
                viewBox="0 0 240 200"
                className="w-full"
                fill="none"
                stroke="var(--foreground)"
                strokeLinecap="square"
                role="img"
                aria-label="Sample floor plan, Level 02 with selected sample elements highlighted"
                data-selected-task={task.id}
              >
                <g transform="translate(20 10)">
                  <path
                    d="M17 17H183V163H17Z M21 21V159H179V21Z"
                    fill="var(--foreground)"
                    fillRule="evenodd"
                    stroke="none"
                  />
                  <g fill="var(--background)" stroke="none">
                    <path d="M44 16.5H60V21.5H44Z M120 16.5H150V21.5H120Z M178.5 50H183.5V64H178.5Z M16.5 120H21.5V136H16.5Z" />
                  </g>
                  <g stroke="var(--foreground)" strokeWidth=".4">
                    <path d="M44 19H60 M120 19H150 M181 50V64 M19 120V136" />
                  </g>
                  <g stroke="var(--foreground)" strokeWidth="1.4">
                    <path d="M100 21V65 M100 95V159 M21 90H65 M85 90H179 M140 91V120 M140 145V159" />
                  </g>
                  <g stroke="var(--muted-foreground)" strokeWidth=".45">
                    <path d="M100 65L128.2 75 M65 90L71.5 109 M140 120L161.7 132" />
                    <path d="M100 95A30 30 0 0 0 128.2 75 M85 90A20 20 0 0 1 71.5 109 M140 145A25 25 0 0 0 161.7 132" />
                  </g>
                  <g stroke="var(--primary)" strokeWidth={phase === "approved" ? 2.8 : 2}>
                    {wallHighlights.map((path, index) => (
                      <path
                        key={`${task.id}-${path}`}
                        d={path}
                        pathLength="1"
                        strokeDasharray={phase === "ready" ? "3 2" : undefined}
                        className={phase === "processing" ? "draw-line" : ""}
                        style={{ animationDelay: `${index * 120}ms` }}
                      />
                    ))}
                  </g>
                  <g stroke="var(--muted-foreground)" strokeWidth=".4">
                    <path d="M17 174H183 M17 171V177 M183 171V177 M194 17V163 M191 17H197 M191 163H197" />
                  </g>
                  <g fontFamily="var(--font-mono)" fill="var(--muted-foreground)" stroke="none">
                    <text x="100" y="184" fontSize="5" textAnchor="middle">
                      16 000
                    </text>
                    <text
                      x="203"
                      y="90"
                      fontSize="5"
                      textAnchor="middle"
                      transform="rotate(90 203 90)"
                    >
                      14 000
                    </text>
                    <g fontSize="4" fill="var(--foreground)">
                      <text x="28" y="34">
                        STUDIO
                      </text>
                      <text x="108" y="34">
                        MEETING
                      </text>
                      <text x="28" y="104">
                        OFFICE
                      </text>
                      <text x="108" y="104">
                        STORE
                      </text>
                      <text x="148" y="104">
                        WC
                      </text>
                    </g>
                    <g fontSize="3.2">
                      <text x="28" y="40">
                        56 m²
                      </text>
                      <text x="108" y="40">
                        56 m²
                      </text>
                      <text x="28" y="110">
                        56 m²
                      </text>
                    </g>
                    <g transform="translate(168 30)" fill="var(--foreground)">
                      <path d="M0 -6L2.5 2H-2.5Z" />
                      <text x="-1.4" y="8" fontSize="4">
                        N
                      </text>
                    </g>
                  </g>
                  {task.markers.map((marker, index) => {
                    const change = task.changes[index];
                    if (!change) return null;
                    return (
                      <g
                        key={change.element}
                        className={phase === "processing" ? "animate-pulse" : ""}
                      >
                        <circle
                          cx={marker.x}
                          cy={marker.y}
                          r="4"
                          stroke="var(--primary)"
                          strokeWidth=".7"
                          strokeDasharray={phase === "ready" ? "1.5 1" : undefined}
                        />
                        <path
                          d={`M${marker.x - 2} ${marker.y}H${marker.x + 2} M${marker.x} ${marker.y - 2}V${marker.y + 2}`}
                          stroke="var(--primary)"
                          strokeWidth=".5"
                        />
                        <text
                          x={marker.tx}
                          y={marker.ty}
                          fontFamily="var(--font-mono)"
                          fontSize="4.2"
                          fill="var(--primary)"
                          stroke="none"
                        >
                          {change.element}
                        </text>
                        {isComplete && (
                          <text
                            x={marker.tx}
                            y={marker.ty + 5}
                            fontFamily="var(--font-mono)"
                            fontSize="3"
                            fill="var(--primary)"
                            stroke="none"
                          >
                            {change.short}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              </svg>
              <WindowDetail />
            </div>
          </div>

          <div className="grid border-t border-border sm:grid-cols-[1.2fr_1fr]" aria-live="polite">
            <div className="p-6 md:px-8">
              <span className="label text-primary">
                {phase === "approved"
                  ? "Sample proposal approved"
                  : phase === "rejected"
                    ? "Original retained"
                    : phase === "ready"
                      ? "Example proposal / Preview"
                      : phase === "processing"
                        ? `Inspecting sample · ${progress}%`
                        : "Proposed changes / Review"}
              </span>
              <p className="mt-3 text-sm leading-relaxed">{task.summary}</p>
              {phase === "processing" && (
                <div className="mt-4 h-px w-full bg-border">
                  <div
                    className="h-px bg-primary transition-[width] duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
              <div className="mt-5 grid grid-cols-[auto_1fr_1fr] border-y border-border font-mono text-[9px] uppercase">
                <span className="py-2 pr-3 text-muted-foreground">Element</span>
                <span className="border-l border-border px-2 py-2 text-muted-foreground">
                  Before
                </span>
                <span className="border-l border-border px-2 py-2 text-primary">Proposed</span>
                {task.changes.map((change) => (
                  <div
                    key={change.element}
                    className="col-span-3 grid grid-cols-[auto_1fr_1fr] border-t border-border py-2"
                  >
                    <span className="pr-3">
                      <span className="text-primary">{change.element}</span>
                      <span className="mt-0.5 block normal-case text-muted-foreground">
                        {change.location}
                      </span>
                    </span>
                    <span className="break-words border-l border-border px-2 text-muted-foreground line-through decoration-primary/50">
                      {change.before}
                    </span>
                    <span className="break-words border-l border-border px-2 font-medium text-foreground">
                      {change.proposed}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
                Illustrative sample values · {task.changes[0]?.reason}
              </p>
            </div>
            <dl className="border-t border-border p-6 text-xs sm:border-l sm:border-t-0 md:px-8">
              <div className="flex justify-between gap-2 border-b border-border pb-2">
                <dt className="label text-muted-foreground">Detected elements</dt>
                <dd>{task.changes.length} sample</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-border py-2">
                <dt className="label text-muted-foreground">Status</dt>
                <dd>
                  {phase === "approved"
                    ? "Approved in demo"
                    : phase === "rejected"
                      ? "Not applied"
                      : isComplete
                        ? "Awaiting decision"
                        : "Preview only"}
                </dd>
              </div>
              <p className="pt-2 text-muted-foreground">
                {phase === "approved"
                  ? "Success — this sample was approved in the page only. Your model is unchanged."
                  : phase === "rejected"
                    ? "The sample proposal was dismissed. No changes were applied."
                    : "Review each before-and-after value. Approval changes only this demonstration."}
              </p>
            </dl>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-4 md:px-8">
            <Button
              variant="ghost"
              size="icon"
              title="Reset demonstration"
              aria-label="Reset demonstration"
              onClick={reset}
            >
              <RotateCcw />
            </Button>
            {phase === "ready" ? (
              <Button
                onClick={() => {
                  setProgress(0);
                  setPhase("processing");
                }}
                className="label shadow-none transition-transform hover:translate-x-0.5"
              >
                Run sample task <ArrowRight />
              </Button>
            ) : phase === "processing" ? (
              <Button disabled className="label shadow-none">
                Preparing proposal…
              </Button>
            ) : phase === "review" ? (
              <div className="flex flex-wrap justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setPhase("rejected")}
                  className="label shadow-none"
                >
                  Keep original
                </Button>
                <Button onClick={() => setPhase("approved")} className="label shadow-none">
                  Approve sample changes <Check />
                </Button>
              </div>
            ) : (
              <Button variant="outline" onClick={reset} className="label shadow-none">
                Try another task <ArrowRight />
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
