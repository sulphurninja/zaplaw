import { Sparkles, ShieldCheck, ArrowUpRight, Layers, Network } from "lucide-react";

export function ResearchShowcase() {
  return (
    <section id="research" className="relative py-20 sm:py-24 lg:py-32 bg-background-alt border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
        {/* Left: copy */}
        <div className="lg:col-span-5">
          <div className="eyebrow">Research</div>
          <h2 className="mt-3 font-serif text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.05] tracking-[-0.02em] text-foreground">
            Research that{" "}
            <span className="italic text-primary">refuses</span> to make things up.
          </h2>
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-[1.65] text-muted-foreground">
            The reason most lawyers don&apos;t trust AI in court is hallucinated citations. ZapLaw was built backwards from that fear — every sentence the AI generates is matched to a retrieved judgment paragraph. Anything unmatched is flagged in amber. Every cite is validated against SCC, AIR, ILR or the eCopy before the answer ever reaches you.
          </p>

          <ul className="mt-8 space-y-4">
            <Feature
              icon={Network}
              title="Multi-hop, the way a lawyer thinks"
              body="Your question is split into sub-issues, each retrieved separately and then woven back together. So 'Has the SC ruled on X after Dashrath Rupsingh?' actually works."
            />
            <Feature
              icon={Layers}
              title="Hybrid search · Indian Kanoon + Manupatra + bare acts"
              body="Lexical + semantic + statute lookup, with a re-ranker on top. You will find the 2018 Bombay HC paragraph that you would have missed with a keyword search."
            />
            <Feature
              icon={ShieldCheck}
              title="Citation validation, before you do"
              body="If the AI cites a case, that case must appear in the retrieved sources — and the cited paragraph must contain the proposition. Otherwise, it is marked 'unverified' and you are warned."
            />
          </ul>

          <div className="mt-9 inline-flex items-center gap-2 text-[13px] font-medium text-primary group cursor-pointer">
            See a sample research session
            <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        {/* Right: precedent graph + answer mockup */}
        <div className="lg:col-span-7">
          <div className="card-paper-strong p-5 lg:p-6">
            {/* Header row */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-sm bg-primary flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-[12.5px] font-semibold text-foreground leading-none">
                    Precedent Chain
                  </div>
                  <div className="text-[10.5px] text-muted-foreground mt-0.5">
                    Section 138 NI Act · Territorial Jurisdiction
                  </div>
                </div>
              </div>
              <div className="rounded-full bg-success/10 text-success border border-success/20 px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase">
                4 verified
              </div>
            </div>

            {/* Visual chain */}
            <PrecedentGraph />

            {/* Answer paragraph */}
            <div className="mt-5 rounded-md border border-border bg-background-alt p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-foreground/70">
                  Synthesised answer
                </span>
              </div>
              <p className="text-[13px] leading-[1.7] text-foreground">
                The position evolved across <span className="font-medium">three Supreme Court rulings</span> and a <span className="font-medium">2015 amendment</span>. Today, jurisdiction lies at the payee&apos;s branch where the cheque is delivered for collection — restored by Section 142(2) NI Act.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  body: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <div className="mt-0.5 h-7 w-7 rounded-md bg-card border border-border flex items-center justify-center shrink-0">
        <Icon className="h-3.5 w-3.5 text-foreground" strokeWidth={1.75} />
      </div>
      <div>
        <div className="text-[14px] font-medium text-foreground">{title}</div>
        <div className="text-[13px] text-muted-foreground mt-1 leading-[1.6]">
          {body}
        </div>
      </div>
    </li>
  );
}

function PrecedentGraph() {
  const NODES = [
    { x: "8%", y: "50%", court: "SC", year: "1986", name: "K. Bhaskaran" },
    { x: "32%", y: "20%", court: "SC", year: "2001", name: "Bhaskar Industries" },
    { x: "32%", y: "80%", court: "SC", year: "2014", name: "Dashrath Rupsingh", overrules: true },
    { x: "62%", y: "50%", court: "PARL", year: "2015", name: "NI Amdt Act", legislative: true },
    { x: "92%", y: "50%", court: "SC", year: "2016", name: "Bridgestone India" },
  ];
  return (
    <div className="relative h-[230px] rounded-md bg-foreground/[0.015] border border-border overflow-x-auto overflow-y-hidden">
      <div className="relative h-full min-w-[540px]">
      {/* Faint guide lines */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        {/* node arrows */}
        <defs>
          <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 z" fill="oklch(0.45 0.02 260 / 0.5)" />
          </marker>
          <marker id="arrover" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 z" fill="oklch(0.55 0.18 25)" />
          </marker>
        </defs>
        <line x1="11" y1="48" x2="29" y2="22" stroke="oklch(0.45 0.02 260 / 0.5)" strokeWidth="0.4" markerEnd="url(#arr)" />
        <line x1="11" y1="52" x2="29" y2="78" stroke="oklch(0.45 0.02 260 / 0.5)" strokeWidth="0.4" markerEnd="url(#arr)" />
        <line x1="35" y1="22" x2="60" y2="48" stroke="oklch(0.45 0.02 260 / 0.5)" strokeWidth="0.4" markerEnd="url(#arr)" strokeDasharray="1.2 1" />
        <line x1="35" y1="78" x2="60" y2="52" stroke="oklch(0.55 0.18 25)" strokeWidth="0.6" markerEnd="url(#arrover)" />
        <line x1="65" y1="50" x2="89" y2="50" stroke="oklch(0.45 0.02 260 / 0.5)" strokeWidth="0.4" markerEnd="url(#arr)" />
      </svg>

      {NODES.map((n, idx) => (
        <div
          key={idx}
          style={{ left: n.x, top: n.y }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <div className={`flex items-center gap-1.5 rounded-full bg-card border ${n.overrules ? 'border-destructive/40' : n.legislative ? 'border-accent/50' : 'border-border'} px-2 py-1 shadow-sm`}>
            <span className={`rounded-sm text-[8px] font-bold tracking-wider px-1 py-0.5 ${n.legislative ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground'}`}>
              {n.court}
            </span>
            <span className="text-[10px] font-medium text-foreground whitespace-nowrap">{n.name}</span>
            <span className="text-[9px] text-muted-foreground font-mono">{n.year}</span>
          </div>
          {n.overrules && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[8px] font-semibold tracking-wider uppercase text-destructive bg-destructive/10 border border-destructive/30 rounded-sm px-1 whitespace-nowrap">
              overrules
            </div>
          )}
          {n.legislative && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[8px] font-semibold tracking-wider uppercase text-foreground bg-accent-soft border border-accent/40 rounded-sm px-1 whitespace-nowrap">
              statute
            </div>
          )}
        </div>
      ))}
      </div>
    </div>
  );
}
