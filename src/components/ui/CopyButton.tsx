import { useState } from "react";
import { cx } from "../../utils/ui";

type CopyButtonProps = {
  content: string;
  idleLabel?: string;
  copiedLabel?: string;
};

export function CopyButton({
  content,
  idleLabel = "Copy code",
  copiedLabel = "✓ Copied",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      // the browser blocked the clipboard or has none (pages not served over https), so
      // nothing was copied and the button stays as it was
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button onClick={handleCopy} className={cx("copy-btn", copied && "copied")}>
      {copied ? copiedLabel : idleLabel}
    </button>
  );
}
