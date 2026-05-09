import { Landmark, Gavel, BookMarked, ScrollText, FileSearch } from "lucide-react";

const COURTS = [
  { label: "Supreme Court", abbr: "SC" },
  { label: "Delhi HC", abbr: "DHC" },
  { label: "Bombay HC", abbr: "BHC" },
  { label: "Madras HC", abbr: "MHC" },
  { label: "Calcutta HC", abbr: "CHC" },
  { label: "Karnataka HC", abbr: "KHC" },
  { label: "+ 19 more High Courts", abbr: "HC" },
  { label: "NCLT / NCLAT", abbr: "NCLT" },
  { label: "ITAT", abbr: "ITAT" },
  { label: "RERA", abbr: "RERA" },
  { label: "DRT / DRAT", abbr: "DRT" },
  { label: "Consumer Forums", abbr: "NCDRC" },
];

const STATUTES = [
  "BNS 2023", "BNSS 2023", "BSA 2023",
  "IPC 1860", "CrPC 1973", "CPC 1908",
  "Evidence Act", "NI Act", "IT Act",
  "Companies Act 2013", "GST Act", "RERA",
  "Arbitration & Conciliation Act", "Limitation Act", "Specific Relief Act",
  "Indian Contract Act", "Transfer of Property Act", "Hindu Succession Act",
  "Trade Marks Act", "Copyright Act", "Patents Act",
];

export function TrustStrip() {
  return (
    <section className="relative py-14 sm:py-16 lg:py-20 border-y border-border bg-background-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <div className="eyebrow">The corpus</div>
          <h2 className="mt-3 font-serif text-[26px] sm:text-[36px] tracking-[-0.02em] text-foreground">
            Trained on the entire Indian legal record.
          </h2>
          <p className="mt-3 text-[14px] sm:text-[14.5px] text-muted-foreground max-w-2xl mx-auto">
            Every reportable judgment from 1950 to last week. Every bare act, every state amendment, every procedural circular. Indexed, embedded, and answerable — in plain English or your court&apos;s language.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden border border-border">
          <Stat
            value="45M+"
            label="Reportable judgments"
            sub="SC + 25 High Courts + tribunals"
            Icon={Gavel}
          />
          <Stat
            value="1.1 TB"
            label="Searchable legal text"
            sub="Lexical + semantic, end-to-end"
            Icon={FileSearch}
          />
          <Stat
            value="60+"
            label="Courts & forums"
            sub="From SC to state RERA & DRTs"
            Icon={Landmark}
          />
          <Stat
            value="100+"
            label="Bare acts & rules"
            sub="With BNS / BNSS / BSA mapping"
            Icon={ScrollText}
          />
        </div>

        {/* Courts ticker */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted-foreground">
              Courts & Forums
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="h-1 w-1 rounded-full bg-success" />
              <span>Live sync with eCourts cause lists</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {COURTS.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5"
              >
                <span className="rounded-sm bg-primary text-primary-foreground text-[9.5px] font-bold tracking-wider px-1.5 py-0.5">
                  {c.abbr}
                </span>
                <span className="text-[12.5px] font-medium text-foreground">{c.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Statutes scrolling marquee */}
        <div className="mt-10">
          <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted-foreground mb-4">
            Statutes & Codes
          </div>
          <div className="relative overflow-hidden mask-edges">
            <div className="flex gap-8 animate-marquee whitespace-nowrap">
              {[...STATUTES, ...STATUTES].map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-[14px] font-serif text-foreground/70"
                >
                  <BookMarked className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .mask-edges {
          mask-image: linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%);
        }
      `}</style>
    </section>
  );
}

function Stat({
  value,
  label,
  sub,
  Icon,
}: {
  value: string;
  label: string;
  sub: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}) {
  return (
    <div className="bg-card p-5 sm:p-7">
      <div className="flex items-start justify-between mb-4 sm:mb-5">
        <div className="font-serif text-[28px] sm:text-[36px] lg:text-[44px] leading-none tracking-[-0.02em] text-foreground">
          {value}
        </div>
        <Icon className="h-4 w-4 text-foreground/40" />
      </div>
      <div className="text-[12.5px] sm:text-[13.5px] font-medium text-foreground leading-tight">{label}</div>
      <div className="text-[11px] sm:text-[12px] text-muted-foreground mt-1">{sub}</div>
    </div>
  );
}
