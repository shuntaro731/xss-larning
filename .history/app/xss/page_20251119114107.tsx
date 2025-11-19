"use client";

import { useState } from "react";
import Danger from "./Danger";
import Safe from "./Safe";

export default function Page() {
  const [html, setHtml] = useState<string>("");

  const setExample1 = () => {
    setHtml('<p><b>こんにちは!</b>\n <script>alert("XSS Attack")</script></p>');
  };

  const setExample2 = () => {
    setHtml(
      "<p>画像エラーを使ったXSS Attack!: </p>\n" +
        '<img src="x" onerror=("<script>alert("XSS Attack")</script>") />'
    );
  };
  return (
    <div
      style={{
        maxWidth: 960,
        margin: "40px auto",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "1.8rem", marginBottom: 8 }}>XSSアプリ</h1>
      <p style={{ marginBottom: 16 }}>
        左の入力には好きなHTMLや
        <code
          style={{ background: "#f4f4f4", borderRadius: 4, padding: "2px 4px" }}
        >
          script
        </code>
      </p>
      <textarea
        value={html}
        onChange={(e) => setHtml(e.target.value)}
        placeholder={`例: <script>alert("XSS")</script>`}
      />
      <div style={{ marginBottom: 16 }}>
        <button
          onClick={setExample1}
          style={{ marginRight: 8, padding: "6px 10px" }}
        >
          例1アラート
        </button>

        <button
          onClick={setExample2}
          style={{ marginRight: 8, padding: "6px 10px" }}
        >
          例2 画像エラー
        </button>

        <button
          onClick={() => setHtml("")}
          style={{ marginRight: 8, padding: "6px 10px" }}
        >
          クリア
        </button>
      </div>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 280px" }}>
          <h2 style={{ marginBottom: 4 }}>危険板</h2>
          <p
            style={{
              fontSize: 12,
              marginTop: 0,
              marginBottom: 8,
              color: "#555",
            }}
          >
            <code>dangerouslySetInnerHTML</code>にそのまま入れています。
            実際にやってはいけないやり方です
          </p>
          <Danger html={html} />
        </div>
        <div style={{ flex: "1 1 280px" }}>
          <h2 style={{ marginBottom: 4 }}>安全版</h2>
          <p
            style={{
              fontSize: 12,
              marginTop: 0,
              marginBottom: 8,
              color: "#555",
            }}
          >
            <code>dangerouslySetInnerHTML</code>にそのまま入れています。
            実際にやってはいけないやり方です
          </p>
          <Safe html={html} />
        </div>
      </div>
    </div>
  );
}
