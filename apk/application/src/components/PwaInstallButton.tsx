import { useEffect, useState } from "react";
import { Download, Smartphone, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaInstallButton() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showManualModal, setShowManualModal] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  if (installed) return null;

  const handleClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      return;
    }
    setShowManualModal(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Instal Nusys Mart"
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-text-main hover:bg-surface-2"
      >
        <Download className="h-4 w-4 text-primary-accent" />
        <span className="hidden xl:inline">Instal Aplikasi</span>
      </button>

      {showManualModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-text-main/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Cara Pasang Nusys Mart di Layar Utama"
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-5 text-text-main shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-primary-accent" />
                <h3 className="text-base font-semibold">
                  Simpan Nusys Mart di HP
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowManualModal(false)}
                aria-label="Tutup panduan instalasi"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-text-sub hover:bg-surface-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-text-sub">
              <div className="rounded-xl border border-border bg-bg p-3">
                <p className="font-semibold text-text-main">Android (Chrome)</p>
                <p className="mt-1">
                  Ketuk titik tiga kanan atas lalu pilih Tambahkan ke layar
                  utama.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-bg p-3">
                <p className="font-semibold text-text-main">
                  iPhone / iPad (Safari)
                </p>
                <p className="mt-1">
                  Ketuk ikon Bagikan lalu pilih Tambah ke Layar Utama.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-bg p-3">
                <p className="font-semibold text-text-main">
                  Laptop (Chrome / Edge)
                </p>
                <p className="mt-1">
                  Klik ikon pasang di sisi kanan kolom alamat browser.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
