"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";

const NAV: {
  label: string;
  href?: string;
  items?: { label: string; href: string; description: string }[];
}[] = [
  {
    label: "Product",
    items: [
      {
        label: "AI Legal Research",
        href: "#research",
        description: "Grounded, cited answers across 45M+ Indian judgments",
      },
      {
        label: "AI Drafter",
        href: "#drafter",
        description: "Draft petitions, notices, contracts from facts",
      },
      {
        label: "Matter Workspace",
        href: "#matters",
        description: "Cases, hearings, documents, tasks — one place",
      },
      {
        label: "Cause List Intelligence",
        href: "#cause-list",
        description: "Every court you practice in, every morning",
      },
      {
        label: "Argument Builder",
        href: "#arguments",
        description: "Issues to arguments to cross-examination, in seconds",
      },
      {
        label: "Records Analyzer",
        href: "#discovery",
        description: "Chat with 10,000-page records",
      },
    ],
  },
  {
    label: "For",
    items: [
      {
        label: "Senior Advocates",
        href: "#for-senior",
        description: "Leverage that scales with your matter load",
      },
      {
        label: "Litigation Chambers",
        href: "#for-chambers",
        description: "Junior productivity, senior oversight",
      },
      {
        label: "Corporate Law Firms",
        href: "#for-firms",
        description: "Contracts, due-diligence, compliance",
      },
      {
        label: "In-house Counsel",
        href: "#for-inhouse",
        description: "Track external counsel and matters",
      },
      {
        label: "Law Students",
        href: "#for-students",
        description: "Free for the next generation of the bar",
      },
    ],
  },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#resources" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-paper"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="flex h-[68px] sm:h-[80px] items-center justify-between gap-3">
          <div className="flex items-center gap-6 lg:gap-10 min-w-0">
            <Logo asLink width={150} className="sm:hidden" />
            <Logo asLink width={180} className="hidden sm:inline-flex" />
            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.items && setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  {item.items ? (
                    <button
                      type="button"
                      className={cn(
                        "h-9 px-3 rounded-full text-[13.5px] font-medium text-foreground/80 hover:text-foreground inline-flex items-center gap-1 transition-colors",
                        openMenu === item.label && "text-foreground"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200 opacity-60",
                          openMenu === item.label && "rotate-180 opacity-100"
                        )}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href!}
                      className="h-9 px-3 rounded-full text-[13.5px] font-medium text-foreground/80 hover:text-foreground inline-flex items-center transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                  {item.items && openMenu === item.label && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[440px]">
                      <div className="card-paper-strong p-2.5 grid grid-cols-1 gap-0.5">
                        {item.items.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="group flex items-start gap-3 rounded-md p-3 hover:bg-foreground/[0.03] transition-colors"
                          >
                            <div className="mt-1 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                            <div>
                              <div className="text-[13.5px] font-medium text-foreground leading-tight">
                                {sub.label}
                              </div>
                              <div className="text-[12.5px] text-muted-foreground mt-0.5 leading-snug">
                                {sub.description}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/login"
              className="hidden sm:inline-flex h-9 px-4 rounded-full text-[13.5px] font-medium text-foreground/80 hover:text-foreground items-center transition-colors"
            >
              Sign in
            </Link>
            <Button asChild size="sm" className="inline-flex">
              <Link href="/signup">
                Start free
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            <button
              type="button"
              className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-foreground/[0.05]"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sheet */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] bg-background">
          <div className="flex items-center justify-between h-[68px] px-4 border-b border-border">
            <Logo height={52} />
            <button
              type="button"
              className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-foreground/[0.05]"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="overflow-y-auto h-[calc(100vh-4rem)] px-5 py-6 space-y-6">
            {NAV.map((item) => (
              <div key={item.label}>
                <div className="eyebrow mb-3">{item.label}</div>
                {item.items ? (
                  <div className="space-y-1">
                    {item.items.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-[15px] font-medium text-foreground"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    href={item.href!}
                    onClick={() => setMobileOpen(false)}
                    className="block text-[15px] font-medium text-foreground"
                  >
                    Browse {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 space-y-3">
              <Button asChild variant="outline" size="lg" className="w-full">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild size="lg" className="w-full">
                <Link href="/signup">
                  Start free <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
