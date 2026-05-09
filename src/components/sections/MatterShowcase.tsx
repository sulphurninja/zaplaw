import { Briefcase, Calendar, FileStack, MessageSquareText, ArrowDown } from "lucide-react";

export function MatterShowcase() {
  return (
    <section id="matters" className="relative py-20 sm:py-24 lg:py-32 bg-background-alt border-y border-border overflow-hidden">
      <div className="ambient-glow w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] top-32 -left-32 bg-primary/[0.04]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <div className="eyebrow">Matters</div>
          <h2 className="mt-3 font-serif text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.05] tracking-[-0.02em] text-foreground">
            Every matter — completely under{" "}
            <span className="italic text-primary">your control</span>.
          </h2>
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-[1.65] text-muted-foreground">
            One workspace per matter. Pleadings, orders, evidence files, tasks, our notes, the running brief — and a private AI that has read every page in the file. Ask it anything; it answers from the record alone, never from the internet.
          </p>

          <div className="mt-8 space-y-4">
            <ListItem icon={Briefcase} label="Filing to disposal" body="Status, suit value, key dates, opposing counsel, the entire chronology of every order, application and IA — auto-extracted from the case file." />
            <ListItem icon={Calendar} label="Hearings, structured" body="Each listing comes back with bench observations, our submissions, action items and the next date — ready for the conference with the client." />
            <ListItem icon={FileStack} label="Documents, scoped to the matter" body="Every uploaded plaint, written statement, evidence affidavit, or annexure is auto-categorised, OCR'd and full-text searchable — only inside this matter." />
            <ListItem icon={MessageSquareText} label="The brief writes itself" body="As fresh orders and applications come in, ZapLaw keeps the running brief, the synopsis and the chronology up to date — so the next conference is always one tab away." />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <MatterHeader />
          <CaseTimelineMock />
          <CauseListMock />
        </div>
      </div>
    </section>
  );
}

function ListItem({
  icon: Icon,
  label,
  body,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  body: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 h-7 w-7 rounded-md bg-card border border-border flex items-center justify-center shrink-0">
        <Icon className="h-3.5 w-3.5 text-foreground" strokeWidth={1.75} />
      </div>
      <div>
        <div className="text-[14px] font-medium text-foreground">{label}</div>
        <div className="text-[13px] text-muted-foreground mt-1 leading-[1.6]">{body}</div>
      </div>
    </div>
  );
}

