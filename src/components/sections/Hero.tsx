"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, Sparkles, BookOpen, FileText, Quote, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-12 sm:pt-16 lg:pt-24 pb-16 sm:pb-20 lg:pb-28 overflow-hidden">
      {/* Subtle court-architecture grid behind hero */}
      <div className="absolute inset-0 bg-grid-faint pointer-events-none" />
      <div className="ambient-glow w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] -top-40 -left-32 bg-primary/[0.05]" />
      <div className="ambient-glow w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] top-20 -right-40 bg-accent/[0.10]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
        {/* Left: copy */}
        <div className="lg:col-span-6 fade-rise">
          {/* Eyebrow with bar council reference */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-card/60 backdrop-blur-sm px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-foreground/80">
              For the Indian Bar · By the Indian Bar
            </span>
          </div>

          {/* Headline */}
          <h1 className="mt-5 sm:mt-6 font-serif text-[40px] sm:text-[56px] lg:text-[68px] leading-[1.04] sm:leading-[1.02] tracking-[-0.02em] text-foreground">
            Practice law.
            <br />
            <span className="italic text-primary">
              Not paperwork.
            </span>
          </h1>

          {/* Sub */}
          <p className="mt-5 sm:mt-6 text-[15.5px] sm:text-[17px] lg:text-[18px] leading-[1.6] text-muted-foreground max-w-[34rem]">
            ZapLaw is the AI workspace for Indian advocates — research every line of{" "}
            <span className="text-foreground font-medium">45 million judgments</span>,
            draft any petition from the facts, track every matter from filing to disposal, and walk into court ready. Built around how the bar actually works in India — from{" "}
            <span className="smallcaps text-foreground font-medium">cause list to case win</span>.
          </p>

          {/* CTAs */}
          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="px-6 sm:px-7 h-12 text-[14.5px] sm:text-[15px] w-full sm:w-auto">
              <Link href="/signup">
                Start free — no card, no minimum
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-6 sm:px-7 h-12 text-[14.5px] sm:text-[15px] w-full sm:w-auto">
              <Link href="#research">
                See it in action
              </Link>
            </Button>
          </div>

          {/* Trust line */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-x-5 sm:gap-x-7 gap-y-2.5 text-[12px] sm:text-[12.5px] text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-success" strokeWidth={2.25} />
              <span>BNS · BNSS · BSA aware</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 text-success" strokeWidth={2.25} />
              <span>Every citation sourced from the actual judgment</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-success" strokeWidth={2.25} />
              <span>By the team behind <span className="text-foreground font-medium">Zaptick</span></span>
            </div>
          </div>
        </div>

        {/* Right: product visual — AI Research mockup */}
        <div className="lg:col-span-6 fade-rise" style={{ animationDelay: "200ms" }}>
          <HeroProductVisual />
        </div>
      </div>
    </section>
  );
}

/**
 * The visual is a hand-composed mock of the AI Research experience.
 * Done with real markup (not images) so it stays crisp at every size
 * and visibly communicates the product's positioning at a glance.
 */
