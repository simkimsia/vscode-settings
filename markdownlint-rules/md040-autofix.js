"use strict";

module.exports = {
  names: ["MD040-autofix"],
  description:
    "Fenced code blocks should have a language specified (Auto-fixable)",
  tags: ["code", "language"],
  function: function MD040Autofix(params, onError) {
    params.tokens
      .filter(function (token) {
        return token.type === "fence";
      })
      .forEach(function (token) {
        if (!token.info || token.info.trim().length === 0) {
          // Find line number of the opening fence
          // Note: token.map[0] is the 0-indexed line number
          onError({
            lineNumber: token.lineNumber,
            detail: "Missing language for fenced code block",
            fixInfo: {
              editColumn: 4, // After the ``` (1-indexed, so 1:`, 2:`, 3:`, 4:here)
              insertText: "text"
            }
          });
        }
      });
  }
};
