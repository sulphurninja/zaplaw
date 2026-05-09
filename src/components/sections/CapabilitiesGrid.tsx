import {
  BookOpen,
  PenTool,
  Briefcase,
  CalendarRange,
  FileSearch,
  Sparkles,
  Mic,
  Calculator,
  Bot,
  Layers,
  ScrollText,
  Users,
} from "lucide-react";

const CAPABILITIES = [
  {
    icon: BookOpen,
    title: "AI Legal Research",
    body: "Ask in plain English across 45 million Indian judgments. Get a cited paragraph, not a list of blue links. Every claim is grounded against the actual reportable text — Manupatra, SCC, ILR or the e-copy.",
    pill: "Hybrid RAG · Re-ranker",
  },
  {
    icon: PenTool,
    title: "AI Drafter",
    body: "Writs, SLPs, bail applications, plaints, written statements, replies, rejoinders, legal notices, vakalatnamas, contracts. Court-format aware. Citations auto-inserted. Indian phraseology, not foreign templates.",
    pill: "60+ Indian templates",
  },
  {
    icon: Briefcase,
    title: "Matter Workspace",
    body: "Every matter, one workspace — pleadings, orders, evidence files, our notes, opposite counsel's tactics, the running brief — and an AI that has read every page of the file.",
    pill: "Per-matter RAG",
  },
  {
    icon: CalendarRange,
    title: "Cause List Intelligence",
    body: "All 25 High Courts, the Supreme Court, NCLT, ITAT, district courts and tribunals — aggregated by 7 a.m. ZapLaw flags which item is likely to be reached and which is going for adjournment.",
    pill: "Live eCourts sync",
  },
  {
    icon: FileSearch,
    title: "Records Analyzer",
    body: "Drop a 10,000-page paper-book. Chat with it. Pull PW3's exact testimony, the 2017 sale-deed, or the impugned circular — without scrolling till 1 a.m.",
    pill: "OCR · Privilege-aware",
  },
  {
    icon: Sparkles,
    title: "Argument Builder",
    body: "Issues plus brief facts in. Structured arguments out — for and against — with supporting precedents, anticipated counter-arguments and a 50-question cross-examination chart.",
    pill: "Cross-exam ready",
  },
  {
    icon: Mic,
    title: "Voice Hearing Notes",
    body: "Record on-device in the courtroom. After the hearing, get a structured note: bench's questions, our submissions, observations against us, next date, action items, instructions to the client.",
    pill: "Works offline",
  },
  {
    icon: ScrollText,
    title: "BNS / BNSS / BSA Mapping",
    body: "IPC §420 to BNS §318(4), CrPC §164 to BNSS §183, Evidence Act §65B to BSA §63. Auto-translated inside your drafts. Knows the cut-over date and what survives the transition.",
    pill: "Post 1 July 2024",
  },
  {
    icon: Calculator,
    title: "Counsel's Tools",
    body: "Limitation calculator (with the Suo Motu COVID extension logic), state-wise court fee, stamp duty estimator, vakalatnama generator, citation parser, and a paragraph-numberer that doesn't break.",
    pill: "State-by-state",
  },
  {
    icon: Bot,
    title: "Agentic AI",
    body: "Ask once: \"Prep me for Mehta v. State at 11 tomorrow.\" The agent pulls the matter file, reads the last order, finds three on-point precedents, drafts a one-pager — before your morning chai.",
    pill: "Claude tool-use",
  },
  {
    icon: Layers,
    title: "Chamber Knowledge Vault",
    body: "Your playbooks, opinions, contracts, and research — embedded and retrievable across the chamber. The longer your team uses ZapLaw, the more it argues like a senior in your office.",
    pill: "Per-firm, never trained on",
  },
  {
    icon: Users,
    title: "Client WhatsApp Updates",
    body: "Hearing summaries auto-drafted by AI, sanitised for the client, and sent over WhatsApp via Zaptick. Stop fielding \"sir, kya hua aaj?\" calls at 9 p.m.",
    pill: "Powered by Zaptick",
  },
];

export function CapabilitiesGrid() {
  return (
    <section id="capabilities" className="relative py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="eyebrow">The workspace</div>
          <h2 className="mt-3 font-serif text-[32px] sm:text-[48px] lg:text-[56px] leading-[1.05] tracking-[-0.02em] text-foreground">
            Twelve products. One workspace.
            <br />
            <span className="italic text-foreground/70">All fluent in Indian law.</span>
          </h2>
          <p className="mt-5 sm:mt-6 text-[15px] sm:text-[16px] leading-[1.65] text-muted-foreground">
            Stop stitching together Indian Kanoon, Manupatra, MS Word, an Excel sheet of cause lists, your munshi&apos;s diary, your associate&apos;s WhatsApp, and your own memory. ZapLaw is the operating system of the Indian practice — and the only legal SaaS built end-to-end in India, for India.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CAPABILITIES.map((cap, i) => (
            <CapabilityCard key={cap.title} {...cap} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilityCard({
  icon: Icon,
  title,
  body,
  pill,
  index,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  body: string;
  pill: string;
  index: number;
}) {
  return (
    <div className="group relative card-paper p-6 hover:border-border-strong hover:-translate-y-0.5 transition-all duration-300">
      {/* serial number — gives the legal-document feel */}
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-wider text-foreground/30">
        {String(index + 1).padStart(2, "0")} / 12
      </div>

      <div className="h-9 w-9 rounded-md bg-foreground/[0.04] border border-border flex items-center justify-center mb-5 group-hover:bg-accent-soft group-hover:border-accent/40 transition-colors">
        <Icon className="h-4 w-4 text-foreground" strokeWidth={1.75} />
      </div>

      <h3 className="font-serif text-[20px] tracking-[-0.01em] text-foreground leading-tight">
        {title}
      </h3>

      <p className="mt-3 text-[13.5px] leading-[1.65] text-muted-foreground">
        {body}
      </p>

      <div className="mt-5 inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-foreground/60">
        <span className="h-1 w-1 rounded-full bg-accent" />
        {pill}
      </div>
    </div>
  );
}
