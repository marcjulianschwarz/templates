import ReactMarkdown from "react-markdown";

/** Renders concept descriptions with Tailwind-styled elements. */
export function Markdown({ source }: { source: string }) {
  return (
    <div className="flex flex-col gap-ui-m leading-relaxed">
      <ReactMarkdown
        components={{
          h1: (p) => <h1 className="text-ui-l" {...p} />,
          h2: (p) => <h2 className="mt-ui-m text-ui-l" {...p} />,
          h3: (p) => <h3 className="mt-ui-m text-ui-m font-ui-semibold" {...p} />,
          p: (p) => <p className="text-ui-m text-fg-1" {...p} />,
          ul: (p) => (
            <ul className="ml-ui-l list-disc text-ui-m text-fg-1" {...p} />
          ),
          ol: (p) => (
            <ol className="ml-ui-l list-decimal text-ui-m text-fg-1" {...p} />
          ),
          li: (p) => <li className="my-ui-xs" {...p} />,
          a: (p) => (
            <a className="text-highlight underline" {...p} />
          ),
          code: ({ className, children, ...rest }) => {
            const isBlock = /language-/.test(className ?? "");
            if (isBlock) {
              return (
                <code className={className} {...rest}>
                  {children}
                </code>
              );
            }
            return (
              <code
                className="rounded-ui-s bg-bg-2 px-ui-xs py-px font-ui-mono text-ui-s"
                {...rest}
              >
                {children}
              </code>
            );
          },
          pre: (p) => (
            <pre
              className="overflow-x-auto rounded-ui-n bg-bg-2 p-ui-m font-ui-mono text-ui-s leading-ui-normal"
              {...p}
            />
          ),
          blockquote: (p) => (
            <blockquote
              className="border-l-2 border-border-2 pl-ui-m text-fg-2"
              {...p}
            />
          ),
        }}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
