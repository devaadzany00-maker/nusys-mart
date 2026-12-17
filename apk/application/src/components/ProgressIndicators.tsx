import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MOTION_TOKENS } from "../lib/motion";
import { prefersReducedMotion } from "../lib/webgl";

const CHECKOUT_STEPS = ["Pilih sistem", "Data pemesan", "Kirim pesanan"];

export function PageProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const next =
          scrollableHeight > 0
            ? Math.round((window.scrollY / scrollableHeight) * 100)
            : 0;
        setProgress(Math.max(0, Math.min(100, next)));
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-label="Kemajuan membaca halaman"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="page-progress"
      role="progressbar"
      style={{ transform: `scaleX(${progress / 100})` }}
    />
  );
}

export function CheckoutProgress({
  activeStep,
  progress,
}: {
  activeStep: number;
  progress: number;
}) {
  const [animatedProgress, setAnimatedProgress] = useState(progress);
  const previousProgress = useRef(progress);

  useEffect(() => {
    const start = previousProgress.current;
    previousProgress.current = progress;
    if (prefersReducedMotion()) {
      setAnimatedProgress(progress);
      return;
    }

    const distance = progress - start;
    const startedAt = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - startedAt) / MOTION_TOKENS.base);
      const eased = 1 - (1 - ratio) ** 3;
      setAnimatedProgress(Math.round(start + distance * eased));
      if (ratio < 1) frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [progress]);

  return (
    <div
      aria-label="Tahap pemesanan"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="checkout-progress"
      role="progressbar"
      style={{ "--checkout-progress": `${progress}%` } as CSSProperties}
    >
      <div className="checkout-progress__topline">
        <div className="checkout-progress__steps">
          {CHECKOUT_STEPS.map((step, index) => (
            <span
              key={step}
              aria-current={index === activeStep ? "step" : undefined}
              className={index <= activeStep ? "is-active" : undefined}
            >
              {step}
            </span>
          ))}
        </div>
        <span className="checkout-progress__percent">{animatedProgress}%</span>
      </div>
      <span aria-hidden="true" className="checkout-progress__track">
        <span className="checkout-progress__fill" />
      </span>
    </div>
  );
}
