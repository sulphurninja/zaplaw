import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

const COLUMNS: {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}[] = [
  {
    heading: "Product",
    links: [
      { label: "AI Legal Research", href: "#research" },
      { label: "AI Drafter", href: "#drafter" },
      { label: "Matter Workspace", href: "#matters" },
      { label: "Cause List", href: "#cause-list" },
      { label: "Argument Builder", href: "#arguments" },
      { label: "Records Analyzer", href: "#discovery" },
      { label: "MCP Server", href: "#mcp" },
    ],
  },
  {
    heading: "For",
    links: [
      { label: "Senior Advocates", href: "#for-senior" },
      { label: "Litigation Chambers", href: "#for-chambers" },
      { label: "Corporate Law Firms", href: "#for-firms" },
      { label: "In-house Counsel", href: "#for-inhouse" },
      { label: "Law Students", href: "#for-students" },
      { label: "Solo Practitioners", href: "#for-solo" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "BNS / BNSS / BSA Guide", href: "/resources/bns" },
      { label: "Limitation Periods", href: "/tools/limitation" },
      { label: "Court Fees by State", href: "/tools/court-fee" },
      { label: "Citation Guide", href: "/resources/citations" },
      { label: "Blog", href: "/blog" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Zapllo", href: "https://zaptick.io", external: true },
      { label: "Pricing", href: "#pricing" },
      { label: "Privacy Policy", href: "https://zaptick.io/privacy", external: true },
      { label: "Terms of Service", href: "https://zaptick.io/terms", external: true },
      { label: "Refund Policy", href: "https://zaptick.io/refund-policy", external: true },
      { label: "Contact", href: "mailto:hello@zaptick.io", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10 sm:gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Logo variant="light" height={72} />
            <p className="mt-5 text-[13px] sm:text-[13.5px] leading-[1.7] text-primary-foreground/70 max-w-xs">
              The AI workspace for the Indian bar. Research, drafting, matters, and an AI that is grounded in real Indian judgments — not foreign caselaw retrofitted for India.
            </p>

            {/* Sister product card */}
            <Link
              href="https://zaptick.io"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 group block rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.07] backdrop-blur-sm p-4 transition-colors max-w-xs"
            >
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-primary-foreground/55 mb-2">
                <FaWhatsapp className="h-3 w-3 text-[#25D366]" />
                Our sister product
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="font-serif text-[18px] tracking-tight">
                  Zaptick
                </div>
                <ArrowUpRight className="h-4 w-4 text-primary-foreground/60 group-hover:text-primary-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="mt-1.5 text-[12px] leading-snug text-primary-foreground/65">
                The verified WhatsApp Business platform — already powering 10,000+ Indian companies.
              </p>
            </Link>

            <div className="mt-6 flex items-center gap-2 text-[11.5px] text-primary-foreground/60">
              <div className="h-1 w-1 rounded-full bg-success" />
              <span>All systems operational · Hosted in Mumbai</span>
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <div className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-primary-foreground/55">
                {col.heading}
              </div>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      target={l.external ? "_blank" : undefined}
                      rel={l.external ? "noopener noreferrer" : undefined}
                      className="text-[13px] text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4">
          <div className="text-[11px] sm:text-[11.5px] text-primary-foreground/55">
            © {new Date().getFullYear()} Zapllo Technologies Private Limited. ZapLaw and Zaptick are products of Zapllo. Built in India, for India&apos;s bar.
          </div>
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-5 gap-y-1 text-[11px] sm:text-[11.5px] text-primary-foreground/55">
            <span>BCI Rule 36 compliant</span>
            <span className="opacity-50">·</span>
            <span>DPDPA-ready</span>
            <span className="opacity-50">·</span>
            <span>Data in Mumbai</span>
            <span className="opacity-50">·</span>
            <span>SOC 2 in progress</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
