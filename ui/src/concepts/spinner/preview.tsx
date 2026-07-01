import { Button } from "../button/component";
import { Spinner } from "./component";

/**
 * Gallery demo for the Spinner component. The real component lives in
 * `./component`; this file only arranges the size/speed variants and shows it
 * in context inside a loading button.
 */
export default function SpinnerPreview() {
  return (
    <div className="flex flex-col gap-ui-l">
      <div className="flex items-end gap-ui-l">
        <Demo label="Small">
          <Spinner size="s" />
        </Demo>
        <Demo label="Medium">
          <Spinner size="m" />
        </Demo>
        <Demo label="Large">
          <Spinner size="l" />
        </Demo>
        <Demo label="Inherits color">
          <Spinner className="text-ui-secondary" />
        </Demo>
      </div>

      <div className="flex items-end gap-ui-l">
        <Demo label="Fast (0.8s)">
          <Spinner speed="fast" />
        </Demo>
        <Demo label="Extra fast (0.6s)">
          <Spinner speed="extra-fast" />
        </Demo>
        <Demo label="Ultra fast (0.4s)">
          <Spinner speed="ultra-fast" />
        </Demo>
      </div>

      {/* In context: a button that's loading. */}
      <Button variant="primary" disabled className="gap-ui-s">
        <Spinner size="s" className="text-ui-on-accent" />
        Saving…
      </Button>
    </div>
  );
}

function Demo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-ui-s">
      <div className="flex h-9 items-center justify-center">{children}</div>
      <span className="text-ui-s text-ui-secondary">{label}</span>
    </div>
  );
}
