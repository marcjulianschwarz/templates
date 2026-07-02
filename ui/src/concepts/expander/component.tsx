import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface ExpanderProps {
  /** header label / trigger content */
  title: ReactNode;
  children: ReactNode;
  /** open state for the uncontrolled default */
  defaultOpen?: boolean;
  /** controlled open state — pair with `onOpenChange` */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * A single disclosure: a header that toggles a region of content. Height
 * animates via a grid-rows trick so it works with unknown content height.
 */
export function Expander({
  title,
  children,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  disabled,
  className = "",
}: ExpanderProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;
  const baseId = useId();

  function toggle() {
    if (disabled) return;
    const next = !open;
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  }

  return (
    <div
      className={`overflow-hidden rounded-ui-n border border-ui-border bg-ui-surface-raised ${className}`}
    >
      <button
        type="button"
        id={`${baseId}-trigger`}
        aria-expanded={open}
        aria-controls={`${baseId}-region`}
        disabled={disabled}
        onClick={toggle}
        className="flex w-full items-center justify-between gap-ui-s px-ui-m py-ui-s text-left font-ui-semibold text-ui-m text-ui-primary transition-colors duration-ui-fast ease-ui-out hover:bg-ui-surface-hover disabled:opacity-50 disabled:pointer-events-none"
      >
        <span>{title}</span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className="shrink-0 text-ui-secondary transition-transform duration-ui-base ease-ui-out"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      <div
        id={`${baseId}-region`}
        role="region"
        aria-labelledby={`${baseId}-trigger`}
        className="grid transition-all duration-ui-base ease-ui-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="border-t border-ui-border-subtle px-ui-m py-ui-s text-ui-m text-ui-secondary">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
