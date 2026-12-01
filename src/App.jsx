import { useEffect, useMemo, useState } from "react";
import { Phone, Mail, Search, ChevronDown, MapPin, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { sampleNotices } from "@/data/notices";

const LOGO = "/logo.png";
const LOGO_FALLBACK = "https://www.academiacollege.edu.np/img/Logo/academiacollege_logo.png";
const PROGRAMS = ["All", "BSc CSIT", "BCA", "BBM", "BBS", "MBS"];
const CALENDAR = [
  { d: "1 Dec", who: "BCA VIII Semester", what: "Project proposal defence" },
  { d: "2 Dec", who: "BBM VI, BCA II Semester", what: "TU board examination" },
  { d: "4 Dec", who: "BCA VII Semester", what: "Internship final defense" },
  { d: "10 Dec", who: "B.Sc.CSIT VI Semester", what: "TU board examination" },
  { d: "16 Dec", who: "Everyone", what: "Prize distribution ceremony" },
];

const fmt = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function App() {
  const [notices, setNotices] = useState(sampleNotices);
  const [state, setState] = useState("loading"); // loading | live | offline
  const [program, setProgram] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);

  const load = async () => {
    setState("loading");
    try {
      const res = await fetch("/api/notices");
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      if (data.notices?.length) setNotices(data.notices);
      setState("live");
    } catch {
      setState("offline");
    }
  };
  useEffect(() => { load(); }, []);

  const shown = useMemo(
    () =>
      notices.filter(
        (n) =>
          (program === "All" || n.program === program || n.program === "All") &&
          (n.title + n.body).toLowerCase().includes(query.toLowerCase())
      ),
    [notices, program, query]
  );

  return (
    <div className="min-h-screen">
      <div className="bg-[#0b3d91] text-white text-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-1.5">
          <span className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> 01-5425393, 5443037</span>
          <a href="mailto:mail@academiacollege.edu.np" className="flex items-center gap-2 hover:underline">
            <Mail className="h-3.5 w-3.5" /> mail@academiacollege.edu.np
          </a>
        </div>
      </div>

      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4">
          <img
            src={LOGO}
            onError={(e) => { if (!e.currentTarget.src.includes("academiacollege.edu.np")) e.currentTarget.src = LOGO_FALLBACK; }}
            alt="Academia International College logo"
            className="h-14 w-14 object-contain"
          />
          <div>
            <h1 className="text-xl font-bold leading-tight">Academia International College</h1>
            <p className="text-sm text-muted-foreground">Notice Board · Tribhuvan University affiliated</p>
          </div>
          <Button asChild variant="outline" size="sm" className="ml-auto hidden sm:inline-flex">
            <a href="https://www.academiacollege.edu.np">College website</a>
          </Button>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1fr_300px]">
        <section>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search notices" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <Button variant="outline" onClick={load} disabled={state === "loading"}>
              <RefreshCw className={cn("h-4 w-4", state === "loading" && "animate-spin")} /> Refresh
            </Button>
          </div>

          <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter by program">
            {PROGRAMS.map((p) => (
              <Button key={p} size="sm" variant={program === p ? "default" : "outline"} onClick={() => setProgram(p)}>
                {p}
              </Button>
            ))}
          </div>

          {shown.length === 0 ? (
            <p className="border bg-white p-6 text-muted-foreground">
              No notices match. Clear the search or pick another program.
            </p>
          ) : (
            <ul className="divide-y border bg-white">
              {shown.map((n) => {
                const isOpen = open === n.id;
                return (
                  <li key={n.id}>
                    <button
                      onClick={() => setOpen(isOpen ? null : n.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start gap-4 p-4 text-left hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <div className="w-14 shrink-0 border-r pr-4 text-center">
                        <div className="text-2xl font-bold leading-none">{new Date(n.date).getDate()}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {new Date(n.date).toLocaleDateString("en-GB", { month: "short", year: "2-digit" })}
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h2 className="font-semibold leading-snug">{n.title}</h2>
                        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                          <Badge>{n.category}</Badge>
                          <span>{n.program === "All" ? "All programs" : n.program}</span>
                        </div>
                        {isOpen && (
                          <div className="mt-3 border-t pt-3">
                            <p className="max-w-prose whitespace-pre-line leading-relaxed">{n.body}</p>
                            <p className="mt-3 text-sm text-muted-foreground">
                              Published {fmt(n.date)} by {n.author || "Pratiksha Bhusal"}
                            </p>
                          </div>
                        )}
                      </div>
                      <ChevronDown className={cn("mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-3 text-sm text-muted-foreground" role="status">
            {state === "live" && "Notices are read from the college mailbox."}
            {state === "offline" && "Could not reach the mailbox. Showing saved notices."}
          </p>
        </section>

        <aside>
          <h2 className="mb-3 text-lg font-bold">Academic calendar, December</h2>
          <ul className="divide-y border bg-white">
            {CALENDAR.map((c) => (
              <li key={c.d + c.what} className="flex gap-3 p-3 text-sm">
                <span className="w-12 shrink-0 font-bold text-primary">{c.d}</span>
                <span><span className="font-semibold">{c.who}</span><br />{c.what}</span>
              </li>
            ))}
          </ul>
          <a className="mt-3 inline-block text-sm font-semibold text-primary hover:underline" href="https://www.academiacollege.edu.np/web/events">
            All events
          </a>
        </aside>
      </main>

      <footer className="border-t bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Gwarko Chowk, Lalitpur-7</span>
          <span>Notice board created by <strong className="text-foreground">Pratiksha Bhusal</strong></span>
        </div>
      </footer>
    </div>
  );
}
