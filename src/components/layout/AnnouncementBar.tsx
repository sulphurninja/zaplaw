import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function AnnouncementBar() {
  return (
    <div className="relative z-[51] bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <div className="flex items-center justify-center sm:justify-between gap-3 py-2.5 text-[11.5px] sm:text-[12px]">
          <div className="flex items-center gap-2 min-w-0">
            <FaWhatsapp className="h-3.5 w-3.5 text-[#25D366] shrink-0" />
            <span className="truncate">
              <span className="font-semibold">From the makers of Zaptick</span>
              <span className="hidden sm:inline text-primary-foreground/70">
                {" "}
                — the WhatsApp Business platform already trusted by 10,000+ Indian companies.
              </span>
            </span>
          </div>
          <Link
            href="https://zaptick.io"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 text-primary-foreground/85 hover:text-primary-foreground font-medium shrink-0"
          >
            Visit Zaptick
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
