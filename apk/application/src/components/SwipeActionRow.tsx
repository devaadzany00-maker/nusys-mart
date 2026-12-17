import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent,
} from "react";
import { MoreHorizontal } from "lucide-react";
import type { CSSProperties } from "react";

export function SwipeActionRow({
  actionCount,
  actions,
  children,
  label,
  selected = false,
}: {
  actionCount: number;
  actions: (close: () => void) => ReactNode;
  children: ReactNode;
  label: string;
  selected?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const startPoint = useRef<{ x: number; y: number } | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);
  const actionsId = useId();
  const close = () => setOpen(false);

  useEffect(() => {
    actionsRef.current?.toggleAttribute("inert", !open);
  }, [open]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (touch) startPoint.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = startPoint.current;
    const touch = event.changedTouches[0];
    startPoint.current = null;
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 52 || Math.abs(deltaY) > 36) return;
    setOpen(deltaX < 0);
  };

  return (
    <div
      className={`swipe-action-row${open ? " is-open" : ""}${selected ? " is-selected" : ""}`}
      data-testid="swipe-action-row"
      onTouchEnd={handleTouchEnd}
      onTouchStart={handleTouchStart}
      style={
        {
          "--swipe-action-width": `${Math.max(1, actionCount) * 54}px`,
        } as CSSProperties
      }
    >
      <div
        aria-hidden={!open}
        className="swipe-action-row__actions"
        id={actionsId}
        ref={actionsRef}
        style={{ width: `${Math.max(1, actionCount) * 54}px` }}
      >
        {actions(close)}
      </div>
      <div className="swipe-action-row__front">
        <div className="swipe-action-row__body">{children}</div>
        <button
          aria-controls={actionsId}
          aria-expanded={open}
          aria-label={`${open ? "Sembunyikan" : "Tampilkan"} tindakan untuk ${label}`}
          className="swipe-action-row__menu"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <MoreHorizontal aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
