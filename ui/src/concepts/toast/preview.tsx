import { useRef, useState } from "react";
import { Button } from "../button/component";
import {
  Toast,
  ToastViewport,
  type ToastData,
  type ToastPosition,
  type ToastStatus,
} from "./component";

const POSITIONS: ToastPosition[] = [
  "top-left",
  "top",
  "top-right",
  "bottom-left",
  "bottom",
  "bottom-right",
];

/**
 * Gallery demo for the Toast component. The real component (Toast +
 * ToastViewport) lives in `./component`; this file only drives the position
 * picker and pushes sample toasts.
 */
export default function ToastPreview() {
  const [position, setPosition] = useState<ToastPosition>("bottom-right");
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const nextId = useRef(0);

  const dismiss = (id: number) =>
    setToasts((list) => list.filter((t) => t.id !== id));

  const push = (status: ToastStatus, message: string) => {
    const id = nextId.current++;
    setToasts((list) => [...list, { id, message, status }]);
  };

  const samples: { status: ToastStatus; label: string; message: string }[] = [
    { status: "success", label: "Success", message: "Changes saved." },
    { status: "error", label: "Error", message: "Could not save changes." },
    { status: "warning", label: "Warning", message: "Storage almost full." },
    { status: "info", label: "Info", message: "A new version is available." },
  ];

  return (
    <div className="flex flex-col gap-ui-l">
      <div className="flex flex-col gap-ui-s">
        <span className="text-ui-s text-ui-secondary">Position</span>
        <div className="grid grid-cols-3 gap-ui-xs">
          {POSITIONS.map((p) => (
            <button
              key={p}
              onClick={() => setPosition(p)}
              className={`rounded-ui-s border px-ui-s py-ui-xs text-ui-s ${
                p === position
                  ? "border-ui-accent bg-ui-accent-soft text-ui-primary"
                  : "border-ui-border text-ui-secondary hover:border-ui-border-strong hover:text-ui-primary"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-ui-s">
        {samples.map((s) => (
          <Button key={s.status} onClick={() => push(s.status, s.message)}>
            {s.label}
          </Button>
        ))}
      </div>

      <ToastViewport position={position}>
        {toasts.map((t) => (
          <Toast
            key={t.id}
            toast={t}
            position={position}
            onDismiss={() => dismiss(t.id)}
          />
        ))}
      </ToastViewport>
    </div>
  );
}
