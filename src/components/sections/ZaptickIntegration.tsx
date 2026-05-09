import { Check, ArrowRight, ShieldCheck, FileText } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function ZaptickIntegration() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-32 bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute top-0 -right-40 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur px-3 py-1.5">
            <FaWhatsapp className="h-3.5 w-3.5 text-[#25D366]" />
            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase">
              Built on Zaptick — our own product
            </span>
          </div>

          <h2 className="mt-5 sm:mt-6 font-serif text-[32px] sm:text-[48px] lg:text-[56px] leading-[1.05] tracking-[-0.02em]">
            Stop fielding{" "}
            <span className="italic text-[oklch(0.78_0.13_148)]">
              &ldquo;sir, kya hua aaj?&rdquo;
            </span>{" "}
            calls.
          </h2>

          <p className="mt-5 sm:mt-6 text-[15px] sm:text-[16.5px] leading-[1.65] text-white/75">
            Every Indian lawyer loses 30+ minutes a day on client calls about hearings. ZapLaw drafts a sanitised, attorney-client-privileged summary the moment the order is uploaded — you approve it with one tap, and{" "}
            <a href="https://zaptick.io" target="_blank" rel="noopener" className="font-semibold underline decoration-[oklch(0.78_0.13_148)] decoration-2 underline-offset-4">Zaptick</a>{" "}
            — our WhatsApp Business platform already used by 10,000+ Indian companies — delivers it from your chamber&apos;s verified business number, in English or the client&apos;s preferred Indian language.
          </p>

          <ul className="mt-9 space-y-3">
            {[
              "Hearing summaries auto-drafted, sanitised, attorney-client privileged",
              "One-tap approve, edit or regenerate — nothing leaves without you",
              "Delivered from your chamber's verified WABA number, not a personal mobile",
              "English, Hindi, Marathi, Tamil, Telugu, Bengali, Kannada, Gujarati",
              "Order PDFs go out watermarked, with read-receipts and an audit trail",
              "Fee invoices and payment links — in the same WhatsApp thread",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3 text-[14.5px] text-white/85">
                <div className="mt-0.5 h-5 w-5 rounded-full bg-[oklch(0.78_0.13_148)]/20 border border-[oklch(0.78_0.13_148)]/40 flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-[oklch(0.78_0.13_148)]" strokeWidth={3} />
                </div>
                {line}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-4">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[oklch(0.78_0.13_148)] text-primary text-[14px] font-semibold hover:opacity-90 transition-opacity"
            >
              See pricing
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://zaptick.io"
              target="_blank"
              rel="noopener"
              className="text-[13px] font-medium text-white/70 hover:text-white inline-flex items-center gap-1.5"
            >
              Visit Zaptick
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Right: WhatsApp message mockup */}
        <div className="lg:col-span-6">
          <WhatsAppHearingUpdate />
        </div>
      </div>
    </section>
  );
}

