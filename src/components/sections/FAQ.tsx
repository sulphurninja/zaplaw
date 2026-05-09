"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Will ZapLaw hallucinate citations? I cannot risk a fabricated cite before the bench.",
    a: (
      <>
        Hallucination is the single most dangerous failure mode in legal AI — and it is the problem ZapLaw was architected around from day one. Every AI response runs through a citation validator: each cited case must match a retrieved source, and the cited paragraph must contain the proposition. Anything unmatched is flagged in amber as &ldquo;unverified&rdquo;.
        <br />
        <br />
        Under the hood: Voyage AI&apos;s legal-domain embeddings, hybrid lexical + semantic retrieval over the SCC / AIR / ILR corpus, a re-ranker, and Claude as the generation model. The model only sees retrieved paragraphs, never raw memory.
        <br />
        <br />
        That said, ZapLaw is your assistant — not your advocate. Every output ships with a disclaimer and an audit trail. Always verify before signing or filing. The bar is your responsibility.
      </>
    ),
  },
  {
    q: "Where does my data live? My clients are sensitive — some are listed companies.",
    a: (
      <>
        Your matter documents are encrypted at rest with AES-256 and stored in{" "}
        <span className="font-medium">India-region MongoDB Atlas + AWS S3 (Mumbai)</span>. Per-organisation KMS keys mean even ZapLaw engineers cannot decrypt your files. Chambers and Firm plans include detailed audit logs, IP allow-listing, and SAML SSO. For top-tier firms with strict data-residency mandates we offer{" "}
        <span className="font-medium">on-premise / VPC deployment</span> — your servers, your control, the same product. We are also DPDPA-compliant by design, with consent records and data-subject rights baked in.
      </>
    ),
  },
  {
    q: "Is this BCI Rule 36 compliant? I do not want advertising-rule trouble.",
    a: (
      <>
        Yes. ZapLaw&apos;s own marketing follows BCI Rule 36 strictly — we do not make outcome-related claims, do not solicit clients on lawyers&apos; behalf, and the future Lawyer Directory (if and when launched) will operate as a passive listing only. Your client WhatsApp updates are sent from <span className="font-medium">your</span> chamber&apos;s verified business number, never from ZapLaw or Zaptick. We never market to your clients.
      </>
    ),
  },
  {
    q: "How is this different from Indian Kanoon, Manupatra, SCC Online, CaseMine or LegitQuest?",
    a: (
      <>
        Indian Kanoon is free legal search. Manupatra and SCC Online are paid databases your library already subscribes to — and ZapLaw cites them. CaseMine and LegitQuest layer AI on top of search.{" "}
        <span className="font-medium">ZapLaw is the workspace</span> — research is one of twelve modules.
        <br />
        <br />
        We are the only Indian legal product with: agentic AI with tool use, an MCP server (use ZapLaw from Claude Desktop or Cursor), voice-to-structured hearing notes, bulk records chat, BNS / BNSS / BSA-aware drafting, and a WhatsApp client portal. And we are built by the team behind <span className="font-medium">Zaptick</span> — already trusted by 10,000+ Indian businesses for verified WhatsApp Business operations.
      </>
    ),
  },
  {
    q: "I am a senior counsel with thirty years of dictation files. Can ZapLaw learn my style?",
    a: (
      <>
        Yes. The Chambers and Firm plans include a private knowledge vault. Upload your historical opinions, briefs, written submissions, successful petitions and rejoinders. Embeddings are computed inside our India region (or on-prem for Firm), and{" "}
        <span className="font-medium">your data is never used to train any shared model</span>. When you generate a new draft, ZapLaw retrieves your phrasing, your favoured authorities, your house style. After three months of use, it argues like a junior who has read every brief that ever left your chamber.
      </>
    ),
  },
  {
    q: "What about state-specific work — RERA, stamp duty, court fees, vakalatnamas?",
    a: (
      <>
        State-aware tools sit in the workspace: a limitation calculator with the Suo Motu COVID extension logic, court-fee schedules for Maharashtra, Delhi, Karnataka, Tamil Nadu, West Bengal, UP and the rest, stamp-duty estimators by document type, and a vakalatnama generator that prints court-ready on the right paper. State coverage expands monthly based on user requests.
      </>
    ),
  },
  {
    q: "Can my juniors and munshi use this without me babysitting them?",
    a: (
      <>
        That is the design goal. Every plan above Solo supports roles — Senior, Associate, Paralegal, Munshi / Clerk, Client. Permissions scope what each role can see and do, including approval gates before any AI-drafted message reaches a client&apos;s WhatsApp. Juniors get the AI leverage; you keep the supervision.
      </>
    ),
  },
  {
    q: "I want to use ZapLaw from Cursor or Claude Desktop. Is that actually real?",
    a: (
      <>
        Yes. ZapLaw publishes an MCP server (
        <span className="font-mono text-[12px]">npm install -g @zaplaw/mcp</span>
        ) that exposes your matters, research, drafter, and tools to any MCP-compatible client. Inside Claude Desktop or Cursor, you can say &ldquo;find Bombay HC judgments on §138 NI Act after 2022 from my ZapLaw matters&rdquo; and the model will call ZapLaw directly. As far as we know, an Indian-law-first MCP server is a world-first.
      </>
    ),
  },
  {
    q: "Why are you priced in INR while everyone else is dollarising?",
    a: (
      <>
        Because the Indian bar earns in rupees. ZapLaw is built end-to-end in India, hosted in India, billed in India with proper GST B2B invoicing. We do not need to charge you what an American firm pays — and we do not. Existing Zaptick customers also get 25% off the Solo Advocate and Chambers plans, since you already trust the Zap stack.
      </>
    ),
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-20 sm:py-24 lg:py-32 bg-background-alt border-y border-border">
      <div className="mx-auto max-w-4xl px-4 sm:px-5 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <div className="eyebrow">Honest answers</div>
          <h2 className="mt-3 font-serif text-[30px] sm:text-[48px] tracking-[-0.02em] text-foreground">
            The questions every Indian advocate asks.
          </h2>
          <p className="mt-3 text-[14.5px] sm:text-[15px] text-muted-foreground max-w-xl mx-auto">
            Hallucination. BCI Rule 36. DPDPA. Data residency. We don&apos;t hide from any of it — read on.
          </p>
        </div>

        <Accordion.Root
          type="single"
          collapsible
          defaultValue="item-0"
          className="space-y-3"
        >
          {FAQS.map((f, i) => (
            <Accordion.Item
              key={i}
              value={`item-${i}`}
              className="card-paper overflow-hidden"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group w-full flex items-center justify-between gap-3 sm:gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left text-[14px] sm:text-[15px] font-medium text-foreground hover:bg-foreground/[0.02] transition-colors">
                  <span className="font-serif text-[15px] sm:text-[16px] tracking-[-0.005em] leading-snug">{f.q}</span>
                  <Plus className="h-4 w-4 text-foreground/60 shrink-0 transition-transform group-data-[state=open]:rotate-45" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in data-[state=closed]:fade-out data-[state=open]:slide-in-from-top-1 data-[state=closed]:slide-out-to-top-1">
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-[13px] sm:text-[13.5px] leading-[1.7] text-muted-foreground">
                  {f.a}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
