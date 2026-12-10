import { useId, useState } from "react";
import type { CodeTab } from "../../types";
import { hasJavaComments, stripJavaComments } from "../../utils/javaComments";
import { CodeBlock } from "./CodeBlock";
import { CodeTabs } from "./CodeTabs";
import { ContentBlock } from "./ContentBlock";
import { CopyButton } from "./CopyButton";

type JavaCodeBlockProps = {
  label: string;
  code: string;
  id?: string;
  // other ways to write the same code, shown as tabs after `code`
  alternatives?: CodeTab[];
  // names the tab for `code` when there are alternatives
  codeLabel?: string;
  // start with comments hidden; the toggle then reads "Show comments"
  commentsHiddenAtStart?: boolean;
};

// Labelled Java code with Copy code and, when the code has comments, a "Remove comments"
// toggle. Copy code copies whatever is currently shown. With alternatives, a row of tabs
// switches between the versions. Key it by the code so the toggle and the selected tab
// reset when the page moves to other code.
export function JavaCodeBlock({
  label,
  code,
  id,
  alternatives = [],
  codeLabel = label,
  commentsHiddenAtStart = false,
}: JavaCodeBlockProps) {
  const [hideComments, setHideComments] = useState(commentsHiddenAtStart);
  const [activeTab, setActiveTab] = useState(0);
  const tabIdPrefix = useId();

  const tabs = [{ label: codeLabel, code }, ...alternatives];
  const tabbed = tabs.length > 1;
  const activeCode = tabs[activeTab].code;
  const canStrip = hasJavaComments(activeCode);
  const shownCode = hideComments && canStrip ? stripJavaComments(activeCode) : activeCode;

  return (
    <ContentBlock
      id={id}
      label={label}
      headerSlot={
        <div className="code-actions">
          {canStrip && (
            <button
              type="button"
              className="comment-toggle"
              aria-pressed={hideComments}
              onClick={() => setHideComments(hidden => !hidden)}
            >
              {hideComments ? "Show comments" : "Remove comments"}
            </button>
          )}
          <CopyButton content={shownCode} />
        </div>
      }
    >
      {tabbed ? (
        <>
          <CodeTabs
            labels={tabs.map(tab => tab.label)}
            active={activeTab}
            idPrefix={tabIdPrefix}
            onSelect={setActiveTab}
          />
          <div role="tabpanel" id={`${tabIdPrefix}-panel`} aria-labelledby={`${tabIdPrefix}-tab-${activeTab}`}>
            <CodeBlock code={shownCode} />
          </div>
        </>
      ) : (
        <CodeBlock code={shownCode} />
      )}
    </ContentBlock>
  );
}