function MatterHeader() {
  return (
    <div className="card-paper-strong p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <div className="rounded-sm bg-primary text-primary-foreground text-[9.5px] font-bold tracking-wider uppercase px-1.5 py-0.5">
              Bom HC
            </div>
            <div className="text-[10.5px] text-muted-foreground font-mono">
              C.S. 412 / 2024
            </div>
            <div className="rounded-full bg-success/10 border border-success/20 text-success text-[9.5px] font-semibold uppercase tracking-wider px-2 py-0.5">
              Active
            </div>
          </div>
          <h3 className="font-serif text-[17px] sm:text-[20px] leading-tight tracking-[-0.01em] text-foreground">
            Mehta &amp; Associates v. Sterling Construction Co.
          </h3>
          <div className="text-[11.5px] sm:text-[12px] text-muted-foreground mt-1 leading-snug">
            Specific Performance · ₹14.2 Cr · Justice Khanna&apos;s court
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase text-foreground/55">
            Next hearing
          </div>
          <div className="text-[16px] sm:text-[18px] font-serif text-foreground mt-0.5">14 Mar</div>
          <div className="text-[10px] sm:text-[10.5px] text-muted-foreground">Item 23</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-5 -mx-5 px-5 border-b border-border overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-1 min-w-max">
          {["Overview", "Hearings", "Documents", "Tasks", "Brief", "AI Chat"].map((t, i) => (
            <div
              key={t}
              className={`shrink-0 px-3 py-2.5 text-[12px] font-medium border-b-2 ${
                i === 5
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              {t}
              {t === "AI Chat" && (
                <span className="ml-1.5 inline-flex items-center justify-center h-3.5 px-1 rounded-full bg-accent text-accent-foreground text-[8.5px] font-bold tracking-wider uppercase">
                  new
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-md bg-foreground/[0.02] border border-border p-3.5">
        <div className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-foreground/60 mb-2">
          Ask this matter
        </div>
        <div className="text-[12.5px] text-foreground">
          What did the bench say in the last hearing about specific performance vs. damages, and which precedents did opposing counsel rely on?
        </div>
      </div>
    </div>
  );
}

function CaseTimelineMock() {
  const EVENTS = [
    { date: "12 Feb 2025", label: "Order on IA No. 3", body: "Status quo continued. Next on merits.", kind: "order" },
    { date: "07 Feb 2025", label: "Rejoinder filed", body: "Replied to Defendant's affidavit at paras 4–9.", kind: "filing" },
    { date: "29 Jan 2025", label: "Hearing — partly heard", body: "Bench: 'Why not damages?' We argued Section 10, Specific Relief Act.", kind: "hearing" },
    { date: "14 Jan 2025", label: "Plaint filed", body: "Filed under O.7 R.1 with court fee ₹1.42L.", kind: "filing" },
  ];

  return (
    <div className="card-paper-strong p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="font-serif text-[15px] text-foreground">Timeline</div>
        <div className="text-[10.5px] text-muted-foreground">4 events · last 30 days</div>
      </div>
      <div className="relative pl-5">
        <div className="absolute left-[7px] top-1.5 bottom-1.5 w-px bg-border" />
        {EVENTS.map((e, i) => (
          <div key={i} className="relative pb-4 last:pb-0">
            <div className="absolute -left-[18px] top-1 h-3 w-3 rounded-full bg-card border-2 border-primary" />
            <div className="flex items-baseline gap-3 mb-0.5">
              <div className="text-[11px] font-mono text-muted-foreground tabular-nums">
                {e.date}
              </div>
              <div className="text-[12.5px] font-medium text-foreground">{e.label}</div>
            </div>
            <div className="text-[11.5px] text-muted-foreground leading-[1.55]">{e.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CauseListMock() {
  return (
    <div id="cause-list" className="card-paper-strong p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <div className="font-serif text-[14px] sm:text-[15px] text-foreground">
            Tomorrow&apos;s cause list — yours alone
          </div>
          <div className="text-[10.5px] text-muted-foreground mt-0.5">
            14 Mar 2025 · 6 listings, 3 courts
          </div>
        </div>
        <div className="rounded-full bg-accent-soft border border-accent/40 text-foreground/80 text-[9.5px] font-semibold tracking-wider uppercase px-2 py-0.5 shrink-0">
          AI prioritised
        </div>
      </div>

      <div className="space-y-2">
        <CauseItem
          item="23"
          court="Bom HC"
          name="Mehta v. Sterling Construction"
          time="≈ 11:00"
          probability="High"
          highlight
        />
        <CauseItem
          item="08"
          court="Bom HC"
          name="ABC Industries — Section 11 A&C"
          time="≈ 10:35"
          probability="High"
        />
        <CauseItem
          item="47"
          court="DRT-I Mumbai"
          name="HDFC v. Vora Steel"
          time="≈ 14:15"
          probability="Mid"
        />
        <CauseItem
          item="119"
          court="Bom HC"
          name="Patel — admit application"
          time="≈ 16:00"
          probability="Low"
          dim
        />
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11.5px] text-muted-foreground">
        <ArrowDown className="h-3 w-3" />
        Two more listings — likely to be passed over
      </div>
    </div>
  );
}

function CauseItem({
  item,
  court,
  name,
  time,
  probability,
  highlight,
  dim,
}: {
  item: string;
  court: string;
  name: string;
  time: string;
  probability: "High" | "Mid" | "Low";
  highlight?: boolean;
  dim?: boolean;
}) {
  const probColor =
    probability === "High"
      ? "text-success bg-success/10 border-success/20"
      : probability === "Mid"
      ? "text-foreground bg-accent-soft border-accent/30"
      : "text-muted-foreground bg-foreground/[0.03] border-border";
  return (
    <div
      className={`rounded-md border px-3 py-2.5 ${
        highlight
          ? "border-accent/50 bg-accent-soft/40"
          : dim
          ? "border-border bg-foreground/[0.015] opacity-70"
          : "border-border bg-card"
      }`}
    >
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="font-mono text-[11px] sm:text-[12px] text-muted-foreground tabular-nums w-5 sm:w-6 shrink-0">
          {item}
        </div>
        <div className="rounded-sm bg-primary text-primary-foreground text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 shrink-0">
          {court}
        </div>
        <div className="flex-1 text-[12px] sm:text-[12.5px] font-medium text-foreground truncate min-w-0">
          {name}
        </div>
        <div className="hidden sm:block text-[11px] font-mono text-muted-foreground tabular-nums">{time}</div>
        <div className={`shrink-0 rounded-full text-[9.5px] font-semibold tracking-wider uppercase px-2 py-0.5 border ${probColor}`}>
          {probability}
        </div>
      </div>
      {/* time shown on its own line on mobile */}
      <div className="sm:hidden mt-1.5 ml-[60px] text-[10.5px] font-mono text-muted-foreground tabular-nums">
        {time}
      </div>
    </div>
  );
}
