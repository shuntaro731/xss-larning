"use client";
import { DOMPurify } from "dompurify";

export default function Safe({ html }: { html: string }) {
  return (
    <div
      style={{
        border: "2px solid green",
        padding: 10,
        maxHeight: 80,
        background: "#fff4f4",
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
