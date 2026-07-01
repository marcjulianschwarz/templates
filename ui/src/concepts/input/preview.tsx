import { Input } from "./component";

/** Input concept — a token-driven text field with label, hint and error states. */
export default function InputPreview() {
  return (
    <div className="flex flex-col gap-ui-m max-w-xs">
      <Input label="Name" placeholder="Ada Lovelace" />
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        hint="We'll never share it."
      />
      <Input
        label="Password"
        type="password"
        defaultValue="short"
        error="Must be at least 8 characters."
      />
      <Input label="Disabled" placeholder="Unavailable" disabled />
    </div>
  );
}
