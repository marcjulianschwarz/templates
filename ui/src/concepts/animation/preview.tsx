import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

/**
 * Animation concept — the copyable rules live in description.md. This preview
 * just demonstrates a few of them so the guidance is tangible: a press that
 * scales to 0.97, a fast ease-out enter/exit, and a fast spinner.
 */
export default function AnimationPreview() {
  return (
    <div className="flex flex-wrap items-center gap-xl">
      <Demo label="Press → scale(0.97)">
        <PressButton />
      </Demo>
      <Demo label="Enter/exit → ease-out, scale(0.9+)">
        <PopToggle />
      </Demo>
      <Demo label="Fast spinner">
        <Loader2 className="h-6 w-6 animate-spin text-ui-accent" />
      </Demo>
    </div>
  );
}

function Demo({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-s">
      <div className="flex h-14 items-center justify-center">{children}</div>
      <span className="text-s text-ui-secondary">{label}</span>
    </div>
  );
}

/** Tactile press: subtle scale-down, nothing more. */
function PressButton() {
  return (
    <button className="rounded-full border border-ui-border bg-ui-surface-raised px-m py-n text-m font-semibold text-ui-primary transition-transform duration-fast ease-out active:scale-[0.97]">
      Press me
    </button>
  );
}

/**
 * Toggling a chip in and out — enters from scale-90 (never scale-0) with
 * ease-out, and waits out the exit transition before unmounting.
 */
function PopToggle() {
  const [open, setOpen] = useState(true);
  const [mounted, setMounted] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  function toggle() {
    if (open) {
      setOpen(false);
      timer.current = setTimeout(() => setMounted(false), 180);
    } else {
      setMounted(true);
      // next frame, animate in
      requestAnimationFrame(() => setOpen(true));
    }
  }

  return (
    <button
      onClick={toggle}
      className="flex h-8 w-28 items-center justify-center"
    >
      {mounted ? (
        <span
          className={`rounded-full bg-ui-accent px-n py-xs text-s font-semibold text-ui-on-accent transition-all duration-base ease-out ${
            open ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
          style={{ transformOrigin: "center" }}
        >
          Toggle me
        </span>
      ) : (
        <span className="text-s text-ui-secondary">tap to show</span>
      )}
    </button>
  );
}
