import { useState } from "react";
import { FileText, X } from "lucide-react";
import { FileUpload } from "./component";

/** FileUpload concept — drag-and-drop zone with a browse button. */
export default function FileUploadPreview() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className="flex max-w-xl flex-col gap-ui-m">
      <FileUpload
        accept="image/*,.pdf"
        hint="Images or PDF, up to 10 MB each"
        hasFiles={files.length > 0}
        onFiles={(dropped) => setFiles((prev) => [...prev, ...dropped])}
      />

      {files.length > 0 && (
        <ul className="flex flex-col gap-ui-xs">
          {files.map((f, i) => (
            <li
              key={`${f.name}-${i}`}
              className="flex items-center gap-ui-s rounded-ui-s border border-ui-border bg-ui-surface-raised px-ui-m py-ui-s"
            >
              <FileText size={16} className="shrink-0 text-ui-secondary" />
              <span className="min-w-0 flex-1 truncate text-ui-m text-ui-primary">
                {f.name}
              </span>
              <span className="text-ui-s text-ui-muted">
                {(f.size / 1024).toFixed(0)} KB
              </span>
              <button
                aria-label={`Remove ${f.name}`}
                onClick={() =>
                  setFiles((prev) => prev.filter((_, idx) => idx !== i))
                }
                className="rounded-ui-s p-ui-xs text-ui-secondary transition-colors duration-ui-fast hover:bg-ui-surface-hover hover:text-ui-primary"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
