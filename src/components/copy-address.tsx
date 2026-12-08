import { useRef, useState } from "react";

/**
 * Displays a public wallet address in full, with a copy button and a
 * select-the-text fallback for browsers where the clipboard API is blocked.
 */
export function CopyAddress({
  address,
  label = "Wallet address",
}: {
  address: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const node = codeRef.current;
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopied(false);
    }
  }

  return (
    <div className="mt-3 rounded-xl border border-sand-200 bg-sand-50 p-4">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-500">
        {label}
      </p>
      <code
        ref={codeRef}
        className="mt-2 block break-all font-mono text-sm leading-relaxed text-ink-900"
      >
        {address}
      </code>
      <button
        type="button"
        onClick={copy}
        className="mt-3 inline-flex items-center gap-2 rounded-full border border-brand-700/30 bg-white px-4 py-1.5 text-xs font-semibold text-brand-700 transition hover:border-brand-700 hover:bg-brand-50"
      >
        {copied ? "Address copied" : "Copy address"}
      </button>
      <p aria-live="polite" className="sr-only">
        {copied ? "Address copied to the clipboard" : ""}
      </p>
    </div>
  );
}
