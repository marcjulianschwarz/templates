import { useMemo, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  code: string;
  /** Informational label shown in the header (e.g. a filename or language). */
  language?: string;
  /**
   * Enable lightweight token highlighting. Off by default — when off the code
   * renders as plain monospace text.
   */
  highlight?: boolean;
  /** Show the copy-to-clipboard button. Defaults to true. */
  copyable?: boolean;
  className?: string;
}

/**
 * A monospace code block with an optional copy button and optional lightweight
 * syntax highlighting. Highlighting is dependency-free: a small tokenizer that
 * colors comments, strings, numbers and a common keyword set using theme
 * tokens, so it reskins with the active theme. For real language grammars,
 * swap in a Prism/Shiki renderer behind the same props.
 */
export function CodeBlock({
  code,
  language,
  highlight = false,
  copyable = true,
  className = "",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const rendered = useMemo<ReactNode>(
    () => (highlight ? tokenize(code) : code),
    [code, highlight],
  );

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be blocked (insecure context / permissions) — no-op.
    }
  }

  return (
    <div
      className={`overflow-hidden rounded-ui-n border border-ui-border bg-ui-surface-sunken ${className}`.trim()}
    >
      {language && (
        <div className="flex items-center border-b border-ui-border-subtle px-ui-m py-ui-s">
          <span className="text-ui-s font-ui-semibold text-ui-secondary">
            {language}
          </span>
        </div>
      )}
      <div className="relative">
        {copyable && (
          <button
            type="button"
            onClick={onCopy}
            aria-label={copied ? "Copied" : "Copy code"}
            title={copied ? "Copied" : "Copy code"}
            className="absolute right-ui-s top-ui-s z-10 inline-flex items-center justify-center rounded-ui-s p-ui-xs text-ui-secondary transition-colors duration-ui-fast ease-ui-out hover:bg-ui-surface-hover hover:text-ui-primary"
          >
            {copied ? (
              <Check size={16} className="text-ui-success" />
            ) : (
              <Copy size={16} />
            )}
          </button>
        )}
        <pre className="overflow-x-auto px-ui-m py-ui-s pr-ui-xl text-ui-s leading-ui-normal">
          <code className="font-ui-mono text-ui-primary">{rendered}</code>
        </pre>
      </div>
    </div>
  );
}

const KEYWORDS = new Set([
  "const", "let", "var", "function", "return", "if", "else", "for", "while",
  "import", "export", "default", "from", "class", "extends", "new", "type",
  "interface", "async", "await", "try", "catch", "finally", "throw", "switch",
  "case", "break", "continue", "typeof", "instanceof", "in", "of", "this",
  "null", "undefined", "true", "false", "void",
]);

// A deliberately small tokenizer: comments, strings, numbers and a JS/TS-ish
// keyword set. Not a real parser — good enough to make snippets scannable
// without pulling in a highlighting dependency.
function tokenize(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  // Order matters: comment | string | number | word | other.
  const pattern =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d[\d_.eExXa-fA-F]*\b)|([A-Za-z_$][\w$]*)|([\s\S])/g;

  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(code)) !== null) {
    const [, comment, string, number, word, other] = match;
    if (comment) {
      out.push(
        <span key={key++} className="text-ui-muted italic">
          {comment}
        </span>,
      );
    } else if (string) {
      out.push(
        <span key={key++} className="text-ui-success">
          {string}
        </span>,
      );
    } else if (number) {
      out.push(
        <span key={key++} className="text-ui-info">
          {number}
        </span>,
      );
    } else if (word) {
      out.push(
        KEYWORDS.has(word) ? (
          <span key={key++} className="text-ui-accent font-ui-semibold">
            {word}
          </span>
        ) : (
          word
        ),
      );
    } else if (other) {
      out.push(other);
    }
  }
  return out;
}
