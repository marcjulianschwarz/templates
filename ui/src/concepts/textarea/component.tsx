import { type TextareaHTMLAttributes, forwardRef, useId } from "react";

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, Props>(function Textarea(
  { label, hint, error, className = "", id, rows = 4, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error
    ? `${inputId}-error`
    : hint
      ? `${inputId}-hint`
      : undefined;

  return (
    <div className="flex flex-col gap-ui-xs">
      {label && (
        <label
          htmlFor={inputId}
          className="text-ui-s font-ui-medium text-ui-secondary"
        >
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`w-full px-ui-m py-ui-s rounded-ui-s text-ui-m leading-normal resize-y min-h-[4.5rem] bg-ui-surface-sunken border-ui text-ui-primary placeholder:text-ui-muted transition-colors duration-ui-fast ease-ui-out focus-visible:bg-ui-surface-raised disabled:opacity-50 disabled:pointer-events-none ${
          error
            ? "border-ui-danger-border"
            : "border-ui-border hover:border-ui-border-strong"
        } ${className}`}
        {...rest}
      />
      {error ? (
        <span id={`${inputId}-error`} className="text-ui-s text-ui-danger">
          {error}
        </span>
      ) : hint ? (
        <span id={`${inputId}-hint`} className="text-ui-s text-ui-muted">
          {hint}
        </span>
      ) : null}
    </div>
  );
});
