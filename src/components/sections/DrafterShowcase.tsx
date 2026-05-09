import { FileText, Wand2, Check, Sparkles, BookOpen } from "lucide-react";

export function DrafterShowcase() {
  return (
    <section id="drafter" className="relative py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
        {/* Left: mockup */}
        <div className="lg:col-span-7 lg:order-1 order-2">
          <DrafterMock />
        </div>

        {/* Right: copy */}
        <div className="lg:col-span-5 lg:order-2 order-1">
          <div className="eyebrow">Drafting</div>
          <h2 className="mt-3 font-serif text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.05] tracking-[-0.02em] text-foreground">
            From the facts.
            <br />
            <span className="italic text-primary">Not the blank page.</span>
          </h2>
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-[1.65] text-muted-foreground">
            Every petition starts the same way — copy-pasting from the last similar matter, then editing the names. ZapLaw flips it. Tell it the brief facts, the cause of action and the prayer. It returns a court-ready draft — correct BNS / BNSS sections, real precedents, the spacing the Registry actually accepts, your chambers&apos; phrasing.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <Bullet icon={FileText} label="60+ Indian templates" sub="Writs, SLPs, plaints, WS, replies, IAs, NCLT, RERA…" />
            <Bullet icon={BookOpen} label="Cited from the actual judgment" sub="No fake citations. Ever." />
            <Bullet icon={Wand2} label="Hover to refine" sub='"Strengthen", "Add precedent", "Tone it down"' />
            <Bullet icon={Check} label="Registry-format aware" sub="SC para numbering, HC margins, font sizes" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Bullet({
  icon: Icon,
  label,
  sub,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  sub: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 h-7 w-7 rounded-md bg-foreground/[0.04] border border-border flex items-center justify-center shrink-0">
        <Icon className="h-3.5 w-3.5 text-foreground" strokeWidth={1.75} />
      </div>
      <div>
        <div className="text-[13.5px] font-medium text-foreground leading-tight">
          {label}
        </div>
        <div className="text-[12px] text-muted-foreground mt-0.5">{sub}</div>
      </div>
    </div>
  );
}

function DrafterMock() {
  return (
    <div className="relative">
      <div className="card-paper-strong overflow-hidden">
        {/* Tab strip */}
        <div className="flex items-center gap-1 px-4 pt-3 border-b border-border bg-foreground/[0.02]">
          {[
            { label: "Draft", active: true },
            { label: "Sources", active: false },
            { label: "History", active: false },
          ].map((t) => (
            <div
              key={t.label}
              className={`px-3 py-1.5 text-[11.5px] font-medium rounded-t-md ${
                t.active
                  ? "bg-card text-foreground border border-b-0 border-border"
                  : "text-muted-foreground"
              }`}
            >
              {t.label}
            </div>
          ))}
          <div className="ml-auto flex items-center gap-2 pb-1 text-[10.5px] text-muted-foreground">
            <span className="font-mono">Bail Application — BNSS § 480</span>
          </div>
        </div>

        <div className="grid grid-cols-12">
          {/* Left: form input */}
          <div className="col-span-12 sm:col-span-5 border-r border-border bg-foreground/[0.015] p-5 space-y-4">
            <div>
              <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-foreground/60 mb-1.5">
                Template
              </div>
              <div className="rounded-md border border-border bg-card p-3 flex items-center gap-2.5">
                <div className="h-7 w-7 rounded-md bg-accent-soft flex items-center justify-center">
                  <FileText className="h-3.5 w-3.5 text-foreground" />
                </div>
                <div>
                  <div className="text-[12px] font-medium text-foreground leading-tight">
                    Regular Bail Application
                  </div>
                  <div className="text-[10.5px] text-muted-foreground">
                    BNSS · Sessions Court
                  </div>
                </div>
              </div>
            </div>

            <FormField label="Accused" value="Ramesh Pawar" />
            <FormField label="FIR" value="142 / 2025, Andheri P.S." />
            <FormField label="Sections" value="BNS 318(4), 316(5)" />
            <FormField label="Custody since" value="04 Mar 2025" />
            <FormField label="Grounds" value="Permanent address; cooperation with investigation; no antecedents…" multiline />

            <button className="w-full h-9 rounded-full bg-primary text-primary-foreground text-[12.5px] font-medium inline-flex items-center justify-center gap-2 mt-1">
              <Sparkles className="h-3.5 w-3.5" />
              Generate draft
            </button>
          </div>

          {/* Right: generated output */}
          <div className="col-span-12 sm:col-span-7 p-5 bg-card">
            <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-foreground/60 mb-3">
              Generated Draft
            </div>
            <div className="font-serif text-[12px] sm:text-[12.5px] leading-[1.7] text-foreground space-y-2.5">
              <div className="text-center font-semibold tracking-wide text-[11.5px] sm:text-[12.5px]">
                IN THE COURT OF SESSIONS, GREATER MUMBAI
              </div>
              <div className="text-center text-[10.5px] sm:text-[11px]">
                Bail Application No. ___ of 2025
              </div>
              <div className="text-center font-medium pt-1">In re: Ramesh Pawar</div>
              <div className="border-t border-border my-3" />
              <div>
                <span className="font-semibold">1.</span> The Applicant is the accused in FIR No.{" "}
                <span className="bg-accent-soft px-1 rounded-sm">142 / 2025</span> dated{" "}
                <span className="bg-accent-soft px-1 rounded-sm">04.03.2025</span> registered at Andheri Police Station for offences under{" "}
                <span className="bg-accent-soft px-1 rounded-sm">Sections 318(4) and 316(5) of the Bharatiya Nyaya Sanhita, 2023</span>.
              </div>
              <div>
                <span className="font-semibold">2.</span> The principles governing grant of regular bail were summarised by the Hon&apos;ble Supreme Court in{" "}
                <span className="text-primary underline decoration-accent decoration-2 underline-offset-[3px]">
                  Sanjay Chandra v. CBI
                </span>{" "}
                <span className="text-[10px] font-mono text-muted-foreground">
                  (2012) 1 SCC 40
                </span>
                , wherein it was held that…
              </div>
            </div>

            {/* hover suggestion popover */}
            <div className="mt-4 rounded-md border border-accent/40 bg-accent-soft/30 p-3 flex items-start gap-2.5">
              <Wand2 className="h-3.5 w-3.5 text-foreground/70 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="text-[11.5px] font-semibold text-foreground">
                  Suggestion
                </div>
                <div className="text-[11.5px] text-foreground/80 mt-0.5 leading-snug">
                  Para 2 — also cite{" "}
                  <span className="text-primary underline decoration-accent decoration-2 underline-offset-2">
                    Satender Kumar Antil v. CBI (2022)
                  </span>{" "}
                  for the triple test.
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button className="text-[10.5px] font-medium text-foreground rounded-full bg-card border border-border px-2.5 py-1">
                    Insert
                  </button>
                  <button className="text-[10.5px] text-muted-foreground">
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField({
  label,
  value,
  multiline,
}: {
  label: string;
  value: string;
  multiline?: boolean;
}) {
  return (
    <div>
      <div className="text-[10px] font-semibold tracking-[0.14em] uppercase text-foreground/55 mb-1">
        {label}
      </div>
      <div
        className={`rounded-md border border-border bg-card px-2.5 py-1.5 text-[12px] text-foreground ${
          multiline ? "leading-snug" : ""
        }`}
      >
        {value}
      </div>
    </div>
  );
}
