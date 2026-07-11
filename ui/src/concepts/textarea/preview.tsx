import { Textarea } from "./component";

/** Textarea concept — a token-driven multiline text field with label, hint and error states. */
export default function TextareaPreview() {
  return (
    <div className="flex flex-col gap-ui-m max-w-xs">
      <Textarea label="Bio" placeholder="Tell us about yourself…" />
      <Textarea
        label="Message"
        placeholder="Your message"
        hint="Markdown is supported."
      />
      <Textarea
        label="Feedback"
        defaultValue="No"
        error="Please give us a bit more detail."
      />
      <Textarea label="Disabled" placeholder="Unavailable" disabled />
    </div>
  );
}
