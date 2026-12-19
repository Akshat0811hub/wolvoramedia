import React from "react";

interface EditorialHeadlineProps {
  text: string;
  italicWord?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/**
 * Sets display headlines in heavy Bricolage Grotesque while accenting one
 * chosen expressive word in Instrument Serif Italic.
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
      <em className="font-italic-accent font-normal text-[1.09em] leading-none">
        {match}
      </em>
      {after}
    </Tag>
  );
}
