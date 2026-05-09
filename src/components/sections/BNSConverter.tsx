import { ArrowRight, ScrollText, AlertTriangle } from "lucide-react";

const MAPPINGS = [
  { ipc: "302", ipcLabel: "Murder", bns: "103", note: "Punishment retained; mandatory minimum sharpened" },
  { ipc: "420", ipcLabel: "Cheating", bns: "318", note: "Sub-sections re-organised; subs (4) for ≥ ₹1L" },
  { ipc: "498A", ipcLabel: "Cruelty by husband / relatives", bns: "85", note: "Substantively retained" },
  { ipc: "354", ipcLabel: "Outraging modesty", bns: "74", note: "Continues; 79 covers stalking" },
  { ipc: "376", ipcLabel: "Rape", bns: "63", note: "Aggravated forms in 64–70" },
  { ipc: "143–149", ipcLabel: "Unlawful assembly chain", bns: "189–197", note: "Reorganised but parallel" },
];

export function BNSConverter() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="eyebrow">After 1 July 2024</div>
            <h2 className="mt-3 font-serif text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.05] tracking-[-0.02em] text-foreground">
              IPC, CrPC and the Evidence Act{" "}
              <span className="italic text-primary">are gone.</span>
            </h2>
            <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] leading-[1.65] text-muted-foreground">
              Bharatiya Nyaya Sanhita. Bharatiya Nagarik Suraksha Sanhita. Bharatiya Sakshya Adhiniyam. Three new codes, hundreds of renumbered sections, partial overlaps, silent substitutions — and the next generation of law students who will never have read §420. ZapLaw maps every old section to its new counterpart, surfaces what changed in substance, and carries the right citation through your research, drafts and case files.
            </p>

            <div className="mt-7 inline-flex items-start gap-2.5 rounded-md border border-accent/40 bg-accent-soft/40 p-3.5 max-w-md">
              <AlertTriangle className="h-4 w-4 text-foreground/70 shrink-0 mt-0.5" />
              <div className="text-[12.5px] leading-snug text-foreground/85">
                <span className="font-semibold">The point most lawyers miss:</span> trials registered before 1 July 2024 still run on the old codes; FIRs after that date invoke BNS / BNSS. ZapLaw flags the correct regime per matter, automatically.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="card-paper-strong overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-foreground/[0.02]">
                <div className="flex items-center gap-2">
                  <ScrollText className="h-3.5 w-3.5 text-foreground/70" />
                  <div className="text-[12.5px] font-semibold text-foreground">
                    IPC ↔ BNS mapper
                  </div>
                </div>
                <div className="text-[10.5px] text-muted-foreground font-mono">
                  6 of 511 mappings shown
                </div>
              </div>

              <div className="hidden sm:grid grid-cols-12 px-5 py-2 border-b border-border text-[10px] font-semibold tracking-[0.14em] uppercase text-foreground/55">
                <div className="col-span-3">IPC §</div>
                <div className="col-span-1" />
                <div className="col-span-3">BNS §</div>
                <div className="col-span-5">Note</div>
              </div>

              {MAPPINGS.map((m, i) => (
                <div
                  key={i}
                  className="px-4 sm:px-5 py-3 sm:py-3 border-b border-border last:border-b-0 hover:bg-foreground/[0.015]"
                >
                  {/* Mobile layout — stacked, two-row */}
                  <div className="sm:hidden">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="text-[9px] font-semibold tracking-[0.14em] uppercase text-foreground/55 mb-0.5">
                          IPC §
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-[18px] text-foreground tabular-nums leading-none">
                            {m.ipc}
                          </span>
                          <span className="text-[11px] text-muted-foreground truncate">
                            {m.ipcLabel}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-accent shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[9px] font-semibold tracking-[0.14em] uppercase text-foreground/55 mb-0.5">
                          BNS §
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-[18px] text-foreground tabular-nums leading-none">
                            {m.bns}
                          </span>
                          <span className="text-[10px] text-muted-foreground">2023</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 text-[11.5px] text-muted-foreground leading-snug">
                      {m.note}
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden sm:grid grid-cols-12 items-center">
                    <div className="col-span-3">
                      <div className="font-serif text-[15px] text-foreground tabular-nums">
                        {m.ipc}
                      </div>
                      <div className="text-[10.5px] text-muted-foreground">{m.ipcLabel}</div>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <ArrowRight className="h-3.5 w-3.5 text-accent" />
                    </div>
                    <div className="col-span-3">
                      <div className="font-serif text-[15px] text-foreground tabular-nums">
                        {m.bns}
                      </div>
                      <div className="text-[10.5px] text-muted-foreground">BNS, 2023</div>
                    </div>
                    <div className="col-span-5 text-[11.5px] text-muted-foreground leading-snug">
                      {m.note}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
