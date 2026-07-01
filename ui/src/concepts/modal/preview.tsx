import { useState } from "react";
import { Button } from "../button/component";
import { useRecipe } from "../../themes/ThemeProvider";
import {
  Modal,
  type ModalLayout,
  type ModalEnter,
  type ModalWidth,
} from "./component";

const ENTERS: { value: ModalEnter; label: string }[] = [
  { value: "slide", label: "Slide" },
  { value: "fade", label: "Fade" },
  { value: "pop", label: "Pop" },
];

const WIDTHS: ModalWidth[] = ["sm", "md", "lg", "xl"];

/**
 * Gallery demo for the Modal component. The real component lives in
 * `./component`; this file only wires up the controls and demonstrates how a
 * themed app can feed `layout`/`enter` from the active recipe.
 */
export default function ModalPreview() {
  const [open, setOpen] = useState<ModalLayout | null>(null);
  const [enter, setEnter] = useState<ModalEnter>("pop");
  const [width, setWidth] = useState<ModalWidth>("sm");
  const recipe = useRecipe("modal");

  return (
    <div className="flex flex-col gap-l">
      <div className="flex flex-col gap-s">
        <span className="text-s text-ui-secondary">Animation</span>
        <div className="flex flex-wrap gap-xs">
          {ENTERS.map((e) => (
            <button
              key={e.value}
              onClick={() => setEnter(e.value)}
              className={`rounded-s border px-s py-xs text-s ${
                e.value === enter
                  ? "border-ui-accent bg-ui-accent-soft text-ui-primary"
                  : "border-ui-border text-ui-secondary hover:border-ui-border-strong hover:text-ui-primary"
              }`}
            >
              {e.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-s">
        <span className="text-s text-ui-secondary">Width</span>
        <div className="flex flex-wrap gap-xs">
          {WIDTHS.map((w) => (
            <button
              key={w}
              onClick={() => setWidth(w)}
              className={`rounded-s border px-s py-xs text-s uppercase ${
                w === width
                  ? "border-ui-accent bg-ui-accent-soft text-ui-primary"
                  : "border-ui-border text-ui-secondary hover:border-ui-border-strong hover:text-ui-primary"
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-s">
        <Button variant="primary" onClick={() => setOpen("plain")}>
          Plain
        </Button>
        <Button onClick={() => setOpen("bar")}>Bar</Button>
      </div>
      {open && (
        <Modal
          layout={open ?? recipe.layout}
          enter={enter ?? recipe.enter}
          width={width}
          title="Delete project?"
          onClose={() => setOpen(null)}
          actions={
            <>
              <Button variant="ghost" onClick={() => setOpen(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={() => setOpen(null)}>
                Delete
              </Button>
            </>
          }
        >
          <p className="text-ui-secondary">
            This action cannot be undone. The project and all its data will be
            permanently removed.
          </p>
        </Modal>
      )}
    </div>
  );
}
