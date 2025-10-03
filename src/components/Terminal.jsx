// src/components/Terminal.jsx
import React, { forwardRef, useMemo } from "react";
import "./Terminal.css";

const Terminal = forwardRef(({ cardData = {} }, ref) => {
  // Extract first name only if name exists
  const firstName = cardData.name?.trim()
    ? cardData.name.trim().split(" ")[0]
    : null;

  // Build the log lines dynamically in the order we want
  const lines = useMemo(() => {
    return [
      `name: ${cardData.name ?? "Your Name"}`,
      `title: ${cardData.title ?? "Your Title"}`,
      `email: ${cardData.email ?? "your.email@example.com"}`,
      `social: ${cardData.social ?? "@handle"}`,
    ];
  }, [cardData]);

  return (
    <div ref={ref} className="terminalWrapper card-like-terminal" role="region" aria-label="Business card terminal preview">
      <div className="terminalWindow">
        <i className="close" aria-hidden="true"></i>
        <i className="resize" aria-hidden="true"></i>
        <i className="minimize" aria-hidden="true"></i>
        <p>
          {firstName ? `${firstName}'s Mac Terminal` : "Mac Terminal"}
        </p>
      </div>

      <div className="terminalBody">
        <div className="terminal">
          {/* Render lines */}
          {lines.map((l, idx) => (
            <p key={idx} className="terminalLine">
              {l}
            </p>
          ))}

          {/* blinking cursor */}
          <div className="terminalEnd" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
});

export default Terminal;
