import { type InputHTMLAttributes, forwardRef, useId } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { label, hint, error, className = "", id, ...rest },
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
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`w-full px-ui-m py-ui-s rounded-ui-s text-ui-m leading-none bg-ui-surface-sunken border-ui text-ui-primary placeholder:text-ui-muted transition-colors duration-ui-fast ease-ui-out focus-visible:bg-ui-surface-raised disabled:opacity-50 disabled:pointer-events-none ${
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
