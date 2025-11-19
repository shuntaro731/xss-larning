"use client";

export default function Danger({ html }: { html: string }) {
  return (
    <div
      style={{
        border: "2px solid red",
        padding: 10,
        maxHeight: 80,
        background: "#fff4f4",
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