function HeroProductVisual() {
  return (
    <div className="relative">
      {/* Floating side note */}
      <div className="hidden lg:block absolute -top-8 -right-4 z-20 card-paper-strong p-4 w-[250px] rotate-[2deg]">
        <div className="flex items-start gap-2.5">
          <div className="h-7 w-7 rounded-md bg-accent-soft flex items-center justify-center shrink-0">
            <Quote className="h-3.5 w-3.5 text-foreground" strokeWidth={2} />
          </div>
          <div>
            <div className="text-[11.5px] font-medium text-foreground leading-tight">
              Hearing summary, drafted
            </div>
            <div className="text-[10.5px] text-muted-foreground mt-1 leading-snug">
              ZapLaw watched the order get uploaded and sent the client a sanitised update on WhatsApp.
            </div>
          </div>
        </div>
      </div>

      {/* Main browser-frame card */}
      <div className="relative card-paper-strong overflow-hidden">
        {/* faux toolbar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-foreground/[0.02]">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Sparkles className="h-3 w-3 text-accent" />
            <span className="font-mono">zaplaw.io / research</span>
          </div>
          <div className="w-12" />
        </div>

        {/* Search bar */}
        <div className="px-5 pt-5 pb-3">
          <div className="rounded-lg border border-border bg-background/60 px-4 py-3.5">
            <div className="text-[11px] font-medium text-muted-foreground tracking-wider uppercase mb-1.5">
              Ask anything in plain English
            </div>
            <div className="text-[14.5px] font-medium text-foreground leading-snug">
              Has the SC clarified the position on Section 138 NI Act after{" "}
              <span className="text-primary underline decoration-accent decoration-2 underline-offset-4">
                Dashrath Rupsingh
              </span>{" "}
              for cheques drawn outside the payee&apos;s territory?
              <span className="cursor-blink" />
            </div>
          </div>
        </div>

        {/* AI Answer */}
        <div className="px-5 pb-5">
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-foreground/[0.015]">
              <div className="h-5 w-5 rounded-sm bg-primary flex items-center justify-center">
                <Sparkles className="h-2.5 w-2.5 text-primary-foreground" />
              </div>
              <span className="text-[11.5px] font-semibold text-foreground">
                ZapLaw Research
              </span>
              <span className="text-[10px] text-muted-foreground ml-auto">
                Sonnet · 1,840 tokens · 4 sources
              </span>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-[13.5px] leading-[1.65] text-foreground">
                Yes. The Supreme Court in{" "}
                <CitationChip
                  caption="Bhaskar Industries v. Bhiwani Denim"
                  cite="(2001) 7 SCC 401"
                />{" "}
                and later in{" "}
                <CitationChip
                  caption="Dashrath Rupsingh Rathod v. State of Maharashtra"
                  cite="(2014) 9 SCC 129"
                />{" "}
                held that territorial jurisdiction lies where the cheque is dishonoured by the drawee bank.
              </p>
              <p className="text-[13.5px] leading-[1.65] text-foreground">
                Parliament responded with the{" "}
                <span className="font-medium">NI (Amendment) Act, 2015</span>, inserting Section 142(2) — restoring jurisdiction at the payee&apos;s branch where the cheque is delivered for collection.
              </p>
              <div className="flex items-start gap-2 mt-2 rounded-md border border-accent/40 bg-accent-soft/40 p-2.5">
                <ShieldCheck className="h-3.5 w-3.5 text-foreground/70 shrink-0 mt-0.5" />
                <p className="text-[11.5px] leading-snug text-foreground/80">
                  Every cited judgment is grounded against the source text. Click any citation to open the relevant paragraph.
                </p>
              </div>
            </div>
          </div>

          {/* Source chips */}
          <div className="mt-3 flex flex-wrap gap-2">
            <SourceChip court="SC" year="2014" name="Dashrath Rupsingh" />
            <SourceChip court="SC" year="2001" name="Bhaskar Industries" />
            <SourceChip court="P&H HC" year="2018" name="Suresh Kumar" />
            <SourceChip court="Bom HC" year="2022" name="Karan Lala" />
          </div>
        </div>
      </div>

      {/* Floating bottom note */}
      <div className="hidden lg:block absolute -bottom-6 -left-6 z-20 card-paper-strong p-3 w-[230px] rotate-[-1.5deg]">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-md bg-foreground/[0.04] border border-border flex items-center justify-center shrink-0">
            <FileText className="h-3.5 w-3.5 text-foreground/70" strokeWidth={2} />
          </div>
          <div>
            <div className="text-[11.5px] font-medium text-foreground leading-tight">
              Drafted SLP in 90 sec
            </div>
            <div className="text-[10.5px] text-muted-foreground mt-0.5">
              From facts. With citations.
            </div>
          </div>
          <ArrowUpRight className="h-3.5 w-3.5 text-foreground/40 ml-auto" />
        </div>
      </div>
    </div>
  );
}

function CitationChip({ caption, cite }: { caption: string; cite: string }) {
  return (
    <span className="inline">
      <span className="text-primary font-medium underline decoration-accent decoration-2 underline-offset-[3px]">
        {caption}
      </span>{" "}
      <span className="text-[10.5px] sm:text-[11px] text-muted-foreground font-mono whitespace-nowrap">{cite}</span>
    </span>
  );
}

function SourceChip({ court, year, name }: { court: string; year: string; name: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1">
      <span className="rounded-sm bg-primary text-primary-foreground text-[9px] font-bold tracking-wider px-1.5 py-0.5">
        {court}
      </span>
      <span className="text-[11px] font-medium text-foreground">{name}</span>
      <span className="text-[10px] text-muted-foreground font-mono">{year}</span>
    </div>
  );
}
