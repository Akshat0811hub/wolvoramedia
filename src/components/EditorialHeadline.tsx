import React from "react";

interface EditorialHeadlineProps {
  text: string;
  italicWord?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/**
 * Sets consistent, clean display headlines in Bricolage Grotesque with subtle
 * colour/underline emphasis instead of jarring mid-sentence font-family switches.
 */
export function EditorialHeadline({
  text,
  italicWord,
  as: Tag = "h1",
  className = "",
}: EditorialHeadlineProps) {
  if (!italicWord) {
    return <Tag className={`font-editorial text-balance ${className}`}>{text}</Tag>;
  }

  const idx = text.toLowerCase().indexOf(italicWord.toLowerCase());
  if (idx === -1) {
    return <Tag className={`font-editorial text-balance ${className}`}>{text}</Tag>;
  }

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + italicWord.length);
  const after = text.slice(idx + italicWord.length);

  return (
    <Tag className={`font-editorial text-balance ${className}`}>
      {before}
      <span className="underline decoration-current/35 decoration-4 underline-offset-4">
        {match}
      </span>
      {after}
    </Tag>
  );
}