function WhatsAppHearingUpdate() {
  return (
    <div className="relative max-w-[420px] mx-auto">
      <div className="relative rounded-[2rem] bg-[#0d1015] border border-white/10 p-2 shadow-2xl">
        {/* Phone screen */}
        <div className="rounded-[1.6rem] overflow-hidden bg-[#efeae2]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-4 py-2 text-[10px] text-white bg-[#075e54]">
            <span className="font-mono">10:42</span>
            <span className="opacity-80">5G ····</span>
          </div>
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-2.5 bg-[#075e54] text-white">
            <div className="h-9 w-9 rounded-full bg-[oklch(0.78_0.13_148)] flex items-center justify-center font-serif text-[14px] text-primary font-semibold">
              MA
            </div>
            <div>
              <div className="text-[13px] font-semibold leading-tight">Mehta &amp; Associates</div>
              <div className="text-[10px] text-white/70">Verified business · online</div>
            </div>
          </div>

          {/* Chat */}
          <div className="px-3 py-4 space-y-2 min-h-[440px] bg-[#efeae2]">
            <div className="text-center text-[10px] text-foreground/50 mb-2">Today, 11:48</div>

            {/* Outgoing message — hearing summary */}
            <div className="flex justify-end">
              <div className="max-w-[88%] rounded-lg bg-[#dcf8c6] px-3 py-2.5 text-[12px] text-[#111b21] leading-[1.55] shadow-sm">
                <div className="font-semibold mb-1.5">
                  Mehta v. Sterling — Update for 14 Mar 2025
                </div>
                <p>
                  Your matter was heard at item 23 today. The Hon&apos;ble Court continued the order of status quo. The Plaintiff&apos;s rejoinder has been taken on record.
                </p>
                <p className="mt-1.5">
                  Matter is now listed on{" "}
                  <span className="font-semibold">28 March 2025 (Friday)</span> for arguments on our IA. No appearance is required from your side.
                </p>
                <p className="mt-1.5 text-[11px] italic text-[#075e54]">
                  — Adv. Priya Mehta, Mehta &amp; Associates
                </p>
                <div className="flex items-center justify-end gap-1 mt-1 -mb-1 text-[#53bdeb] text-[10px]">
                  11:48
                  <svg width="14" height="14" viewBox="0 0 18 18" fill="currentColor"><path d="M11.071 2.929a1 1 0 0 1 1.414 1.414L6.414 10.414 4 8a1 1 0 0 1 1.414-1.414L6.414 7.586zM15.071 2.929a1 1 0 0 1 1.414 1.414l-6.071 6.071L9 9 6.586 6.586a1 1 0 0 1 1.414-1.414L9 6.172l5.071-5.071z" /></svg>
                </div>
              </div>
            </div>

            {/* Document attachment */}
            <div className="flex justify-end">
              <div className="max-w-[88%] rounded-lg bg-[#dcf8c6] px-2 py-2 shadow-sm">
                <div className="flex items-center gap-2.5 rounded-md bg-white/60 px-2.5 py-2">
                  <div className="h-9 w-9 rounded-md bg-primary flex items-center justify-center">
                    <FileText className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-medium text-[#111b21] truncate">
                      Order_14-Mar-2025.pdf
                    </div>
                    <div className="text-[10px] text-[#111b21]/60">2 pages · watermarked</div>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-1 mt-1 text-[#53bdeb] text-[10px]">
                  11:48
                </div>
              </div>
            </div>

            {/* Incoming reply */}
            <div className="flex justify-start">
              <div className="max-w-[80%] rounded-lg bg-white px-3 py-2 text-[12px] text-[#111b21] leading-[1.55] shadow-sm">
                Thank you, Priya. Will see you on 28th.
                <span className="text-[10px] text-[#111b21]/50 ml-2 inline-block">11:51</span>
              </div>
            </div>
          </div>

          {/* Composer (faux) */}
          <div className="px-3 py-2 bg-[#f0f0f0] border-t border-black/5 flex items-center gap-2">
            <div className="flex-1 rounded-full bg-white px-3 py-1.5 text-[11px] text-[#111b21]/40">
              Type a message…
            </div>
            <div className="h-7 w-7 rounded-full bg-[#075e54]" />
          </div>
        </div>
      </div>

      {/* Side annotations */}
      <div className="absolute -left-4 -top-4 hidden md:block">
        <div className="rounded-md bg-white/[0.06] backdrop-blur border border-white/10 px-2.5 py-1.5 text-[10px] font-semibold tracking-wider uppercase text-white/85">
          AI drafted · You approved
        </div>
      </div>
      <div className="absolute -right-4 bottom-12 hidden md:flex items-center gap-1.5 rounded-md bg-white/[0.06] backdrop-blur border border-white/10 px-2.5 py-1.5">
        <ShieldCheck className="h-3 w-3 text-[#25D366]" />
        <span className="text-[10px] font-semibold tracking-wider uppercase text-white/85">
          From verified WABA
        </span>
      </div>
    </div>
  );
}
