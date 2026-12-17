import { useEffect, useRef, useState, type ReactNode } from "react";
import { MOTION_TOKENS } from "../lib/motion";
import { prefersReducedMotion } from "../lib/webgl";

export function TransitionPresence({
  children,
  delayMs = 0,
  enterDelayMs = 0,
  visible,
}: {
  children: ReactNode;
  delayMs?: number;
  enterDelayMs?: number;
  visible: boolean;
}) {
  const [present, setPresent] = useState(visible);
  const [entered, setEntered] = useState(false);
  const presenceRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    presenceRef.current?.toggleAttribute("inert", !visible);
    let frame = 0;
    let timer = 0;

    if (visible) {
      if (present) {
        frame = window.requestAnimationFrame(() => setEntered(true));
      } else {
        setEntered(false);
        timer = window.setTimeout(
          () => {
            setPresent(true);
            frame = window.requestAnimationFrame(() => setEntered(true));
          },
          prefersReducedMotion() ? 0 : enterDelayMs,
        );
      }
    } else if (present) {
      setEntered(false);
      timer = window.setTimeout(
        () => setPresent(false),
        prefersReducedMotion() ? 0 : delayMs || MOTION_TOKENS.fast,
      );
    }

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [delayMs, enterDelayMs, present, visible]);

  if (!present) return null;

  return (
    <div
      aria-hidden={!visible}
      className={`state-transition${entered ? " is-entered" : ""}${!visible ? " is-exiting" : ""}`}
      ref={presenceRef}
    >
      {children}
    </div>
  );
}
