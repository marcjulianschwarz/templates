import ReactMarkdown from "react-markdown";

/** Renders concept descriptions with Tailwind-styled elements. */
export function Markdown({ source }: { source: string }) {
  return (
    <div className="flex flex-col gap-m leading-relaxed">
      <ReactMarkdown
        components={{
          h1: (p) => <h1 className="text-l" {...p} />,
          h2: (p) => <h2 className="mt-m text-l" {...p} />,
          h3: (p) => <h3 className="mt-m text-m font-semibold" {...p} />,
          p: (p) => <p className="text-m text-fg-1" {...p} />,
          ul: (p) => (
            <ul className="ml-l list-disc text-m text-fg-1" {...p} />
          ),
          ol: (p) => (
            <ol className="ml-l list-decimal text-m text-fg-1" {...p} />
          ),
          li: (p) => <li className="my-xs" {...p} />,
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
                className="rounded-s bg-bg-2 px-xs py-px font-mono text-s"
                {...rest}
              >
                {children}
              </code>
            );
          },
          pre: (p) => (
            <pre
              className="overflow-x-auto rounded-n bg-bg-2 p-m font-mono text-s leading-normal"
              {...p}
            />
          ),
          blockquote: (p) => (
            <blockquote
              className="border-l-2 border-border-2 pl-m text-fg-2"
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
