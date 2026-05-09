import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const TIERS = [
  {
    name: "Pupil",
    price: "Free",
    period: "forever, while you study",
    blurb: "For LLB students, pupils and young Bar entrants. The full ZapLaw — not a crippled trial.",
    cta: "Verify enrolment",
    href: "/signup?plan=pupil",
    features: [
      "50 AI credits per month",
      "Up to 5 matters / moot files",
      "Full research engine",
      "Basic drafter (5 templates)",
      "Statute & bare-act search",
      "Exports watermarked",
    ],
    accent: false,
  },
  {
    name: "Solo Advocate",
    price: "₹999",
    period: "/ month, billed yearly",
    blurb: "For independent advocates with their own roll number. Unlimited matters, full AI, GST invoices.",
    cta: "Start 14-day trial",
    href: "/signup?plan=solo",
    features: [
      "1,000 AI credits per month",
      "Unlimited matters",
      "All 60+ Indian drafter templates",
      "Argument builder + cross-exam plan",
      "Cause-list + eCourts sync",
      "GST B2B invoicing via Razorpay",
    ],
    accent: false,
  },
  {
    name: "Chambers",
    price: "₹2,499",
    period: "/ seat / month",
    blurb: "For litigation chambers from 3 to 25 advocates. Junior + senior + munshi, on the same page.",
    cta: "Talk to our team",
    href: "/contact?plan=chambers",
    features: [
      "Everything in Solo Advocate",
      "Real-time collaboration on matters",
      "Voice notes from courtrooms",
      "Client WhatsApp updates via Zaptick",
      "ZapLaw MCP server access",
      "Practice analytics + billable hours",
    ],
    accent: true,
  },
  {
    name: "Law Firm",
    price: "₹4,999",
    period: "/ seat / month · 10 seats+",
    blurb: "For full-service firms. Litigation + transactional + advisory in one workspace. On-prem option for sensitive practices.",
    cta: "Talk to our team",
    href: "/contact?plan=firm",
    features: [
      "Everything in Chambers",
      "Bulk records / discovery analyser",
      "Contract review + redline + CLM",
      "Firm knowledge vault — never trained on",
      "SAML SSO + DPDPA audit logs",
      "Dedicated CS + 4-hour SLA",
    ],
    accent: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="eyebrow">Pricing</div>
          <h2 className="mt-3 font-serif text-[32px] sm:text-[48px] lg:text-[56px] leading-[1.05] tracking-[-0.02em] text-foreground">
            Priced for the Indian bar.
          </h2>
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-[1.65] text-muted-foreground">
            Free for every law student in India. Honest INR pricing for solos and chambers — not USD-converted SaaS. Enterprise terms for firms, including on-premise / VPC deployment where DPDPA or client confidentiality demands it.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`relative card-paper p-6 flex flex-col ${
                t.accent
                  ? "border-primary/40 ring-1 ring-primary/30 shadow-md"
                  : ""
              }`}
            >
              {t.accent && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-primary text-primary-foreground text-[10px] font-bold tracking-[0.14em] uppercase px-3 py-1">
                  Most popular
                </div>
              )}
              <div className="text-[12px] font-semibold tracking-[0.16em] uppercase text-foreground/65">
                {t.name}
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-serif text-[36px] tracking-[-0.02em] text-foreground">
                  {t.price}
                </span>
                <span className="text-[12.5px] text-muted-foreground">{t.period}</span>
              </div>
              <p className="mt-3 text-[12.5px] text-muted-foreground leading-[1.55] min-h-[3.5rem]">
                {t.blurb}
              </p>

              <Link
                href={t.href}
                className={`mt-5 inline-flex h-10 px-5 rounded-full text-[13px] font-medium items-center justify-center gap-1.5 transition-all ${
                  t.accent
                    ? "bg-primary text-primary-foreground hover:bg-[var(--primary-hover)]"
                    : "bg-foreground/[0.04] text-foreground border border-border hover:border-foreground"
                }`}
              >
                {t.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[12.5px] text-foreground/85">
                    <Check className="h-3.5 w-3.5 text-success shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-[12.5px] text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Every plan includes unlimited research storage, BNS / BNSS / BSA mapping, GST invoices, data hosted in India, and a 14-day no-questions money-back guarantee.{" "}
          <span className="text-foreground/80 font-medium">No card required to start.</span>{" "}
          <span className="block mt-2 text-foreground/60">Existing Zaptick customers get 25% off Solo and Chambers tiers — your account team will set it up.</span>
        </div>
      </div>
    </section>
  );
}
