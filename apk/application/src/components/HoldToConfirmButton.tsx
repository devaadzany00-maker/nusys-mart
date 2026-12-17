import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Check } from "lucide-react";
import { MOTION_TOKENS } from "../lib/motion";
import { prefersReducedMotion } from "../lib/webgl";

const HOLD_DURATION_MS = 900;

export function HoldToConfirmButton({
  children,
  label,
  onConfirm,
}: {
  children: ReactNode;
  label: string;
  onConfirm: () => void;
}) {
  const [pressed, setPressed] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const holdTimer = useRef<number | null>(null);
  const confirmationTimer = useRef<number | null>(null);
  const animation = useRef<Animation | null>(null);

  useEffect(
    () => () => {
      if (holdTimer.current !== null) window.clearTimeout(holdTimer.current);
      if (confirmationTimer.current !== null) {
        window.clearTimeout(confirmationTimer.current);
      }
      animation.current?.cancel();
    },
    [],
  );

  const cancelHold = () => {
    if (!pressed) return;
    if (holdTimer.current !== null) window.clearTimeout(holdTimer.current);
    const activeAnimation = animation.current;
    if (activeAnimation?.playState === "running") {
      activeAnimation.onfinish = () => activeAnimation.cancel();
      activeAnimation.reverse();
    }
    animation.current = null;
    setPressed(false);
    setAnnouncement("");
  };

  const beginHold = () => {
    if (pressed || confirmed) return;
    setPressed(true);
    setAnnouncement(`Menahan untuk ${label}.`);

    if (!prefersReducedMotion() && fillRef.current?.animate) {
      animation.current = fillRef.current.animate(
        [
          { clipPath: "circle(0% at 50% 50%)" },
          { clipPath: "circle(100% at 50% 50%)" },
        ],
        {
          duration: HOLD_DURATION_MS,
          easing: MOTION_TOKENS.revealEasing,
          fill: "forwards",
        },
      );
    }

    holdTimer.current = window.setTimeout(() => {
      setPressed(false);
      setConfirmed(true);
      setAnnouncement("Konfirmasi selesai.");
      animation.current?.cancel();
      confirmationTimer.current = window.setTimeout(onConfirm, 180);
    }, HOLD_DURATION_MS);
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    beginHold();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    if (!event.repeat) beginHold();
  };

  return (
    <button
      aria-label={`Tahan untuk ${label}`}
      aria-pressed={pressed || confirmed}
      className={`hold-confirm-button swipe-action-button text-danger-text${pressed ? " is-holding" : ""}${confirmed ? " is-confirmed" : ""}`}
      onClick={(event) => event.preventDefault()}
      onKeyDown={handleKeyDown}
      onKeyUp={cancelHold}
      onPointerCancel={cancelHold}
      onPointerDown={handlePointerDown}
      onPointerLeave={cancelHold}
      onPointerUp={cancelHold}
      title={`Tahan untuk ${label}`}
      type="button"
    >
      <span aria-hidden="true" className="hold-confirm-fill" ref={fillRef} />
      <span aria-hidden="true" className="hold-confirm-icon">
        {confirmed ? <Check className="h-4 w-4" /> : children}
      </span>
      <span aria-live="polite" className="sr-only" role="status">
        {announcement}
      </span>
    </button>
  );
}
