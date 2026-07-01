import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Button } from "../button/component";

export interface ShakeHandle {
  /** Play the shake once. Safe to call again immediately — it restarts. */
  shake: () => void;
}

/**
 * Shake concept — a composable wrapper that shakes whatever you put inside it.
 * The shake is a *behavior applied to* a component, not a property of one, so it
 * lives here as a wrapper instead of being baked into Modal/Button/etc. Trigger
 * it imperatively via a ref: `ref.current?.shake()` on a rejected action.
 */
export const Shake = forwardRef<ShakeHandle, { children: ReactNode }>(
  function Shake({ children }, ref) {
    const [active, setActive] = useState(false);

    useImperativeHandle(ref, () => ({
      shake() {
        // Restart even mid-animation: drop the class, then re-add next frame.
        setActive(false);
        requestAnimationFrame(() => setActive(true));
      },
    }));

    return (
      <div
        className={active ? "animate-shake" : undefined}
        onAnimationEnd={() => setActive(false)}
      >
        {children}
      </div>
    );
  },
);

/**
 * Demos — the same wrapper shakes whatever's inside it: a card (wrong PIN) and a
 * plain button (rejects its own click). It would shake a Modal just as well.
 */
export default function ShakePreview() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-ui-xl">
      <PinDemo />
      <ButtonDemo />
    </div>
  );
}

/** A "wrong PIN" field — submitting the wrong value shakes the wrapped card. */
function PinDemo() {
  const ref = useRef<ShakeHandle>(null);
  const [value, setValue] = useState("");
  const CORRECT = "1234";

  const submit = () => {
    if (value !== CORRECT) {
      ref.current?.shake();
      setValue("");
    }
  };

  return (
    <div className="flex flex-col items-center gap-ui-m">
      <Shake ref={ref}>
        <div className="flex flex-col gap-ui-s rounded-ui-n border border-border-1 bg-bg-1-light p-ui-l shadow-ui-normal">
          <span className="text-ui-s text-fg-2">Enter PIN (try 1234)</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="••••"
            className="w-48 rounded-ui-s border border-border-1 bg-bg-1 px-ui-n py-ui-s text-ui-m text-fg-1 outline-none"
          />
        </div>
      </Shake>
      <Button variant="primary" onClick={submit}>
        Unlock
      </Button>
    </div>
  );
}

/** A button that rejects its own click by shaking. */
function ButtonDemo() {
  const ref = useRef<ShakeHandle>(null);
  return (
    <div className="flex flex-col items-center gap-ui-m">
      <span className="text-ui-s text-fg-2">Click to reject</span>
      <Shake ref={ref}>
        <Button variant="danger" onClick={() => ref.current?.shake()}>
          Can't do that
        </Button>
      </Shake>
    </div>
  );
}
