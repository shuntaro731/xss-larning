"use client";
import DOMPurify from "dompurify";
import { useState } from "react";

export default function Safe({ html }: { html: string }) {
  const cleanHTML = DOMPurify.sanitize(html);
  return (
    <div
      style={{
        border: "2px solid green",
        padding: 10,
        maxHeight: 80,
        background: "#fff4f4",
      }}
      dangerouslySetInnerHTML={{ __html: cleanHTML }}
    />
  );
}
