import { ArrowRight, Download, Plus } from "lucide-react";
import { Button } from "./component";

/** Button concept — the shared primitive other concepts build on. */
export default function ButtonPreview() {
  return (
    <div className="flex flex-col gap-ui-m">
      <div className="flex flex-wrap items-center gap-ui-s">
        <Button>Default</Button>
        <Button variant="primary">Primary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button disabled>Disabled</Button>
      </div>
      <div className="flex flex-wrap items-center gap-ui-s">
        <Button variant="primary" leftIcon={<Plus size={16} />}>
          Add
        </Button>
        <Button leftIcon={<Download size={16} />}>Download</Button>
        <Button variant="ghost" rightIcon={<ArrowRight size={16} />}>
          Next
        </Button>
        <Button variant="primary" leftIcon={<Plus size={16} />} aria-label="Add" />
      </div>
    </div>
  );
}
