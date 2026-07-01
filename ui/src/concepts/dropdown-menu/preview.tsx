import { useState } from "react";
import { ChevronDown, Copy, Pencil, Share2, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownLabel,
  type DropdownAlign,
} from "./component";

const ALIGNS: DropdownAlign[] = ["start", "end"];

/**
 * Gallery demo for the DropdownMenu. The real component lives in `./component`;
 * this file only composes the parts and wires up a toggle for `align` plus a
 * line of feedback so the selected action is visible.
 */
export default function DropdownMenuPreview() {
  const [align, setAlign] = useState<DropdownAlign>("start");
  const [showLabel, setShowLabel] = useState(true);
  const [last, setLast] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-ui-l">
      <div className="flex flex-col gap-ui-s">
        <span className="text-ui-s text-ui-secondary">Align</span>
        <div className="flex flex-wrap gap-ui-xs">
          {ALIGNS.map((a) => (
            <button
              key={a}
              onClick={() => setAlign(a)}
              className={`rounded-ui-s border px-ui-s py-ui-xs text-ui-s capitalize ${
                a === align
                  ? "border-ui-accent bg-ui-accent-soft text-ui-primary"
                  : "border-ui-border text-ui-secondary hover:border-ui-border-strong hover:text-ui-primary"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-ui-s">
        <span className="text-ui-s text-ui-secondary">Label</span>
        <div className="flex flex-wrap gap-ui-xs">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              onClick={() => setShowLabel(v)}
              className={`rounded-ui-s border px-ui-s py-ui-xs text-ui-s ${
                v === showLabel
                  ? "border-ui-accent bg-ui-accent-soft text-ui-primary"
                  : "border-ui-border text-ui-secondary hover:border-ui-border-strong hover:text-ui-primary"
              }`}
            >
              {v ? "Shown" : "Hidden"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex">
        <DropdownMenu>
          <DropdownTrigger>
            Actions
            <ChevronDown className="h-4 w-4" aria-hidden />
          </DropdownTrigger>
          <DropdownContent align={align}>
            {showLabel && <DropdownLabel>Project</DropdownLabel>}
            <DropdownItem onSelect={() => setLast("Rename")}>
              <Pencil className="h-4 w-4" aria-hidden />
              Rename
            </DropdownItem>
            <DropdownItem onSelect={() => setLast("Duplicate")}>
              <Copy className="h-4 w-4" aria-hidden />
              Duplicate
            </DropdownItem>
            <DropdownItem onSelect={() => setLast("Share")}>
              <Share2 className="h-4 w-4" aria-hidden />
              Share
            </DropdownItem>
            <DropdownItem disabled>
              <Share2 className="h-4 w-4" aria-hidden />
              Export (soon)
            </DropdownItem>
            <DropdownSeparator />
            <DropdownItem destructive onSelect={() => setLast("Delete")}>
              <Trash2 className="h-4 w-4" aria-hidden />
              Delete
            </DropdownItem>
          </DropdownContent>
        </DropdownMenu>
      </div>

      <p className="text-ui-s text-ui-secondary">
        {last ? (
          <>
            Chose <span className="text-ui-primary">{last}</span>
          </>
        ) : (
          "Open the menu and pick an action."
        )}
      </p>
    </div>
  );
}
