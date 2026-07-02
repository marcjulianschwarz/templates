import { useRef, useState, type DragEvent, type ReactNode } from "react";
import { UploadCloud } from "lucide-react";
import { Button } from "../button/component";

interface FileUploadProps {
  /** Called with the dropped/selected files. */
  onFiles?: (files: File[]) => void;
  /** Mirrors the native input `accept` (e.g. "image/*,.pdf"). */
  accept?: string;
  /** Allow selecting more than one file. Defaults to true. */
  multiple?: boolean;
  disabled?: boolean;
  /**
   * Whether files have already been added. When true, the default label/button
   * copy switches to an "add more" phrasing. Ignored if you pass your own
   * `label`. Purely cosmetic — the parent still owns the file list.
   */
  hasFiles?: boolean;
  /** Prompt text above the button. Overrides the `hasFiles` default copy. */
  label?: ReactNode;
  /** Small helper line below the button (e.g. accepted types / size). */
  hint?: ReactNode;
  className?: string;
}

/**
 * A drag-and-drop upload area with a browse button inside. Dragging files over
 * it highlights the zone; dropping or picking via the button emits the files
 * through `onFiles`. The whole zone is clickable and keyboard-operable; a
 * visually-hidden native `<input type=file>` does the actual picking so it stays
 * accessible and form-compatible. Token-driven — reskins with the theme.
 */
export function FileUpload({
  onFiles,
  accept,
  multiple = true,
  disabled = false,
  hasFiles = false,
  label,
  hint,
  className = "",
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const resolvedLabel =
    label ?? (hasFiles ? "Drag & drop to add more" : "Drag & drop files here");
  const buttonLabel = hasFiles ? "Add more files" : "Browse files";

  function emit(list: FileList | null) {
    if (!list || list.length === 0) return;
    onFiles?.(Array.from(list));
  }

  function openPicker() {
    if (disabled) return;
    inputRef.current?.click();
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    emit(e.dataTransfer.files);
  }

  function onDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    if (!disabled) setDragging(true);
  }

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      onClick={openPicker}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPicker();
        }
      }}
      onDragOver={onDragOver}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={`flex flex-col items-center justify-center gap-ui-m rounded-ui-n border-ui border-dashed px-ui-l py-ui-l text-center transition-colors duration-ui-fast ease-ui-out ${
        disabled
          ? "cursor-not-allowed opacity-50"
          : "cursor-pointer"
      } ${
        dragging
          ? "border-ui-accent bg-ui-accent-soft"
          : "border-ui-border bg-ui-surface-sunken hover:border-ui-border-strong"
      } ${className}`.trim()}
    >
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-ui-fast ${
          dragging
            ? "bg-ui-accent text-ui-on-accent"
            : "bg-ui-surface-hover text-ui-secondary"
        }`}
      >
        <UploadCloud size={20} aria-hidden="true" />
      </div>
      <div className="text-ui-m font-ui-medium text-ui-primary">{resolvedLabel}</div>
      <Button
        type="button"
        variant="default"
        disabled={disabled}
        // The zone already handles the click; keep the button from firing it twice.
        onClick={(e) => {
          e.stopPropagation();
          openPicker();
        }}
        className="mt-ui-xs"
      >
        {buttonLabel}
      </Button>
      {hint && <div className="text-ui-s text-ui-muted">{hint}</div>}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => {
          emit(e.target.files);
          // Reset so picking the same file again still fires onChange.
          e.target.value = "";
        }}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />
    </div>
  );
}
