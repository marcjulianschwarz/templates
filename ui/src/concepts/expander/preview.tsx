import { Expander } from "./component";

/** Expander concept — a single collapsible disclosure. */
export default function ExpanderPreview() {
  return (
    <div className="flex flex-col gap-ui-s">
      <Expander title="What is an expander?" defaultOpen>
        A header that toggles a region of content. Great for FAQs, optional
        settings, and hiding detail until it's asked for.
      </Expander>
      <Expander title="Does it animate?">
        Yes — height animates via a <code>grid-template-rows</code> 0fr→1fr
        trick, so it works with unknown content height and no JS measuring.
      </Expander>
      <Expander title="Disabled example" disabled>
        You can't open this one.
      </Expander>
    </div>
  );
}
