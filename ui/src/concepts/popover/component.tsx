import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type PopoverAlign = "start" | "end" | "center";

interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
  panelId: string;
}

const PopoverContext = createContext<PopoverContextValue | null>(null);

function usePopover(part: string): PopoverContextValue {
  const ctx = useContext(PopoverContext);
  if (!ctx) {
    throw new Error(`<${part}> must be rendered inside <Popover>`);
  }
  return ctx;
}

export interface PopoverProps {
  children: ReactNode;
  /** Controlled open state — pair with `onOpenChange`. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
}

/**
 * A popover: a trigger that pops out an arbitrary, self-sizing panel right where
 * you click. Unlike a dropdown menu it holds any content — forms, filters,
 * pickers — and its width follows the content, not a fixed list. Closes on
 * Escape or outside click. Colors, radius and shadow come from tokens.
 *
 * Compose it:
 *   <Popover>
 *     <PopoverTrigger>Filters</PopoverTrigger>
 *     <PopoverContent align="start">…any content…</PopoverContent>
 *   </Popover>
 */
export function Popover({
  children,
  open: openProp,
  onOpenChange,
  defaultOpen = false,
}: PopoverProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const value = useMemo(
    () => ({ open, setOpen, triggerRef, panelId }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [open, panelId, isControlled],
  );

  return (
    <PopoverContext.Provider value={value}>
      <div className="relative inline-block text-left">{children}</div>
    </PopoverContext.Provider>
  );
}

export interface PopoverTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  children: ReactNode;
  /** Drop the default look to supply your own via `className`. */
  unstyled?: boolean;
}

const TRIGGER_BASE =
  "inline-flex items-center justify-center gap-ui-s rounded-ui-s border border-ui-border bg-ui-surface-raised px-ui-m py-ui-s text-ui-m font-ui-semibold leading-none text-ui-primary transition-all duration-ui-fast ease-ui-out hover:bg-ui-surface-hover hover:border-ui-border-strong active:bg-ui-surface-active";

/** The control that toggles the popover. A real `<button>`, so it's focusable. */
export function PopoverTrigger({
  children,
  className = "",
  unstyled = false,
  ...rest
}: PopoverTriggerProps) {
  const { open, setOpen, triggerRef, panelId } = usePopover("PopoverTrigger");

  return (
    <button
      {...rest}
      ref={triggerRef}
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={open ? panelId : undefined}
      onClick={() => setOpen(!open)}
      className={`${unstyled ? "" : TRIGGER_BASE} ${className}`.trim()}
    >
      {children}
    </button>
  );
}

export interface PopoverContentProps {
  children: ReactNode;
  /** Which trigger edge the panel aligns to. Defaults to "start" (left). */
  align?: PopoverAlign;
  className?: string;
}

/**
 * The floating panel. Mounted only while open. Owns Escape + outside-click
 * dismissal and moves focus into itself on open (restoring to the trigger on
 * close). Width is intrinsic to the content — pass `className` (e.g. `w-80`) to
 * pin a size.
 */
export function PopoverContent({
  children,
  align = "start",
  className = "",
}: PopoverContentProps) {
  const { open, setOpen, triggerRef, panelId } = usePopover("PopoverContent");
  const panelRef = useRef<HTMLDivElement>(null);

  // Focus the panel on open; restore focus to the trigger on close.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
    return () => triggerRef.current?.focus();
  }, [open, triggerRef]);

  // Escape closes; outside pointer-down (anywhere but the panel or trigger) closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, setOpen, triggerRef]);

  if (!open) return null;

  // A positioning wrapper owns placement; the inner panel owns the pop. This
  // keeps them separate because `modal-pop` animates `transform: scale()`,
  // which would otherwise clobber a `-translate-x-1/2` centering transform and
  // make a centered panel start off-center then snap into place.
  const wrapperAlign =
    align === "end"
      ? "right-0"
      : align === "center"
        ? "left-1/2 -translate-x-1/2"
        : "left-0";

  return (
    <div
      className={`absolute z-50 mt-ui-xs w-max max-w-[min(90vw,24rem)] ${wrapperAlign}`}
    >
      <div
        ref={panelRef}
        id={panelId}
        role="dialog"
        tabIndex={-1}
        className={`origin-top rounded-ui-n border border-ui-border bg-ui-surface-raised p-ui-m shadow-ui-high outline-none animate-modal-pop ${className}`.trim()}
      >
        {children}
      </div>
    </div>
  );
}
