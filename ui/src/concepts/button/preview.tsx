import { Button } from "./component";

/** Button concept — the shared primitive other concepts build on. */
export default function ButtonPreview() {
  return (
    <div className="flex flex-wrap items-center gap-ui-s">
      <Button>Default</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}
