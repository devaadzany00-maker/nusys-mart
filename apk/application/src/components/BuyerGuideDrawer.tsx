import { useEffect, useState } from "react";
import { BookOpen, MessageCircle, X } from "lucide-react";
import { MOTION_TOKENS } from "../lib/motion";
import { prefersReducedMotion } from "../lib/webgl";
import { STORE_PHONE_DISPLAY } from "../data/productsCatalog";
import { BUYER_GUIDE_SECTIONS } from "../data/storeGuides";
import { buildQuickConsultWhatsAppUrl } from "../lib/orderEngine";

export function BuyerGuideDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [present, setPresent] = useState(open);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    let frame = 0;
    let timer = 0;

    if (open) {
      setPresent(true);
      if (prefersReducedMotion()) {
        setEntered(true);
      } else {
        frame = window.requestAnimationFrame(() => setEntered(true));
      }
    } else {
      setEntered(false);
      if (prefersReducedMotion()) {
        setPresent(false);
      } else {
        timer = window.setTimeout(
          () => setPresent(false),
          MOTION_TOKENS.base,
        );
      }
    }

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!present) return null;

  return (
    <div
      className={`buyer-guide-backdrop fixed inset-0 z-50 flex justify-end bg-text-main/45${entered ? " is-entered" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Panduan Pembeli Nusys Mart"
    >
      <div className="buyer-guide-panel flex h-full w-full max-w-md flex-col border-l border-border bg-surface text-text-main shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft text-primary-text">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="mono-label text-muted">Panduan Pembeli Non-IT</p>
              <h2 className="text-base font-bold text-text-main">
                Cara Memilih &amp; Memesan
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan pembeli"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-text-sub hover:bg-surface-2"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="buyer-guide-scroll flex-1 space-y-5 overflow-y-auto p-5 text-sm">
          {BUYER_GUIDE_SECTIONS.map((sec) => (
            <section
              key={sec.title}
              className="rounded-2xl border border-border bg-bg p-4"
            >
              <h3 className="font-bold text-text-main">{sec.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-text-sub">
                {sec.summary}
              </p>
              <ol className="mt-3 space-y-2">
                {sec.steps.map((step, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 text-xs leading-relaxed text-text-sub"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <div className="rounded-2xl border border-border bg-surface-2 p-4">
            <p className="text-xs font-semibold text-text-main">
              Masih bingung menentukan paket?
            </p>
            <p className="mt-1 text-xs text-text-sub">
              Ceritakan jenis usaha kamu langsung ke admin kami di{" "}
              {STORE_PHONE_DISPLAY}.
            </p>
            <a
              href={buildQuickConsultWhatsAppUrl("memilih paket aplikasi UMKM")}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-success px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" />
              Chat Admin {STORE_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
