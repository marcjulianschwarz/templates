import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  type PopoverAlign,
} from "./component";

const ALIGNS: PopoverAlign[] = ["start", "center", "end"];

/** Popover concept — pops arbitrary, self-sizing content where you click. */
export default function PopoverPreview() {
  const [align, setAlign] = useState<PopoverAlign>("start");

  return (
    <div className="flex flex-col gap-ui-l">
      {/* Configurable align — toggle then open the popover to see placement. */}
      <div className="flex flex-col gap-ui-s">
        <div className="flex items-center gap-ui-xs">
          {ALIGNS.map((a) => (
            <button
              key={a}
              onClick={() => setAlign(a)}
              className={`rounded-ui-s px-ui-s py-ui-xs text-ui-s font-ui-semibold transition-colors duration-ui-fast ${
                a === align
                  ? "bg-ui-accent text-ui-on-accent"
                  : "text-ui-secondary hover:bg-ui-surface-hover hover:text-ui-primary"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
        <div className="flex justify-center">
          <Popover>
            <PopoverTrigger>align="{align}"</PopoverTrigger>
            <PopoverContent align={align} className="w-56">
              <p className="text-ui-m text-ui-secondary">
                Aligned to the <strong>{align}</strong> edge of the trigger.
              </p>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Varied content / sizes. */}
      <div className="flex flex-wrap items-start gap-ui-m">
        {/* Small: intrinsic width follows the short content. */}
        <Popover>
          <PopoverTrigger>Info</PopoverTrigger>
          <PopoverContent>
            <p className="text-ui-m text-ui-secondary">
              A tiny note, no fixed width.
            </p>
          </PopoverContent>
        </Popover>

        {/* Wider: a little form, pinned width via className. */}
        <Popover>
          <PopoverTrigger className="gap-ui-s">
            <SlidersHorizontal size={16} />
            Filters
          </PopoverTrigger>
          <PopoverContent align="start" className="w-72">
            <div className="flex flex-col gap-ui-s">
              <h3 className="text-ui-m font-ui-semibold text-ui-primary">
                Filter results
              </h3>
              <label className="flex items-center gap-ui-s text-ui-m text-ui-secondary">
                <input type="checkbox" defaultChecked /> Active only
              </label>
              <label className="flex items-center gap-ui-s text-ui-m text-ui-secondary">
                <input type="checkbox" /> Archived
              </label>
              <input type="range" className="w-full" aria-label="Price" />
            </div>
          </PopoverContent>
        </Popover>

        {/* End-aligned, richer content. */}
        <Popover>
          <PopoverTrigger>Profile</PopoverTrigger>
          <PopoverContent align="end" className="w-64">
            <div className="flex items-center gap-ui-s">
              <div className="h-10 w-10 shrink-0 rounded-full bg-ui-accent" />
              <div className="min-w-0">
                <p className="truncate text-ui-m font-ui-semibold text-ui-primary">
                  Marc Julian
                </p>
                <p className="truncate text-ui-s text-ui-secondary">
                  info@marc-julian.de
                </p>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
