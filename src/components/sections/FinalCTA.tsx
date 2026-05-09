import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function FinalCTA() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-5 lg:px-8">
        <div className="relative card-paper-strong p-7 sm:p-10 lg:p-16 text-center overflow-hidden">
          {/* subtle decorative accents */}
          <div className="absolute top-0 left-0 w-32 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
          <div className="absolute bottom-0 right-0 w-32 h-px bg-gradient-to-l from-transparent via-accent to-transparent" />
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-accent/[0.06] blur-3xl rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-primary/[0.04] blur-3xl rounded-full" />

          <div className="relative">
            <div className="eyebrow">The bar is changing</div>
            <h2 className="mt-4 font-serif text-[30px] sm:text-[44px] lg:text-[56px] leading-[1.05] tracking-[-0.02em] text-foreground">
              The next great Indian advocate{" "}
              <span className="italic text-primary">won&apos;t work alone.</span>
            </h2>
            <p className="mt-5 sm:mt-6 text-[15px] sm:text-[16px] leading-[1.65] text-muted-foreground max-w-2xl mx-auto">
              They will work with ZapLaw. Free for the first ninety days, no card, no minimum. Built end-to-end in India by the team that built <span className="text-foreground font-medium">Zaptick</span>. Quietly being adopted by chambers from the Supreme Court bar to the moffusil courts of Allahabad and Madras.
            </p>
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 sm:px-7 rounded-full bg-primary text-primary-foreground text-[14.5px] sm:text-[15px] font-medium hover:bg-[var(--primary-hover)] transition-colors shadow-md"
              >
                Start your 90-day free trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 sm:px-7 rounded-full text-foreground text-[14.5px] sm:text-[15px] font-medium border border-border-strong hover:border-foreground transition-colors"
              >
                Book a chamber walkthrough
              </Link>
            </div>
            <div className="mt-8 text-[12px] text-muted-foreground tracking-wide">
              No card required &middot; Free for every law student in India &middot; GST B2B invoicing &middot; Cancel anytime
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
