"use client";

import { useState, useEffect } from "react";

const FULL_TEXT =
  "me hosted the study plan because aj kal toh log 3 minute ki video mai b bore ho jate h. sniff...sniff... too good for this world me am 🤧";

export default function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let index = 0;
    // ~30% slower: 45ms -> ~65ms
    const interval = setInterval(() => {
      index++;
      setDisplayedText(FULL_TEXT.slice(0, index));
      if (index >= FULL_TEXT.length) {
        clearInterval(interval);
        // 2 second pause so they can read
        setTimeout(() => {
          setFadeOut(true);
          // Wait for fade animation to complete before calling onFinish
          setTimeout(() => onFinish(), 600);
        }, 2000);
      }
    }, 65);

    return () => clearInterval(interval);
  }, [onFinish]);

  // Blinking cursor effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#0A0A0A",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: 24,
        opacity: fadeOut ? 0 : 1,
        transition: "opacity 0.6s ease",
      }}
    >
      <div
        style={{
          maxWidth: 520,
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'IBM Plex Mono', 'JetBrains Mono', monospace",
            fontSize: 15,
            lineHeight: 1.7,
            color: "#E8E6E3",
            margin: 0,
          }}
        >
          {displayedText}
          <span
            style={{
              opacity: showCursor ? 1 : 0,
              transition: "opacity 0.1s ease",
              color: "#8B6914",
            }}
          >
            |
          </span>
        </p>
      </div>
    </div>
  );
}
