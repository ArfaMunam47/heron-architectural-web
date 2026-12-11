import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Brands } from "@/components/site/Brands";
import { DiscoverMore, Reveal } from "@/components/site/Bits";
import { Workflow } from "@/components/site/Story";
import { TaskDemo } from "@/components/site/TaskDemo";
import { Button } from "@/components/ui/button";
import tower from "@/assets/tower.jpg";

export const Route = createFileRoute("/heron-chat-widget")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Heron Chat Widget — Ask, and Heron does it for you" },
      {
        name: "description",
        content:
          "Heron Chat sits on top of your design tool. Ask about your model or tell it what to change.",
      },
      { property: "og:title", content: "Heron Chat Widget" },
      {
        property: "og:description",
        content:
          "Ask about your model or tell it what to change — Heron makes the edit once you approve.",
      },
    ],
  }),
  component: ChatPage,
});

type Message = { role: "you" | "heron"; text: string; review?: boolean };

const initialMessages: Message[] = [
  { role: "you", text: "Flag any doors under 900 mm on Level 02." },
  {
    role: "heron",
    text: "The sample model has three doors to review. Resize them to 920 mm?",
    review: true,
  },
];

function ChatPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          role: "heron",
          text: "Sample response: a scoped proposal can be reviewed below. This preview does not connect to a live model.",
          review: true,
        },
      ]);
      setPending(false);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [pending]);

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || pending) return;
    setMessages((current) => [...current, { role: "you", text }]);
    setDraft("");
    setPending(true);
  };
  return (
    <>
      <Header />
      <main>
        <section className="grid min-h-[calc(100vh-7.5rem)] md:grid-cols-2">
          <div className="flex flex-col">
            <div className="flex-1 p-4">
              <p className="label text-muted-foreground fade-in">
                Your AI design agent, right in the tool
              </p>
              <h1 className="display mt-2 text-[clamp(2rem,3.6vw,3.6rem)]">
                <Reveal>Ask, and Heron</Reveal>
                <Reveal delay={120}>does it for you</Reveal>
              </h1>
            </div>
            <div className="grid grid-cols-[1.4fr_1fr] border-t border-border">
              <p className="p-4 text-[15px] leading-snug">
                Heron Chat sits on top of your design tool. Ask about your model or tell it what to
                change, and it makes the edit itself once you approve, without pulling you out of
                your work.
              </p>
              <div className="border-l border-border">
                <DiscoverMore to="/heron-dashboard" />
              </div>
            </div>
          </div>
          <div className="relative min-h-80 overflow-hidden border-l border-border">
            <img
              src={tower}
              width={1200}
              height={1008}
              alt="Line-drawn tower on a perspective grid with red geometric shapes"
              className="h-full w-full object-cover mix-blend-multiply fade-in [animation-duration:1.4s]"
            />
            <div className="absolute bottom-3 right-3 flex max-h-[48vh] w-[min(88%,24rem)] min-w-56 flex-col border-b-4 border-ink bg-background shadow-[0_0_0_1px_var(--color-border)] fade-in [animation-delay:600ms]">
              <div className="flex items-center justify-between bg-ink px-2 py-1.5 label text-ink-foreground">
                <span>Heron Chat</span>
                <span className="text-ink-foreground/60">Sample</span>
              </div>
              <div
                className="min-h-28 space-y-2 overflow-y-auto p-2"
                role="log"
                aria-label="Sample Heron conversation"
                aria-live="polite"
              >
                {messages.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`fade-in ${message.role === "you" ? "ml-auto w-fit max-w-[88%] bg-muted px-2 py-1" : "w-fit max-w-[92%] border-l-2 border-primary px-2 py-1"}`}
                  >
                    <p className="text-[10px] leading-snug">{message.text}</p>
                    {message.review && (
                      <a href="#demo" className="label mt-1 inline-flex text-primary underline">
                        Review sample →
                      </a>
                    )}
                  </div>
                ))}
                {pending && (
                  <p
                    className="w-fit border-l-2 border-primary px-2 py-1 font-mono text-[9px] text-muted-foreground fade-in"
                    role="status"
                  >
                    Preparing sample response…
                  </p>
                )}
              </div>
              <form onSubmit={sendMessage} className="m-2 flex min-w-0 border border-border">
                <input
                  aria-label="Write a sample design request"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Write a sample request…"
                  className="min-w-0 flex-1 bg-transparent px-2 py-1.5 font-mono text-[9px] outline-none placeholder:text-muted-foreground"
                />
                <Button
                  type="submit"
                  variant="ghost"
                  size="icon"
                  aria-label="Send sample request"
                  disabled={!draft.trim() || pending}
                  className="h-8 w-8 shrink-0 border-l border-border text-primary"
                >
                  <ArrowUpRight />
                </Button>
              </form>
            </div>
          </div>
        </section>
        <Brands />
        <Workflow />
        <TaskDemo />
      </main>
    </>
  );
}
